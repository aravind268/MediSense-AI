import {
  Activity,
  FileText,
  History,
  LayoutDashboard,
  Settings,
  ShieldCheck,
  UploadCloud,
  X
} from "lucide-react";
import { UI_TRANSLATIONS } from "../i18n/translations";
export const Sidebar = ({
  activeSection,
  onNavigate,
  language,
  mobileOpen,
  onCloseMobile
}) => {
  const t = UI_TRANSLATIONS[language];
  const navItems = [
    {
      id: "dashboard",
      label: t.nav.dashboard,
      icon: <LayoutDashboard className="h-5 w-5" />
    },
    {
      id: "upload",
      label: t.nav.upload,
      icon: <UploadCloud className="h-5 w-5" />
    },
    {
      id: "analysis",
      label: t.nav.analysis,
      icon: <Activity className="h-5 w-5" />
    },
    {
      id: "history",
      label: t.nav.history,
      icon: <History className="h-5 w-5" />
    },
    {
      id: "settings",
      label: t.nav.settings,
      icon: <Settings className="h-5 w-5" />
    }
  ];
  const handleSelect = (section) => {
    onNavigate(section);
    onCloseMobile();
  };
  const sidebarContent = <div className="flex min-h-full flex-col bg-navy-900 text-white">
      {
    /* Brand Header */
  }
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500/20 text-teal-400 ring-1 ring-teal-400/30">
            <FileText className="h-5 w-5" />
          </div>
          <div>
            <div className="text-base font-bold tracking-tight text-white">
              MediSense AI
            </div>
            <div className="text-[11px] font-medium text-teal-300/90">
              Lab Clarity Platform
            </div>
          </div>
        </div>
        <button
    type="button"
    onClick={onCloseMobile}
    className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white lg:hidden"
    aria-label="Close navigation"
  >
          <X className="h-5 w-5" />
        </button>
      </div>

      {
    /* Navigation Links */
  }
      <nav className="flex-1 space-y-1.5 px-3 py-5" aria-label="Primary Navigation">
        {navItems.map((item) => {
    const isActive = activeSection === item.id;
    return <button
      key={item.id}
      type="button"
      onClick={() => handleSelect(item.id)}
      className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${isActive ? "bg-teal-600 text-white shadow-sm" : "text-slate-300 hover:bg-white/10 hover:text-white"}`}
    >
              <span className={isActive ? "text-white" : "text-teal-400/80"}>
                {item.icon}
              </span>
              <span className="truncate">{item.label}</span>
            </button>;
  })}
      </nav>

      {
    /* Bottom Trust & Preview Status */
  }
      <div className="border-t border-white/10 p-4">
        <div className="rounded-xl bg-white/5 p-3.5 ring-1 ring-white/10">
          <div className="flex items-center gap-2 text-xs font-semibold text-teal-300">
            <ShieldCheck className="h-4 w-4 shrink-0" />
            <span>Private report workspace</span>
          </div>
          <p className="mt-1.5 text-[11px] leading-relaxed text-slate-300">
            {t.brandTagline}
          </p>
        </div>
      </div>
    </div>;
  return <>
      {
    /* Desktop Fixed Sidebar */
  }
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 overflow-y-auto lg:block">{sidebarContent}</aside>

      {
    /* Mobile Drawer Overlay */
  }
      {mobileOpen && <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
    className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs"
    onClick={onCloseMobile}
    aria-hidden="true"
  />
          <aside className="relative z-10 w-72 max-w-[85vw] shadow-2xl">
            {sidebarContent}
          </aside>
        </div>}
    </>;
};


