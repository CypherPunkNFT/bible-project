/// <reference types="vite/client" /> // for import.meta.glob below
// The Resources data files (learning.json, fellowships.json, life.json, us-states.json, and each city's <code>-map.json and <code>-facts.json), loaded on demand through a glob
// so a section whose file has not been written yet simply reports "not ready" instead of breaking the build.
// In another language the translated copy (content/translation/apply.py, data/i18n/<folder>/resources/) is read instead.
import { useEffect, useState } from "react";
import { languageFolder, useSiteLanguage } from "@/lib/language";
import { readPacked } from "@/lib/translated-packs";
import { withoutExcluded } from "./faith-policy";

export interface Workbook {
  id: string; title: string; kind: string; sessions: number; pages: number; summary: string;
  pdf: { a4: string; letter: string }; cover: string; builtFrom: string[]; checked: string;
  /** Every page of the A4 edition as an image, in order (scripts/build-learning.mjs). */
  pageImages?: string[];
  outline?: WorkbookOutline;
}
/** [tag, attributes] pairs of one of the workbook's own line drawings (content/learning/art). */
export type ArtShape = [string, Record<string, string>];
export interface WorkbookSession {
  n: number; part: number; art: string; title: string; read: string; page: number; end: number; questionsPage: number;
  brief: string; briefRefs: string; key: { ref: string; id: number };
  questions: { observe: number; interpret: number; reflect: number }; keyVerses: number;
}
/** What the site shows of a built workbook besides its files: parts, sessions and the pages they open on, and counts. */
export interface WorkbookOutline {
  parts: { part: number; label: string; place: string; ref: string }[];
  sessions: WorkbookSession[];
  /** The title of the introduction ("The three forties"). */
  intro: string;
  pages: { contents: number; use: number; intro: number; sources: number };
  questions: number; keyVerses: number;
  art: Record<string, ArtShape[]>;
}
export interface LearningData { items: Workbook[] }

export interface Fellowship {
  id: string; name: string; summary: string; for: string[]; meets: string[]; cost?: string; locator?: string; faith?: string;
  cities?: string[]; jacksonville?: string; source: string; checked: string;
}
export interface FellowshipsData { checked: string; groups: { id: string; title: string; entries: Fellowship[] }[] }
/** One place a fellowship meets, as its own finder (or the host's own page) listed it, geocoded by the US Census Bureau. */
export interface Gathering {
  id: string; fellowship: string; name: string; host: string; address: string; lat: number; lon: number; geocode?: string;
  when?: string | null; for: string[]; meets: string[]; link?: string | null; source: string; checked: string;
  /** The church's page in the Southern Baptist Convention's own finder, when that finder lists it too. */
  sbc?: string;
}
/** A city whose fellowships were searched (fellowship-cities.json): the places inside its map, those just outside it, and what each finder showed when nothing was pinned. */
export interface FellowshipCity {
  id: string; name: string; lat: number; lon: number; centre?: string; centreLabel?: string; checked: string;
  places: Gathering[]; nearby: (Omit<Gathering, "lat" | "lon"> & { lat: number | null; lon: number | null })[]; notFound: { fellowship: string; note: string }[];
}
export interface FellowshipCities { checked: string; cities: FellowshipCity[] }

/** `english`: in a translated copy, the note as written in English (apply.py), which the page reads its buttons from. */
export interface Contact { kind: string; value: string; note?: string; english?: string }
export interface Help {
  id: string; name: string; summary: string; faith?: boolean | null; contact: Contact[]; hours?: string; cost?: string; locator?: string;
  source: string; checked: string;
}
export interface LocalHelp extends Help { category: string; address: string; lat: number; lon: number; geocode?: string }
/** A local line reached by phone or text only: no public address, so no point on the map. */
export interface LocalLine extends Help { category?: string; address?: string }
/** Only cities with verified: true are shown (owner, 2026-10-08: Jacksonville first). */
export interface City { id: string; name: string; lat: number; lon: number; verified?: boolean; centre?: string; /** What the map's centre mark is called; "City hall" when absent. */ centreLabel?: string; /** The day this city's places were last checked, when it differs from the page's. */ checked?: string; entries: LocalHelp[]; lines?: LocalLine[] }
export interface LifeData { checked: string; groups: { id: string; title: string; entries: Help[] }[]; cities: City[] }

export interface UsStates { source?: string; width: number; height: number; scale: number; translate: [number, number]; states: { id: string; name: string; d: string }[] }

