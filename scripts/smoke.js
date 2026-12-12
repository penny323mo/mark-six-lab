import { chromium } from 'playwright-core';
import { createServer } from 'node:http';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { extname } from 'node:path';
import assert from 'node:assert/strict';

const types={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.mp3':'audio/mpeg','.woff2':'font/woff2'};
const server=createServer(async (request,response)=>{
  const path=request.url==='/' ? '/index.html' : request.url;
  try {
    if (!/^\/(?:index\.html|assets\/[\w.-]+)$/.test(path)) throw Error();
    const data=await readFile('dist'+path);
    response.writeHead(200,{'Content-Type':types[extname(path)]}).end(data);
  } catch { response.writeHead(404).end(); }
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const url='http://127.0.0.1:'+server.address().port+'/';
const errors=[];
let browser;
try {
  browser=await chromium.launch({
    executablePath:process.env.CHROME_PATH || (existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined),
    args:['--disable-webgl'],
  });
  async function open(options) {
    const page=await browser.newPage(options);
    page.on('pageerror',e=>errors.push(e.message));
    await page.route('https://**/*',r=>r.abort());
    await page.goto(url);
    await page.waitForSelector('#machine-view[data-renderer] canvas');
    return page;
  }
  const pc=await open({reducedMotion:'reduce'});
  const voice=pc.waitForResponse(r=>r.url().endsWith('.mp3'));
  await pc.click('#music-button');
  await pc.click('#test-voice');
  assert.ok((await voice).ok());
  await pc.click('#close-audio');
  await pc.click('#draw');
  await pc.waitForTimeout(1200);
  assert.equal(await pc.textContent('#result-count'),'0 / 7');
  assert.ok(await pc.isDisabled('#draw'));
  assert.equal(await pc.textContent('#voice-message'),'');
  await pc.click('#quick');
  await pc.waitForFunction(()=>document.querySelector('#result-count').textContent==='7 / 7');
  const numbers=(await pc.locator('#result-balls button').allTextContents()).map(Number);
  assert.equal(new Set(numbers).size,7);
  assert.deepEqual(numbers.slice(0,6),numbers.slice(0,6).sort((a,b)=>a-b));
  await pc.click('#result-balls .extra');
  await pc.click('#exit-replay');
  assert.equal(await pc.locator('.history-row').count(),1);
  await pc.close();
  console.log('Reduced motion, normal speed, voice, quick finish, sorting and replay passed');

  const phone=await open({isMobile:true,hasTouch:true,viewport:{width:390,height:844}});
  for (const width of [320,360,375,381,390,400,414,416,430,441,700,701,768,820]) {
    await phone.setViewportSize({width,height:844});
    const singleLine=await phone.evaluate(()=>{
      const title=document.querySelector('.brand h1');
      const menu=document.querySelector('nav').getBoundingClientRect();
      return title.offsetHeight<=parseFloat(getComputedStyle(title).lineHeight)+1 &&
        title.getBoundingClientRect().right<=menu.left && menu.right<=innerWidth;
    });
    assert.ok(singleLine,'Header must fit at '+width+'px');
  }
  await phone.setViewportSize({width:390,height:844});
  await phone.tap('#explore');
  await phone.tap('#studio-console');
  for (const [width,height] of [[568,320],[320,568],[844,390],[390,844]]) {
    await phone.setViewportSize({width,height});
    await phone.waitForTimeout(250);
    const clipped=await phone.evaluate(()=>{
      const controls=document.querySelectorAll('#studio-panel button, #result-balls .ball');
      return [...controls].filter(el=>{
        const {left,top,bottom,right,width,height}=el.getBoundingClientRect();
        if (!width || !height) return false;
        return left < -1 || top < -1 || right>innerWidth+1 || bottom>innerHeight+1 ||
          (el.matches('button') && !el.contains(document.elementFromPoint(left+width/2,top+height/2)));
      }).map(el=>el.id||el.innerText);
    });
    assert.deepEqual(clipped,[],width+'x'+height+' controls '+clipped.join(', '));
  }
  await phone.tap('#explore');
  assert.deepEqual(errors,[]);
  console.log('Touch, fullscreen controls, portrait and landscape passed');
} finally {
  await browser?.close();
  server.close();
}
