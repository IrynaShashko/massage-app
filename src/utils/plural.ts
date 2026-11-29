/** BCP-47 locale for the app's language code ("ua" is the app's name for Ukrainian) */
export const toLocale = (language: string) =>
  language === "ua" ? "uk" : language;

/** "1 відгук / 3 відгуки / 5 відгуків": the app's "ua" code has no i18next plural rules */
export const pluralForm = (n: number, language: string) => {
  const rule = new Intl.PluralRules(toLocale(language)).select(n);
  return rule === "one" ? "one" : rule === "few" ? "few" : "many";
};
