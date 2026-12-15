import { EXAMPLES, type ErrorExample } from "./examples";

interface Props {
  onSelect: (example: ErrorExample) => void;
}

export function ExampleChips({ onSelect }: Props) {
  return (
    <div className="examples">
      <span className="examples__label">Try an example:</span>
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
