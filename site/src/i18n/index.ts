import type { Locale } from './locales';
import { en } from './ui/en';
import { es, type UiDictionary } from './ui/es';

const dictionaries: Record<Locale, UiDictionary> = { es, en };

export const getUi = (locale: Locale): UiDictionary => dictionaries[locale];
