import { useState } from "react";
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  GitBranch,
  RefreshCw,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { MODULE_META } from "../data/moduleFiles";

interface ModuleWebUIPreviewProps {
  onOpenModuleFile: (path: string) => void;
}

const FEATURES = [
  {
    title: "Native Zygisk API v4 Hook",
    desc: "Injects only into com.android.phone (DLCLOSE everywhere else) and calls PhoneFactory.getPhone(slot).setLine1Number() for real Dual-SIM hardware EF_MSISDN.",
  },
  {
    title: "Root Companion Daemon (SELinux-Safe)",
    desc: "Uses REGISTER_ZYGISK_COMPANION over a private socket to read config.conf, consume WebUI apply triggers, and write live zygisk_state.json.",
  },
  {
    title: "Bundled Official SQLite3",
    desc: "GitHub Actions compiles sqlite3 CLI from the official SQLite amalgamation for arm64-v8a & armeabi-v7a so telephony.db works with zero extra modules.",
  },
  {
    title: "Auto-Backup, WAL-Safe Restore",
    desc: "Checkpoints WAL before backup, restores radio:radio ownership & SELinux context (radio_data_file), clears stale -wal/-shm, and keeps latest 10 backups.",
  },
  {
    title: "Dual Boot Auto-Apply",
    desc: "Separate toggles for telephony.db (service.sh) and hardware SIM EF_MSISDN (Zygisk companion) on Android 12–16 reboot.",
  },
  {
    title: "Auto Telegram Redirect on Flash",
    desc: "customize.sh opens @CyberHellMinati via am start --user 0 during flashing, and WebUI top/bottom link directly to Developer & Channel.",
  },
];

