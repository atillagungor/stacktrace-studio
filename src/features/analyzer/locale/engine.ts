import type { Lang } from "../../../i18n";
import { csharpCompilerTr } from "./tr/csharp-compiler";
import { dotnetTr } from "./tr/dotnet";
import { httpTr } from "./tr/http";
import { javaTr } from "./tr/java";
import { javascriptTr } from "./tr/javascript";
import { nodeTr } from "./tr/node";
import { phpTr } from "./tr/php";
import { pythonTr } from "./tr/python";
import { reactTr } from "./tr/react";
import { sqlTr } from "./tr/sql";
import type { PatternText, PatternTexts } from "./types";
import type { ErrorPattern } from "../patterns/types";

/** Turkish pattern texts by pattern id. English lives on the pattern itself. */
export const TR_TEXTS: PatternTexts = {
  ...dotnetTr,
  ...csharpCompilerTr,
  ...javascriptTr,
  ...nodeTr,
  ...pythonTr,
  ...javaTr,
  ...phpTr,
  ...sqlTr,
  ...httpTr,
  ...reactTr,
};

/** Text for a pattern in the given language; falls back to English if a translation is missing. */
export function patternText(pattern: ErrorPattern, lang: Lang): PatternText {
  const tr = lang === "tr" ? TR_TEXTS[pattern.id] : undefined;
  return (
    tr ?? {
      title: pattern.title,
      category: pattern.category,
      summary: pattern.summary,
      possibleCauses: pattern.possibleCauses,
      solutions: pattern.solutions,
      prevention: pattern.prevention,
    }
  );
}

export interface EngineText {
  unknownTitle: string;
  unknownCategory: string;
  unknownSummary: string;
  genericSolutions: string[];
}

export const ENGINE_TEXT: Record<Lang, EngineText> = {
  en: {
    unknownTitle: "Unrecognized error",
    unknownCategory: "Unknown",
    unknownSummary: "This error is not among the known error patterns yet.",
    genericSolutions: [
      "Read the first line of the error. It usually names the error type and the message.",
      "Find the first stack frame that points to your own code (not node_modules, a library or the framework) and open that line.",
      "Search for the exact error message in quotes, without paths or ids that are specific to your machine.",
      "Reduce the problem: reproduce it with the smallest possible code or input.",
      "Check what changed recently (code, dependencies, configuration, environment).",
    ],
  },
  tr: {
    unknownTitle: "Tanınmayan hata",
    unknownCategory: "Bilinmeyen",
    // Required wording from the product spec.
    unknownSummary: "Bu hata henüz tanımlı hata desenleri arasında bulunamadı.",
    genericSolutions: [
      "Hatanın ilk satırını oku. Genellikle hata türünü ve mesajı söyler.",
      "Stack trace'te kendi kodunu gösteren ilk frame'i bul (node_modules, kütüphane ya da framework değil) ve o satırı aç.",
      "Hata mesajını tırnak içinde, makineye özgü yollar ya da id'ler olmadan aratarak ara.",
      "Sorunu küçült: mümkün olan en küçük kod ya da girdiyle yeniden üret.",
      "Yakın zamanda neyin değiştiğini kontrol et (kod, bağımlılıklar, yapılandırma, ortam).",
    ],
  },
};
