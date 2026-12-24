export type LocaleCode = "en" | "zh-CN";

export type ErrorType = "NO_ROOT" | "NO_PERMISSION" | "NO_XPOSED" | "SAVE_FAILED";

export type AccentTheme = {
  id: string;
  label: string;
  primary: string;
  primarySoft: string;
  surface: string;
  cardBg: string;
  border: string;
  textOnPrimary: string;
};

export const ACCENT_THEMES: AccentTheme[] = [
  {
    id: "blue",
    label: "Blue (Default)",
    primary: "#2196F3",
    primarySoft: "#E3F2FD",
    surface: "#F5F9FE",
    cardBg: "#E8F1FC",
    border: "#CBE0F8",
    textOnPrimary: "#FFFFFF",
  },
  {
    id: "teal",
    label: "Teal (Monet)",
    primary: "#00796B",
    primarySoft: "#E0F2F1",
    surface: "#F3FAF9",
    cardBg: "#E3F2F0",
    border: "#C3E1DD",
    textOnPrimary: "#FFFFFF",
  },
  {
    id: "indigo",
    label: "Indigo (Monet)",
    primary: "#3949AB",
    primarySoft: "#E8EAF6",
    surface: "#F5F6FC",
    cardBg: "#E7EAF7",
    border: "#CCD2EE",
    textOnPrimary: "#FFFFFF",
  },
  {
    id: "slate",
    label: "Slate (Monet)",
    primary: "#455A64",
    primarySoft: "#ECEFF1",
    surface: "#F6F8F9",
    cardBg: "#E8EDF0",
    border: "#CFD8DC",
    textOnPrimary: "#FFFFFF",
  },
];

export interface LocalizedStrings {
  appName: string;
  errorTitle: string;
  errorClose: string;
  infoTitle: string;
  infoParagraphs: string[];
  infoBulletsTitle: string;
  infoBullets: string[];
  infoBoldWarning: string;
  infoBoldSemiPerm: string;
  editTitle: string;
  editCurrentLabel: (formatted: string) => string;
  editNumberEmpty: string;
  editInputHint: string;
  editSave: string;
  loadingLoading: string;
  loadingSaving: string;
  errors: Record<ErrorType, string>;
  menuGithub: string;
  menuDonate: string;
}

export const STRINGS: Record<LocaleCode, LocalizedStrings> = {
  en: {
    appName: "SIM Number Setter",
    errorTitle: "Error",
    errorClose: "Close",
    infoTitle: "About",
    infoParagraphs: [
      'SIM Number Setter writes a given phone number to your SIM card\'s "subscriber number" memory. This is the number Android reads and uses in a few places throughout the system, including Settings and Messages. It is also provided to some third party apps, if they have sufficient permissions.',
    ],
    infoBoldSemiPerm:
      "Changing the SIM number is semi-permanent: the number change will survive reboots, uninstalling this app, even switching the SIM to a different device, but can be changed again at any time using this app.",
    infoBulletsTitle: "SIM Number Setter does NOT:",
    infoBullets: [
      "Change your actual phone number, no matter what you enter.",
      "Unblock a network blocked SIM.",
      "Give you free data or calls.",
      "Change your IMEI.",
    ],
    infoBoldWarning:
      "SIM Number Setter uses the built-in Android methods to write data to the SIM. The app nor the developer are not responsible for issues with the process, including any damage to the SIM or network issues.",
    editTitle: "Edit",
    editCurrentLabel: (formatted: string) => `Current Number: ${formatted}`,
    editNumberEmpty: "Unknown",
    editInputHint: "Enter Number",
    editSave: "Save",
    loadingLoading: "Loading…",
    loadingSaving: "Saving…",
    errors: {
      NO_ROOT:
        "Your device is not rooted, or root was denied. Root is required for this app to work.",
      NO_PERMISSION:
        "Failed to grant permissions using root, please restart the app and try again.",
      NO_XPOSED:
        "Failed to connect to the Xposed service or SIM not present, make sure the module is enabled and you have rebooted.",
      SAVE_FAILED:
        "Failed to save number, your device does not support this feature, sorry.",
    },
    menuGithub: "GitHub",
    menuDonate: "Donate",
  },
  "zh-CN": {
    appName: "SIM Number Setter",
    errorTitle: "错误",
    errorClose: "关闭",
    infoTitle: "关于",
    infoParagraphs: [
      'SIM Number Setter 将号码写至 SIM 卡的"用户号码"寄存器区域.这是 Android 在整个系统读取和使用的号码,包括设置与信息.同时这也将提供给有足够权限的应用使用.',
    ],
    infoBoldSemiPerm:
      "更改 SIM 号码是半永久的: 更改将在重启,卸载 app,甚至把 SIM 换到别的设备时存活,但可以在任何时间使用该app再次更改.",
    infoBulletsTitle: "SIM Number Setter 并不会:",
    infoBullets: [
      "更改你的实际手机号,无论你输入了什么.",
      "解锁一个被网络封锁的 SIM.",
      "给你免费的数据和通话.",
      "更改你的 IMEI.",
    ],
    infoBoldWarning:
      "SIM Number Setter 使用 Android 内置的方式向 SIM 写入数据.该 app 或开发人员均不对过程产生的问题负责,包括对 SIM 的损坏或网络问题.",
    editTitle: "编辑",
    editCurrentLabel: (formatted: string) => `当前号码: ${formatted}`,
    editNumberEmpty: "未知",
    editInputHint: "输入号码",
    editSave: "保存",
    loadingLoading: "正在加载",
    loadingSaving: "正在保存",
    errors: {
      NO_ROOT: "设备未 Root 或权限被拒绝,该app需要 Root 以工作",
      NO_PERMISSION: "使用 Root 获取权限失败,请重启app重试",
      NO_XPOSED:
        "无法连接到 Xposed 服务或 SIM 卡不存在,请确保模块已启用且已重启",
      SAVE_FAILED: "保存号码失败,你的设备可能不支持该功能",
    },
    menuGithub: "Github",
    menuDonate: "打赏",
  },
};

