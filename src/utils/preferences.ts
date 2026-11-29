/**
 * The visitor's saved theme and language. localStorage access can throw
 * (private mode, blocked site data); then nothing is remembered and the
 * defaults apply, instead of the page failing to load.
 */
export const LANGUAGES = ["ua", "en"] as const;
export type Language = (typeof LANGUAGES)[number];
export const DEFAULT_LANGUAGE: Language = "ua";

const read = (key: string) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};

const write = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* storage blocked: the choice lasts until the page is reloaded */
  }
};

export const loadLanguage = (): Language => {
  const saved = read("language");
  return LANGUAGES.includes(saved as Language)
    ? (saved as Language)
    : DEFAULT_LANGUAGE;
};

export const saveLanguage = (language: Language) => write("language", language);

/** The saved theme, or the device's own setting when nothing is saved */
export const loadIsDarkMode = (): boolean => {
  const saved = read("theme");
  if (saved === "dark" || saved === "light") return saved === "dark";
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
};

export const saveIsDarkMode = (isDark: boolean) =>
  write("theme", isDark ? "dark" : "light");
