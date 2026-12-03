import pt, { type Dictionary } from "./dictionaries/pt";
import en from "./dictionaries/en";
import type { Locale } from "./config";

export * from "./config";
export type { Dictionary };

const dictionaries: Record<Locale, Dictionary> = { pt, en };

export const getDictionary = (locale: Locale): Dictionary => dictionaries[locale];

/** Substitui marcadores {chave} num texto: format("Olá {name}", { name: "Ana" }). */
export function format(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}