export interface ArchitectureStage {
  id: string;
  order: string;
  process: "App Process" | "Root Shell (su)" | "com.android.phone (System)";
  title: string;
  file: string;
  summary: string;
  detail: string;
  keySymbols: string[];
}

export const ARCHITECTURE_STAGES: ArchitectureStage[] = [
  {
    id: "ui",
    order: "01",
    process: "App Process",
    title: "Material 3 / MonetCompat UI",
    file: "app/src/main/java/com/kieronquinn/app/simnumbersetter/ui/screens/main/MainFragment.kt",
    summary:
      "Displays Loading, Loaded (Edit + About cards), or Error states driven by StateFlow in MainViewModelImpl.",
    detail:
      "Uses ViewBinding with MonetCompat dynamic theming. Input is constrained to digits \"0123456789+\" and maxLength=20 with a 250ms debounce Flow before updating customNumber.",
    keySymbols: ["MainActivity", "MainFragment", "MainViewModelImpl", "onChanged()"],
  },
  {
    id: "root",
    order: "02",
    process: "Root Shell (su)",
    title: "Root Verification via libsu",
    file: "app/src/main/java/com/kieronquinn/app/simnumbersetter/repositories/RootRepository.kt",
    summary:
      "Checks Shell.rootAccess() on Dispatchers.IO before attempting privileged setup.",
    detail:
      "If root is unavailable or denied, MainViewModelImpl immediately emits State.Error(ErrorType.NO_ROOT) and halts the loading chain.",
    keySymbols: ["RootRepositoryImpl", "Shell.rootAccess()", "Shell.su(command)"],
  },
  {
    id: "permission",
    order: "03",
    process: "Root Shell (su)",
    title: "Grant android.permission.DUMP",
    file: "app/src/main/java/com/kieronquinn/app/simnumbersetter/repositories/PermissionRepository.kt",
    summary:
      "Runs `pm grant com.kieronquinn.app.simnumbersetter android.permission.DUMP` so the app can bind to TelephonyDebugService.",
    detail:
      "TelephonyDebugService in com.android.phone is exported but protected by DUMP permission. Re-checks checkCallingOrSelfPermission() immediately after granting.",
    keySymbols: ["PERMISSION_DUMP", "grantDumpPermission()", "runGrantCommand()"],
  },
  {
    id: "ipc",
    order: "04",
    process: "App Process",
    title: "Secured Binder Connection",
    file: "app/src/main/java/com/kieronquinn/app/simnumbersetter/repositories/ServiceRepository.kt",
    summary:
      "Binds to com.android.phone.TelephonyDebugService with an immutable PendingIntent proving caller package identity.",
    detail:
      "Uses a 10-second timeout and Mutex. applySecurity() attaches a PendingIntent whose creatorPackage is validated inside the Xposed hook before returning the Binder.",
    keySymbols: ["IPhoneNumberSetter.aidl", "applySecurity()", "getServiceLocked()"],
  },
  {
    id: "xposed",
    order: "05",
    process: "com.android.phone (System)",
    title: "Xposed Hook & Telephony Call",
    file: "app/src/main/java/com/kieronquinn/app/simnumbersetter/Xposed.kt",
    summary:
      "Hooks TelephonyDebugService.onBind(Intent) and returns PhoneNumberSetterService when checkSecurity() passes.",
    detail:
      "PhoneNumberSetterService lazily calls PhoneFactory.getDefaultPhone() (compiled against :systemstubs) to read getLine1Number() or invoke setLine1Number(tag, number, onComplete).",
    keySymbols: [
      "Xposed.handleLoadPackage",
      "PhoneNumberSetterService",
      "PhoneFactory.getDefaultPhone()",
      "setLine1Number()",
    ],
  },
];

export interface CodeFinding {
  id: string;
  severity: "Bug" | "Compatibility" | "Caveat";
  title: string;
  file: string;
  lines: string;
  explanation: string;
}

