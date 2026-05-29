import type { SupportedLocale } from './types';
import en from './dictionaries/en';
import zhCN from './dictionaries/zh-CN';
import ja from './dictionaries/ja';
import ko from './dictionaries/ko';
import es from './dictionaries/es';
import pt from './dictionaries/pt';
import ru from './dictionaries/ru';
import de from './dictionaries/de';
import fr from './dictionaries/fr';

export type Dictionary = typeof en;

export const dictionaries: Record<SupportedLocale, Dictionary> = {
  en,
  'zh-CN': zhCN,
  ja,
  ko,
  es,
  pt,
  ru,
  de,
  fr,
};

export function getDictionary(locale: SupportedLocale): Dictionary {
  return dictionaries[locale] ?? dictionaries.en;
}
