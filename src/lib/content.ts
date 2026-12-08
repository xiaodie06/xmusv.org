/**
 * Loads all editable content from /content (YAML) at build time and validates it.
 * Non-technical editors only touch files in /content and /public/images.
 */
import { load } from 'js-yaml';
import { marked } from 'marked';
import type { L10n, Lang } from './i18n';
import { t, has } from './i18n';

function parse(raw: string, file: string): any {
  try {
    return load(raw) ?? {};
  } catch (e: any) {
    throw new Error(`\n\n[content] YAML format error in ${file}:\n${e.message}\n`);
  }
}
function fileName(path: string) {
  return path.split('/').pop()!.replace(/\.ya?ml$/, '');
}
function ymd(v: unknown, file: string, field: string): string {
  if (v instanceof Date) return v.toISOString().slice(0, 10);
  const s = String(v ?? '').trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) {
    throw new Error(`\n\n[content] ${file}: "${field}" must be a date like 2026-12-13 (got "${s}")\n`);
  }
  return s;
}

// ---------- site & pages ----------
const siteRaw = import.meta.glob('/content/site.yaml', { query: '?raw', import: 'default', eager: true });
export const site: any = parse(Object.values(siteRaw)[0] as string, 'content/site.yaml');

const pageRaw = import.meta.glob('/content/pages/*.yaml', { query: '?raw', import: 'default', eager: true });
export const pages: Record<string, any> = Object.fromEntries(
  Object.entries(pageRaw).map(([p, raw]) => [fileName(p), parse(raw as string, p)]),
);

// ---------- events ----------
export interface Person { name: L10n; title?: L10n; bio?: L10n; photo?: string }
export interface EventItem {
  slug: string;
  date: string; // YYYY-MM-DD
  endDate?: string;
  year: string;
  time?: string;
  timezone?: L10n;
  type: string;
  series: string;
  seriesNumber?: number;
  title: L10n;
  format: string;
  location?: L10n;
  speakers: Person[];
  moderators: Person[];
  summary?: L10n;
  description?: L10n;
  poster?: string;
  photos: { src: string; caption?: L10n }[];
  registration: { url?: string; platform?: string };
  upcoming: boolean;
}

const TYPES = ['lecture', 'networking', 'social', 'volunteer', 'cultural', 'other'];
const FORMATS = ['online', 'in-person', 'hybrid'];

/** Today's date in the Bay Area (YYYY-MM-DD). Upcoming = event (end) date >= today. */
export function todayPacific(): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Los_Angeles' }).format(new Date());
}

const eventRaw = import.meta.glob(['/content/events/*.yaml', '!/content/events/_*.yaml'], {
  query: '?raw', import: 'default', eager: true,
});
const today = todayPacific();

export const events: EventItem[] = Object.entries(eventRaw)
  .map(([p, raw]) => {
    const d = parse(raw as string, p);
    if (d.published === false) return null;
    const file = p.replace(/^\//, '');
    const date = ymd(d.date, file, 'date');
    const endDate = d.end_date ? ymd(d.end_date, file, 'end_date') : undefined;
    if (!has(d.title)) throw new Error(`\n\n[content] ${file}: "title" is required\n`);
    const type = TYPES.includes(d.type) ? d.type : 'other';
    const format = FORMATS.includes(d.format) ? d.format : 'in-person';
    const ev: EventItem = {
      slug: (d.slug || fileName(p)).toString(),
      date, endDate, year: date.slice(0, 4),
      time: d.time || '', timezone: d.timezone,
      type, series: (d.series || '').toString(),
      seriesNumber: d.series_number ? Number(d.series_number) : undefined,
      title: d.title, format, location: d.location,
      speakers: (d.speakers || []).filter((s: Person) => has(s?.name)),
      moderators: (d.moderators || []).filter((s: Person) => has(s?.name)),
      summary: d.summary, description: d.description,
      poster: d.poster || '', photos: (d.photos || []).filter((x: any) => x?.src),
      registration: d.registration || {},
      upcoming: (endDate || date) >= today,
    };
    return ev;
  })
  .filter((e): e is EventItem => e !== null);

export const upcomingEvents = events.filter((e) => e.upcoming).sort((a, b) => a.date.localeCompare(b.date));
export const pastEvents = events.filter((e) => !e.upcoming).sort((a, b) => b.date.localeCompare(a.date));
export const qunxianEvents = events
  .filter((e) => e.series === 'qunxian')
  .sort((a, b) => (b.seriesNumber ?? 0) - (a.seriesNumber ?? 0) || b.date.localeCompare(a.date));

// ---------- board ----------
export interface BoardMember {
  name: L10n; role: string; role_label?: L10n; photo?: string;
  class_year?: string; major?: L10n; bio?: L10n;
}
export interface BoardTerm { term: string; current: boolean; members: BoardMember[] }
const ROLE_ORDER = ['president', 'vice-president', 'secretary', 'treasurer', 'director', 'other'];
const boardRaw = import.meta.glob(['/content/board/*.yaml', '!/content/board/_*.yaml'], {
  query: '?raw', import: 'default', eager: true,
});
export const boardTerms: BoardTerm[] = Object.entries(boardRaw)
  .map(([p, raw]) => {
    const d = parse(raw as string, p);
    const members: BoardMember[] = (d.members || [])
      .filter((m: BoardMember) => has(m?.name))
      .map((m: any) => ({ ...m, role: ROLE_ORDER.includes(m.role) ? m.role : 'other', class_year: m.class_year ? String(m.class_year) : '' }))
      .sort((a: BoardMember, b: BoardMember) => ROLE_ORDER.indexOf(a.role) - ROLE_ORDER.indexOf(b.role));
    return { term: String(d.term || fileName(p)), current: d.current === true, members };
  })
  .filter((b) => b.members.length > 0)
  .sort((a, b) => b.term.localeCompare(a.term));
export const currentBoard = boardTerms.find((b) => b.current);
export const pastBoards = boardTerms.filter((b) => !b.current);
/** The Leadership page is only published once real board data exists. */
export const showLeadership = boardTerms.length > 0;

// ---------- helpers ----------
export function md(v: L10n, lang: Lang): string {
  const s = t(v, lang);
  return s ? (marked.parse(s, { async: false }) as string) : '';
}

export function formatDate(date: string, lang: Lang, opts: { weekday?: boolean } = {}): string {
  const d = new Date(date + 'T12:00:00Z');
  return new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'zh-CN', {
    year: 'numeric', month: 'long', day: 'numeric',
    weekday: opts.weekday ? 'long' : undefined, timeZone: 'UTC',
  }).format(d);
}
export function dateParts(date: string, lang: Lang) {
  const d = new Date(date + 'T12:00:00Z');
  const month = new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'zh-CN', { month: 'short', timeZone: 'UTC' }).format(d);
  return { month, day: String(d.getUTCDate()), year: String(d.getUTCFullYear()) };
}
export function personName(p: Person | BoardMember, lang: Lang): string {
  // Show both names on the English site when an English name exists, e.g. "Feng Ni (倪锋)".
  const en = t(p.name, 'en');
  const zh = (typeof p.name === 'object' && p.name?.zh) || '';
  if (lang === 'zh') return zh || en;
  const enOnly = typeof p.name === 'object' ? (p.name?.en || '') : en;
  if (enOnly && zh) return `${enOnly} (${zh})`;
  return enOnly || zh;
}
