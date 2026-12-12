import './style.css';
import './responsive.css';
import './tools.css';
import { setupRound, ReplayTape, validEntry } from './round.js';
import { ticketEditor, laboratory, totals, showDetail } from './panels.js';
import { replayPlayer } from './replay.js';
import { announcer } from './announcer.js';
import { TIME_STEP } from './physics.js';
import { createMachineScene } from './scene.js';
import { MachineSound } from './sound.js';
import { backgroundTheme } from './theme.js';
import { studioDisplay } from './studio-display.js';
import { bindWalkStick } from './joystick.js';
import {
  BALL_COUNT, BALL_NUMBERS, DRAW_COUNT, MAIN_COUNT, PRIZE_DIVISIONS,
  autoPick, ballColor, formatNumber, matchEntry, resultOrder, validNumbers,
} from './rules.js';

const element = id => document.getElementById(id);
const storageKey = 'mark-six-lab:v1';
const historyLimit = 8;
const clockFormat = new Intl.DateTimeFormat('zh-HK', { hour: '2-digit', minute: '2-digit', hour12: false });
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const viewHost = element('machine-view');
const studioDialog = element('studio-dialog');
const orderButton = element('sort-order');
let showOriginal = false;
let roundEntry = [];
const rulesDialog = element('rules-dialog');
const resultBalls = element('result-balls');
const selectionBalls = element('selection-balls');
const historyList = element('history-list');
const drawButton = element('draw');
const quickButton = element('quick');

function loadSettings() {
  try {
    return JSON.parse(window.localStorage.getItem(storageKey)) ?? {};
  } catch {
    return {};
  }
}

const settings = loadSettings();
const musicToggle = element('music-follow');
musicToggle.checked = (settings.backgroundMusic ?? settings.followMusic) !== false;
const theme = backgroundTheme(element('theme-player'), musicToggle, element('music-hint'));
let profile = ['smooth','hd','2d'].includes(settings.quality) ? settings.quality : 'auto';
const view = createMachineScene(viewHost,profile);
const entriesIn = value => Array.isArray(value) ? value.filter(validEntry) : [];
let extraTickets = entriesIn(settings.tickets);
const allEntries = () => selection.length === 6 ? [{bank:[],pool:selection},...extraTickets] : extraTickets;
let originalTickets = [];
let labRows = false;
let selection = validNumbers(settings.selection, MAIN_COUNT) ? settings.selection : [];
function readHistory(data, key='history') {
  return Array.isArray(data[key])
    ? data[key].filter(row => row && Number.isFinite(row.time)
      && Math.abs(row.time) <= 8.64e15 && validNumbers(row.numbers, DRAW_COUNT)).slice(0, historyLimit)
      .map(row=>({...row,entries:row.entries ? entriesIn(row.entries) : null}))
    : [];
}
let history = readHistory(settings);
let experiments = readHistory(settings,'experiments');

let effects;
let soundEnabled = settings.soundEnabled !== false;

// Merge just the changed field so lighting and audio toggles never restore an old ticket or draw.
function persist(changes) {
  try {
    window.localStorage.setItem(storageKey, JSON.stringify({ ...loadSettings(), ...changes }));
  } catch {
    // The current session can still run without storage.
  }
}

function setLook(look) {
  document.documentElement.dataset.look = look;
  view.setLook(look);
  for (const button of document.querySelectorAll('button[data-look]')) {
    button.setAttribute('aria-pressed', String(button.dataset.look === look));
  }
}
setLook(settings.look === 'studio' ? 'studio' : 'night');
for (const button of document.querySelectorAll('button[data-look]')) {
  button.addEventListener('click', () => {
    setLook(button.dataset.look);
    persist({look: button.dataset.look});
    drawUntil = performance.now() + 600;
  });
}

let {machine,recipe,experimental} = setupRound();
let tape = new ReplayTape();
let beforePlayback;
const player = replayPlayer(()=>{
  speaker.stop();
  beforePlayback=lastPreset;
  switchView('close');
  element('machine-state').lastElementChild.textContent='慢鏡重播';
  element('current-ball').hidden=true;
},()=>{
  switchView(beforePlayback);
  stateShown='';
  renderState();
  element('current-ball').hidden=false;
});
element('replay').onclick=()=>player.open(tape,machine.drawn[0]);
let fast = false;
let accumulator = 0;
let lastFrame = performance.now();
let drawUntil = lastFrame + 3000;
let lastRender = 0;
let stateShown = '';

