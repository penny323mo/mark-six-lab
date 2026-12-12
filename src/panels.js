import {BALL_NUMBERS, PRIZE_DIVISIONS, ballColor, formatNumber, resultOrder, shuffledNumbers} from './rules.js';
import {lines, totalLines, scoreEntries, validRecipe, MODEL} from './round.js';

const $ = id => document.getElementById(id);
const fmt = value => value.toLocaleString('en-US');
const display = numbers => numbers.map(formatNumber).join(' · ');
const asc = (a,b) => a-b;
function text(tag, content) {
  const node=document.createElement(tag);
  node.textContent=content;
  return node;
}
function select(group, data, key) {
  for (const b of $(group).children) b.setAttribute('aria-pressed',String(b.dataset[data]===key));
}
function entryName({bank,pool}) {
  return bank.length ? '膽 '+display(bank)+'　拖 '+display(pool)
    : (pool.length===6 ? '單式　' : '複式　')+display(pool);
}
export function totals(entries, draw) {
  const scores=scoreEntries(entries,draw);
  const prizes=scores?.map((count,i) => count ? PRIZE_DIVISIONS[i].name+' × '+fmt(count) : '').filter(Boolean);
  return fmt(totalLines(entries))+' 注'+(scores ? ' · '+(prizes.join('、') || '未中獎') : '');
}

export function ticketEditor(getTickets, save, getDraw) {
  const dialog=$('tickets');
  let bank=[], pool=[], kind='single', part='pool';
  function slot(n) {
    return bank.includes(n) ? bank : pool.includes(n) ? pool : null;
  }
  const buttons=BALL_NUMBERS.map(n => {
    const b=text('button',formatNumber(n));
    b.className='ball '+ballColor(n);
    b.onclick=()=>{
      const remove=slot(n);
      if (remove) remove.splice(remove.indexOf(n),1);
      else (part==='bank' ? bank : pool).push(n);
      render();
    };
    return b;
  });
  $('extra-grid').append(...buttons);
  function clear() {
    bank=[]; pool=[];
    part=kind==='banker'?'bank':'pool';
    render();
  }
  function render() {
    select('entry-types','kind',kind);
    $('bank-types').hidden=kind!=='banker';
    select('bank-types','part',part);
    buttons.forEach((b,i)=>{
      const selected=slot(i+1);
      b.setAttribute('aria-pressed', String(!!selected));
      b.classList.toggle('bank',selected===bank);
      b.disabled=!selected && ((part==='bank' && bank.length>=5) || (kind==='single' && pool.length===6));
    });
    const count=lines({bank,pool});
    const ok=count && (kind==='multi'?pool.length>=7:kind==='banker'?bank.length>=1:true);
    $('entry-note').textContent=(kind==='banker' ? bank.length+' 膽 · '+pool.length+' 配腳' : '已揀 '+pool.length+' 個')+
      '　'+(ok ? '共 '+fmt(count)+' 注' : kind==='multi'?'複式最少 7 個號碼':kind==='banker'?'揀 1 至 5 個膽，連配腳最少 6 個':'單式揀 6 個號碼');
    $('add-entry').disabled=!ok;
    $('empty-entry').disabled=!bank.length && !pool.length;
  }
  function list() {
    const tickets=getTickets();
    const saved=$('saved-entries');
    saved.replaceChildren();
    if (!tickets.length) return;
    saved.append(text('h3','額外組合 · '+totals(tickets,getDraw())));
    tickets.forEach((entry,i)=>{
      const box=document.createElement('div');
      const label=text('div',entryName(entry));
      label.append(text('p',totals([entry],getDraw())));
      const remove=text('button','移除');
      remove.setAttribute('aria-label','移除第 '+(i+1)+' 組');
      remove.onclick=()=>{save(getTickets().filter((_,j)=>j!==i));list();};
      box.append(label,remove); saved.append(box);
    });
  }
  for (const b of $('entry-types').children) b.onclick=()=>{kind=b.dataset.kind;clear();};
  for (const b of $('bank-types').children) b.onclick=()=>{part=b.dataset.part;render();};
  $('empty-entry').onclick=clear;
  $('random-entry').onclick=()=>{
    const ns=shuffledNumbers();
    bank=kind==='banker'?ns.splice(0,2):[];
    pool=ns.slice(0,kind==='banker'?5:kind==='multi'?7:6);
    render();
  };
  $('add-entry').onclick=()=>{
    save([...getTickets(),{bank:bank.sort(asc),pool:pool.sort(asc)}]);
    clear(); list();
    $('saved-entries').lastElementChild.scrollIntoView({block:'nearest'});
  };
  $('entries-summary').onclick=$('more-tickets').onclick=()=>{
    if ($('more-tickets').disabled) return;
    clear();list();dialog.showModal();dialog.scrollTop=0;
  };
}

