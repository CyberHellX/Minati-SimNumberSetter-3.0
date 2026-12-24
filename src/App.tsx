import { useState } from "react";
import {
  Code2,
  Cpu,
  Download,
  ExternalLink,
  FolderArchive,
  Layers,
  Smartphone,
} from "lucide-react";
import ArchitectureView from "./components/ArchitectureView";
import CodeExplorer from "./components/CodeExplorer";
import ModuleFilesView from "./components/ModuleFilesView";
import ModuleWebUIPreview from "./components/ModuleWebUIPreview";
import { MODULE_META } from "./data/moduleFiles";

type TabId = "webui" | "module-files" | "original-arch" | "original-code";

const TABS: { id: TabId; label: string; icon: typeof Smartphone }[] = [
  { id: "webui", label: "Module WebUI & Zip", icon: Smartphone },
  { id: "module-files", label: "Module Files", icon: FolderArchive },
  { id: "original-arch", label: "Original Repo Audit", icon: Cpu },
  { id: "original-code", label: "Original Source (52)", icon: Code2 },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>("webui");
  const [selectedModuleFile, setSelectedModuleFile] = useState<string>(".github/workflows/build.yml");
  const [selectedOrigFile, setSelectedOrigFile] = useState<string>(
    "app/src/main/java/com/kieronquinn/app/simnumbersetter/Xposed.kt"
  );

  const openModuleFile = (path: string) => {
    setSelectedModuleFile(path);
    setActiveTab("module-files");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openOriginalFile = (path: string) => {
    setSelectedOrigFile(path);
    setActiveTab("original-code");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8FB] text-slate-900">
      {/* Header */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div
                className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#0284c7] to-[#0ea5e9] flex items-center justify-center shrink-0 shadow-sm"
                aria-hidden="true"
              >
                <Layers className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                  {MODULE_META.name}
                </h1>
                <p className="mt-1 text-xs sm:text-sm text-slate-500">
                  <span>{MODULE_META.version}</span>
                  <span aria-hidden="true" className="mx-1.5">·</span>
                  <span>{MODULE_META.androidRange}</span>
                  <span aria-hidden="true" className="mx-1.5">·</span>
                  <span>ReSukiSU / KSU / KSU Next</span>
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
                  <a
                    href={MODULE_META.developerUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-slate-700 hover:text-sky-700"
                  >
                    Developer: {MODULE_META.developerHandle}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <a
                    href={MODULE_META.channelUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-sky-700 hover:underline"
                  >
                    Join Channel: {MODULE_META.channelHandle}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>

            <a
              href={MODULE_META.zipUrl}
              download={MODULE_META.zipFile}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#0284c7] rounded-lg hover:bg-[#0369a1] transition-colors self-start shrink-0"
            >
              <Download className="w-4 h-4" />
              Download GitHub Zip
            </a>
          </div>

          <nav
            className="mt-5 flex items-center gap-1 overflow-x-auto -mb-px"
            aria-label="Workspace sections"
          >
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                    isActive
                      ? "border-[#0284c7] text-slate-900"
                      : "border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300"
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 ${
                      isActive ? "text-[#0284c7]" : "text-slate-400"
                    }`}
                  />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === "webui" && (
          <ModuleWebUIPreview onOpenModuleFile={openModuleFile} />
        )}
        {activeTab === "module-files" && (
          <ModuleFilesView
            selectedPath={selectedModuleFile}
            onSelectPath={setSelectedModuleFile}
          />
        )}
        {activeTab === "original-arch" && (
          <ArchitectureView onOpenFile={openOriginalFile} />
        )}
        {activeTab === "original-code" && (
          <CodeExplorer
            selectedPath={selectedOrigFile}
            onSelectPath={setSelectedOrigFile}
          />
        )}
      </main>

      {/* Footer with Developer & Telegram Channel links */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-slate-600">
          <span>
            <strong className="text-slate-900">{MODULE_META.name}</strong> {MODULE_META.version} · Inspired by KieronQuinn/SIMNumberSetter (GPLv3)
          </span>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={MODULE_META.developerUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-medium text-slate-700 hover:text-sky-700"
            >
              Developer: {MODULE_META.developerUrl}
              <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href={MODULE_META.channelUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-medium text-sky-700 hover:underline"
            >
              Channel: {MODULE_META.channelUrl}
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