function numberBall(number, options = {}) {
  const ball = document.createElement('span');
  styleBall(ball, number, options);
  return ball;
}

function styleBall(ball, number, { extra = false, placeholder = '·' } = {}) {
  ball.className = ['ball', number ? ballColor(number) : 'empty', extra ? 'extra' : ''].join(' ');
  ball.textContent = number ? formatNumber(number) : placeholder;
  ball.removeAttribute('aria-label');
  ball.removeAttribute('aria-hidden');
  if (extra) ball.setAttribute('aria-label', number ? `特別號碼 ${formatNumber(number)}` : '特別號碼待抽');
  else if (!number) ball.setAttribute('aria-hidden', 'true');
}

function renderResults() {
  const numbers = showOriginal ? machine.drawn : resultOrder(machine.drawn);
  orderButton.hidden = numbers.length !== DRAW_COUNT;
  orderButton.lastElementChild.textContent = showOriginal ? '由細到大' : '出珠次序';
  const balls = Array.from({ length: DRAW_COUNT }, (_, index) => numberBall(numbers[index], {
    extra: index === MAIN_COUNT,
    placeholder: index === MAIN_COUNT ? '特' : String(index + 1),
  }));
  const rewatch = machine.state==='complete' && tape.cues.length===DRAW_COUNT && tape.cues.at(-1).end!=null;
  element('replay').hidden = !rewatch;
  if (rewatch) balls.forEach((ball,i)=>{
    const n = numbers[i];
    const button=document.createElement('button');
    button.type='button';
    button.className=ball.className;
    button.textContent=ball.textContent;
    button.title='重播 '+formatNumber(n)+' 號';
    button.setAttribute('aria-label',(i===MAIN_COUNT?'特別號碼 ':'')+formatNumber(n)+' 號，重播球路');
    button.onclick=()=>player.open(tape,n);
    balls[i]=button;
  });
  resultBalls.replaceChildren(...balls);
  if (machine.state === 'running' && numbers.length) balls[numbers.length - 1].classList.add('arrival');
  element('result-count').textContent = `${machine.drawn.length} / ${DRAW_COUNT}`;
  const latest = machine.drawn.at(-1);
  element('current-ball').hidden = latest === undefined || player.active;
  if (latest !== undefined) {
    const extra = machine.drawn.length === DRAW_COUNT;
    styleBall(element('current-number'), latest, { extra });
    element('current-ball').classList.toggle('special', extra);
    element('current-caption').textContent = extra ? '特別號碼' : `第 ${machine.drawn.length} 粒攪出號碼`;
  }
  renderMatch();
}

orderButton.addEventListener('click', () => {
  showOriginal = !showOriginal;
  element('result-note').textContent = showOriginal ? '按出珠次序顯示。' : displayStates.complete[1];
  renderResults();
});

function renderMatch() {
  const match = matchEntry(selection, machine.drawn);
  const note = element('match-note');
  const isTrial = machine.state === 'complete' && selection.join() !== roundEntry.join();
  const ticketTrial = machine.state==='complete' && JSON.stringify(originalTickets)!==JSON.stringify(extraTickets);
  const entries = allEntries();
  const hits = machine.drawn.filter(n => entries.some(e=>e.bank.includes(n) || e.pool.includes(n)));
  const summary=element('entries-summary');
  summary.hidden=!extraTickets.length;
  summary.textContent=extraTickets.length ? (ticketTrial || isTrial ? '試算 · ' : '')+'合共 '+totals(entries,machine.drawn)+'　›' : '';
  note.dataset.matched = String(Boolean(match?.prize));
  for (const group of [resultBalls, selectionBalls]) {
    for (const ball of group.children) {
      ball.classList.toggle('hit', hits.includes(Number(ball.textContent)) && !ball.classList.contains('empty'));
    }
  }
  if (match) {
    const extra = match.extra ? ' · 中特別號碼' : '';
    note.textContent = (isTrial ? '試算 · ' : '') + `${match.prize ?? '未中獎'} · 中 ${match.main} 個攪出號碼${extra}`;
  } else if (selection.length === MAIN_COUNT) {
    const count = machine.drawn.filter(n => selection.includes(n)).length;
    note.textContent = count ? `暫時中咗 ${count} 個號碼。` : '已揀 6 個號碼，等候開獎。';
  } else if (selection.length) {
    note.textContent = `仲差 ${MAIN_COUNT - selection.length} 個號碼，揀齊或清除就可以攪珠。`;
  } else {
    note.textContent = extraTickets.length ? '額外組合已儲存，可以直接攪珠。' : '揀 6 個號碼，開獎後即時對獎。';
  }
}

