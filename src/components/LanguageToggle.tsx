import { LANGS, useI18n } from "../i18n";

export function LanguageToggle() {
  const { lang, setLang, t } = useI18n();
  return (
    <div className="seg" role="group" aria-label={t("nav.language")}>
      {LANGS.map((l) => (
        <button key={l} type="button" className={l === lang ? "seg__btn seg__btn--on" : "seg__btn"} aria-pressed={l === lang} onClick={() => setLang(l)}>
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
