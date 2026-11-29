/**
 * Translated content data: content/i18n/<locale>/<name>.json holds only the translatable fields
 * (ids, links and numbers stay in the English originals). Build-time only: import from .astro pages
 * and server code, never from React islands (it would ship every translation to the browser).
 */
import { getLocale, type Locale } from '@/i18n';

const files = import.meta.glob<unknown>('../../content/i18n/*/*.json', { eager: true, import: 'default' });

export function translationFile<T>(name: string, locale: Locale = getLocale()): T | undefined {
  if (locale === 'en') return undefined;
  return files[`../../content/i18n/${locale}/${name}.json`] as T | undefined;
}

export interface CategoryText {
  title: string;
  summary: string;
}
export interface GlossaryText {
  term: string;
  definition: string;
  example?: string;
}

/** content/i18n/<locale>/candles.json: the reader-facing text of each candlestick pattern, keyed by id. */
export interface PatternText {
  name: string;
  aka?: string[];
  formation: string;
  reading: string;
  confirmation: string;
  failure: string;
  tested?: { theory: string; result: string };
}

/** The patterns with their text in the page's language (drawings, ids and numbers stay as in English). */
export function localizedPatterns<T extends { id: string; tested?: object }>(patterns: T[], locale: Locale = getLocale()): T[] {
  const tr = translationFile<Record<string, PatternText>>('candles', locale);
  if (!tr) return patterns;
  return patterns.map((p) => {
    const x = tr[p.id];
    if (!x) return p;
    const { tested, ...text } = x;
    return { ...p, ...text, ...(p.tested && tested ? { tested: { ...p.tested, ...tested } } : {}) };
  });
}

/** content/i18n/<locale>/history.json: the text of each timeline event, keyed by id; `links` are the link titles in order. */
export interface HistoryText {
  date: string;
  title: string;
  what: string;
  why: string;
  lesson: string;
  myth?: { myth: string; fact: string };
  links: string[];
}

export function localizedHistory<T extends { id: string; links: { title: string; href: string }[]; myth?: object }>(events: T[], locale: Locale = getLocale()): T[] {
  const tr = translationFile<Record<string, HistoryText>>('history', locale);
  if (!tr) return events;
  return events.map((e) => {
    const x = tr[e.id];
    if (!x) return e;
    const { links, myth, ...text } = x;
    return { ...e, ...text, ...(e.myth && myth ? { myth } : {}), links: e.links.map((l, i) => ({ ...l, title: links[i] ?? l.title })) };
  });
}

/** content/i18n/<locale>/exchanges.json: the names and the note of each exchange, keyed by id (hours, holidays and sources stay in English). */
export interface ExchangeText {
  name: string;
  shortName: string;
  city: string;
  notes?: string;
}
/** content/i18n/<locale>/exchange-terms.json: holiday names and session labels, keyed by the English text. */
export interface ExchangeTerms {
  holidays: Record<string, string>;
  sessions: Record<string, string>;
}

type Labelled = { label?: string };
type ExchangeLike = { id: string; holidays?: { name: string }[]; sessions?: Labelled[]; weekdaySessions?: Record<string, Labelled[]> };

/** Exchanges with their names, notes, holiday names and session labels in the page's language (English where a text is missing). */
export function localizedExchanges<T extends ExchangeLike>(exchanges: T[], locale: Locale = getLocale()): T[] {
  const tr = translationFile<Record<string, ExchangeText>>('exchanges', locale);
  const terms = translationFile<ExchangeTerms>('exchange-terms', locale);
  if (!tr && !terms) return exchanges;
  const label = <S extends Labelled>(x: S): S => (x.label && terms?.sessions[x.label] ? { ...x, label: terms.sessions[x.label] } : x);
  return exchanges.map((e) => {
    const out: T = { ...e, ...(tr?.[e.id] ?? {}) };
    if (terms) {
      if (e.holidays) out.holidays = e.holidays.map((h) => ({ ...h, name: terms.holidays[h.name] ?? h.name }));
      if (e.sessions) out.sessions = e.sessions.map(label);
      if (e.weekdaySessions) out.weekdaySessions = Object.fromEntries(Object.entries(e.weekdaySessions).map(([d, list]) => [d, list.map(label)]));
    }
    return out;
  });
}

/**
 * Time-zone labels in the page's language, for zones named after an exchange's own city
 * ("Europe/Vienna" → "Wien"; "Europe/Berlin" is Xetra's zone but not Frankfurt, so it keeps its own name).
 * Takes the English exchanges.
 */
export function exchangeZoneNames(exchanges: { id: string; timeZone: string; city: string }[], locale: Locale = getLocale()): Record<string, string> {
  const tr = translationFile<Record<string, ExchangeText>>('exchanges', locale);
  if (!tr) return {};
  const plain = (s: string) =>
    s
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .replace(/_/g, ' ')
      .toLowerCase();
  return Object.fromEntries(exchanges.filter((e) => tr[e.id] && plain(e.timeZone.split('/').pop()!) === plain(e.city)).map((e) => [e.timeZone, tr[e.id].city]));
}