function updateControls() {
  const running = machine.state === 'running';
  const partial = selection.length > 0 && selection.length < MAIN_COUNT;
  element('draw-label').textContent = partial ? '未揀齊號碼' : running
    ? '攪珠進行中' : machine.state === 'idle' ? '開始攪珠' : '再攪一輪';
  drawButton.disabled = running || partial;
  quickButton.disabled = partial || (running && fast);
  pickButtons.forEach((button, index) => {
    const selected = selection.includes(BALL_NUMBERS[index]);
    button.setAttribute('aria-pressed', String(selected));
    button.disabled = running || (!selected && selection.length === MAIN_COUNT);
  });
  element('pick-count').textContent = `${selection.length} / ${MAIN_COUNT}`;
  element('clear-pick').disabled = running || selection.length === 0;
  element('auto-pick').disabled = running;
  element('more-tickets').disabled = running;
  element('entries-summary').disabled = running;
}
function renderSelection() {
  selectionBalls.replaceChildren(...Array.from({ length: MAIN_COUNT }, (_, index) => numberBall(selection[index])));
  updateControls();
  renderMatch();
}

function renderHistory() {
  if (!experiments.length) labRows=false;
  element('history-switch').hidden=!experiments.length;
  element('normal-rows').setAttribute('aria-pressed', String(!labRows));
  element('lab-rows').setAttribute('aria-pressed', String(labRows));
  const records=labRows ? experiments : history;
  element('history-empty').hidden = records.length > 0;
  element('history-count').textContent = records.length ? records.length+' 輪' : '';
  const rows = records.map(record => {
    const row = document.createElement('li');
    row.className = 'history-row';
    const inspect = document.createElement('button');
    inspect.type='button';
    inspect.title='開獎詳情及下載結果圖';
    inspect.onclick=()=>showDetail(record,labRows,numberBall,r=>openLab(r,'從紀錄載入',machine.state==='running'));
    const time = document.createElement('time');
    time.dateTime = new Date(record.time).toISOString();
    time.textContent = clockFormat.format(record.time);
    const balls = document.createElement('span');
    balls.className = 'history-balls';
    resultOrder(record.numbers).forEach((number,index)=>balls.append(numberBall(number,{extra:index===MAIN_COUNT})));
    inspect.append(time,balls);
    row.append(inspect);
    return row;
  });
  historyList.replaceChildren(...rows);
}
element('normal-rows').onclick=()=>{labRows=false;renderHistory();};
element('lab-rows').onclick=()=>{labRows=true;renderHistory();};

const displayStates = {
  idle: ['已上珠', '49 粒號碼球已放入機頂珠架。'],
  loading: ['開閘落珠', '號碼球由機頂珠架跌入球腔。'],
  running: ['攪珠中', '攪珠進行中，號碼按出珠次序顯示。'],
  lift: ['中央升球', '升降桿將底部集球口嘅號碼球送上機頂。'],
  rail: ['號碼球入軌', '號碼球沿弧形軌道滾入展示位置。'],
  fast: ['快抽中', '快抽中，稍後顯示全部 7 個號碼。'],
  complete: ['開獎完成', '六個攪出號碼已由細排到大。'],
};

