import { ExternalLink, Terminal } from "lucide-react";
import { REPO_META } from "../data/repoFiles";

export default function BuildGuide() {
  return (
    <div className="max-w-3xl space-y-8">
      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <h2 className="text-lg font-semibold text-slate-900">
          Why This Runs as an Explorer &amp; Preview Here
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-700">
          <code className="text-xs bg-slate-100 px-1 py-0.5 rounded">{REPO_META.owner}/{REPO_META.name}</code> is a native Android Xposed module written in Kotlin, Java, AIDL, and XML Views. Because it hooks <code className="text-xs bg-slate-100 px-1 py-0.5 rounded">com.android.phone</code> using <code className="text-xs bg-slate-100 px-1 py-0.5 rounded">de.robv.android.xposed:api:82</code> and executes root commands via <code className="text-xs bg-slate-100 px-1 py-0.5 rounded">libsu</code>, it cannot run directly inside a web browser or unrooted environment. All 52 text source files from commit <code className="text-xs bg-slate-100 px-1 py-0.5 rounded">{REPO_META.commit}</code> have been imported into the Source Explorer alongside a faithful preview of the Android UI.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-base font-semibold text-slate-900">
          Requirements to Run the Real Android App
        </h3>
        <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl bg-white">
          <div className="p-4 flex flex-col sm:flex-row sm:justify-between gap-1 text-sm">
            <span className="font-medium text-slate-900">Android Version</span>
            <span className="text-slate-600">Android 8.0+ (minSdk {REPO_META.minSdk}, targetSdk {REPO_META.targetSdk})</span>
          </div>
          <div className="p-4 flex flex-col sm:flex-row sm:justify-between gap-1 text-sm">
            <span className="font-medium text-slate-900">Root Access</span>
            <span className="text-slate-600">Required (Magisk / KernelSU) to grant <code className="text-xs bg-slate-100 px-1 py-0.5 rounded">android.permission.DUMP</code></span>
          </div>
          <div className="p-4 flex flex-col sm:flex-row sm:justify-between gap-1 text-sm">
            <span className="font-medium text-slate-900">Xposed Framework</span>
            <span className="text-slate-600">API {REPO_META.xposedMinVersion}+ (e.g. LSPosed), scoped to <code className="text-xs bg-slate-100 px-1 py-0.5 rounded">{REPO_META.xposedScope}</code></span>
          </div>
          <div className="p-4 flex flex-col sm:flex-row sm:justify-between gap-1 text-sm">
            <span className="font-medium text-slate-900">License</span>
            <span className="text-slate-600">{REPO_META.license}</span>
          </div>
        </div>
      </section>

      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex items-center gap-2 mb-3">
          <Terminal className="w-4 h-4 text-slate-500" />
          <h3 className="text-base font-semibold text-slate-900">
            Build the APK Locally
          </h3>
        </div>
        <pre className="p-4 rounded-lg bg-slate-900 text-slate-100 text-xs font-mono leading-relaxed overflow-x-auto">
{`git clone https://github.com/KieronQuinn/SIMNumberSetter.git
cd SIMNumberSetter
./gradlew assembleDebug`}
        </pre>
        <p className="mt-3 text-xs text-slate-600 leading-relaxed">
          Note: The repository targets AGP 7.1.1, Kotlin 1.6.10, and Gradle 7.2 with <code className="bg-slate-100 px-1 py-0.5 rounded">jcenter()</code> listed in <code className="bg-slate-100 px-1 py-0.5 rounded">settings.gradle</code>. Use JDK 11 (or upgrade Gradle/AGP and remove <code className="bg-slate-100 px-1 py-0.5 rounded">jcenter()</code>) when building with newer Android Studio versions.
        </p>

        <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap gap-4 text-sm">
          <a
            href={REPO_META.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sky-700 font-medium hover:underline"
          >
            GitHub Repository
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <a
            href={`${REPO_META.url}/releases`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sky-700 font-medium hover:underline"
          >
            Prebuilt Releases
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>
    </div>
  );
}