/** One sourced fact about a city (scripts/build-city-maps.py, from US Census Bureau files): what it is and where it was read. */
export interface CityFact { id: string; label: string; value: string | number; unit?: string; note: string; source: string; by: string; checked: string }
export interface CityFacts { city: string; checked: string; facts: CityFact[] }
interface MapLabel { name: string; x: number; y: number }
/** A city's zoomable map (scripts/build-city-maps.py, US Census Bureau TIGER/Line): SVG paths per layer and the projection. */
export interface CityMap {
  about: string; city: string; width: number; height: number;
  projection: { west: number; north: number; cos: number; k: number };
  land: { county: string; around: string }; water: string; roads: { primary: string; secondary: string; streets: string };
  roadLabels: MapLabel[]; places: (MapLabel & { county: boolean })[]; waterLabels: MapLabel[];
  sources: { file: string; url: string; what: string; sha256: string; licence: string; downloaded: string }[];
}

interface Files { learning: LearningData; fellowships: FellowshipsData; "fellowship-cities": FellowshipCities; life: LifeData; "us-states": UsStates; "jax-map": CityMap; "jax-facts": CityFacts; "mia-map": CityMap; "mia-facts": CityFacts; "tpa-map": CityMap; "tpa-facts": CityFacts; "orl-map": CityMap; "orl-facts": CityFacts;
  "atl-map": CityMap; "atl-facts": CityFacts; "chs-map": CityMap; "chs-facts": CityFacts; "clt-map": CityMap; "clt-facts": CityFacts; "bna-map": CityMap; "bna-facts": CityFacts; "mem-map": CityMap; "mem-facts": CityFacts; "bhm-map": CityMap; "bhm-facts": CityFacts; "sdf-map": CityMap; "sdf-facts": CityFacts; "dal-map": CityMap; "dal-facts": CityFacts; "hou-map": CityMap; "hou-facts": CityFacts; "okc-map": CityMap; "okc-facts": CityFacts }
export type ResourceFile = keyof Files;

const FILES = import.meta.glob<{ default: unknown }>("/src/data/resources/*.json");
const path = (name: ResourceFile) => `/src/data/resources/${name}.json`;

export const hasResource = (name: ResourceFile) => path(name) in FILES;

/** Files already read, per language: a second ask (a city chosen again, or one preloaded during a fade) is answered at once, so a screen never shows "loading" for data it has. */
const loaded = new Map<string, unknown>();
// The files with translated copies (extract.py RESOURCES); maps, states and outlines read the same in every language.
const TRANSLATED = new Set<string>(["life", "fellowships", "fellowship-cities", "learning"]);
const translatedFolder = (name: ResourceFile) => (TRANSLATED.has(name) || name.endsWith("-facts") ? languageFolder() : null);
const cacheKey = (name: ResourceFile) => `${translatedFolder(name) ?? "en"} ${name}`;

/** The translated copy, or null (and the English is shown) when it cannot be read. */
async function readTranslated(folder: string, name: ResourceFile): Promise<unknown> {
  try {
    const packed = await readPacked(`i18n/${folder}/resources/${name}.json`);
    if (packed) return packed.value;
    const response = await fetch(`/data/i18n/${folder}/resources/${name}.json`, { cache: "no-cache" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch (error) {
    console.warn(`resources: could not read the ${folder} copy of ${name}.json (${String(error)}); showing the English`);
    return null;
  }
}

export async function loadResource<K extends ResourceFile>(name: K): Promise<Files[K] | null> {
  const load = FILES[path(name)];
  if (!load) return null;
  const key = cacheKey(name), folder = translatedFolder(name);
  const read = ((folder ? await readTranslated(folder, name) : null) ?? (await load()).default) as Files[K];
  // Help for life lists no organisation of another religion than the Christian or Jewish faith (faith-policy.ts).
  const value = (name === "life" ? withoutExcluded(read as LifeData) : read) as Files[K];
  loaded.set(key, value);
  return value;
}

/** "loading", the data, or "missing" when the file has not been written. A failed import is thrown to the error boundary.
 *  When the language changes, the file already shown stays up until its other copy is read, then only its words change. */
export function useResource<K extends ResourceFile>(name: K): Files[K] | "loading" | "missing" {
  const language = useSiteLanguage();
  const known = loaded.get(cacheKey(name)) as Files[K] | undefined;
  const [state, setState] = useState<{ name: K; value: Files[K] | "loading" | "missing" }>({ name, value: known ?? "loading" });
  const [error, setError] = useState<unknown>(null);
  useEffect(() => {
    let live = true;
    loadResource(name).then((value) => { if (live) setState({ name, value: value ?? "missing" }); }, (e: unknown) => { if (live) setError(e); });
    return () => { live = false; };
  }, [name, language]);
  if (error) throw error instanceof Error ? error : new Error(`resources: could not load ${name}.json: ${String(error)}`);
  return state.name === name ? state.value : known ?? "loading";
}