function renderState() {
  const running = machine.state === 'running';
  let mode = machine.state;
  if (running) {
    if (machine.inFeed > 0) mode = 'loading';
    else if (fast) mode = 'fast';
    else if (machine.release) mode = machine.release.phase;
  }
  const controlsState = fast ? mode + '-fast' : mode;
  if (controlsState === stateShown) return;
  stateShown = controlsState;

  const state = element('machine-state');
  state.dataset.state = mode === 'fast' ? 'running' : mode;
  const [label, note] = displayStates[mode];
  state.lastElementChild.textContent = (experimental ? '實驗 · ' : '') + label;
  element('result-note').textContent = note;
  element('quick-label').textContent = running && !fast ? '加速完成' : '快抽';
  updateControls();
}

function closeRound() {
  const latest = loadSettings();
  const key=experimental?'experiments':'history';
  const saved = Array.isArray(latest[key]) ? readHistory(latest,key) : (experimental?experiments:history);
  const records=[{time:Date.now(),numbers:[...machine.drawn],entries:allEntries(),recipe},...saved].slice(0,historyLimit);
  if (experimental) experiments=records;
  else history=records;
  labRows=experimental;
  persist({[key]:records});
  renderHistory();
  const main = resultOrder(machine.drawn).slice(0, MAIN_COUNT).map(formatNumber).join('、');
  element('announcement').textContent = `開獎完成。攪出號碼 ${main}。特別號碼 ${formatNumber(machine.drawn[MAIN_COUNT])}。`;
}

function resetMachine(config) {
  player.close();
  speaker.stop();
  ({machine, recipe, experimental} = setupRound(config));
  tape = new ReplayTape();
  stateShown = '';
  showOriginal = false;
  effects?.silence(machine);
  accumulator = 0;
  fast = false;
  drawUntil = performance.now() + 3000;
  element('remaining').textContent = String(BALL_COUNT);
  element('announcement').textContent = '';
  renderResults();
  renderState();
}

function startDraw(accelerate) {
  if (soundEnabled) enableEffects();
  if (element('speak').checked) speaker.preload();
  if (machine.state === 'running') {
    if (accelerate) fast = true;
  } else {
    if (machine.state !== 'idle') resetMachine();
    fast = accelerate;
    accumulator = 0;
    lastFrame = performance.now();
    roundEntry = [...selection];
    originalTickets = [...extraTickets];
    machine.start();
    tape.capture(machine);
  }
  machine.accelerated=fast;
  renderState();
}

function frame(now) {
  if (player.active) {
    lastFrame = now;
    view.render(player.frame(now));
    window.requestAnimationFrame(frame);
    return;
  }
  const active = machine.state === 'running';
  const showDrop = machine.inFeed > 0 && (!fast || !reducedMotion.matches);
  const speed = active && fast && !showDrop ? 22 : 1;
  const elapsed = Math.max(0, (now - lastFrame) / 1000);
  accumulator = Math.min(2.75, accumulator + Math.min(showDrop ? 0.34 : 1, elapsed) * speed);
  lastFrame = now;
  const cutoff = performance.now() + Math.min(32, Math.max(10, elapsed * 180));
  let changed = false;
  let released;
  let peak = 0;
  while (accumulator >= TIME_STEP) {
    released = machine.advance();
    if (active) tape.capture(machine);
    peak = Math.max(peak, machine.impact);
    accumulator -= TIME_STEP;
    if (released !== undefined) {
      changed = true;
    }
    if (active && machine.state !== 'running') {
      drawUntil = now + 3000;
      accumulator = 0;
      break;
    }
    if (speed > 1 && performance.now() > cutoff) break;
  }
  if (active && soundEnabled && effects?.context.state === 'running') effects.update(machine, peak, speed > 1);

  if (active) {
    const remaining = String(machine.balls.length);
    if (element('remaining').textContent !== remaining) element('remaining').textContent = remaining;
    if (changed) {
      if (element('speak').checked) {
        const ns=machine.drawn;
        if (machine.state==='complete') speaker.say(fast ? [50,...resultOrder(ns).slice(0,6),0,ns[6]] : [0,ns[6]],voiceLevel());
        else if (!fast) speaker.say([ns.at(-1)],voiceLevel());
      }
      renderResults();
      if (machine.state === 'complete') {
        closeRound();
      } else if (!fast) {
        element('announcement').textContent = `第 ${machine.drawn.length} 粒，${formatNumber(machine.drawn.at(-1))} 號。`;
      }
    }
    renderState();
  }

  if (active || studioDialog.matches(':modal') || now < drawUntil || now - lastRender > 180) {
    view.render(machine);
    lastRender = now;
  }
  window.requestAnimationFrame(frame);
}

