// The same hand-drawn cyclorama is wrapped onto the 3D set and cropped for Canvas.
import { MARK_SIX } from './lettering.js';

export const wallSpan = 9.7 * Math.PI * 1.14;
export const wallHeight = 9.15;
export const wallBottom = -1.50;

function wash(ctx, x, y, w, h, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(w, h);
  const glow = ctx.createRadialGradient(0,0,0,0,0,1);
  glow.addColorStop(0, color);
  glow.addColorStop(1, color.slice(0,7) + '00');
  ctx.fillStyle = glow;
  ctx.fillRect(-1,-1,2,2);
  ctx.restore();
}

export function cyclorama(classic) {
  const backdrop = document.createElement('canvas');
  backdrop.width = 4096;
  backdrop.height = 1024;
  const ctx = backdrop.getContext('2d');
  ctx.scale(backdrop.width / wallSpan, backdrop.height / wallHeight);
  ctx.translate(wallSpan / 2,0);
  const gradient = ctx.createLinearGradient(0,0,0,wallHeight);
  const stops = classic
    ? ['#746e7e','#baadb4','#d8ced1','#bcb9cf','#7979db','#4447c3']
    : ['#080e27','#102855','#224688','#416ebe','#5984e2','#a3e4ff'];
  [0,0.23,0.51,0.74,0.95,1].forEach((t,i) => gradient.addColorStop(t, stops[i]));
  ctx.fillStyle = gradient;
  ctx.fillRect(-18,0,36,wallHeight);
  for (let x = -15; x <= 15; x += 3) {
    wash(ctx,x,4.3,2.5,6,classic ? '#ffe1c270' : '#75aaff45');
    wash(ctx,x,wallHeight,2.6,2.4,classic ? '#4c54ffa8' : '#9de4ffc9');
    ctx.fillStyle = classic ? '#3331510a' : '#b5dfff12';
    ctx.fillRect(x+1.5,0,0.015,wallHeight);
  }
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  function title(str,x,y,size,space,ink) {
    ctx.font = '600 ' + (size*100) + 'px Arial, "Noto Sans CJK TC", sans-serif';
    ctx.save();
    ctx.translate(x,y);
    ctx.scale(0.01,0.01);
    if ('letterSpacing' in ctx) ctx.letterSpacing = space*100 + 'px';
    ctx.fillStyle = ink;
    ctx.fillText(str,space*50,0);
    ctx.restore();
  }
  if (classic) {
    for (let row = 0; row < 3; row++) {
      for (let i=-3;i<=3;i++) {
        if (!i) continue;
        const name = Math.abs(i + row) % 2 ? MARK_SIX : '六合彩';
        title(name,i * 5.0 - Math.sign(i) * (row % 2 ? 1.1 : -0.6),4.0 + row * 1.93,0.56,0.12,'#39344bc9');
      }
    }
    title('六合彩',0,5.35,0.6,0.13,'#39344b55');
  } else {
    // Fine luminous fan lines follow the curve of the back wall.
    for (const side of [-1,1]) {
      ctx.save();
      ctx.scale(side,1);
      for(let i=0;i<32;i++){
        ctx.beginPath();
        ctx.moveTo(0,9.8 - i * 0.034);
        ctx.bezierCurveTo(6,8.8-i*0.019,10,7.05-i*0.079,16,0.3-i*0.16);
        ctx.lineWidth = i % 8 === 0 ? 0.016 : 0.009;
        ctx.strokeStyle = i % 8 === 0 ? '#d2efff80' : '#badaff52';
        ctx.stroke();
      }
      for(let i=0;i<33;i++){
        const x = 10.6+i*0.19;
        ctx.fillStyle = '#060f2a61';
        ctx.fillRect(x,0,0.115,9.15);
        ctx.fillStyle = '#b0dbff70';
        ctx.fillRect(x,0,0.018,9.15);
      }
      for (const x of [4.5,8.7,12.8]) {
        ctx.save();
        ctx.translate(x,0);ctx.rotate(0.22);
        wash(ctx,0,1,1.7,6.2,'#9ac8ff66');
        ctx.restore();
      }
      ctx.restore();
    }
    wash(ctx,0,5,4.5,6,'#0c194caa');
  }
  ctx.shadowBlur = 0;
  wash(ctx,0,9.12,18,0.45,classic?'#736cffce':'#e3ffff80');
  return backdrop;
}

// Kept off the background texture so the director can fade a sign before cropping its type.
export function studioSign() {
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 448;
  const ctx = canvas.getContext('2d');
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = '#07173fcc';
  ctx.shadowBlur = 16;
  for (const [text,y,size,spacing,ink] of [['六合彩',140,158,36,'#f0f5ff'],[MARK_SIX,325,69,21,'#d4e7ff']]) {
    ctx.font = '600 ' + size + 'px Arial, "Noto Sans CJK TC", sans-serif';
    ctx.fillStyle = ink;
    if ('letterSpacing' in ctx) ctx.letterSpacing = spacing+'px';
    ctx.fillText(text,384+spacing/2,y);
  }
  return canvas;
}

export function floorFinish(classic) {
  const floor = document.createElement('canvas');
  floor.width = floor.height = 1024;
  const ctx = floor.getContext('2d');
  ctx.translate(512,512);
  ctx.scale(32,32);
  ctx.fillStyle = classic ? '#555771' : '#0e162f';
  ctx.fillRect(-16,-16,32,32);
  wash(ctx,0,0,12,12,classic ? '#7c80a3' : '#334a8d');
  for(let i=0;i<16;i++) {
    ctx.rotate(Math.PI/8);
    wash(ctx,0,9.1,2.3,3.9,classic ? '#b0afff4a' : '#88baff80');
    wash(ctx,0,9.8,5,1.1,classic ? '#f0595929' : '#60a0fc50');
  }
  for(const side of [-1,1]){
    wash(ctx,side*1.55,0.94,0.52,3,'#effaff32');
    wash(ctx,side*4.1,-2.8,1.1,4.6,'#baddff30');
  }
  wash(ctx,0,1.1,1.9,3,'#e4f3ff3b');
  wash(ctx,0,1.6,1.1,0.6,'#ff73432e');
  return floor;
}
