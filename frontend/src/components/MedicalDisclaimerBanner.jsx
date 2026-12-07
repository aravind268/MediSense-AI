import { AlertCircle } from "lucide-react";
import { UI_TRANSLATIONS } from "../i18n/translations";
export const MedicalDisclaimerBanner = ({
  language
}) => {
  const t = UI_TRANSLATIONS[language].disclaimer;
  return <div className="rounded-2xl border border-amber-200/80 bg-amber-50/70 p-4 sm:p-5">
      <div className="flex items-start gap-3">
        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-700">
          <AlertCircle className="h-4 w-4" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-navy-900">{t.title}</h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-700 sm:text-sm">
            {t.body}
          </p>
        </div>
      </div>
    </div>;
};