const pickButtons = BALL_NUMBERS.map(number => {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = formatNumber(number);
  button.className = `ball ${ballColor(number)}`;
  button.addEventListener('click', () => {
    const next = selection.includes(number)
      ? selection.filter(n => n !== number)
      : [...selection, number];
    if (next.length <= MAIN_COUNT) setTicket(next);
  });
  return button;
});
element('number-grid').append(...pickButtons);

function setTicket(numbers) {
  selection = numbers.sort((a, b) => a - b);
  if (!selection.length || selection.length === MAIN_COUNT) persist({selection});
  renderSelection();
}
element('auto-pick').addEventListener('click', () => setTicket(autoPick()));
element('clear-pick').addEventListener('click', () => setTicket([]));
window.addEventListener('storage', event => {
  if (event.key !== storageKey) return;
  history = readHistory(loadSettings());
  experiments = readHistory(loadSettings(),'experiments');
  renderHistory();
});

for (const division of PRIZE_DIVISIONS) {
  const row = document.createElement('tr');
  for (const value of [division.name, String(division.main), division.extra ? '✓' : '—']) {
    row.insertCell().textContent = value;
  }
  element('prizes').append(row);
}
element('open-rules').addEventListener('click', () => rulesDialog.showModal());

const soundButton = element('sound');
const Audio = window.AudioContext ?? window.webkitAudioContext;
function soundLabel() {
  soundButton.setAttribute('aria-pressed', String(soundEnabled));
  soundButton.title = soundEnabled ? '關閉機械聲效' : '開啟機械聲效';
  element('sound-label').textContent = soundEnabled ? '音效開' : '音效關';
}
function enableEffects() {
  if (!Audio) return;
  try {
    effects ??= new MachineSound(new Audio());
    effects.master.value=element('fx-volume').valueAsNumber/100;
    if (effects.context.state !== 'running') effects.context.resume().catch(() => {});
  } catch {
    soundEnabled = false;
    soundLabel();
  }
}
soundLabel();
if (!Audio) soundButton.hidden = true;
soundButton.addEventListener('click', () => {
  soundEnabled = !soundEnabled;
  effects?.silence(machine);
  if (soundEnabled) enableEffects();
  soundLabel();
  persist({soundEnabled});
});
musicToggle.addEventListener('change', () => persist({backgroundMusic: musicToggle.checked}));

const musicButton = element('music-button');
const audioDeck = element('audio-deck');
function setMusicPanel(open) {
  audioDeck.hidden = !open;
  musicButton.setAttribute('aria-expanded', String(open));
  if (open) element('close-audio').focus({preventScroll:true});
}
musicButton.addEventListener('click', () => setMusicPanel(audioDeck.hidden));
element('close-audio').addEventListener('click', () => {
  setMusicPanel(false);
  musicButton.focus({ preventScroll:true });
});
document.addEventListener('pointerdown', event => {
  if (!audioDeck.hidden && !audioDeck.contains(event.target) && !musicButton.contains(event.target)) setMusicPanel(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !audioDeck.hidden) {
    event.preventDefault();
    element('close-audio').click();
  }
});

document.addEventListener('visibilitychange', () => {
  lastFrame = performance.now();
  accumulator = 0;
  if (document.hidden) speaker.stop();
  if (!effects) return;
  effects.silence(machine);
  if (document.hidden) effects.context.suspend().catch(() => {});
  else effects.context.resume().catch(() => {});
});

