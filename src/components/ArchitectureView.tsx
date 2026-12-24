import { ArrowRight, Code2, ShieldAlert } from "lucide-react";
import {
  ARCHITECTURE_STAGES,
  CODE_FINDINGS,
  DEPENDENCIES,
} from "../data/analysisData";
import { REPO_META } from "../data/repoFiles";

interface ArchitectureViewProps {
  onOpenFile: (path: string) => void;
}

export default function ArchitectureView({ onOpenFile }: ArchitectureViewProps) {
  return (
    <div className="space-y-10">
      {/* Intro summary */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-8 border-b border-slate-200">
        <div>
          <p className="text-xs font-medium text-slate-500">Purpose</p>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-800">
            Invokes Android&apos;s normally restricted <code className="text-xs bg-slate-100 px-1 py-0.5 rounded">Phone.setLine1Number()</code> API to write the MSISDN subscriber number onto a SIM card so Settings, Messages, and permitted apps read it correctly.
          </p>
        </div>
        <div>
          <p className="text-xs font-medium text-slate-500">How It Bypasses Restrictions</p>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-800">
            Hooks <code className="text-xs bg-slate-100 px-1 py-0.5 rounded">TelephonyDebugService.onBind()</code> inside <code className="text-xs bg-slate-100 px-1 py-0.5 rounded">{REPO_META.xposedScope}</code> via Xposed, grants <code className="text-xs bg-slate-100 px-1 py-0.5 rounded">DUMP</code> permission with root, and gates binding with an immutable <code className="text-xs bg-slate-100 px-1 py-0.5 rounded">PendingIntent</code>.
          </p>
        </div>
        <div>
          <p className="text-xs font-medium text-slate-500">Project Footprint</p>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-800">
            {REPO_META.fileCount} source files across two Gradle modules (<code className="text-xs bg-slate-100 px-1 py-0.5 rounded">:app</code> and <code className="text-xs bg-slate-100 px-1 py-0.5 rounded">:systemstubs</code>), app v{REPO_META.versionName} (code {REPO_META.versionCode}), minSdk {REPO_META.minSdk}, targetSdk {REPO_META.targetSdk}, compileSdk {REPO_META.compileSdk}.
          </p>
        </div>
      </section>

      {/* 5-Stage Pipeline */}
      <section>
        <div className="mb-5">
          <h2 className="text-lg font-semibold text-slate-900">
            Execution &amp; IPC Pipeline
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            How a user tap moves from the app UI through root shell setup and into the system phone process. Select any step to open its source file.
          </p>
        </div>

        <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl bg-white overflow-hidden">
          {ARCHITECTURE_STAGES.map((stage) => (
            <div
              key={stage.id}
              className="p-5 sm:p-6 flex flex-col lg:flex-row lg:items-start gap-4 lg:gap-8 hover:bg-slate-50/70 transition-colors"
            >
              <div className="lg:w-56 shrink-0">
                <div className="text-xs text-slate-500 font-medium">
                  <span>{stage.order}</span>
                  <span aria-hidden="true" className="mx-1.5">·</span>
                  <span>{stage.process}</span>
                </div>
                <h3 className="mt-1 text-base font-semibold text-slate-900">
                  {stage.title}
                </h3>
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-sm text-slate-800 leading-relaxed">
                  {stage.summary}
                </p>
                <p className="mt-1.5 text-xs text-slate-500 leading-relaxed">
                  {stage.detail}
                </p>
                <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-slate-600">
                  {stage.keySymbols.map((sym, idx) => (
                    <span key={sym}>
                      {idx > 0 && <span className="text-slate-300 mr-3">·</span>}
                      {sym}
                    </span>
                  ))}
                </div>
              </div>

              <div className="shrink-0">
                <button
                  type="button"
                  onClick={() => onOpenFile(stage.file)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 hover:text-slate-900 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <Code2 className="w-3.5 h-3.5" />
                  Open file
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Code Review Findings */}
      <section>
        <div className="mb-5 flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-slate-700" />
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Code Audit Findings
            </h2>
            <p className="text-sm text-slate-600">
              Real edge cases, bugs, and build caveats spotted while reading the imported source.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CODE_FINDINGS.map((finding) => (
            <div
              key={finding.id}
              className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span
                    className={`font-semibold ${
                      finding.severity === "Bug"
                        ? "text-rose-700"
                        : finding.severity === "Compatibility"
                        ? "text-amber-700"
                        : "text-slate-700"
                    }`}
                  >
                    {finding.severity}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono">{finding.lines}</span>
                </div>
                <h3 className="mt-1.5 text-sm font-semibold text-slate-900">
                  {finding.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {finding.explanation}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => onOpenFile(finding.file)}
                  className="text-xs font-mono text-sky-700 hover:underline text-left break-all cursor-pointer"
                >
                  {finding.file}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Dependencies Table */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-slate-900">
            Gradle Dependencies
          </h2>
          <p className="text-sm text-slate-600">
            Declared in <button onClick={() => onOpenFile("app/build.gradle")} className="underline decoration-slate-300 hover:decoration-slate-900 text-slate-800 cursor-pointer">app/build.gradle</button>.
          </p>
        </div>

        <div className="overflow-x-auto bg-white border border-slate-200 rounded-xl">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs text-slate-500 bg-slate-50/70">
                <th className="py-3 px-4 font-medium">Artifact</th>
                <th className="py-3 px-4 font-medium">Scope</th>
                <th className="py-3 px-4 font-medium">Role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {DEPENDENCIES.map((dep) => (
                <tr key={dep.coordinate} className="align-top">
                  <td className="py-3 px-4 font-mono text-xs text-slate-900 whitespace-nowrap">
                    {dep.coordinate}
                  </td>
                  <td className="py-3 px-4 font-mono text-xs text-slate-500 whitespace-nowrap">
                    {dep.scope}
                  </td>
                  <td className="py-3 px-4 text-xs text-slate-600">
                    {dep.purpose}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
