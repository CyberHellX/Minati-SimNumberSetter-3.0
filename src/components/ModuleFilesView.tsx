import { useState } from "react";
import { Check, Copy, Download, FileCode } from "lucide-react";
import { MODULE_FILES, MODULE_META } from "../data/moduleFiles";

interface ModuleFilesViewProps {
  selectedPath: string;
  onSelectPath: (path: string) => void;
}

export default function ModuleFilesView({
  selectedPath,
  onSelectPath,
}: ModuleFilesViewProps) {
  const [copied, setCopied] = useState(false);

  const activeFile =
    MODULE_FILES.find((f) => f.path === selectedPath) ?? MODULE_FILES[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeFile.content);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Packaged Module Contents
          </h2>
          <p className="text-xs text-slate-500">
            Exact files and POSIX permissions inside <code className="text-slate-700">{MODULE_META.zipFile}</code>
          </p>
        </div>
        <a
          href={MODULE_META.zipUrl}
          download={MODULE_META.zipFile}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0284c7] text-white text-xs font-semibold hover:bg-[#0369a1] transition-colors self-start"
        >
          <Download className="w-3.5 h-3.5" />
          Download Zip ({(MODULE_META.zipSize / 1024).toFixed(1)} KB)
        </a>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="p-2 space-y-0.5">
            {MODULE_FILES.map((file) => {
              const isActive = file.path === activeFile.path;
              return (
                <button
                  key={file.path}
                  type="button"
                  onClick={() => onSelectPath(file.path)}
                  className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-left text-xs transition-colors cursor-pointer ${
                    isActive
                      ? "bg-sky-50 text-sky-900 font-medium"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <FileCode
                      className={`w-3.5 h-3.5 shrink-0 ${
                        isActive ? "text-sky-600" : "text-slate-400"
                      }`}
                    />
                    <span className="truncate font-mono">{file.path}</span>
                  </span>
                  <span className="text-[10px] font-mono text-slate-400 shrink-0">
                    {file.mode}
                  </span>
                </button>
              );
            })}
          </div>
        </aside>

        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col max-h-[680px]">
          <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between gap-4 bg-slate-50/70">
            <div className="min-w-0">
              <p className="font-mono text-xs font-medium text-slate-900 truncate">
                {activeFile.path}
              </p>
              <p className="text-[11px] text-slate-500 mt-0.5">
                chmod {activeFile.mode} · {activeFile.lines} lines · {activeFile.bytes.toLocaleString()} bytes
              </p>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors shrink-0 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copy
                </>
              )}
            </button>
          </div>

          <div className="flex-1 overflow-auto bg-[#FCFDFF]">
            <pre className="py-4 text-[12px] leading-[1.6] font-mono text-slate-800">
              <code>
                {activeFile.content.split("\n").map((line, i) => (
                  <div key={i} className="flex hover:bg-sky-50/40 px-4 min-w-max">
                    <span className="w-9 pr-4 text-right text-slate-400 select-none shrink-0 tabular-nums">
                      {i + 1}
                    </span>
                    <span className="whitespace-pre">{line}</span>
                  </div>
                ))}
              </code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
