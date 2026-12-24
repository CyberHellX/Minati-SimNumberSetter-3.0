export interface RepoFile {
  path: string;
  name: string;
  language: string;
  lines: number;
  bytes: number;
  content: string;
}

export const REPO_META = {
  name: "SIMNumberSetter",
  owner: "KieronQuinn",
  url: "https://github.com/KieronQuinn/SIMNumberSetter",
  commit: "0f6d0eb",
  commitMessage: "Merge pull request #19 from huajijam/main",
  packageName: "com.kieronquinn.app.simnumbersetter",
  versionName: "1.1",
  versionCode: 2,
  releaseMetadataVersion: "1.0 (versionCode 1)",
  minSdk: 26,
  targetSdk: 32,
  compileSdk: 33,
  systemStubsMinSdk: 31,
  license: "GNU General Public License v3.0",
  xposedMinVersion: 90,
  xposedScope: "com.android.phone",
  fileCount: 52,
} as const;

export const REPO_FILES: RepoFile[] = [
  {
    "path": "app/build.gradle",
    "name": "build.gradle",
    "language": "gradle",
    "lines": 51,
    "bytes": 1580,
    "content": "plugins {\n    id 'com.android.application'\n    id 'org.jetbrains.kotlin.android'\n}\n\nandroid {\n    compileSdk 33\n\n    defaultConfig {\n        applicationId \"com.kieronquinn.app.simnumbersetter\"\n        minSdk 26\n        targetSdk 32\n        versionCode 2\n        versionName \"1.1\"\n\n        testInstrumentationRunner \"androidx.test.runner.AndroidJUnitRunner\"\n    }\n\n    buildTypes {\n        release {\n            minifyEnabled false\n            proguardFiles getDefaultProguardFile('proguard-android-optimize.txt'), 'proguard-rules.pro'\n        }\n    }\n    compileOptions {\n        sourceCompatibility JavaVersion.VERSION_1_8\n        targetCompatibility JavaVersion.VERSION_1_8\n    }\n    kotlinOptions {\n        jvmTarget = '1.8'\n    }\n    buildFeatures {\n        viewBinding true\n    }\n}\n\ndependencies {\n    implementation 'androidx.core:core-ktx:1.7.0'\n    implementation 'androidx.appcompat:appcompat:1.4.1'\n    implementation 'com.google.android.material:material:1.5.0'\n    implementation 'androidx.constraintlayout:constraintlayout:2.1.3'\n    implementation 'com.github.KieronQuinn:MonetCompat:0.4.1'\n    implementation 'androidx.palette:palette:1.0.0'\n    implementation 'io.insert-koin:koin-android:3.1.5'\n    implementation 'org.jetbrains.kotlinx:kotlinx-coroutines-android:1.6.0'\n    implementation 'androidx.lifecycle:lifecycle-runtime-ktx:2.4.0'\n    implementation 'androidx.lifecycle:lifecycle-viewmodel-ktx:2.4.0'\n    implementation 'com.github.topjohnwu.libsu:core:3.2.1'\n    compileOnly project(path: ':systemstubs')\n    compileOnly 'de.robv.android.xposed:api:82'\n}"
  },
  {
    "path": "app/proguard-rules.pro",
    "name": "proguard-rules.pro",
    "language": "text",
    "lines": 21,
    "bytes": 750,
    "content": "# Add project specific ProGuard rules here.\n# You can control the set of applied configuration files using the\n# proguardFiles setting in build.gradle.\n#\n# For more details, see\n#   http://developer.android.com/guide/developing/tools/proguard.html\n\n# If your project uses WebView with JS, uncomment the following\n# and specify the fully qualified class name to the JavaScript interface\n# class:\n#-keepclassmembers class fqcn.of.javascript.interface.for.webview {\n#   public *;\n#}\n\n# Uncomment this to preserve the line number information for\n# debugging stack traces.\n#-keepattributes SourceFile,LineNumberTable\n\n# If you keep the line number information, uncomment this to\n# hide the original source file name.\n#-renamesourcefileattribute SourceFile"
  },
  {
    "path": "app/release/output-metadata.json",
    "name": "output-metadata.json",
    "language": "json",
    "lines": 20,
    "bytes": 389,
    "content": "{\n  \"version\": 3,\n  \"artifactType\": {\n    \"type\": \"APK\",\n    \"kind\": \"Directory\"\n  },\n  \"applicationId\": \"com.kieronquinn.app.simnumbersetter\",\n  \"variantName\": \"release\",\n  \"elements\": [\n    {\n      \"type\": \"SINGLE\",\n      \"filters\": [],\n      \"attributes\": [],\n      \"versionCode\": 1,\n      \"versionName\": \"1.0\",\n      \"outputFile\": \"app-release.apk\"\n    }\n  ],\n  \"elementType\": \"File\"\n}"
  },
  {
    "path": "app/src/main/aidl/com/kieronquinn/app/simnumbersetter/IPhoneNumberSetter.aidl",
    "name": "IPhoneNumberSetter.aidl",
    "language": "aidl",
    "lines": 10,
    "bytes": 203,
    "content": "package com.kieronquinn.app.simnumbersetter;\n\nimport android.os.Message;\n\ninterface IPhoneNumberSetter {\n\n    boolean setLine1Number(String number, in Message onComplete);\n    String getLine1Number();\n\n}"
  },
  {
    "path": "app/src/main/AndroidManifest.xml",
    "name": "AndroidManifest.xml",
    "language": "xml",
    "lines": 49,
    "bytes": 1627,
    "content": "<?xml version=\"1.0\" encoding=\"utf-8\"?>\n<manifest xmlns:android=\"http://schemas.android.com/apk/res/android\"\n    xmlns:tools=\"http://schemas.android.com/tools\"\n    package=\"com.kieronquinn.app.simnumbersetter\">\n\n    <uses-permission android:name=\"android.permission.DUMP\"\n        tools:ignore=\"ProtectedPermissions\" />\n\n    <application\n        android:allowBackup=\"false\"\n        android:icon=\"@mipmap/ic_launcher\"\n        android:label=\"@string/app_name\"\n        android:roundIcon=\"@mipmap/ic_launcher\"\n        android:name=\".Application\"\n        android:supportsRtl=\"true\"\n        android:theme=\"@style/Theme.PhoneNumberSetter\"\n        android:localeConfig=\"@xml/locales_config\">\n\n        <activity\n            android:name=\"com.kieronquinn.app.simnumbersetter.ui.activities.MainActivity\"\n            android:exported=\"true\"\n            android:windowSoftInputMode=\"adjustPan\">\n            <intent-filter>\n                <action android:name=\"android.intent.action.MAIN\" />\n\n                <category android:name=\"android.intent.category.LAUNCHER\" />\n            </intent-filter>\n        </activity>\n\n        <meta-data\n            android:name=\"xposedmodule\"\n            android:value=\"true\"/>\n        <meta-data\n            android:name=\"xposeddescription\"\n            android:value=\"@string/xposed_desc\"/>\n        <meta-data\n            android:name=\"xposedminversion\"\n            android:value=\"90\"/>\n        <meta-data\n            android:name=\"xposedscope\"\n            android:resource=\"@array/scope\"/>\n\n    </application>\n\n    <queries>\n        <package android:name=\"com.android.phone\"/>\n    </queries>\n\n</manifest>"
  },
  {
    "path": "app/src/main/assets/xposed_init",
    "name": "xposed_init",
    "language": "text",
    "lines": 1,
    "bytes": 42,
    "content": "com.kieronquinn.app.simnumbersetter.Xposed"
  },
  {
    "path": "app/src/main/java/com/kieronquinn/app/simnumbersetter/Application.kt",
    "name": "Application.kt",
    "language": "kotlin",
    "lines": 32,
    "bytes": 1039,
    "content": "package com.kieronquinn.app.simnumbersetter\n\nimport android.app.Application\nimport com.kieronquinn.app.simnumbersetter.repositories.*\nimport com.kieronquinn.app.simnumbersetter.ui.screens.main.MainViewModel\nimport com.kieronquinn.app.simnumbersetter.ui.screens.main.MainViewModelImpl\nimport org.koin.android.ext.koin.androidContext\nimport org.koin.androidx.viewmodel.dsl.viewModel\nimport org.koin.core.context.startKoin\nimport org.koin.dsl.module\n\nclass Application: Application() {\n\n    private val repositories = module {\n        single<PermissionRepository> { PermissionRepositoryImpl(get(), get()) }\n        single<RootRepository> { RootRepositoryImpl() }\n        single<ServiceRepository> { ServiceRepositoryImpl(get()) }\n    }\n\n    private val viewModels = module {\n        viewModel<MainViewModel> { MainViewModelImpl(get(), get(), get()) }\n    }\n\n    override fun onCreate() {\n        super.onCreate()\n        startKoin {\n            androidContext(this@Application)\n            modules(repositories, viewModels)\n        }\n    }\n\n}"
  },
  {
    "path": "app/src/main/java/com/kieronquinn/app/simnumbersetter/repositories/PermissionRepository.kt",
    "name": "PermissionRepository.kt",
    "language": "kotlin",
    "lines": 44,
    "bytes": 1273,
    "content": "package com.kieronquinn.app.simnumbersetter.repositories\n\nimport android.content.Context\nimport android.content.pm.PackageManager\nimport com.kieronquinn.app.simnumbersetter.BuildConfig\nimport com.kieronquinn.app.simnumbersetter.repositories.PermissionRepository.Companion.PERMISSION_DUMP\nimport kotlinx.coroutines.Dispatchers\nimport kotlinx.coroutines.withContext\n\ninterface PermissionRepository {\n\n    companion object {\n        internal const val PERMISSION_DUMP = \"android.permission.DUMP\"\n    }\n\n    suspend fun grantDumpPermission(): Boolean\n\n}\n\nclass PermissionRepositoryImpl(\n    private val context: Context,\n    private val rootRepository: RootRepository\n): PermissionRepository {\n\n    private fun hasDumpPermission(): Boolean {\n        return context.checkCallingOrSelfPermission(PERMISSION_DUMP) == PackageManager.PERMISSION_GRANTED\n    }\n\n    private suspend fun runGrantCommand() {\n        rootRepository.runRootCommand(\n            \"pm grant ${BuildConfig.APPLICATION_ID} $PERMISSION_DUMP\"\n        )\n    }\n\n    override suspend fun grantDumpPermission(): Boolean {\n        return withContext(Dispatchers.IO) {\n            if(!hasDumpPermission()){\n                runGrantCommand()\n                hasDumpPermission()\n            }else true\n        }\n    }\n\n}"
  },
  {
    "path": "app/src/main/java/com/kieronquinn/app/simnumbersetter/repositories/RootRepository.kt",
    "name": "RootRepository.kt",
    "language": "kotlin",
    "lines": 28,
    "bytes": 658,
    "content": "package com.kieronquinn.app.simnumbersetter.repositories\n\nimport com.topjohnwu.superuser.Shell\nimport kotlinx.coroutines.Dispatchers\nimport kotlinx.coroutines.withContext\n\ninterface RootRepository {\n\n    suspend fun isRooted(): Boolean\n    suspend fun runRootCommand(command: String): Shell.Result\n\n}\n\nclass RootRepositoryImpl: RootRepository {\n\n    override suspend fun isRooted(): Boolean {\n        return withContext(Dispatchers.IO) {\n            Shell.rootAccess()\n        }\n    }\n\n    override suspend fun runRootCommand(command: String): Shell.Result {\n        return withContext(Dispatchers.IO){\n            Shell.su(command).exec()\n        }\n    }\n\n}"
  },
  {
    "path": "app/src/main/java/com/kieronquinn/app/simnumbersetter/repositories/ServiceRepository.kt",
    "name": "ServiceRepository.kt",
    "language": "kotlin",
    "lines": 93,
    "bytes": 3254,
    "content": "package com.kieronquinn.app.simnumbersetter.repositories\n\nimport android.content.ComponentName\nimport android.content.Context\nimport android.content.Intent\nimport android.content.ServiceConnection\nimport android.os.IBinder\nimport com.kieronquinn.app.simnumbersetter.IPhoneNumberSetter\nimport com.kieronquinn.app.simnumbersetter.utils.extensions.applySecurity\nimport com.kieronquinn.app.simnumbersetter.utils.extensions.suspendCoroutineWithTimeout\nimport kotlinx.coroutines.Dispatchers\nimport kotlinx.coroutines.runBlocking\nimport kotlinx.coroutines.sync.Mutex\nimport kotlinx.coroutines.withContext\nimport java.lang.IllegalArgumentException\nimport java.util.concurrent.TimeUnit\nimport kotlin.coroutines.resume\n\ninterface ServiceRepository {\n\n    suspend fun <T> runWithService(block: suspend (IPhoneNumberSetter) -> T): T?\n    fun <T> runWithServiceIfAvailable(block: (IPhoneNumberSetter) -> T?): T?\n    fun unbindServiceIfNeeded()\n\n}\n\nclass ServiceRepositoryImpl(private val context: Context): ServiceRepository {\n\n    companion object {\n        private val SERVICE_TIMEOUT = TimeUnit.SECONDS.toMillis(10)\n    }\n\n    private var serviceInstance: IPhoneNumberSetter? = null\n    private var serviceConnection: ServiceConnection? = null\n    private val getServiceMutex = Mutex()\n\n    private val serviceIntent = Intent(\"com.android.phone.TelephonyDebugService\").apply {\n        `package` = \"com.android.phone\"\n        applySecurity(context)\n    }\n\n    override suspend fun <T> runWithService(block: suspend (IPhoneNumberSetter) -> T): T? {\n        val service = withContext(Dispatchers.IO) {\n            getServiceLocked()\n        } ?: return null\n        return block(service)\n    }\n\n    override fun <T> runWithServiceIfAvailable(block: (IPhoneNumberSetter) -> T?): T? {\n        return serviceInstance?.let {\n            block(it)\n        }\n    }\n\n    override fun unbindServiceIfNeeded() {\n        serviceConnection?.let {\n            try {\n                context.unbindService(it)\n            }catch (e: IllegalArgumentException){\n                //Already unregistered\n            }\n        }\n    }\n\n    private suspend fun getServiceLocked() = suspendCoroutineWithTimeout<IPhoneNumberSetter>(SERVICE_TIMEOUT) { resume ->\n        runBlocking {\n            getServiceMutex.lock()\n            serviceInstance?.let {\n                resume.resume(it)\n                getServiceMutex.unlock()\n                return@runBlocking\n            }\n            val serviceConnection = object : ServiceConnection {\n                override fun onServiceConnected(component: ComponentName, binder: IBinder) {\n                    serviceInstance = IPhoneNumberSetter.Stub.asInterface(binder)\n                    binder.pingBinder()\n                    serviceConnection = this\n                    resume.resume(serviceInstance!!)\n                    getServiceMutex.unlock()\n                }\n\n                override fun onServiceDisconnected(component: ComponentName) {\n                    serviceInstance = null\n                    serviceConnection = null\n                }\n            }\n            withContext(Dispatchers.Main) {\n                context.bindService(serviceIntent, serviceConnection, Context.BIND_AUTO_CREATE)\n            }\n        }\n    }\n\n}"
  },
  {
    "path": "app/src/main/java/com/kieronquinn/app/simnumbersetter/service/PhoneNumberSetterService.kt",
    "name": "PhoneNumberSetterService.kt",
    "language": "kotlin",
    "lines": 29,
    "bytes": 837,
    "content": "package com.kieronquinn.app.simnumbersetter.service\n\nimport android.os.Message\nimport com.android.internal.telephony.Phone\nimport com.android.internal.telephony.PhoneFactory\nimport com.kieronquinn.app.simnumbersetter.IPhoneNumberSetter\n\n/**\n *  Proxy Service for calls to [Phone] methods to be called via the [IPhoneNumberSetter] service.\n */\nclass PhoneNumberSetterService: IPhoneNumberSetter.Stub() {\n\n    private val phone: Phone by lazy {\n        PhoneFactory.getDefaultPhone()\n    }\n\n    override fun setLine1Number(number: String, onComplete: Message?): Boolean {\n        var tag = phone.line1AlphaTag\n        if(tag.isNullOrEmpty()){\n            tag = \"Voice Line 1\"\n        }\n        return phone.setLine1Number(tag, number, onComplete)\n    }\n\n    override fun getLine1Number(): String {\n        return phone.line1Number\n    }\n\n}"
  },
  {
    "path": "app/src/main/java/com/kieronquinn/app/simnumbersetter/ui/activities/MainActivity.kt",
    "name": "MainActivity.kt",
    "language": "kotlin",
    "lines": 25,
    "bytes": 824,
    "content": "package com.kieronquinn.app.simnumbersetter.ui.activities\n\nimport android.os.Bundle\nimport androidx.core.view.WindowCompat\nimport androidx.lifecycle.lifecycleScope\nimport com.kieronquinn.app.simnumbersetter.R\nimport com.kieronquinn.monetcompat.app.MonetCompatActivity\nimport com.kieronquinn.monetcompat.core.MonetCompat\n\nclass MainActivity : MonetCompatActivity() {\n\n    override val applyBackgroundColorToMenu = true\n    override val applyBackgroundColorToWindow = true\n\n    override fun onCreate(savedInstanceState: Bundle?) {\n        super.onCreate(savedInstanceState)\n        MonetCompat.enablePaletteCompat()\n        WindowCompat.setDecorFitsSystemWindows(window, false)\n        lifecycleScope.launchWhenCreated {\n            monet.awaitMonetReady()\n            setContentView(R.layout.activity_main)\n        }\n    }\n\n}"
  },
  {
    "path": "app/src/main/java/com/kieronquinn/app/simnumbersetter/ui/screens/main/MainFragment.kt",
    "name": "MainFragment.kt",
    "language": "kotlin",
    "lines": 179,
    "bytes": 6584,
    "content": "package com.kieronquinn.app.simnumbersetter.ui.screens.main\n\nimport android.os.Bundle\nimport android.view.LayoutInflater\nimport android.view.MenuInflater\nimport android.view.View\nimport android.view.ViewGroup\nimport android.widget.TextView\nimport androidx.core.view.*\nimport androidx.fragment.app.Fragment\nimport androidx.lifecycle.lifecycleScope\nimport com.kieronquinn.app.simnumbersetter.R\nimport com.kieronquinn.app.simnumbersetter.databinding.FragmentMainBinding\nimport com.kieronquinn.app.simnumbersetter.ui.screens.main.MainViewModel.*\nimport com.kieronquinn.app.simnumbersetter.utils.extensions.hideIme\nimport com.kieronquinn.app.simnumbersetter.utils.extensions.onChanged\nimport com.kieronquinn.app.simnumbersetter.utils.extensions.onClicked\nimport com.kieronquinn.monetcompat.app.MonetFragment\nimport com.kieronquinn.monetcompat.core.MonetCompat\nimport com.kieronquinn.monetcompat.extensions.views.applyMonet\nimport kotlinx.coroutines.flow.collect\nimport kotlinx.coroutines.flow.filterNotNull\nimport kotlinx.coroutines.flow.take\nimport org.koin.androidx.viewmodel.ext.android.viewModel\nimport java.lang.NullPointerException\n\nclass MainFragment: Fragment() {\n\n    private var _binding: FragmentMainBinding? = null\n    private val binding get() = _binding\n        ?: throw NullPointerException(\"Unable to access binding before onViewCreated or after onDestroyView\")\n\n    private val viewModel by viewModel<MainViewModel>()\n    private val monet by lazy {\n        MonetCompat.getInstance()\n    }\n\n    private val bottomPadding by lazy {\n        resources.getDimension(R.dimen.margin_16).toInt()\n    }\n\n    override fun onCreateView(\n        inflater: LayoutInflater,\n        container: ViewGroup?,\n        savedInstanceState: Bundle?\n    ): View {\n        _binding = FragmentMainBinding.inflate(layoutInflater, container, false)\n        return binding.root\n    }\n\n    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {\n        super.onViewCreated(view, savedInstanceState)\n        setupInsets()\n        setupState()\n        setupToolbar()\n        setupNumber()\n        setupMonet()\n        setupSaveButton()\n        setupCloseButton()\n        setupInput()\n    }\n\n    private fun setupInsets() {\n        ViewCompat.setOnApplyWindowInsetsListener(binding.mainToolbar) { view, insets ->\n            val topInset = insets.getInsets(WindowInsetsCompat.Type.statusBars()).top\n            view.updatePadding(top = topInset)\n            insets\n        }\n        ViewCompat.setOnApplyWindowInsetsListener(binding.includeMainLoaded.root) { view, insets ->\n            val bottomInset = insets.getInsets(\n                WindowInsetsCompat.Type.systemBars() or WindowInsetsCompat.Type.ime()\n            ).bottom\n            view.updatePadding(bottom = bottomPadding + bottomInset)\n            insets\n        }\n    }\n\n    private fun setupMonet() = with(binding) {\n        includeMainLoading.mainLoadingProgress.applyMonet()\n        includeMainError.mainErrorClose.applyMonet()\n        val background = monet.getBackgroundColorSecondary(requireContext())\n            ?: monet.getPrimaryColor(requireContext())\n        with(includeMainLoaded.includeMainLoadedCardInfo){\n            root.setCardBackgroundColor(background)\n        }\n        with(includeMainLoaded.includeMainLoadedCardEdit) {\n            root.setCardBackgroundColor(background)\n            mainLoadedCardEditInput.applyMonet()\n            mainLoadedCardEditEdit.applyMonet()\n            mainLoadedCardEditInputSave.applyMonet()\n        }\n    }\n\n    private fun setupToolbar() = with(binding.mainToolbar) {\n        MenuInflater(requireContext()).inflate(R.menu.menu, menu)\n        setOnMenuItemClickListener {\n            viewModel.onMenuItemClicked(requireContext(), it.itemId)\n            true\n        }\n    }\n\n    private fun setupSaveButton() = viewLifecycleOwner.lifecycleScope.launchWhenResumed {\n        with(binding.includeMainLoaded.includeMainLoadedCardEdit.mainLoadedCardEditInputSave) {\n            onClicked().collect {\n                it.hideIme()\n                viewModel.onSaveClicked()\n            }\n        }\n    }\n\n    private fun setupCloseButton() = viewLifecycleOwner.lifecycleScope.launchWhenResumed {\n        with(binding.includeMainError.mainErrorClose) {\n            onClicked().collect {\n                requireActivity().finish()\n            }\n        }\n    }\n\n    private fun setupInput() = viewLifecycleOwner.lifecycleScope.launchWhenResumed {\n        with(binding.includeMainLoaded.includeMainLoadedCardEdit.mainLoadedCardEditEdit){\n            onChanged().collect {\n                viewModel.onNumberChanged(it?.toString() ?: \"\")\n            }\n        }\n    }\n\n    private fun setupState() {\n        handleState(viewModel.state.value)\n        viewLifecycleOwner.lifecycleScope.launchWhenResumed {\n            viewModel.state.collect {\n                handleState(it)\n            }\n        }\n    }\n\n    private fun handleState(state: State) {\n        binding.includeMainLoading.root.isVisible = state is State.Loading\n        binding.includeMainLoaded.root.isVisible = state is State.Loaded\n        binding.includeMainError.root.isVisible = state is State.Error\n        when(state) {\n            is State.Loading -> setupWithLoading(state.loadType)\n            is State.Error -> setupWithError(state.errorType)\n            is State.Loaded -> setupWithLoaded(state.number)\n        }\n    }\n\n    private fun setupNumber() {\n        viewModel.number.value?.let {\n            handleNumber(it)\n        } ?: run {\n            viewLifecycleOwner.lifecycleScope.launchWhenResumed {\n                viewModel.number.filterNotNull().take(1).collect {\n                    handleNumber(it)\n                }\n            }\n        }\n    }\n\n    private fun handleNumber(number: String) = with(binding.includeMainLoaded.includeMainLoadedCardEdit) {\n        mainLoadedCardEditEdit.setText(number, TextView.BufferType.EDITABLE)\n    }\n\n    private fun setupWithLoading(loadType: LoadType) = with(binding.includeMainLoading) {\n        mainLoading.setText(loadType.contentRes)\n    }\n\n    private fun setupWithError(errorType: ErrorType) = with(binding.includeMainError) {\n        mainErrorContent.setText(errorType.messageRes)\n    }\n\n    private fun setupWithLoaded(number: String) = with(binding.includeMainLoaded) {\n        val formattedNumber = number.ifEmpty {\n            getString(R.string.main_loaded_card_edit_number_empty)\n        }\n        includeMainLoadedCardEdit.mainLoadedCardEditCurrent.text =\n            getString(R.string.main_loaded_card_edit_content, formattedNumber)\n    }\n\n}"
  },
  {
    "path": "app/src/main/java/com/kieronquinn/app/simnumbersetter/ui/screens/main/MainViewModel.kt",
    "name": "MainViewModel.kt",
    "language": "kotlin",
    "lines": 147,
    "bytes": 4543,
    "content": "package com.kieronquinn.app.simnumbersetter.ui.screens.main\n\nimport android.content.ActivityNotFoundException\nimport android.content.Context\nimport android.content.Intent\nimport android.net.Uri\nimport androidx.annotation.StringRes\nimport androidx.lifecycle.ViewModel\nimport androidx.lifecycle.viewModelScope\nimport com.kieronquinn.app.simnumbersetter.R\nimport com.kieronquinn.app.simnumbersetter.repositories.PermissionRepository\nimport com.kieronquinn.app.simnumbersetter.repositories.RootRepository\nimport com.kieronquinn.app.simnumbersetter.repositories.ServiceRepository\nimport kotlinx.coroutines.delay\nimport kotlinx.coroutines.flow.*\nimport kotlinx.coroutines.launch\nimport java.lang.Exception\n\nabstract class MainViewModel : ViewModel() {\n\n    abstract val state: StateFlow<State>\n    abstract val number: StateFlow<String?>\n    abstract fun onNumberChanged(newNumber: String)\n    abstract fun onSaveClicked()\n    abstract fun onMenuItemClicked(context: Context, id: Int)\n\n    sealed class State {\n        data class Loading(val loadType: LoadType) : State()\n        data class Loaded(internal val number: String) : State()\n        data class Error(val errorType: ErrorType) : State()\n    }\n\n    enum class ErrorType(@StringRes val messageRes: Int) {\n        NO_ROOT(R.string.error_no_root),\n        NO_PERMISSION(R.string.error_no_permission),\n        NO_XPOSED(R.string.error_no_xposed),\n        SAVE_FAILED(R.string.error_save_failed)\n    }\n\n    enum class LoadType(@StringRes val contentRes: Int) {\n        LOADING(R.string.loading_loading),\n        SAVING(R.string.loading_saving)\n    }\n\n}\n\nclass MainViewModelImpl(\n    private val rootRepository: RootRepository,\n    private val permissionRepository: PermissionRepository,\n    private val serviceRepository: ServiceRepository\n) : MainViewModel() {\n\n    companion object {\n        private const val URL_GITHUB = \"https://kieronquinn.co.uk/redirect/SNS/github\"\n        private const val URL_DONATE = \"https://kieronquinn.co.uk/redirect/SNS/donate\"\n    }\n\n    private val customNumber = MutableStateFlow<String?>(null)\n\n    override val state = MutableStateFlow<State>(State.Loading(LoadType.LOADING))\n    override val number = combine(customNumber, state) { n, s ->\n        when {\n            n != null -> n\n            s is State.Loaded -> s.number\n            else -> null\n        }\n    }.stateIn(viewModelScope, SharingStarted.Eagerly, null)\n\n    override fun onNumberChanged(newNumber: String) {\n        viewModelScope.launch {\n            customNumber.emit(newNumber)\n        }\n    }\n\n    override fun onSaveClicked() {\n        save(number.value ?: \"\")\n    }\n\n    override fun onMenuItemClicked(context: Context, id: Int) {\n        val url = when(id) {\n            R.id.menu_github -> URL_GITHUB\n            R.id.menu_donate -> URL_DONATE\n            else -> return\n        }\n        try {\n            context.startActivity(Intent(Intent.ACTION_VIEW).apply {\n                data = Uri.parse(url)\n            })\n        }catch (e: ActivityNotFoundException) {\n            //Nothing can be done\n        }\n    }\n\n    private fun load() = viewModelScope.launch {\n        state.emit(State.Loading(LoadType.LOADING))\n        if (!rootRepository.isRooted()) {\n            state.emit(State.Error(ErrorType.NO_ROOT))\n            return@launch\n        }\n        if (!permissionRepository.grantDumpPermission()) {\n            state.emit(State.Error(ErrorType.NO_PERMISSION))\n            return@launch\n        }\n        val number = try {\n            serviceRepository.runWithService {\n                it.line1Number\n            }\n        } catch (e: Exception) {\n            null\n        } ?: run {\n            state.emit(State.Error(ErrorType.NO_XPOSED))\n            return@launch\n        }\n        state.emit(State.Loaded(number))\n    }\n\n    private fun save(number: String) = viewModelScope.launch {\n        state.emit(State.Loading(LoadType.SAVING))\n        val result = try {\n            serviceRepository.runWithService {\n                it.setLine1Number(number, null)\n            }\n        } catch (e: Exception) {\n            null\n        } ?: run {\n            state.emit(State.Error(ErrorType.NO_XPOSED))\n            return@launch\n        }\n        customNumber.emit(null)\n        delay(1000L)\n        if (result) {\n            load()\n        } else {\n            state.emit(State.Error(ErrorType.SAVE_FAILED))\n        }\n    }\n\n    init {\n        load()\n    }\n\n    override fun onCleared() {\n        serviceRepository.unbindServiceIfNeeded()\n        super.onCleared()\n    }\n\n}"
  },
  {
    "path": "app/src/main/java/com/kieronquinn/app/simnumbersetter/utils/extensions/Extensions+Coroutines.kt",
    "name": "Extensions+Coroutines.kt",
    "language": "kotlin",
    "lines": 13,
    "bytes": 476,
    "content": "package com.kieronquinn.app.simnumbersetter.utils.extensions\n\nimport kotlinx.coroutines.suspendCancellableCoroutine\nimport kotlinx.coroutines.withTimeoutOrNull\nimport kotlin.coroutines.Continuation\n\nsuspend inline fun <T> suspendCoroutineWithTimeout(timeout: Long, crossinline block: (Continuation<T>) -> Unit ) : T? {\n    var finalValue : T? = null\n    withTimeoutOrNull(timeout) {\n        finalValue = suspendCancellableCoroutine(block = block)\n    }\n    return finalValue\n}"
  },
  {
    "path": "app/src/main/java/com/kieronquinn/app/simnumbersetter/utils/extensions/Extensions+EditText.kt",
    "name": "Extensions+EditText.kt",
    "language": "kotlin",
    "lines": 30,
    "bytes": 879,
    "content": "package com.kieronquinn.app.simnumbersetter.utils.extensions\n\nimport android.text.Editable\nimport android.text.TextWatcher\nimport android.widget.EditText\nimport kotlinx.coroutines.channels.awaitClose\nimport kotlinx.coroutines.flow.callbackFlow\nimport kotlinx.coroutines.flow.debounce\n\nprivate const val TYPE_DEBOUNCE = 250L\n\nfun EditText.onChanged() = callbackFlow {\n    val textWatcher = object: TextWatcher {\n        override fun beforeTextChanged(p0: CharSequence?, p1: Int, p2: Int, p3: Int) {\n            //No-op\n        }\n\n        override fun afterTextChanged(p0: Editable?) {\n            //No-op\n        }\n\n        override fun onTextChanged(value: CharSequence?, p1: Int, p2: Int, p3: Int) {\n            trySend(value)\n        }\n    }\n    addTextChangedListener(textWatcher)\n    awaitClose {\n        removeTextChangedListener(textWatcher)\n    }\n}.debounce(TYPE_DEBOUNCE)"
  },
  {
    "path": "app/src/main/java/com/kieronquinn/app/simnumbersetter/utils/extensions/Extensions+Intent.kt",
    "name": "Extensions+Intent.kt",
    "language": "kotlin",
    "lines": 24,
    "bytes": 767,
    "content": "package com.kieronquinn.app.simnumbersetter.utils.extensions\n\nimport android.app.PendingIntent\nimport android.content.Context\nimport android.content.Intent\nimport com.kieronquinn.app.simnumbersetter.BuildConfig\n\nprivate const val KEY_PENDING_INTENT = \"SECURITY_PENDING_INTENT\"\nprivate const val PENDING_INTENT_REQUEST_CODE = 1001\n\nfun Intent.applySecurity(context: Context) {\n    putExtra(\n        KEY_PENDING_INTENT, PendingIntent.getActivity(\n        context,\n        PENDING_INTENT_REQUEST_CODE,\n        Intent(),\n        PendingIntent.FLAG_IMMUTABLE\n    ))\n}\n\nfun Intent.checkSecurity(): Boolean {\n    val pendingIntent = getParcelableExtra<PendingIntent>(KEY_PENDING_INTENT) ?: return false\n    return pendingIntent.creatorPackage == BuildConfig.APPLICATION_ID\n}"
  },
  {
    "path": "app/src/main/java/com/kieronquinn/app/simnumbersetter/utils/extensions/Extensions+View.kt",
    "name": "Extensions+View.kt",
    "language": "kotlin",
    "lines": 23,
    "bytes": 626,
    "content": "package com.kieronquinn.app.simnumbersetter.utils.extensions\n\nimport android.view.View\nimport androidx.core.view.ViewCompat\nimport androidx.core.view.WindowInsetsCompat\nimport kotlinx.coroutines.channels.awaitClose\nimport kotlinx.coroutines.flow.callbackFlow\nimport kotlinx.coroutines.flow.debounce\n\nprivate const val CLICK_DEBOUNCE = 250L\n\nfun View.onClicked() = callbackFlow<View> {\n    setOnClickListener {\n        trySend(it)\n    }\n    awaitClose {\n        setOnClickListener(null)\n    }\n}.debounce(CLICK_DEBOUNCE)\n\nfun View.hideIme() {\n    ViewCompat.getWindowInsetsController(this)?.hide(WindowInsetsCompat.Type.ime())\n}"
  },
  {
    "path": "app/src/main/java/com/kieronquinn/app/simnumbersetter/Xposed.kt",
    "name": "Xposed.kt",
    "language": "kotlin",
    "lines": 40,
    "bytes": 1470,
    "content": "package com.kieronquinn.app.simnumbersetter\n\nimport android.content.Intent\nimport com.kieronquinn.app.simnumbersetter.service.PhoneNumberSetterService\nimport com.kieronquinn.app.simnumbersetter.utils.extensions.checkSecurity\nimport de.robv.android.xposed.IXposedHookLoadPackage\nimport de.robv.android.xposed.XC_MethodHook\nimport de.robv.android.xposed.XposedHelpers\nimport de.robv.android.xposed.callbacks.XC_LoadPackage\n\n/**\n *  Xposed hook to allow binding to TelephonyDebugService (an exported, but protected service in\n *  com.android.phone), returning [IPhoneNumberSetter]. This can then be accessed via the UI\n *  and used to query and set the number.\n */\nclass Xposed: IXposedHookLoadPackage {\n\n    override fun handleLoadPackage(lpparam: XC_LoadPackage.LoadPackageParam) {\n        if(lpparam.packageName != \"com.android.phone\") return\n        XposedHelpers.findAndHookMethod(\n            \"com.android.phone.TelephonyDebugService\",\n            lpparam.classLoader,\n            \"onBind\",\n            Intent::class.java,\n            object: XC_MethodHook() {\n                override fun beforeHookedMethod(param: MethodHookParam) {\n                    super.beforeHookedMethod(param)\n                    param.onBind(param.args[0] as Intent)\n                }\n            }\n        )\n    }\n\n    private fun XC_MethodHook.MethodHookParam.onBind(intent: Intent) {\n        if(intent.checkSecurity()){\n            result = PhoneNumberSetterService()\n        }\n    }\n\n}"
  },
  {
    "path": "app/src/main/res/drawable/ic_error.xml",
    "name": "ic_error.xml",
    "language": "xml",
    "lines": 10,
    "bytes": 535,
    "content": "<vector xmlns:android=\"http://schemas.android.com/apk/res/android\"\n    android:width=\"24dp\"\n    android:height=\"24dp\"\n    android:viewportWidth=\"24\"\n    android:viewportHeight=\"24\">\n  <path\n      android:pathData=\"M12,7c0.55,0 1,0.45 1,1v4c0,0.55 -0.45,1 -1,1s-1,-0.45 -1,-1L11,8c0,-0.55 0.45,-1 1,-1zM11.99,2C6.47,2 2,6.48 2,12s4.47,10 9.99,10C17.52,22 22,17.52 22,12S17.52,2 11.99,2zM12,20c-4.42,0 -8,-3.58 -8,-8s3.58,-8 8,-8 8,3.58 8,8 -3.58,8 -8,8zM13,17h-2v-2h2v2z\"\n      android:fillColor=\"?android:textColorPrimary\"/>\n</vector>\n"
  },
  {
    "path": "app/src/main/res/drawable/ic_launcher_background.xml",
    "name": "ic_launcher_background.xml",
    "language": "xml",
    "lines": 17,
    "bytes": 1083,
    "content": "<?xml version=\"1.0\" encoding=\"utf-8\"?>\n<vector xmlns:android=\"http://schemas.android.com/apk/res/android\"\n    android:width=\"24dp\"\n    android:height=\"24dp\"\n    android:viewportWidth=\"24\"\n    android:viewportHeight=\"24\">\n    <group\n        android:pivotX=\"12\"\n        android:pivotY=\"12\"\n        android:scaleX=\"0.5\"\n        android:scaleY=\"0.5\">\n        <path\n            android:fillColor=\"#000000\"\n            android:pathData=\"M19.99,4c0,-1.1 -0.89,-2 -1.99,-2h-7.17c-0.53,0 -1.04,0.21 -1.42,0.59L4.59,7.41C4.21,7.79 4,8.3 4,8.83L4,20c0,1.1 0.9,2 2,2h12.01c1.1,0 1.99,-0.9 1.99,-2l-0.01,-16zM8,19c-0.55,0 -1,-0.45 -1,-1s0.45,-1 1,-1 1,0.45 1,1 -0.45,1 -1,1zM16,19c-0.55,0 -1,-0.45 -1,-1s0.45,-1 1,-1 1,0.45 1,1 -0.45,1 -1,1zM8,15c-0.55,0 -1,-0.45 -1,-1v-2c0,-0.55 0.45,-1 1,-1s1,0.45 1,1v2c0,0.55 -0.45,1 -1,1zM12,19c-0.55,0 -1,-0.45 -1,-1v-2c0,-0.55 0.45,-1 1,-1s1,0.45 1,1v2c0,0.55 -0.45,1 -1,1zM12,13c-0.55,0 -1,-0.45 -1,-1s0.45,-1 1,-1 1,0.45 1,1 -0.45,1 -1,1zM16,15c-0.55,0 -1,-0.45 -1,-1v-2c0,-0.55 0.45,-1 1,-1s1,0.45 1,1v2c0,0.55 -0.45,1 -1,1z\" />\n    </group>\n</vector>\n"
  },
  {
    "path": "app/src/main/res/font/google_sans_text.xml",
    "name": "google_sans_text.xml",
    "language": "xml",
    "lines": 31,
    "bytes": 1066,
    "content": "<?xml version=\"1.0\" encoding=\"utf-8\"?>\n<font-family xmlns:android=\"http://schemas.android.com/apk/res/android\"\n    xmlns:app=\"http://schemas.android.com/apk/res-auto\">\n    <font\n        android:font=\"@font/google_sans_text_regular\"\n        app:fontWeight=\"400\"\n        android:fontWeight=\"400\" />\n    <font\n        android:font=\"@font/google_sans_text_italic\"\n        android:fontStyle=\"italic\"\n        app:fontWeight=\"400\"\n        android:fontWeight=\"400\" />\n    <font\n        android:font=\"@font/google_sans_text_medium\"\n        app:fontWeight=\"500\"\n        android:fontWeight=\"500\" />\n    <font\n        android:font=\"@font/google_sans_text_medium_italic\"\n        android:fontStyle=\"italic\"\n        app:fontWeight=\"500\"\n        android:fontWeight=\"500\" />\n    <font\n        android:font=\"@font/google_sans_text_bold\"\n        app:fontWeight=\"700\"\n        android:fontWeight=\"700\" />\n    <font\n        android:font=\"@font/google_sans_text_bold_italic\"\n        android:fontStyle=\"italic\"\n        app:fontWeight=\"700\"\n        android:fontWeight=\"700\" />\n</font-family>"
  },
  {
    "path": "app/src/main/res/layout/activity_main.xml",
    "name": "activity_main.xml",
    "language": "xml",
    "lines": 15,
    "bytes": 633,
    "content": "<?xml version=\"1.0\" encoding=\"utf-8\"?>\n<FrameLayout xmlns:android=\"http://schemas.android.com/apk/res/android\"\n    xmlns:app=\"http://schemas.android.com/apk/res-auto\"\n    xmlns:tools=\"http://schemas.android.com/tools\"\n    android:layout_width=\"match_parent\"\n    android:layout_height=\"match_parent\"\n    tools:context=\".ui.activities.MainActivity\">\n\n    <androidx.fragment.app.FragmentContainerView\n        android:id=\"@+id/fragment_main\"\n        android:name=\"com.kieronquinn.app.simnumbersetter.ui.screens.main.MainFragment\"\n        android:layout_width=\"match_parent\"\n        android:layout_height=\"match_parent\" />\n\n</FrameLayout>"
  },
  {
    "path": "app/src/main/res/layout/fragment_main.xml",
    "name": "fragment_main.xml",
    "language": "xml",
    "lines": 47,
    "bytes": 1785,
    "content": "<?xml version=\"1.0\" encoding=\"utf-8\"?>\n<androidx.coordinatorlayout.widget.CoordinatorLayout xmlns:android=\"http://schemas.android.com/apk/res/android\"\n    xmlns:app=\"http://schemas.android.com/apk/res-auto\"\n    android:layout_width=\"match_parent\"\n    android:layout_height=\"match_parent\">\n\n    <LinearLayout\n        android:layout_width=\"match_parent\"\n        android:layout_height=\"match_parent\"\n        android:orientation=\"vertical\">\n\n        <com.google.android.material.appbar.MaterialToolbar\n            android:id=\"@+id/main_toolbar\"\n            android:layout_width=\"match_parent\"\n            android:layout_height=\"wrap_content\"\n            android:minHeight=\"?android:actionBarSize\"\n            app:title=\"@string/app_name\"\n            app:titleCentered=\"true\"\n            app:titleTextAppearance=\"@style/TextAppearance.AppCompat.Large.SNS\" />\n\n        <FrameLayout\n            android:layout_width=\"match_parent\"\n            android:layout_height=\"match_parent\">\n\n            <include\n                android:id=\"@+id/include_main_loaded\"\n                layout=\"@layout/include_main_loaded\"\n                android:layout_width=\"match_parent\"\n                android:layout_height=\"match_parent\" />\n\n            <include\n                android:id=\"@+id/include_main_loading\"\n                layout=\"@layout/include_main_loading\"\n                android:layout_width=\"match_parent\"\n                android:layout_height=\"match_parent\" />\n\n            <include\n                android:id=\"@+id/include_main_error\"\n                layout=\"@layout/include_main_error\"\n                android:layout_width=\"match_parent\"\n                android:layout_height=\"match_parent\" />\n\n        </FrameLayout>\n\n    </LinearLayout>\n\n</androidx.coordinatorlayout.widget.CoordinatorLayout>"
  },
  {
    "path": "app/src/main/res/layout/include_main_error.xml",
    "name": "include_main_error.xml",
    "language": "xml",
    "lines": 43,
    "bytes": 1657,
    "content": "<?xml version=\"1.0\" encoding=\"utf-8\"?>\n<LinearLayout xmlns:android=\"http://schemas.android.com/apk/res/android\"\n    xmlns:app=\"http://schemas.android.com/apk/res-auto\"\n    xmlns:tools=\"http://schemas.android.com/tools\"\n    android:layout_width=\"match_parent\"\n    android:layout_height=\"match_parent\"\n    android:padding=\"@dimen/margin_16\"\n    android:gravity=\"center\"\n    android:orientation=\"vertical\">\n\n    <ImageView\n        android:layout_width=\"100dp\"\n        android:layout_height=\"100dp\"\n        android:src=\"@drawable/ic_error\" />\n\n    <TextView\n        android:id=\"@+id/main_error_title\"\n        android:layout_width=\"match_parent\"\n        android:layout_height=\"wrap_content\"\n        android:layout_marginTop=\"@dimen/margin_8\"\n        android:gravity=\"center\"\n        android:text=\"@string/main_error_title\"\n        android:textAppearance=\"@style/TextAppearance.AppCompat.Medium.SNS\"\n        android:textColor=\"?android:textColorPrimary\" />\n\n    <TextView\n        android:id=\"@+id/main_error_content\"\n        android:layout_width=\"match_parent\"\n        android:layout_height=\"wrap_content\"\n        android:layout_marginTop=\"@dimen/margin_8\"\n        android:gravity=\"center\"\n        android:textAppearance=\"@style/TextAppearance.AppCompat.Small.SNS\"\n        android:textColor=\"?android:textColorPrimary\"\n        tools:text=\"Error Content\" />\n\n    <com.google.android.material.button.MaterialButton\n        android:id=\"@+id/main_error_close\"\n        android:layout_width=\"wrap_content\"\n        android:layout_height=\"wrap_content\"\n        android:layout_marginTop=\"@dimen/margin_16\"\n        android:text=\"@string/main_error_close\"/>\n\n</LinearLayout>"
  },
  {
    "path": "app/src/main/res/layout/include_main_loaded_card_edit.xml",
    "name": "include_main_loaded_card_edit.xml",
    "language": "xml",
    "lines": 66,
    "bytes": 3063,
    "content": "<?xml version=\"1.0\" encoding=\"utf-8\"?>\n<com.google.android.material.card.MaterialCardView xmlns:android=\"http://schemas.android.com/apk/res/android\"\n    xmlns:app=\"http://schemas.android.com/apk/res-auto\"\n    android:layout_width=\"match_parent\"\n    android:layout_height=\"wrap_content\"\n    app:cardCornerRadius=\"@dimen/margin_16\"\n    style=\"@style/Widget.Material3.CardView.Filled\">\n\n    <LinearLayout\n        android:layout_width=\"match_parent\"\n        android:layout_height=\"wrap_content\"\n        android:orientation=\"vertical\"\n        android:padding=\"@dimen/margin_16\">\n\n        <TextView\n            android:layout_width=\"match_parent\"\n            android:layout_height=\"wrap_content\"\n            android:text=\"@string/main_loaded_card_edit_title\"\n            android:textAppearance=\"@style/TextAppearance.AppCompat.Large.SNS\"\n            android:textColor=\"?android:textColorPrimary\" />\n\n        <TextView\n            android:id=\"@+id/main_loaded_card_edit_current\"\n            android:layout_width=\"match_parent\"\n            android:layout_height=\"wrap_content\"\n            android:layout_marginTop=\"@dimen/margin_8\"\n            android:text=\"@string/main_loaded_card_edit_content\"\n            android:textAppearance=\"@style/TextAppearance.AppCompat.Small.SNS\"\n            android:textColor=\"?android:textColorPrimary\" />\n\n        <com.google.android.material.textfield.TextInputLayout\n            android:id=\"@+id/main_loaded_card_edit_input\"\n            android:layout_width=\"match_parent\"\n            android:layout_height=\"wrap_content\"\n            android:layout_marginTop=\"@dimen/margin_16\"\n            android:hint=\"@string/main_loaded_card_edit_input_hint\"\n            app:counterMaxLength=\"20\"\n            app:counterEnabled=\"true\"\n            app:counterTextAppearance=\"@style/TextAppearance.AppCompat.Small.SNS\"\n            app:boxCornerRadiusBottomEnd=\"@dimen/margin_16\"\n            app:boxCornerRadiusBottomStart=\"@dimen/margin_16\"\n            app:boxCornerRadiusTopEnd=\"@dimen/margin_16\"\n            app:boxCornerRadiusTopStart=\"@dimen/margin_16\">\n\n            <com.google.android.material.textfield.TextInputEditText\n                android:id=\"@+id/main_loaded_card_edit_edit\"\n                android:layout_width=\"match_parent\"\n                android:layout_height=\"wrap_content\"\n                android:fontFamily=\"@font/google_sans_text_medium\"\n                android:digits=\"0123456789+\"\n                android:maxLength=\"20\"\n                android:inputType=\"number|phone\" />\n\n        </com.google.android.material.textfield.TextInputLayout>\n\n        <com.google.android.material.button.MaterialButton\n            android:id=\"@+id/main_loaded_card_edit_input_save\"\n            style=\"@style/ThemeOverlay.Material3.Button.TextButton\"\n            android:layout_width=\"wrap_content\"\n            android:layout_height=\"wrap_content\"\n            android:layout_marginTop=\"@dimen/margin_16\"\n            android:text=\"@string/main_loaded_card_edit_input_save\" />\n\n    </LinearLayout>\n\n</com.google.android.material.card.MaterialCardView>"
  },
  {
    "path": "app/src/main/res/layout/include_main_loaded_card_info.xml",
    "name": "include_main_loaded_card_info.xml",
    "language": "xml",
    "lines": 32,
    "bytes": 1341,
    "content": "<?xml version=\"1.0\" encoding=\"utf-8\"?>\n<com.google.android.material.card.MaterialCardView xmlns:android=\"http://schemas.android.com/apk/res/android\"\n    xmlns:app=\"http://schemas.android.com/apk/res-auto\"\n    android:layout_width=\"match_parent\"\n    android:layout_height=\"wrap_content\"\n    app:cardCornerRadius=\"@dimen/margin_16\"\n    style=\"@style/Widget.Material3.CardView.Filled\">\n\n    <LinearLayout\n        android:layout_width=\"match_parent\"\n        android:layout_height=\"wrap_content\"\n        android:padding=\"@dimen/margin_16\"\n        android:orientation=\"vertical\">\n\n        <TextView\n            android:layout_width=\"match_parent\"\n            android:layout_height=\"wrap_content\"\n            android:text=\"@string/main_loaded_card_info_title\"\n            android:textAppearance=\"@style/TextAppearance.AppCompat.Large.SNS\"\n            android:textColor=\"?android:textColorPrimary\"/>\n\n        <TextView\n            android:layout_width=\"match_parent\"\n            android:layout_height=\"wrap_content\"\n            android:text=\"@string/main_loaded_card_info_content\"\n            android:layout_marginTop=\"@dimen/margin_8\"\n            android:textAppearance=\"@style/TextAppearance.AppCompat.Small.SNS\"\n            android:textColor=\"?android:textColorPrimary\"/>\n\n    </LinearLayout>\n\n</com.google.android.material.card.MaterialCardView>"
  },
  {
    "path": "app/src/main/res/layout/include_main_loaded.xml",
    "name": "include_main_loaded.xml",
    "language": "xml",
    "lines": 29,
    "bytes": 1064,
    "content": "<?xml version=\"1.0\" encoding=\"utf-8\"?>\n<androidx.core.widget.NestedScrollView xmlns:android=\"http://schemas.android.com/apk/res/android\"\n    android:layout_width=\"match_parent\"\n    android:layout_height=\"wrap_content\"\n    android:fillViewport=\"true\"\n    android:padding=\"@dimen/margin_16\"\n    android:clipToPadding=\"false\">\n\n    <LinearLayout\n        android:layout_width=\"match_parent\"\n        android:layout_height=\"match_parent\"\n        android:orientation=\"vertical\">\n\n        <include\n            android:id=\"@+id/include_main_loaded_card_edit\"\n            layout=\"@layout/include_main_loaded_card_edit\"\n            android:layout_width=\"match_parent\"\n            android:layout_height=\"wrap_content\" />\n\n        <include\n            android:id=\"@+id/include_main_loaded_card_info\"\n            layout=\"@layout/include_main_loaded_card_info\"\n            android:layout_width=\"match_parent\"\n            android:layout_height=\"wrap_content\"\n            android:layout_marginTop=\"@dimen/margin_16\" />\n\n    </LinearLayout>\n\n</androidx.core.widget.NestedScrollView>"
  },
  {
    "path": "app/src/main/res/layout/include_main_loading.xml",
    "name": "include_main_loading.xml",
    "language": "xml",
    "lines": 29,
    "bytes": 1128,
    "content": "<?xml version=\"1.0\" encoding=\"utf-8\"?>\n<LinearLayout xmlns:android=\"http://schemas.android.com/apk/res/android\"\n    xmlns:app=\"http://schemas.android.com/apk/res-auto\"\n    xmlns:tools=\"http://schemas.android.com/tools\"\n    android:layout_width=\"match_parent\"\n    android:layout_height=\"match_parent\"\n    android:gravity=\"center\"\n    android:orientation=\"vertical\"\n    android:padding=\"@dimen/margin_16\">\n\n    <com.google.android.material.progressindicator.LinearProgressIndicator\n        android:id=\"@+id/main_loading_progress\"\n        android:layout_width=\"200dp\"\n        android:layout_height=\"wrap_content\"\n        android:indeterminate=\"true\"\n        app:trackCornerRadius=\"4dp\"\n        app:trackThickness=\"8dp\" />\n\n    <TextView\n        android:id=\"@+id/main_loading\"\n        android:layout_width=\"match_parent\"\n        android:layout_height=\"wrap_content\"\n        android:layout_marginTop=\"@dimen/margin_16\"\n        android:gravity=\"center\"\n        android:textAppearance=\"@style/TextAppearance.AppCompat.Medium.SNS\"\n        android:textColor=\"?android:textColorPrimary\"\n        tools:text=\"Loading...\" />\n\n</LinearLayout>"
  },
  {
    "path": "app/src/main/res/menu/menu.xml",
    "name": "menu.xml",
    "language": "xml",
    "lines": 8,
    "bytes": 340,
    "content": "<?xml version=\"1.0\" encoding=\"utf-8\"?>\n<menu xmlns:app=\"http://schemas.android.com/apk/res-auto\"\n    xmlns:android=\"http://schemas.android.com/apk/res/android\">\n    <item android:title=\"@string/menu_github\"\n        android:id=\"@+id/menu_github\"/>\n    <item android:title=\"@string/menu_donate\"\n        android:id=\"@+id/menu_donate\"/>\n</menu>"
  },
  {
    "path": "app/src/main/res/mipmap/ic_launcher.xml",
    "name": "ic_launcher.xml",
    "language": "xml",
    "lines": 5,
    "bytes": 260,
    "content": "<?xml version=\"1.0\" encoding=\"utf-8\"?>\n<adaptive-icon xmlns:android=\"http://schemas.android.com/apk/res/android\">\n    <background android:drawable=\"@android:color/white\" />\n    <foreground android:drawable=\"@drawable/ic_launcher_background\" />\n</adaptive-icon>"
  },
  {
    "path": "app/src/main/res/values-night/bools.xml",
    "name": "bools.xml",
    "language": "xml",
    "lines": 4,
    "bytes": 110,
    "content": "<?xml version=\"1.0\" encoding=\"utf-8\"?>\n<resources>\n    <bool name=\"light_status_nav\">false</bool>\n</resources>"
  },
  {
    "path": "app/src/main/res/values-zh-rCN/strings.xml",
    "name": "strings.xml",
    "language": "xml",
    "lines": 22,
    "bytes": 2022,
    "content": "<?xml version=\"1.0\" encoding=\"utf-8\"?>\n<resources>\n    <string name=\"main_error_title\">错误</string>\n    <string name=\"main_error_close\">关闭</string>\n    <string name=\"main_loaded_card_info_title\">关于</string>\n    <string name=\"main_loaded_card_info_content\">SIM Number Setter 将号码写至 SIM 卡的\\\"用户号码\\\"寄存器区域.这是 Android 在整个系统读取和使用的号码,包括设置与信息.同时这也将提供给有足够权限的应用使用.\\n\\n<b>更改 SIM 号码是半永久的: 更改将在重启,卸载 app,甚至把 SIM 换到别的设备时存活,但可以在任何时间使用该app再次更改.</b>\\n\\nSIM Number Setter 并不会:\\n- 更改你的实际手机号,无论你输入了什么.\\n- 解锁一个被网络封锁的 SIM.\\n- 给你免费的数据和通话.\\n- 更改你的 IMEI.\\n\\n<b>SIM Number Setter 使用 Android 内置的方式向 SIM 写入数据.该 app 或开发人员均不对过程产生的问题负责,包括对 SIM 的损坏或网络问题.</b></string>\n    <string name=\"main_loaded_card_edit_title\">编辑</string>\n    <string name=\"main_loaded_card_edit_content\">当前号码: %1s</string>\n    <string name=\"main_loaded_card_edit_number_empty\">未知</string>\n    <string name=\"main_loaded_card_edit_input_hint\">输入号码</string>\n    <string name=\"main_loaded_card_edit_input_save\">保存</string>\n\n    <string name=\"loading_loading\">正在加载</string>\n    <string name=\"loading_saving\">正在保存</string>\n\n    <string name=\"error_no_root\">设备未 Root 或权限被拒绝,该app需要 Root 以工作</string>\n    <string name=\"error_no_permission\">使用 Root 获取权限失败,请重启app重试</string>\n    <string name=\"error_no_xposed\">无法连接到 Xposed 服务或 SIM 卡不存在,请确保模块已启用且已重启</string>\n    <string name=\"error_save_failed\">保存号码失败,你的设备可能不支持该功能</string>\n    <string name=\"menu_github\">Github</string>\n    <string name=\"menu_donate\">打赏</string>\n</resources>"
  },
  {
    "path": "app/src/main/res/values/arrays.xml",
    "name": "arrays.xml",
    "language": "xml",
    "lines": 6,
    "bytes": 154,
    "content": "<?xml version=\"1.0\" encoding=\"utf-8\"?>\n<resources>\n    <string-array name=\"scope\">\n        <item>com.android.phone</item>\n    </string-array>\n</resources>"
  },
  {
    "path": "app/src/main/res/values/bools.xml",
    "name": "bools.xml",
    "language": "xml",
    "lines": 4,
    "bytes": 109,
    "content": "<?xml version=\"1.0\" encoding=\"utf-8\"?>\n<resources>\n    <bool name=\"light_status_nav\">true</bool>\n</resources>"
  },
  {
    "path": "app/src/main/res/values/colors.xml",
    "name": "colors.xml",
    "language": "xml",
    "lines": 6,
    "bytes": 193,
    "content": "<?xml version=\"1.0\" encoding=\"utf-8\"?>\n<resources>\n    <color name=\"primary\">#2196F3</color>\n    <color name=\"primary_dark\">#1976D2</color>\n    <color name=\"accent\">#03A9F4</color>\n</resources>"
  },
  {
    "path": "app/src/main/res/values/dimens.xml",
    "name": "dimens.xml",
    "language": "xml",
    "lines": 5,
    "bytes": 143,
    "content": "<?xml version=\"1.0\" encoding=\"utf-8\"?>\n<resources>\n    <dimen name=\"margin_8\">8dp</dimen>\n    <dimen name=\"margin_16\">16dp</dimen>\n</resources>"
  },
  {
    "path": "app/src/main/res/values/strings.xml",
    "name": "strings.xml",
    "language": "xml",
    "lines": 23,
    "bytes": 2416,
    "content": "<resources>\n    <string name=\"app_name\" translatable=\"false\">SIM Number Setter</string>\n    <string name=\"xposed_desc\" translatable=\"false\">Hooks to enable setting the SIM phone number</string>\n    <string name=\"main_error_title\">Error</string>\n    <string name=\"main_error_close\">Close</string>\n    <string name=\"main_loaded_card_info_title\">About</string>\n    <string name=\"main_loaded_card_info_content\">SIM Number Setter writes a given phone number to your SIM card\\'s \\\"subscriber number\\\" memory. This is the number Android reads and uses in a few places throughout the system, including Settings and Messages. It is also provided to some third party apps, if they have sufficient permissions.\\n\\n<b>Changing the SIM number is semi-permanent: the number change will survive reboots, uninstalling this app, even switching the SIM to a different device, but can be changed again at any time using this app.</b>\\n\\nSIM Number Setter does NOT:\\n- Change your actual phone number, no matter what you enter.\\n- Unblock a network blocked SIM.\\n- Give you free data or calls.\\n- Change your IMEI.\\n\\n<b>SIM Number Setter uses the built-in Android methods to write data to the SIM. The app nor the developer are not responsible for issues with the process, including any damage to the SIM or network issues.</b></string>\n    <string name=\"main_loaded_card_edit_title\">Edit</string>\n    <string name=\"main_loaded_card_edit_content\">Current Number: %1s</string>\n    <string name=\"main_loaded_card_edit_number_empty\">Unknown</string>\n    <string name=\"main_loaded_card_edit_input_hint\">Enter Number</string>\n    <string name=\"main_loaded_card_edit_input_save\">Save</string>\n\n    <string name=\"loading_loading\">Loading…</string>\n    <string name=\"loading_saving\">Saving…</string>\n\n    <string name=\"error_no_root\">Your device is not rooted, or root was denied. Root is required for this app to work.</string>\n    <string name=\"error_no_permission\">Failed to grant permissions using root, please restart the app and try again.</string>\n    <string name=\"error_no_xposed\">Failed to connect to the Xposed service or SIM not present, make sure the module is enabled and you have rebooted.</string>\n    <string name=\"error_save_failed\">Failed to save number, your device does not support this feature, sorry.</string>\n    <string name=\"menu_github\">GitHub</string>\n    <string name=\"menu_donate\">Donate</string>\n</resources>"
  },
  {
    "path": "app/src/main/res/values/styles.xml",
    "name": "styles.xml",
    "language": "xml",
    "lines": 12,
    "bytes": 610,
    "content": "<?xml version=\"1.0\" encoding=\"utf-8\"?>\n<resources>\n    <style name=\"TextAppearance.AppCompat.Large.SNS\" parent=\"TextAppearance.AppCompat.Large\">\n        <item name=\"android:fontFamily\">@font/google_sans_text_medium</item>\n    </style>\n    <style name=\"TextAppearance.AppCompat.Medium.SNS\" parent=\"TextAppearance.AppCompat.Medium\">\n        <item name=\"android:fontFamily\">@font/google_sans_text_medium</item>\n    </style>\n    <style name=\"TextAppearance.AppCompat.Small.SNS\" parent=\"TextAppearance.AppCompat.Small\">\n        <item name=\"android:fontFamily\">@font/google_sans_text</item>\n    </style>\n</resources>"
  },
  {
    "path": "app/src/main/res/values/themes.xml",
    "name": "themes.xml",
    "language": "xml",
    "lines": 11,
    "bytes": 649,
    "content": "<resources>\n    <style name=\"Theme.PhoneNumberSetter\" parent=\"Theme.Material3.DayNight.NoActionBar\">\n        <item name=\"android:colorPrimary\">@color/primary</item>\n        <item name=\"android:colorPrimaryDark\">@color/primary_dark</item>\n        <item name=\"android:colorAccent\">@color/accent</item>\n        <item name=\"android:statusBarColor\">@android:color/transparent</item>\n        <item name=\"android:navigationBarColor\">@android:color/transparent</item>\n        <item name=\"android:windowLightStatusBar\">@bool/light_status_nav</item>\n        <item name=\"android:windowLightNavigationBar\">@bool/light_status_nav</item>\n    </style>\n</resources>"
  },
  {
    "path": "app/src/main/res/xml/locales_config.xml",
    "name": "locales_config.xml",
    "language": "xml",
    "lines": 5,
    "bytes": 242,
    "content": "<?xml version=\"1.0\" encoding=\"utf-8\"?>\n<locale-config xmlns:android=\"http://schemas.android.com/apk/res/android\">\n   <locale android:name=\"en\"/> <!-- English -->\n   <locale android:name=\"zh-CN\"/> <!-- Chinese (Simplified) -->\n</locale-config>"
  },
  {
    "path": "build.gradle",
    "name": "build.gradle",
    "language": "gradle",
    "lines": 10,
    "bytes": 358,
    "content": "// Top-level build file where you can add configuration options common to all sub-projects/modules.\nplugins {\n    id 'com.android.application' version '7.1.1' apply false\n    id 'com.android.library' version '7.1.1' apply false\n    id 'org.jetbrains.kotlin.android' version '1.6.10' apply false\n}\n\ntask clean(type: Delete) {\n    delete rootProject.buildDir\n}"
  },
  {
    "path": "gradle.properties",
    "name": "gradle.properties",
    "language": "properties",
    "lines": 23,
    "bytes": 1358,
    "content": "# Project-wide Gradle settings.\n# IDE (e.g. Android Studio) users:\n# Gradle settings configured through the IDE *will override*\n# any settings specified in this file.\n# For more details on how to configure your build environment visit\n# http://www.gradle.org/docs/current/userguide/build_environment.html\n# Specifies the JVM arguments used for the daemon process.\n# The setting is particularly useful for tweaking memory settings.\norg.gradle.jvmargs=-Xmx2048m -Dfile.encoding=UTF-8\n# When configured, Gradle will run in incubating parallel mode.\n# This option should only be used with decoupled projects. More details, visit\n# http://www.gradle.org/docs/current/userguide/multi_project_builds.html#sec:decoupled_projects\n# org.gradle.parallel=true\n# AndroidX package structure to make it clearer which packages are bundled with the\n# Android operating system, and which are packaged with your app\"s APK\n# https://developer.android.com/topic/libraries/support-library/androidx-rn\nandroid.useAndroidX=true\n# Kotlin code style for this project: \"official\" or \"obsolete\":\nkotlin.code.style=official\n# Enables namespacing of each library's R class so that its R class includes only the\n# resources declared in the library itself and none from the library's dependencies,\n# thereby reducing the size of the R class for that library\nandroid.nonTransitiveRClass=true"
  },
  {
    "path": "README.md",
    "name": "README.md",
    "language": "markdown",
    "lines": 40,
    "bytes": 1742,
    "content": "# SIM Number Setter\n\nSIM Number Setter is a small Xposed module that invokes normally unused Android System code to set \nthe \"subscriber number\" on the device's SIM card. This is the number displayed in the system \nsettings, and used in apps such as Google Messages, as well as being available to third party apps \nwith sufficient permissions.\n\nThe number is not always set by carriers (leaving \"Unknown\"), or can be lost or invalid after \nporting a number to a different SIM. \n\nThis small app allows you to fix it, permanently, using a rooted device with Xposed.\n\n**If you don't have a rooted device, or don't want to root your main device, you may wish to \nconsider rooting an old device, and temporarily putting your SIM into that device, using this app,\nand then putting it back in your main device - the fixed number will travel with it**\n\n### Important Notice\n\nChanging the SIM number is semi-permanent: the number change will survive reboots, uninstalling this\napp, even switching the SIM to a different device, but can be changed again at any time using this \napp. \n\nSIM Number Setter does NOT:\n- Change your actual phone number, no matter what you enter. You must contact your carrier if you wish to port your number or switch network.\n- Unblock a network blocked SIM.\n- Give you free data or calls.\n- Change your IMEI.\n  \nSIM Number Setter uses the built-in Android methods to write data to the SIM. \nThe app nor the developer are not responsible for issues with the process, including any damage to \nthe SIM or network issues.\n\n### Screenshots\n\n[![Screenshots](https://i.imgur.com/UNKADmrl.png)](https://i.imgur.com/UNKADmr.png)\n\n### Download\n\n[Download from releases page](https://github.com/KieronQuinn/SIMNumberSetter/releases)\n"
  },
  {
    "path": "settings.gradle",
    "name": "settings.gradle",
    "language": "gradle",
    "lines": 20,
    "bytes": 418,
    "content": "pluginManagement {\n    repositories {\n        gradlePluginPortal()\n        google()\n        mavenCentral()\n    }\n}\ndependencyResolutionManagement {\n    repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)\n    repositories {\n        google()\n        mavenCentral()\n        maven { url 'https://jitpack.io' }\n        jcenter()\n    }\n}\nrootProject.name = \"SIM Number Setter\"\ninclude ':app'\ninclude ':systemstubs'\n"
  },
  {
    "path": "systemstubs/build.gradle",
    "name": "build.gradle",
    "language": "gradle",
    "lines": 33,
    "bytes": 692,
    "content": "plugins {\n    id 'com.android.library'\n    id 'org.jetbrains.kotlin.android'\n}\n\nandroid {\n    compileSdk 32\n\n    defaultConfig {\n        minSdk 31\n        targetSdk 32\n\n        testInstrumentationRunner \"androidx.test.runner.AndroidJUnitRunner\"\n        consumerProguardFiles \"consumer-rules.pro\"\n    }\n\n    buildTypes {\n        release {\n            minifyEnabled false\n            proguardFiles getDefaultProguardFile('proguard-android-optimize.txt'), 'proguard-rules.pro'\n        }\n    }\n    compileOptions {\n        sourceCompatibility JavaVersion.VERSION_1_8\n        targetCompatibility JavaVersion.VERSION_1_8\n    }\n    kotlinOptions {\n        jvmTarget = '1.8'\n    }\n}\n\ndependencies {\n}"
  },
  {
    "path": "systemstubs/consumer-rules.pro",
    "name": "consumer-rules.pro",
    "language": "text",
    "lines": 1,
    "bytes": 0,
    "content": ""
  },
  {
    "path": "systemstubs/proguard-rules.pro",
    "name": "proguard-rules.pro",
    "language": "text",
    "lines": 21,
    "bytes": 750,
    "content": "# Add project specific ProGuard rules here.\n# You can control the set of applied configuration files using the\n# proguardFiles setting in build.gradle.\n#\n# For more details, see\n#   http://developer.android.com/guide/developing/tools/proguard.html\n\n# If your project uses WebView with JS, uncomment the following\n# and specify the fully qualified class name to the JavaScript interface\n# class:\n#-keepclassmembers class fqcn.of.javascript.interface.for.webview {\n#   public *;\n#}\n\n# Uncomment this to preserve the line number information for\n# debugging stack traces.\n#-keepattributes SourceFile,LineNumberTable\n\n# If you keep the line number information, uncomment this to\n# hide the original source file name.\n#-renamesourcefileattribute SourceFile"
  },
  {
    "path": "systemstubs/src/main/AndroidManifest.xml",
    "name": "AndroidManifest.xml",
    "language": "xml",
    "lines": 5,
    "bytes": 167,
    "content": "<?xml version=\"1.0\" encoding=\"utf-8\"?>\n<manifest xmlns:android=\"http://schemas.android.com/apk/res/android\"\n    package=\"com.kieronquinn.app.systemstubs\">\n\n</manifest>"
  },
  {
    "path": "systemstubs/src/main/java/com/android/internal/telephony/Phone.java",
    "name": "Phone.java",
    "language": "java",
    "lines": 23,
    "bytes": 489,
    "content": "package com.android.internal.telephony;\n\nimport android.os.Message;\n\npublic class Phone implements PhoneInternalInterface {\n\n    @Override\n    public String getLine1AlphaTag() {\n        throw new RuntimeException(\"Stub!\");\n    }\n\n    @Override\n    public boolean setLine1Number(String alphaTag, String number, Message onComplete) {\n        throw new RuntimeException(\"Stub!\");\n    }\n\n    @Override\n    public String getLine1Number() {\n        throw new RuntimeException(\"Stub!\");\n    }\n\n}\n"
  },
  {
    "path": "systemstubs/src/main/java/com/android/internal/telephony/PhoneFactory.java",
    "name": "PhoneFactory.java",
    "language": "java",
    "lines": 10,
    "bytes": 168,
    "content": "package com.android.internal.telephony;\n\npublic class PhoneFactory {\n\n    public static Phone getDefaultPhone() {\n        throw new RuntimeException(\"Stub!\");\n    }\n\n}\n"
  },
  {
    "path": "systemstubs/src/main/java/com/android/internal/telephony/PhoneInternalInterface.java",
    "name": "PhoneInternalInterface.java",
    "language": "java",
    "lines": 37,
    "bytes": 1222,
    "content": "package com.android.internal.telephony;\n\nimport android.os.Message;\n\npublic interface PhoneInternalInterface {\n\n    /**\n     * Returns the alpha tag associated with the msisdn number.\n     * If there is no alpha tag associated or the record is not yet available,\n     * returns a default localized string. <p>\n     */\n    String getLine1AlphaTag();\n\n    /**\n     * Sets the MSISDN phone number in the SIM card.\n     *\n     * @param alphaTag the alpha tag associated with the MSISDN phone number\n     *        (see getMsisdnAlphaTag)\n     * @param number the new MSISDN phone number to be set on the SIM.\n     * @param onComplete a callback message when the action is completed.\n     *\n     * @return true if req is sent, false otherwise. If req is not sent there will be no response,\n     * that is, onComplete will never be sent.\n     */\n    boolean setLine1Number(String alphaTag, String number, Message onComplete);\n\n    /**\n     * Get the line 1 phone number (MSISDN). For CDMA phones, the MDN is returned\n     * and {#getMsisdn()} will return the MSISDN on CDMA/LTE phones.<p>\n     *\n     * @return phone number. May return null if not\n     * available or the SIM is not ready\n     */\n    String getLine1Number();\n\n}\n"
  }
];
