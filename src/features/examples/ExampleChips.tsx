import { useI18n } from "../../i18n";
import { EXAMPLES, type ErrorExample } from "./examples";

interface Props {
  onSelect: (example: ErrorExample) => void;
}

export function ExampleChips({ onSelect }: Props) {
  const { t } = useI18n();
  return (
    <div className="examples">
      <span className="examples__label">{t("examples.label")}</span>
      <div className="examples__list">
        {EXAMPLES.map((ex) => (
          <button key={ex.id} className="chip" onClick={() => onSelect(ex)}>
            {ex.label}
          </button>
        ))}
      </div>
    </div>
  );
}
