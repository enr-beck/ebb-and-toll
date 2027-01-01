import { chronicle, isRunning } from './chronicle.ts';
import { chooseHero, drawScene, openDialog, prepareGame, resume } from './game.ts';
import { chosenLanguage, fillLanguageMenu, language, texts, useLanguage } from './i18n.ts';
import { startServiceWorker, version } from './pwa.ts';
import { run } from './rules.ts';
import { useSound } from './sound.ts';
import { $, show } from './view.ts';
import { drawUnread } from './whats-new.ts';

function drawStart() {
  $('language', HTMLSelectElement).value = language;
  const [name = '', subtitle = ''] = texts.title.split(': ');
  $('name').textContent = name;
  $('subtitle').textContent = subtitle;
  $('resume').hidden = !isRunning();
  /* Only one button stands out: what most players want next */
  $('play').classList.toggle('plain', isRunning());
  $('resume').textContent = isRunning()
    ? texts.start.resume(texts.heroes[run.hero].name, run.chapter)
    : '';
  $('version').textContent = version && texts.start.version(version.slice(0, 4));
  drawUnread();
}
function goHome() {
  drawStart();
  show('start');
  drawScene();
  $(isRunning() ? 'resume' : 'play').focus({ preventScroll: true });
}

fillLanguageMenu($('language', HTMLSelectElement), drawStart);
prepareGame(goHome);
$('play').onclick = () => {
  useSound(chronicle.sound);
  chooseHero();
};
$('resume').onclick = () => {
  useSound(chronicle.sound);
  resume();
};
$('open-chronicle').onclick = () => openDialog('chronicle');
$('open-rules').onclick = () => openDialog('rules');
$('open-settings').onclick = () => openDialog('settings');

useLanguage(chosenLanguage());
drawStart();
drawScene();
startServiceWorker();
/* Anything that opens by itself, makes sounds or runs against the clock at the start has to wait for the
   intro: softCapSplash.done.then(…). See the README of soft-cap-brand. */
