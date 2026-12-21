import { hu } from "./hu";
import { ro } from "./ro";
import type { Dictionary, Locale } from "./types";

const dictionaries: Record<Locale, Dictionary> = { hu, ro };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export function isLocale(value: string): value is Locale {
  return value === "hu" || value === "ro";
}

export type { Dictionary, Locale };