const stick = element('walk-stick');
const releaseStick = bindWalkStick(stick, (x, y) => view.setStick(x, y));
const viewButtons = [...document.querySelectorAll('[data-view]')];
let lastPreset = reducedMotion.matches ? 'front' : 'director';
function switchView(name) {
  viewButtons.find(b=>b.dataset.view===name)?.click();
}
for (const button of viewButtons) {
  button.addEventListener('click', () => {
    releaseStick();
    lastPreset = button.dataset.view;
    view.setView(lastPreset);
    drawUntil = performance.now() + 650;
    for (const choice of viewButtons) choice.setAttribute('aria-pressed', String(choice === button));
  });
}

const exploreButton = element('explore');
const display = studioDisplay(element('studio-panel'), () => leaveStudio());
const navTools = element('navigation-tools');
const consoleButton = element('studio-console');
const help = element('explore-help');
const navButtons = [...navTools.querySelectorAll('[data-navigation]')];
let navMode = 'walk';
let leavingStudio = false;
let helpTimer;

function showNavigationHelp() {
  clearTimeout(helpTimer);
  help.classList.remove('quiet');
  helpTimer = setTimeout(() => help.classList.add('quiet'), 5500);
}
function navigationMode(mode) {
  releaseStick();
  navMode = mode;
  view.setNavigationMode(mode);
  studioDialog.dataset.navMode = mode;
  for (const button of navButtons) button.setAttribute('aria-pressed', String(button.dataset.navigation === mode));
  const walking = mode === 'walk';
  stick.hidden = !studioDialog.matches(':modal') || !walking;
  help.querySelector('.pointer-help').textContent = walking ? '拖曳望四周 · WASD 行走 · Shift 快行 · Q／E 升降' : '拖曳環繞 · 滾輪拉近指住嘅位置 · 右鍵平移';
  help.querySelector('.touch-help').textContent = walking ? '左邊搖桿行走 · 右邊拖曳望四周 · 雙指拉近' : '單指環繞 · 雙指平移或縮放';
  showNavigationHelp();
}
for (const button of navButtons) button.addEventListener('click', () => navigationMode(button.dataset.navigation));
element('studio-home').addEventListener('click', () => {
  viewButtons.find(button => button.dataset.view === 'front').click();
  showNavigationHelp();
});
function setConsole(open) {
  studioDialog.dataset.console = open ? 'open' : 'closed';
  consoleButton.setAttribute('aria-expanded', String(open));
}
consoleButton.addEventListener('click', () => setConsole(studioDialog.dataset.console !== 'open'));
viewHost.addEventListener('studio-navigate', () => {
  for (const button of viewButtons) button.setAttribute('aria-pressed', 'false');
  clearTimeout(helpTimer);
  helpTimer = setTimeout(() => help.classList.add('quiet'), 1800);
});

function enterStudio() {
  if (studioDialog.matches(':modal')) return;
  setMusicPanel(false);
  display.lock();
  studioDialog.close();
  studioDialog.removeAttribute('role');
  studioDialog.setAttribute('aria-describedby', 'explore-help');
  studioDialog.showModal();
  display.enterNative();
  view.setExplore(true);
  navigationMode(navMode);
  setConsole(false);
  navTools.hidden = false;
  element('camera-memory').hidden=false;
  exploreButton.lastElementChild.textContent = '離開現場';
  exploreButton.setAttribute('aria-expanded', 'true');
  help.hidden = false;
  exploreButton.focus({ preventScroll: true });
}
viewHost.addEventListener('click', enterStudio);
exploreButton.addEventListener('click', () => studioDialog.matches(':modal') ? leaveStudio() : enterStudio());
async function leaveStudio() {
  if (leavingStudio || !studioDialog.matches(':modal')) return;
  leavingStudio = true;
  setMusicPanel(false);
  await display.exitNative();
  releaseStick();
  clearTimeout(helpTimer);
  navTools.hidden = true;
  element('camera-memory').hidden=true;
  element('camera-toast').hidden=true;
  stick.hidden = true;
  studioDialog.close();
  studioDialog.removeAttribute('aria-describedby');
  studioDialog.show();
  view.setExplore(false);
  view.setView(lastPreset);
  for (const button of viewButtons) button.setAttribute('aria-pressed', String(button.dataset.view === lastPreset));
  exploreButton.lastElementChild.textContent = '入現場';
  exploreButton.setAttribute('aria-expanded', 'false');
  help.hidden = true;
  drawUntil = performance.now() + 750;
  exploreButton.focus({ preventScroll: true });
  display.unlock();
  leavingStudio = false;
}
studioDialog.addEventListener('cancel', event => {
  event.preventDefault();
  leaveStudio();
});

