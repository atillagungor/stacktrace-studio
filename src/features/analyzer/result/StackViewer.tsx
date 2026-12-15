import { useMemo, useState } from "react";
import { ChevronRight } from "lucide-react";
import { useI18n } from "../../../i18n";
import type { StackFrame } from "../../../types/analysis";
import { firstUserFrame } from "../stack/parseStackFrames";

type Item = { kind: "frame"; frame: StackFrame; index: number } | { kind: "lib"; frames: StackFrame[]; start: number };

/** Runs of two or more library frames collapse into one line; everything else stays in order. */
function buildItems(frames: StackFrame[]): Item[] {
  const items: Item[] = [];
  let i = 0;
  while (i < frames.length) {
    if (frames[i].isLibrary) {
      let j = i;
      while (j < frames.length && frames[j].isLibrary) j++;
      if (j - i >= 2) {
        items.push({ kind: "lib", frames: frames.slice(i, j), start: i });
        i = j;
        continue;
      }
    }
    items.push({ kind: "frame", frame: frames[i], index: i });
    i++;
  }
  return items;
}

/** Splits "dir/sub/file.ts" into the folder part and the file name so the file name can stand out. */
function splitPath(path: string): { dir: string; name: string } {
  const cut = Math.max(path.lastIndexOf("/"), path.lastIndexOf("\\"));
  return cut < 0 ? { dir: "", name: path } : { dir: path.slice(0, cut + 1), name: path.slice(cut + 1) };
}

function FrameRow({ frame, first }: { frame: StackFrame; first?: boolean }) {
  const { t } = useI18n();
  const { dir, name } = splitPath(frame.filePath ?? "");
  const pos = [frame.line, frame.column].filter((n) => n !== undefined).join(":");
  const cls = ["frame", frame.isLibrary ? "frame--lib" : "", first ? "frame--first" : ""].join(" ").trim();
  return (
    <li className={cls}>
      <div className="frame__top">
        <span className="frame__fn">{frame.functionName ?? t("result.anonymous")}</span>
        {first && <span className="frame__flag">{t("result.startHere")}</span>}
      </div>
      {frame.filePath && (
        <div className="frame__loc">
          <span className="frame__dir">{dir}</span>
          <span className="frame__file">{name}</span>
          {pos && <span className="frame__pos">:{pos}</span>}
        </div>
      )}
    </li>
  );
}

export function StackViewer({ frames }: { frames: StackFrame[] }) {
  const { t } = useI18n();
  const [open, setOpen] = useState<Set<number>>(new Set());
  const items = useMemo(() => buildItems(frames), [frames]);
  const first = useMemo(() => firstUserFrame(frames), [frames]);

  function toggle(start: number) {
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(start)) next.delete(start);
      else next.add(start);
      return next;
    });
  }

  return (
    <ol className="frames">
      {items.map((item) =>
        item.kind === "frame" ? (
          <FrameRow key={item.index} frame={item.frame} first={item.frame === first} />
        ) : (
          <li key={`lib-${item.start}`} className="frames__run">
            <button type="button" className="frames__toggle" onClick={() => toggle(item.start)} aria-expanded={open.has(item.start)}>
              <ChevronRight size={13} className={open.has(item.start) ? "chev chev--open" : "chev"} />
              {t(open.has(item.start) ? "result.hideLib" : "result.showLib", { n: item.frames.length })}
            </button>
            {open.has(item.start) && (
              <ol className="frames frames--nested">
                {item.frames.map((f, k) => (
                  <FrameRow key={k} frame={f} />
                ))}
              </ol>
            )}
          </li>
        ),
      )}
    </ol>
  );
}