export const CODE_FINDINGS: CodeFinding[] = [
  {
    id: "mutex-timeout-leak",
    severity: "Bug",
    title: "Mutex stays locked if service bind times out",
    file: "app/src/main/java/com/kieronquinn/app/simnumbersetter/repositories/ServiceRepository.kt",
    lines: "L65–L91",
    explanation:
      "`getServiceLocked()` acquires `getServiceMutex` inside `runBlocking` and only unlocks it inside `onServiceConnected()` or the cached-instance branch. If binding to `TelephonyDebugService` fails and hits the 10s timeout (e.g. Xposed module disabled), the mutex is never released and subsequent retries deadlock.",
  },
  {
    id: "minsdk-mismatch",
    severity: "Compatibility",
    title: "Module minSdk mismatch (:systemstubs vs :app)",
    file: "systemstubs/build.gradle",
    lines: "L9–L11",
    explanation:
      ":app sets minSdk 26 / targetSdk 32 / compileSdk 33, while :systemstubs declares minSdk 31 / compileSdk 32. Because :systemstubs is attached via `compileOnly`, manifest merger avoids a hard runtime crash, though newer Gradle versions can flag the difference.",
  },
  {
    id: "non-null-return",
    severity: "Bug",
    title: "Non-null Kotlin signature for nullable Java API",
    file: "app/src/main/java/com/kieronquinn/app/simnumbersetter/service/PhoneNumberSetterService.kt",
    lines: "L25–L27",
    explanation:
      "PhoneInternalInterface.getLine1Number() Javadoc explicitly states it may return null when the number is unavailable or the SIM is not ready, but `override fun getLine1Number(): String` uses a non-null return type. A null return throws a NullPointerException caught in MainViewModelImpl and shown generically as NO_XPOSED.",
  },
  {
    id: "fire-and-forget-save",
    severity: "Caveat",
    title: "Save ignores async callback & waits a fixed 1s",
    file: "app/src/main/java/com/kieronquinn/app/simnumbersetter/ui/screens/main/MainViewModel.kt",
    lines: "L118–L135",
    explanation:
      "`it.setLine1Number(number, null)` passes a null `Message` callback, so the app only checks whether the request was queued (true/false), sleeps for `delay(1000L)`, and then calls `load()` again to read back the SIM value.",
  },
  {
    id: "default-sim-only",
    severity: "Caveat",
    title: "Only targets default SIM slot",
    file: "app/src/main/java/com/kieronquinn/app/simnumbersetter/service/PhoneNumberSetterService.kt",
    lines: "L12–L23",
    explanation:
      "Uses `PhoneFactory.getDefaultPhone()` rather than slot-indexed `getPhone(phoneId)`, meaning dual-SIM devices only operate on the default telephony slot. When `line1AlphaTag` is null/empty, it defaults to `\"Voice Line 1\"`.",
  },
  {
    id: "legacy-build-setup",
    severity: "Compatibility",
    title: "Deprecated jcenter() & older AGP/Gradle",
    file: "settings.gradle",
    lines: "L11–L16",
    explanation:
      "Configured with AGP 7.1.1, Kotlin 1.6.10, Gradle 7.2, and `jcenter()`. Rebuilding on modern Android Studio/JDK 17+ typically requires removing `jcenter()` and updating AGP, Gradle, and Kotlin versions.",
  },
];

export interface DependencyItem {
  coordinate: string;
  scope: string;
  purpose: string;
}

export const DEPENDENCIES: DependencyItem[] = [
  {
    coordinate: "de.robv.android.xposed:api:82",
    scope: "compileOnly",
    purpose: "Xposed hook API (IXposedHookLoadPackage, XposedHelpers) provided by LSPosed at runtime.",
  },
  {
    coordinate: "project(':systemstubs')",
    scope: "compileOnly",
    purpose: "Minimal stub classes for hidden com.android.internal.telephony.Phone / PhoneFactory APIs.",
  },
  {
    coordinate: "com.github.topjohnwu.libsu:core:3.2.1",
    scope: "implementation",
    purpose: "Checks root availability and executes `pm grant ... android.permission.DUMP` via su.",
  },
  {
    coordinate: "com.github.KieronQuinn:MonetCompat:0.4.1",
    scope: "implementation",
    purpose: "Dynamic wallpaper-derived Material You theming backported to Android 8+.",
  },
  {
    coordinate: "io.insert-koin:koin-android:3.1.5",
    scope: "implementation",
    purpose: "Lightweight dependency injection for repositories and MainViewModel.",
  },
  {
    coordinate: "org.jetbrains.kotlinx:kotlinx-coroutines-android:1.6.0",
    scope: "implementation",
    purpose: "StateFlow, debounced EditText/View Flows, and IO dispatcher offloading.",
  },
  {
    coordinate: "com.google.android.material:material:1.5.0",
    scope: "implementation",
    purpose: "Material 3 filled cards, outlined text input with 20-char counter, and progress indicator.",
  },
  {
    coordinate: "androidx.lifecycle:lifecycle-viewmodel-ktx:2.4.0",
    scope: "implementation",
    purpose: "ViewModel lifecycle scope and state preservation across configuration changes.",
  },
];
