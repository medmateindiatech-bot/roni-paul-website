// Section order and nav shared by the server-rendered home page and its client islands.
import { NEWS, TALKS, youtubeId } from "./media";


/* Sections that only appear once they have real content. */
export const SHOW_TALKS = TALKS.some(t => youtubeId(t.url));
export const SHOW_NEWS = NEWS.length > 0;
export const SECTION_ORDER = ["about", "journey", "scratch", "medmate", ...(SHOW_TALKS ? ["talks"] : []), "gallery", "pov", "speaking", "writing", ...(SHOW_NEWS ? ["news"] : []), "press", "faq", "contact"];
export const num = (id: string) => String(SECTION_ORDER.indexOf(id) + 1).padStart(2, "0");

export const NAV = [
  ["#about", "About"],
  ["#journey", "Journey"],
  ["#scratch", "Playbook"],
  ["#medmate", "MedMate"],
  ...(SHOW_TALKS ? [["#talks", "Talks"]] : []),
  ["#gallery", "Photos"],
  ["#writing", "Essays"],
  ["#press", "Press kit"],
];
