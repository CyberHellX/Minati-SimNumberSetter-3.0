import { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  BatteryFull,
  ExternalLink,
  MoreVertical,
  RotateCcw,
  Signal,
  Smartphone,
  Wifi,
} from "lucide-react";
import {
  ACCENT_THEMES,
  AccentTheme,
  ErrorType,
  LocaleCode,
  STRINGS,
} from "../data/analysisData";

type SimUiState =
  | { type: "loading"; loadType: "LOADING" | "SAVING" }
  | { type: "loaded"; number: string }
  | { type: "error"; errorType: ErrorType };

interface TraceEvent {
  id: number;
  step: string;
  target: string;
  outcome: "ok" | "error" | "pending";
}

interface AppSimulatorProps {
  onOpenFile: (path: string) => void;
}

const STORAGE_KEY = "sim_number_setter_preview_msisdn";

export default function AppSimulator({ onOpenFile }: AppSimulatorProps) {
  const [locale, setLocale] = useState<LocaleCode>("en");
  const [theme, setTheme] = useState<AccentTheme>(ACCENT_THEMES[0]);
  const [savedNumber, setSavedNumber] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) ?? "";
    } catch {
      return "";
    }
  });
  const [inputNumber, setInputNumber] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) ?? "";
    } catch {
      return "";
    }
  });
  const [uiState, setUiState] = useState<SimUiState>({
    type: "loaded",
    number: savedNumber,
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [trace, setTrace] = useState<TraceEvent[]>([
    {
      id: 1,
      step: "RootRepository.isRooted()",
      target: "Shell.rootAccess() -> true",
      outcome: "ok",
    },
    {
      id: 2,
      step: "PermissionRepository.grantDumpPermission()",
      target: "android.permission.DUMP granted",
      outcome: "ok",
    },
    {
      id: 3,
      step: "ServiceRepository.runWithService()",
      target: "Bound com.android.phone.TelephonyDebugService",
      outcome: "ok",
    },
    {
      id: 4,
      step: "PhoneNumberSetterService.getLine1Number()",
      target: savedNumber ? `Returned "${savedNumber}"` : 'Returned "" (Unknown)',
      outcome: "ok",
    },
  ]);

  const timersRef = useRef<number[]>([]);
  const nextIdRef = useRef(5);
  const t = STRINGS[locale];

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const pushTrace = (step: string, target: string, outcome: TraceEvent["outcome"]) => {
    const id = nextIdRef.current++;
    setTrace((prev) => [...prev.slice(-7), { id, step, target, outcome }]);
  };

  const simulateLoad = (targetError?: ErrorType) => {
    clearTimers();
    setMenuOpen(false);
    setTrace([]);
    setUiState({ type: "loading", loadType: "LOADING" });
    pushTrace("MainViewModelImpl.load()", "State.Loading(LoadType.LOADING)", "pending");

    const t1 = window.setTimeout(() => {
      if (targetError === "NO_ROOT") {
        pushTrace("RootRepository.isRooted()", "Shell.rootAccess() -> false", "error");
        setUiState({ type: "error", errorType: "NO_ROOT" });
        return;
      }
      pushTrace("RootRepository.isRooted()", "Shell.rootAccess() -> true", "ok");

      const t2 = window.setTimeout(() => {
        if (targetError === "NO_PERMISSION") {
          pushTrace(
            "PermissionRepository.grantDumpPermission()",
            "pm grant android.permission.DUMP failed",
            "error"
          );
          setUiState({ type: "error", errorType: "NO_PERMISSION" });
          return;
        }
        pushTrace(
          "PermissionRepository.grantDumpPermission()",
          "android.permission.DUMP granted",
          "ok"
        );

        const t3 = window.setTimeout(() => {
          if (targetError === "NO_XPOSED") {
            pushTrace(
              "ServiceRepository.getServiceLocked()",
              "Timeout / checkSecurity() or hook missing",
              "error"
            );
            setUiState({ type: "error", errorType: "NO_XPOSED" });
            return;
          }
          pushTrace(
            "Xposed.onBind() -> PhoneNumberSetterService",
            savedNumber
              ? `getLine1Number() -> "${savedNumber}"`
              : 'getLine1Number() -> ""',
            "ok"
          );
          setInputNumber(savedNumber);
          setUiState({ type: "loaded", number: savedNumber });
        }, 280);
        timersRef.current.push(t3);
      }, 240);
      timersRef.current.push(t2);
    }, 240);
    timersRef.current.push(t1);
  };

  const handleSave = (forceFail = false) => {
    clearTimers();
    const cleaned = inputNumber.replace(/[^0-9+]/g, "").slice(0, 20);
    setUiState({ type: "loading", loadType: "SAVING" });
    pushTrace(
      "PhoneNumberSetterService.setLine1Number()",
      `alphaTag="Voice Line 1", number="${cleaned}", onComplete=null`,
      "pending"
    );

    const t1 = window.setTimeout(() => {
      if (forceFail) {
        pushTrace("Phone.setLine1Number()", "Returned false (unsupported SIM/radio)", "error");
        setUiState({ type: "error", errorType: "SAVE_FAILED" });
        return;
      }
      try {
        localStorage.setItem(STORAGE_KEY, cleaned);
      } catch {
        // Ignore storage errors in restricted iframes
      }
      setSavedNumber(cleaned);
      setInputNumber(cleaned);
      pushTrace("MainViewModelImpl.save()", "delay(1000L) elapsed -> reload()", "ok");
      setUiState({ type: "loading", loadType: "LOADING" });

      const t2 = window.setTimeout(() => {
        pushTrace(
          "PhoneNumberSetterService.getLine1Number()",
          cleaned ? `Read back "${cleaned}"` : 'Read back "" (Unknown)',
          "ok"
        );
        setUiState({ type: "loaded", number: cleaned });
      }, 360);
      timersRef.current.push(t2);
    }, 950);
    timersRef.current.push(t1);
  };

  const handleInputChange = (val: string) => {
    // Matches android:digits="0123456789+" and android:maxLength="20"
    const sanitized = val.replace(/[^0-9+]/g, "").slice(0, 20);
    setInputNumber(sanitized);
  };

  const formattedCurrent =
    uiState.type === "loaded" && uiState.number
      ? uiState.number
      : t.editNumberEmpty;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left: Faithful Android Phone Preview */}
      <div className="lg:col-span-5 flex flex-col items-center">
        <div
          className="w-full max-w-[368px] rounded-[36px] bg-slate-900 p-2.5 shadow-xl shadow-slate-900/15"
          aria-label="Simulated Android screen running SIM Number Setter"
        >
          <div
            className="relative flex flex-col rounded-[28px] overflow-hidden min-h-[680px] transition-colors duration-200"
            style={{ backgroundColor: theme.surface }}
          >
            {/* Android status bar */}
            <div className="flex items-center justify-between px-6 pt-3 pb-2 text-[11px] font-semibold text-slate-700 select-none">
              <span>9:41</span>
              <div className="w-4 h-4 rounded-full bg-slate-900/85" aria-hidden="true" />
              <div className="flex items-center gap-1.5">
                <Signal className="w-3.5 h-3.5" />
                <Wifi className="w-3.5 h-3.5" />
                <BatteryFull className="w-4 h-4" />
              </div>
            </div>

            {/* MaterialToolbar matching fragment_main.xml */}
            <div className="relative flex items-center justify-between px-4 py-3">
              <h2 className="text-[20px] font-semibold tracking-tight text-slate-900">
                {t.appName}
              </h2>
              <button
                type="button"
                onClick={() => setMenuOpen((o) => !o)}
                className="p-2 rounded-full text-slate-700 hover:bg-slate-900/5 transition-colors cursor-pointer"
                aria-label="Open app menu"
              >
                <MoreVertical className="w-5 h-5" />
              </button>

              {menuOpen && (
                <div
                  className="absolute right-4 top-12 z-20 w-40 rounded-xl bg-white border border-slate-200 shadow-lg py-1.5"
                  role="menu"
                >
                  <a
                    href="https://github.com/KieronQuinn/SIMNumberSetter"
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between px-4 py-2 text-sm text-slate-800 hover:bg-slate-50"
                  >
                    <span>{t.menuGithub}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                  </a>
                  <a
                    href="https://kieronquinn.co.uk/redirect/SNS/donate"
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between px-4 py-2 text-sm text-slate-800 hover:bg-slate-50"
                  >
                    <span>{t.menuDonate}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                  </a>
                </div>
              )}
            </div>

            {/* Fragment body matching include_main_loading / loaded / error */}
            <div className="flex-1 flex flex-col px-4 pb-6">
              {uiState.type === "loading" && (
                <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
                  <div
                    className="w-[200px] h-2 rounded-full overflow-hidden"
                    style={{ backgroundColor: theme.cardBg }}
                  >
                    <div
                      className="h-full w-20 rounded-full animate-indeterminate"
                      style={{ backgroundColor: theme.primary }}
                    />
                  </div>
                  <p className="mt-4 text-sm font-medium text-slate-800">
                    {uiState.loadType === "SAVING" ? t.loadingSaving : t.loadingLoading}
                  </p>
                </div>
              )}

              {uiState.type === "error" && (
                <div className="flex-1 flex flex-col items-center justify-center px-5 text-center">
                  <div
                    className="w-20 h-20 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: theme.primarySoft }}
                  >
                    <AlertTriangle
                      className="w-10 h-10"
                      style={{ color: theme.primary }}
                      strokeWidth={1.75}
                    />
                  </div>
                  <h3 className="mt-3 text-lg font-medium text-slate-900">
                    {t.errorTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {t.errors[uiState.errorType]}
                  </p>
                  <button
                    type="button"
                    onClick={() => simulateLoad()}
                    className="mt-5 px-6 py-2.5 rounded-full text-sm font-medium transition-opacity hover:opacity-90 cursor-pointer"
                    style={{
                      backgroundColor: theme.primary,
                      color: theme.textOnPrimary,
                    }}
                  >
                    {t.errorClose}
                  </button>
                </div>
              )}

              {uiState.type === "loaded" && (
                <div className="flex flex-col gap-4">
                  {/* Edit Card: include_main_loaded_card_edit.xml */}
                  <div
                    className="rounded-2xl p-4"
                    style={{ backgroundColor: theme.cardBg }}
                  >
                    <h3 className="text-[19px] font-medium text-slate-900">
                      {t.editTitle}
                    </h3>
                    <p className="mt-1.5 text-[13px] text-slate-700">
                      {t.editCurrentLabel(formattedCurrent)}
                    </p>

                    <div className="mt-4">
                      <label
                        htmlFor="sim-msisdn-input"
                        className="block text-[11px] font-medium mb-1 ml-1"
                        style={{ color: theme.primary }}
                      >
                        {t.editInputHint}
                      </label>
                      <input
                        id="sim-msisdn-input"
                        type="tel"
                        inputMode="tel"
                        maxLength={20}
                        value={inputNumber}
                        onChange={(e) => handleInputChange(e.target.value)}
                        placeholder="+15551234567"
                        className="w-full rounded-2xl border bg-white/75 px-3.5 py-2.5 text-[15px] font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2"
                        style={{
                          borderColor: theme.primary,
                          outlineColor: theme.primary,
                        }}
                      />
                      <div className="mt-1 flex items-center justify-between px-1 text-[11px] text-slate-500">
                        <span>digits: 0123456789+</span>
                        <span className="tabular-nums">{inputNumber.length} / 20</span>
                      </div>
                    </div>

                    <div className="mt-3">
                      <button
                        type="button"
                        onClick={() => handleSave(false)}
                        className="px-4 py-2 rounded-full text-sm font-semibold hover:bg-slate-900/5 transition-colors cursor-pointer"
                        style={{ color: theme.primary }}
                      >
                        {t.editSave}
                      </button>
                    </div>
                  </div>

                  {/* About Card: include_main_loaded_card_info.xml */}
                  <div
                    className="rounded-2xl p-4"
                    style={{ backgroundColor: theme.cardBg }}
                  >
                    <h3 className="text-[19px] font-medium text-slate-900">
                      {t.infoTitle}
                    </h3>
                    <div className="mt-2 space-y-2.5 text-[12.5px] leading-relaxed text-slate-700">
                      {t.infoParagraphs.map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}
                      <p className="font-semibold text-slate-900">{t.infoBoldSemiPerm}</p>
                      <div>
                        <p>{t.infoBulletsTitle}</p>
                        <ul className="mt-1 space-y-0.5 list-disc list-inside">
                          {t.infoBullets.map((b, idx) => (
                            <li key={idx}>{b}</li>
                          ))}
                        </ul>
                      </div>
                      <p className="font-semibold text-slate-900">{t.infoBoldWarning}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Android gesture pill */}
            <div className="flex justify-center pb-2.5 pt-1">
              <div className="w-28 h-1 rounded-full bg-slate-900/25" aria-hidden="true" />
            </div>
          </div>
        </div>
        <p className="mt-3 text-xs text-slate-500 text-center max-w-[340px]">
          Browser simulation of <code className="text-slate-700">MainFragment.kt</code>. Saved numbers are stored in localStorage to mimic writing to the SIM MSISDN slot.
        </p>
      </div>

      {/* Right: Interactive Controls & Execution Flow */}
      <div className="lg:col-span-7 space-y-6">
        <div className="bg-white border border-slate-200 rounded-xl p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Preview Controls
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Test every real state from <button onClick={() => onOpenFile("app/src/main/java/com/kieronquinn/app/simnumbersetter/ui/screens/main/MainViewModel.kt")} className="underline decoration-slate-300 hover:decoration-slate-900 cursor-pointer text-slate-800 font-medium">MainViewModel.kt</button>, the built-in <code className="text-xs bg-slate-100 px-1 py-0.5 rounded">en</code> / <code className="text-xs bg-slate-100 px-1 py-0.5 rounded">zh-CN</code> locales, and MonetCompat accent colors.
              </p>
            </div>
            <Smartphone className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-2">
                App Language (locales_config.xml)
              </label>
              <div className="inline-flex p-1 bg-slate-100 rounded-lg">
                <button
                  type="button"
                  onClick={() => setLocale("en")}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                    locale === "en"
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  English (en)
                </button>
                <button
                  type="button"
                  onClick={() => setLocale("zh-CN")}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                    locale === "zh-CN"
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  简体中文 (zh-CN)
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-500 mb-2">
                MonetCompat Accent Palette
              </label>
              <div className="flex items-center gap-2">
                {ACCENT_THEMES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTheme(item)}
                    title={item.label}
                    aria-label={item.label}
                    className={`w-8 h-8 rounded-full transition-transform cursor-pointer ${
                      theme.id === item.id
                        ? "ring-2 ring-offset-2 ring-slate-900 scale-105"
                        : "hover:scale-105"
                    }`}
                    style={{ backgroundColor: item.primary }}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-slate-100">
            <label className="block text-xs font-medium text-slate-500 mb-2.5">
              Simulate ViewModel States & Error Paths
            </label>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => simulateLoad()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
                Reload (Success)
              </button>
              <button
                type="button"
                onClick={() => simulateLoad("NO_ROOT")}
                className="px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                NO_ROOT
              </button>
              <button
                type="button"
                onClick={() => simulateLoad("NO_PERMISSION")}
                className="px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                NO_PERMISSION
              </button>
              <button
                type="button"
                onClick={() => simulateLoad("NO_XPOSED")}
                className="px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                NO_XPOSED
              </button>
              <button
                type="button"
                onClick={() => handleSave(true)}
                className="px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                SAVE_FAILED
              </button>
            </div>
          </div>
        </div>

        {/* Simulated IPC Call Trace */}
        <div className="bg-white border border-slate-200 rounded-xl p-6">
          <h3 className="text-sm font-semibold text-slate-900">
            Simulated Call Sequence
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Reflects the exact call order across the app, root shell, and Xposed-hooked telephony service when loading or saving.
          </p>

          <div className="mt-4 divide-y divide-slate-100 border-t border-slate-100">
            {trace.map((entry) => (
              <div
                key={entry.id}
                className="py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-xs"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={`w-2 h-2 rounded-full shrink-0 ${
                      entry.outcome === "ok"
                        ? "bg-emerald-500"
                        : entry.outcome === "error"
                        ? "bg-rose-500"
                        : "bg-sky-500"
                    }`}
                    aria-hidden="true"
                  />
                  <code className="font-mono text-slate-900 truncate">
                    {entry.step}
                  </code>
                </div>
                <span className="text-slate-500 pl-4.5 sm:pl-0 truncate">
                  {entry.target}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
