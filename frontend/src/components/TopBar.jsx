import {
  Globe,
  Menu,
  LogOut,
  UserRound
} from "lucide-react";
import { LANGUAGE_OPTIONS, UI_TRANSLATIONS } from "../i18n/translations";

export const TopBar = ({
  activeSection,
  language,
  onChangeLanguage,
  onOpenMobileMenu,
  user,
  onLogout
}) => {
  const t = UI_TRANSLATIONS[language];

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white p-2 text-slate-700 hover:bg-slate-50 lg:hidden"
            aria-label="Open navigation menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-lg font-bold text-navy-900 sm:text-xl">
                {t.nav[activeSection]}
              </h1>

            </div>
            <p className="hidden text-xs text-slate-500 sm:block">
              {t.brandTagline}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="hidden items-center gap-1.5 text-xs font-medium text-slate-500 md:inline-flex">
            <Globe className="h-3.5 w-3.5 text-teal-600" />
          </span>

          <div
            className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1"
            role="group"
            aria-label="Explanation Language"
          >
            {LANGUAGE_OPTIONS.map((opt) => {
              const selected = language === opt.code;

              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => onChangeLanguage(opt.code)}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all sm:px-3 ${
                    selected
                      ? "bg-navy-900 text-white shadow-xs"
                      : "text-slate-600 hover:bg-white hover:text-navy-900"
                  }`}
                >
                  {opt.nativeLabel}
                </button>
              );
            })}
          </div>

          <div className="hidden items-center gap-2 border-l border-slate-200 pl-3 sm:flex">
            <UserRound className="h-4 w-4 text-teal-700" />
            <span className="max-w-28 truncate text-xs font-semibold text-slate-700">
              {user?.fullName}
            </span>
          </div>

          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700"
            title="Sign out"
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
};

