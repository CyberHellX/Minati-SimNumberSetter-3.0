import { useMemo, useState } from "react";
import { Check, Copy, FileCode, Folder, Search } from "lucide-react";
import { REPO_FILES, RepoFile } from "../data/repoFiles";

interface CodeExplorerProps {
  selectedPath: string;
  onSelectPath: (path: string) => void;
}

const LANGUAGE_FILTERS = [
  { id: "all", label: "All" },
  { id: "kotlin", label: "Kotlin" },
  { id: "java", label: "Java" },
  { id: "aidl", label: "AIDL" },
  { id: "xml", label: "XML" },
  { id: "gradle", label: "Gradle" },
];

function highlightLine(line: string, language: string) {
  if (language === "kotlin" || language === "java" || language === "aidl") {
    const trimmed = line.trim();
    if (trimmed.startsWith("//") || trimmed.startsWith("/*") || trimmed.startsWith("*")) {
      return <span className="text-slate-400 italic">{line}</span>;
    }
    const keywords =
      /\b(package|import|class|interface|object|override|fun|private|internal|public|val|var|return|if|else|when|try|catch|throw|suspend|inline|crossinline|by|lazy|companion|const|data|sealed|enum|static|void|boolean|null|true|false|super|this|in|is)\b/g;
    const parts = line.split(/("(?:\\.|[^"\\])*")/g);
    return parts.map((part, idx) => {
      if (part.startsWith('"') && part.endsWith('"')) {
        return (
          <span key={idx} className="text-emerald-700">
            {part}
          </span>
        );
      }
      const subParts = part.split(keywords);
      return subParts.map((sub, sIdx) =>
        sIdx % 2 === 1 ? (
          <span key={`${idx}-${sIdx}`} className="text-sky-700 font-medium">
            {sub}
          </span>
        ) : (
          <span key={`${idx}-${sIdx}`}>{sub}</span>
        )
      );
    });
  }

  if (language === "xml") {
    const trimmed = line.trim();
    if (trimmed.startsWith("<!--")) {
      return <span className="text-slate-400 italic">{line}</span>;
    }
    const parts = line.split(/(<\/?[a-zA-Z0-9_.:-]+|\/?>|"(?:\\.|[^"\\])*")/g);
    return parts.map((part, idx) => {
      if (part.startsWith('"') && part.endsWith('"')) {
        return (
          <span key={idx} className="text-emerald-700">
            {part}
          </span>
        );
      }
      if (/^<\/?[a-zA-Z0-9_.:-]+$/.test(part) || part === ">" || part === "/>") {
        return (
          <span key={idx} className="text-sky-700">
            {part}
          </span>
        );
      }
      return <span key={idx}>{part}</span>;
    });
  }

  if (language === "gradle" || language === "properties") {
    if (line.trim().startsWith("#") || line.trim().startsWith("//")) {
      return <span className="text-slate-400 italic">{line}</span>;
    }
    const parts = line.split(/('(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*")/g);
    return parts.map((part, idx) =>
      (part.startsWith("'") && part.endsWith("'")) ||
      (part.startsWith('"') && part.endsWith('"')) ? (
        <span key={idx} className="text-emerald-700">
          {part}
        </span>
      ) : (
        <span key={idx}>{part}</span>
      )
    );
  }

  return <span>{line}</span>;
}

function getFolderGroup(filePath: string): string {
  if (filePath.includes("/java/com/kieronquinn/app/simnumbersetter/")) {
    const rest = filePath.split("/simnumbersetter/")[1];
    const dir = rest.includes("/") ? rest.slice(0, rest.lastIndexOf("/")) : "";
    return dir ? `app/kotlin/${dir}` : "app/kotlin";
  }
  if (filePath.includes("/aidl/")) return "app/aidl";
  if (filePath.includes("/res/layout/")) return "app/res/layout";
  if (filePath.includes("/res/values")) return "app/res/values";
  if (filePath.includes("/res/")) return "app/res/other";
  if (filePath.startsWith("systemstubs/")) return "systemstubs";
  if (filePath.startsWith("app/")) return "app/config";
  return "root";
}

export default function CodeExplorer({
  selectedPath,
  onSelectPath,
}: CodeExplorerProps) {
  const [query, setQuery] = useState("");
  const [langFilter, setLangFilter] = useState("all");
  const [copied, setCopied] = useState(false);

  const filteredFiles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return REPO_FILES.filter((file) => {
      if (langFilter !== "all" && file.language !== langFilter) return false;
      if (!q) return true;
      return (
        file.path.toLowerCase().includes(q) ||
        file.content.toLowerCase().includes(q)
      );
    });
  }, [query, langFilter]);

  const groupedFiles = useMemo(() => {
    const map = new Map<string, RepoFile[]>();
    for (const file of filteredFiles) {
      const group = getFolderGroup(file.path);
      const list = map.get(group) ?? [];
      list.push(file);
      map.set(group, list);
    }
    return Array.from(map.entries());
  }, [filteredFiles]);

  const activeFile =
    REPO_FILES.find((f) => f.path === selectedPath) ??
    filteredFiles[0] ??
    REPO_FILES[0];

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
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Sidebar Tree */}
      <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col max-h-[720px]">
        <div className="p-3.5 border-b border-slate-200 space-y-2.5">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search files or code..."
              aria-label="Search repository files and code"
              className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:border-sky-500"
            />
          </div>

          <div className="flex flex-wrap gap-1">
            {LANGUAGE_FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLangFilter(item.id)}
                className={`px-2 py-1 text-[11px] font-medium rounded-md transition-colors cursor-pointer ${
                  langFilter === item.id
                    ? "bg-slate-900 text-white"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-2 space-y-3">
          {groupedFiles.length === 0 ? (
            <p className="p-4 text-xs text-slate-500 text-center">
              No files match your filter.
            </p>
          ) : (
            groupedFiles.map(([group, files]) => (
              <div key={group}>
                <div className="flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold text-slate-500">
                  <Folder className="w-3.5 h-3.5 text-slate-400" />
                  <span>{group}</span>
                </div>
                <div className="space-y-0.5">
                  {files.map((file) => {
                    const isActive = file.path === activeFile.path;
                    return (
                      <button
                        key={file.path}
                        type="button"
                        onClick={() => onSelectPath(file.path)}
                        className={`w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg text-left text-xs transition-colors cursor-pointer ${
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
                          <span className="truncate">{file.name}</span>
                        </span>
                        <span className="text-[10px] text-slate-400 tabular-nums shrink-0">
                          {file.lines}L
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>
      </aside>

      {/* Code Viewer */}
      <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col max-h-[720px]">
        <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between gap-4 bg-slate-50/70">
          <div className="min-w-0">
            <p className="font-mono text-xs font-medium text-slate-900 truncate">
              {activeFile.path}
            </p>
            <p className="text-[11px] text-slate-500 mt-0.5">
              {activeFile.language} · {activeFile.lines} lines · {activeFile.bytes.toLocaleString()} bytes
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
          <pre className="py-4 text-[12.5px] leading-[1.6] font-mono text-slate-800">
            <code>
              {activeFile.content.split("\n").map((line, i) => (
                <div
                  key={i}
                  className="flex hover:bg-sky-50/40 px-4 min-w-max"
                >
                  <span className="w-9 pr-4 text-right text-slate-400 select-none shrink-0 tabular-nums">
                    {i + 1}
                  </span>
                  <span className="whitespace-pre">
                    {highlightLine(line, activeFile.language)}
                  </span>
                </div>
              ))}
            </code>
          </pre>
        </div>
      </div>
    </div>
  );
}
