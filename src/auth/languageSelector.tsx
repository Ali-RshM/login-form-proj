import { useTranslation } from "react-i18next";

export default function LanguageSwitcher() {
  const { i18n, t } = useTranslation();

  const languages = [
    { code: "fa", label: t("language.fa") },
    { code: "en", label: t("language.en") },
    { code: "ar", label: t("language.ar") },
  ];

  return (
    <ul className="flex gap-3 justify-center mb-6 rtl:flex-row-reverse">
      {languages.map((lang) => (
        <li key={lang.code}>
          <button
            onClick={() => i18n.changeLanguage(lang.code)}
            className={`px-3 py-1 rounded text-sm font-medium transition-colors
              ${
                i18n.language === lang.code
                  ? "bg-indigo-500 text-white"
                  : "bg-gray-700 text-gray-200 hover:bg-gray-600"
              }
            `}
          >
            {lang.label}
          </button>
        </li>
      ))}
    </ul>
  );
}