export default function ModuleWebUIPreview({
  onOpenModuleFile,
}: ModuleWebUIPreviewProps) {
  const [iframeKey, setIframeKey] = useState(0);
  const [copiedHash, setCopiedHash] = useState(false);

  const copyHash = async () => {
    try {
      await navigator.clipboard.writeText(MODULE_META.sha256);
      setCopiedHash(true);
      window.setTimeout(() => setCopiedHash(false), 1600);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left: Live Embedded WebUI from the actual module */}
      <div className="lg:col-span-5 flex flex-col items-center">
        <div className="w-full max-w-[392px] rounded-[34px] bg-slate-900 p-2.5 shadow-xl shadow-slate-900/15">
          <div className="bg-slate-900 text-slate-300 px-5 pt-2 pb-2 flex items-center justify-between text-[11px]">
            <span className="font-medium truncate">
              ReSukiSU · {MODULE_META.name}
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  try {
                    localStorage.removeItem("minati_sim_demo_state_v2");
                  } catch {
                    // ignore
                  }
                  setIframeKey((k) => k + 1);
                }}
                className="px-2 py-0.5 rounded hover:bg-white/10 text-slate-400 hover:text-white text-[10px] cursor-pointer"
                title="Reset preview demo state"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={() => setIframeKey((k) => k + 1)}
                className="p-1 rounded hover:bg-white/10 text-slate-300 cursor-pointer"
                title="Reload WebUI preview"
                aria-label="Reload WebUI preview"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
          <div className="rounded-[24px] overflow-hidden bg-white h-[720px]">
            <iframe
              key={iframeKey}
              src="/webui-preview/index.html"
              title="Minati SIMNumberSetter v3.0 WebUI Live Preview"
              className="w-full h-full border-0"
            />
          </div>
        </div>
        <p className="mt-3 text-xs text-slate-500 text-center max-w-[360px]">
          Live preview of <code className="text-slate-700">module/webroot/index.html</code> (demo state in browser; connects to real Zygisk companion &amp; bundled sqlite3 on device).
        </p>
      </div>

      {/* Right: GitHub Actions Build Download + Features + Steps */}
      <div className="lg:col-span-7 space-y-6">
        <div className="bg-white border border-slate-200 rounded-xl p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                {MODULE_META.name} {MODULE_META.version}
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                GitHub Actions-ready Zygisk + WebUI source for {MODULE_META.androidRange} ({MODULE_META.managers}).
              </p>
            </div>
            <Smartphone className="w-5 h-5 text-sky-600 shrink-0 mt-1" />
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={MODULE_META.zipUrl}
              download={MODULE_META.zipFile}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0284c7] text-white text-sm font-semibold hover:bg-[#0369a1] transition-colors"
            >
              <Download className="w-4 h-4" />
              Download GitHub Repo Zip
            </a>
            <button
              type="button"
              onClick={() => onOpenModuleFile(".github/workflows/build.yml")}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 bg-white text-slate-800 text-sm font-medium hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <GitBranch className="w-4 h-4 text-slate-500" />
              build.yml
            </button>
            <button
              type="button"
              onClick={() => onOpenModuleFile("module/zygisk_src/jni/main.cpp")}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 bg-white text-slate-800 text-sm font-medium hover:bg-slate-50 transition-colors cursor-pointer"
            >
              Zygisk C++
            </button>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div>
              <span className="text-slate-500">GitHub Source Zip</span>
              <p className="font-mono font-medium text-slate-900 mt-0.5">
                {(MODULE_META.zipSize / 1024).toFixed(1)} KB ({MODULE_META.fileCount} files)
              </p>
            </div>
            <div>
              <span className="text-slate-500">CI Output Artifact</span>
              <p className="font-mono font-medium text-slate-900 mt-0.5">
                {MODULE_META.artifactName}
              </p>
            </div>
            <div className="sm:col-span-2">
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Source Zip SHA-256</span>
                <button
                  type="button"
                  onClick={copyHash}
                  className="inline-flex items-center gap-1 text-sky-700 hover:underline cursor-pointer"
                >
                  {copiedHash ? (
                    <>
                      <Check className="w-3 h-3" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" /> Copy
                    </>
                  )}
                </button>
              </div>
              <p className="font-mono text-[11px] text-slate-700 break-all mt-0.5">
                {MODULE_META.sha256}
              </p>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap gap-3">
            <a
              href={MODULE_META.developerUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 bg-slate-50 text-xs font-medium text-slate-800 hover:bg-slate-100 transition-colors"
            >
              Developer: {MODULE_META.developerHandle}
              <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
            </a>
            <a
              href={MODULE_META.channelUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900 text-white text-xs font-medium hover:bg-slate-800 transition-colors"
            >
              Join Telegram: {MODULE_META.channelHandle}
              <ExternalLink className="w-3.5 h-3.5 text-slate-300" />
            </a>
          </div>
        </div>

        {/* How to build on GitHub */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
          <h3 className="text-base font-semibold text-slate-900">
            Build Steps on GitHub Actions
          </h3>
          <ol className="space-y-2 text-xs leading-relaxed text-slate-700 list-decimal list-inside">
            <li>Download <strong>{MODULE_META.zipFile}</strong>, extract it, and push the files (including <code className="bg-slate-100 px-1 py-0.5 rounded">.github/workflows/build.yml</code>) to your GitHub repo.</li>
            <li>Open the <strong>Actions</strong> tab → run <strong>Build Minati SIMNumberSetter (Zygisk + WebUI)</strong>.</li>
            <li>GitHub NDK compiles <strong>arm64-v8a.so</strong> + <strong>armeabi-v7a.so</strong> (Zygisk API v4) and official <strong>sqlite3</strong> binaries automatically.</li>
            <li>Download <strong>{MODULE_META.artifactName}</strong> from Artifacts (or push a <code className="bg-slate-100 px-1 py-0.5 rounded">v3.0</code> tag for a GitHub Release).</li>
            <li>Flash in <strong>ReSukiSU / KernelSU / KernelSU Next / APatch / Magisk</strong> (with <strong>ReZygisk</strong> or <strong>ZygiskNext</strong> enabled), reboot, and open WebUI.</li>
          </ol>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            <h3 className="text-base font-semibold text-slate-900">
              v3.0 Dual-Engine Features
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {FEATURES.map((f) => (
              <div key={f.title} className="p-3.5 rounded-lg bg-slate-50 border border-slate-100">
                <h4 className="text-sm font-semibold text-slate-900">{f.title}</h4>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
