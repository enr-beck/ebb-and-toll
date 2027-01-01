/* The addresses of the game, and pages on the website of Soft Cap Games. */
import type { LanguageId } from './lang/index.ts';

/* Where players find the game for now: GitHub Pages. Once it runs on our own server, this is SERVER. */
export const ADDRESS = 'https://enr-beck.github.io/ebb-and-toll/';
/* Our own server, prepared in deploy/, see "Publishing" in README.md */
export const SERVER = 'https://ebb-and-toll.softcapgames.com/';
const WEBSITE = 'https://www.softcapgames.com/';

export const legalPage = (page: string, language: LanguageId) => `${WEBSITE}${language}/${page}/`;
