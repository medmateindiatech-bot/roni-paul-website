// Section order and nav shared by the server-rendered home page and its client islands.
import { NEWS, TALKS, youtubeId } from "./media";


/* Sections that only appear once they have real content. */
export const SHOW_TALKS = TALKS.some(t => youtubeId(t.url));
/* "In the news" shows only once someone else has covered him (his own channels do not count). */
export const SHOW_NEWS = NEWS.some(n => n.kind !== "Own channel");
export const SECTION_ORDER = ["about", "scratch", "medmate", ...(SHOW_TALKS ? ["talks"] : []), "gallery", "pov", "speaking", "writing", ...(SHOW_NEWS ? ["news"] : []), "faq", "contact"];
export const num = (id: string) => String(SECTION_ORDER.indexOf(id) + 1).padStart(2, "0");

export const NAV = [
  ["#about", "About"],
  ["#scratch", "Playbook"],
  ["#medmate", "MedMate"],
  ...(SHOW_TALKS ? [["#talks", "Talks"]] : []),
  ["#gallery", "Photos"],
  ["#writing", "Essays"],
  ["#faq", "FAQ"],
];