drawButton.addEventListener('click', () => startDraw(false));
quickButton.addEventListener('click', () => startDraw(true));
element('reset').addEventListener('click', () => resetMachine());

for (const btn of document.querySelectorAll('[data-close]')) btn.onclick=()=>btn.closest('dialog').close();
const openLab=laboratory(config=>{
  resetMachine(config);
  element('studio-panel').scrollIntoView({block:'nearest'});
});
function lab() {
  openLab(recipe, machine.state==='idle'?'使用目前珠架':'沿用呢輪參數', machine.state==='running');
}
element('experiments').onclick=lab;
element('lab-link').onclick=()=>{element('settings').close();lab();};
ticketEditor(()=>extraTickets, tickets=>{
  extraTickets=tickets;
  persist({tickets});
  renderMatch();
},()=>machine.drawn);

function qualityStatus() {
  for(const b of element('quality').children) b.setAttribute('aria-pressed',String(profile===b.dataset.quality));
  element('quality-label').textContent=view.mode==='2d' && profile!=='2d'
    ? 'WebGL 暫時不可用，已改用 2D。'
    : ({auto:'按畫面速度調整陰影、球面細節同解像度。',smooth:'簡化球面同反光，關閉動態陰影。',hd:'保留高解像度、反光同動態陰影。','2d':'使用輕量平面畫面，保留相同物理計算。'})[profile];
}
element('open-settings').onclick=()=>{qualityStatus();element('settings').showModal();};
for (const b of element('quality').children) b.onclick=()=>{
  profile=b.dataset.quality;
  view.setQuality(profile);
  persist({quality:profile});
  drawUntil=performance.now()+1000;
  qualityStatus();
};

const voiceLevel=()=>element('voice-volume').valueAsNumber/100;
const speaker=announcer({
  duck:active=>theme.duck(active && element('duck').checked),
},()=>{
  enableEffects();
  return effects?.context;
},()=>{element('voice-message').textContent='廣東話錄音載入失敗，請再試。';});
for (const id of ['fx-volume','voice-volume']) {
  const input=element(id);
  if (Number.isFinite(settings[id])) input.value=settings[id];
  input.nextElementSibling.value=input.value+'%';
  input.oninput=()=>{
    input.nextElementSibling.value=input.value+'%';
    if (effects) effects.master.value=element('fx-volume').valueAsNumber/100;
    speaker.setLevel(voiceLevel());
  };
  input.onchange=()=>persist({[id]:input.valueAsNumber});
}
for (const id of ['speak','duck']) {
  const check=element(id);
  check.checked=settings[id]!==false;
  check.onchange=()=>{
    persist({[id]:check.checked});
    if (!check.checked) speaker.stop();
  };
}
element('test-voice').onclick=()=>{
  element('voice-message').textContent=voiceLevel()?'':'請喺設定調高廣東話音量。';
  enableEffects();
  speaker.say([0,18],voiceLevel());
};

let favorite=settings.camera;
let toastTimer;
function toast(message) {
  clearTimeout(toastTimer);
  const tip=element('camera-toast');
  tip.textContent=message;
  tip.hidden=false;
  toastTimer=setTimeout(()=>{tip.hidden=true;},1600);
}
element('recall-camera').disabled=!favorite;
element('face').onclick=()=>{ releaseStick(); view.faceMachine(); toast('已望返攪珠機'); };
element('save-camera').onclick=()=>{
  favorite=view.snapshot();
  persist({camera:favorite});
  element('recall-camera').disabled=false;
  toast('已收藏目前鏡位');
};
element('recall-camera').onclick=()=>{ releaseStick();view.restore(favorite);toast('已返回收藏鏡位'); };
switchView(lastPreset);

renderResults();
renderSelection();
renderHistory();
renderState();
view.render(machine);
window.requestAnimationFrame(frame);