export function laboratory(prepare) {
  let source;
  const form=$('lab-form');
  function readouts() {
    for(const [name,suffix] of [['motor','×'],['delay',' 秒'],['friction',''],['restitution','']]) {
      $(name).nextElementSibling.value=$(name).value+suffix;
    }
  }
  function restore() {
    for(const field of ['seed','motor','delay','restitution','friction']) $(field).value=source[field];
    $('layout').value='original';
    readouts();
  }
  form.oninput=readouts;
  $('lab-reset').onclick=restore;
  form.onsubmit=e=>{
    e.preventDefault();
    const layout=$('layout').value;
    const recipe={version:MODEL,rack:layout==='ordered'?[...BALL_NUMBERS]:layout==='shuffle'?shuffledNumbers():[...source.rack]};
    for(const field of ['seed','motor','delay','restitution','friction']) recipe[field]=$(field).valueAsNumber;
    if (!validRecipe(recipe)) return;
    $('lab').close();
    prepare(recipe);
  };
  return (recipe, description, running)=>{
    source=recipe;
    restore();
    $('lab-source').textContent='模型 '+MODEL+'　·　'+description;
    $('lab-go').disabled=running;
    $('lab-go').textContent=running?'攪珠進行中':'套用並上珠';
    $('lab').showModal();
  };
}

// Deliberately narrow inputs: a share image never receives ticket data.
function saveImage(numbers,time,experiment) {
  const canvas=document.createElement('canvas');
  canvas.width=1200; canvas.height=630;
  const c=canvas.getContext('2d');
  const bg=c.createLinearGradient(0,0,1200,630);
  bg.addColorStop(0,'#1c355b');bg.addColorStop(1,'#081022');
  c.fillStyle=bg;c.fillRect(0,0,1200,630);
  c.strokeStyle='#8bbfff24';c.lineWidth=1.5;
  for(let i=0;i<28;i++){
    c.beginPath();c.moveTo(0,460+i*5);
    c.bezierCurveTo(280,600,970,500,1200,90+i*8);c.stroke();
  }
  const write=(value,x,y,size,color,align='left')=>{
    c.font='700 '+size+'px Arial, "PingFang TC", sans-serif';
    c.textAlign=align;c.textBaseline='middle';c.fillStyle=color;c.fillText(value,x,y);
  };
  write('MARK SIX LAB',70,86,29,'#ffda92');
  write(experiment?'實驗室 · 模擬結果':'六合彩 · 模擬結果',70,172,58,'#fff');
  write(new Date(time).toLocaleString('zh-HK'),1130,90,25,'#d0def3','right');
  const circle=(x,r,color)=>{
    c.beginPath();c.arc(x,335,r,0,Math.PI*2);c.fillStyle=color;c.fill();
  };
  resultOrder(numbers).forEach((n,i)=>{
    const x=i===6?1052:137+137*i;
    if (i===6) {
      write('+',931,335,44,'#ffda92','center');
      circle(x,69,'#ffda92');circle(x,65,'#101c34');
      write('特別號碼',x,454,26,'#ffda92','center');
    }
    circle(x,59,{red:'#e12847',green:'#11976b',blue:'#287ee6'}[ballColor(n)]);
    circle(x,44,'#fff');write(formatNumber(n),x,338,50,'#111b2f','center');
  });
  write('獨立模擬 · 純供娛樂 · 非官方開獎結果',70,555,28,'#b7cae7');
  const link=document.createElement('a');
  link.download='mark-six-simulation-'+time+'.png';
  link.href=canvas.toDataURL('image/png');
  link.click();
}
export function showDetail(record, experiment, makeBall, rerun) {
  const {numbers,time,entries,recipe}=record;
  $('timestamp').textContent=(experiment?'實驗紀錄':'模擬攪珠')+' · '+new Date(time).toLocaleString('zh-HK');
  const strip=document.createElement('div');
  strip.className='result-balls';
  strip.append(...resultOrder(numbers).map((n,i)=>makeBall(n,{extra:i===6})));
  $('record-strip').replaceChildren(strip);
  $('raw-order').textContent='出珠次序　'+display(numbers.slice(0,6))+' ＋ '+formatNumber(numbers[6]);
  const detail=$('record-tickets');
  detail.replaceChildren(text('h3','開局選號'));
  if (!entries?.length) detail.append(text('p',entries?'今輪冇選號。':'舊紀錄未有保存選號。'));
  else {
    detail.append(text('strong',totals(entries,numbers)));
    for (const entry of entries) detail.append(text('p',entryName(entry)),text('span',totals([entry],numbers)));
  }
  $('rerun').hidden=!validRecipe(recipe);
  if (validRecipe(recipe)) {
    const info=document.createElement('details');
    info.append(text('summary','模型 '+recipe.version+' · 種子 '+recipe.seed+' · 排位'));
    info.append(text('p','轉速 '+recipe.motor+'× · 延遲 '+recipe.delay+' 秒 · 摩擦 '+recipe.friction+' · 回彈 '+recipe.restitution));
    for(let lane=0;lane<5;lane++) info.append(text('p','槽 '+(lane+1)+'　'+display(recipe.rack.slice(lane*10,lane*10+10))));
    detail.append(info);
    $('rerun').onclick=()=>{ $('detail').close(); rerun(recipe); };
  }
  $('save-image').onclick=()=>saveImage(numbers,time,experiment);
  $('detail').showModal();
  $('detail').scrollTop=0;
}
