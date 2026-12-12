var Cn=Object.freeze(Array.from({length:49},(n,t)=>t+1)),mi=Object.freeze([{name:"\u982D\u734E",main:6,extra:!1},{name:"\u4E8C\u734E",main:5,extra:!0},{name:"\u4E09\u734E",main:5,extra:!1},{name:"\u56DB\u734E",main:4,extra:!0},{name:"\u4E94\u734E",main:4,extra:!1},{name:"\u516D\u734E",main:3,extra:!0},{name:"\u4E03\u734E",main:3,extra:!1}]),Df=new Set([1,2,7,8,12,13,18,19,23,24,29,30,34,35,40,45,46]),Ff=new Set([3,4,9,10,14,15,20,25,26,31,36,37,41,42,47,48]);function On(n){return Df.has(n)?"red":Ff.has(n)?"blue":"green"}function ze(n){return String(n).padStart(2,"0")}function gi(n){return n.length!==7?n:[...n.slice(0,6).sort((e,i)=>e-i),n[6]]}function ti(n,t){return Array.isArray(n)&&n.length===t&&new Set(n).size===t&&n.every(e=>Number.isInteger(e)&&e>=1&&e<=49)}function Sh(n,t){if(!ti(n,6)||!ti(t,7))return null;let e=t.slice(0,6).filter(r=>n.includes(r)).length,i=n.includes(t[6]),s=mi.find(r=>r.main===e&&r.extra===i);return{main:e,extra:i,prize:s?.name??null}}var Ul=new Uint32Array(1);function Nf(n){let t=4294967296-4294967296%n;do crypto.getRandomValues(Ul);while(Ul[0]>=t);return Ul[0]%n}function xi(){let n=[...Cn];for(let t=n.length-1;t>0;t-=1){let e=Nf(t+1);[n[t],n[e]]=[n[e],n[t]]}return n}function Eh(){return xi().slice(0,6).sort((n,t)=>n-t)}var ue=1/120,Yt=.125,Ss=1.66,Rh=9.81/.2,Bf=.245,Ve=1.86,gr=1.85,Ia=.84,Of=.68,ll=Ss-Yt,Da=Bf-Yt,Na=.66,Fa=.88,Ph=-Math.sqrt(ll**2-Na**2),pr=Ph-Fa*(Na-Da),xn=pr-.15,Ba=10,yn=.157,Ze=2.08,_i=.33,kn=Ze+2*Yt*Ba+.07,mr=.142,qi=-1.11,Ah=.32,vn=Object.freeze(Array.from({length:Math.ceil(49/Ba)},(n,t)=>{let e=t-2;return Object.freeze({x:e*.326,z:-.63+.029*e*e})})),Ms=2*Yt,Lh=.63,dl=2*Math.PI,kf=2.8,Hf=.32,zf=2*Math.asin((Yt+.001)/Ve),Vf=[[[.2,-1.5,0],[.6,-1.37,-.07],[1,-1.16,-.15],[1.26,-.84,-.08]],[[.19,-1.17,0],[.62,-1.08,.15],[1.1,-.98,.27],[1.3,-.73,.28]]],xr=.066,Gf=[3.85,-3.32];function ka(n,t){let e=Math.cos(t),i=Math.sin(t);return Vf[n].map(([s,r,a])=>({x:s*e-a*i,y:r,z:s*i+a*e}))}function ei(n,t=Ih(n)){return{x:(n<6?-1:1)*Ve*Math.sin(t),y:Ve*Math.cos(t),z:0}}function Ih(n){return gr-(n<6?n*zf:0)}function Xf(n){let t=Math.floor(n/dl*4294967296)>>>0;return()=>(t=Math.imul(1664525,t)+1013904223>>>0,t/4294967296)}function Wf(n,t){return n.map((e,i)=>{let s=Math.floor(i/Ba),{x:r,z:a}=vn[s],o=i%Ba;return{number:e,feedLane:s,x:r+(t()-.5)*.021,y:Ze+Yt+o*(2*Yt+6e-4),z:a+(t()-.5)*.021,vx:0,vy:0,vz:0,wx:0,wy:0,wz:0,ax:(t()-.5)*.34,ay:(t()-.5)*.58,az:(t()-.5)*.86,inPocket:!1,impact:0}})}function cl(n,t,e,i,s,r,a){let o=-2.5/Yt;n.wx=(n.wx??0)+o*(e*a-i*r),n.wy=(n.wy??0)+o*(i*s-t*a),n.wz=(n.wz??0)+o*(t*r-e*s)}function $f(n,t,e=Lh,i=.22){let s=t.x-n.x,r=t.y-n.y,a=t.z-n.z,o=s*s+r*r+a*a;if(o>=Ms*Ms)return;let U=Math.sqrt(o),l=U>1e-8?s/U:1,c=U>1e-8?r/U:0,d=U>1e-8?a/U:0,h=Math.max(0,Ms-U-25e-5)*.48;n.x-=l*h,n.y-=c*h,n.z-=d*h,t.x+=l*h,t.y+=c*h,t.z+=d*h;let u=(t.vx-n.vx)*l+(t.vy-n.vy)*c+(t.vz-n.vz)*d;if(u>=0)return;n.impact=Math.max(n.impact??0,-u);let g=-(1+(u<-.6?e:0))*u/2;n.vx-=g*l,n.vy-=g*c,n.vz-=g*d,t.vx+=g*l,t.vy+=g*c,t.vz+=g*d;let m=(n.wx??0)+(t.wx??0),f=(n.wy??0)+(t.wy??0),y=(n.wz??0)+(t.wz??0),b=t.vx-n.vx-(u+2*g)*l-Yt*(f*d-y*c),v=t.vy-n.vy-(u+2*g)*c-Yt*(y*l-m*d),w=t.vz-n.vz-(u+2*g)*d-Yt*(m*c-f*l),T=Math.hypot(b,v,w);if(T<1e-9)return;let L=Math.min(1/7,i*g/T),_=-L*b,S=-L*v,H=-L*w;n.vx-=_,n.vy-=S,n.vz-=H,t.vx+=_,t.vy+=S,t.vz+=H,cl(n,l,c,d,_,S,H),cl(t,l,c,d,_,S,H)}function _n(n,t,e,i,s,r,a=.16,o=0,U=0,l=0){n.x+=t*s,n.y+=e*s,n.z+=i*s;let c=n.vx-o,d=n.vy-U,h=n.vz-l,u=c*t+d*e+h*i;if(u>=0)return;n.impact=Math.max(n.impact??0,-u);let p=-(1+(u<-1?r:0))*u,g=n.wx??0,m=n.wy??0,f=n.wz??0,y=c-u*t-Yt*(m*i-f*e),b=d-u*e-Yt*(f*t-g*i),v=h-u*i-Yt*(g*e-m*t),w=Math.hypot(y,b,v),T=w>0?Math.min(2/7,a*p/w):0;n.vx+=t*p-y*T,n.vy+=e*p-b*T,n.vz+=i*p-v*T,cl(n,t,e,i,-y*T,-b*T,-v*T)}function Yf(n,t){let e=Math.hypot(n.x,n.z);if(n.y<0&&e<Na){if(n.inPocket||e<=Da)return e>Da&&n.y<pr&&_n(n,-n.x/e,0,-n.z/e,e-Da,.25),!t&&n.y<pr&&_n(n,0,1,0,pr-n.y,.1),n.inPocket=t&&n.y<pr,n.inPocket&&n.y<=xn&&n.vy<0;let s=Ph+(e-Na)*Fa;if(n.y<s){let r=1/Math.hypot(1,Fa),a=-Fa*r/e;_n(n,n.x*a,r,n.z*a,(s-n.y)*r,.36,.07)}return!1}n.inPocket=!1;let i=Math.hypot(e,n.y);return i>ll&&_n(n,-n.x/i,-n.y/i,-n.z/i,i-ll,.49,.09),!1}function Th(n,t){let e=n.x-t.x,i=n.z-t.z,s=Math.hypot(e,i),r=s-yn,a=Math.min(0,n.y-_i),o=Math.hypot(r,a);if(o>=Yt||s===0||o===0)return;let U=r/(o*s);_n(n,e*U,a/o,i*U,Yt-o,.28,.07)}function wh(n,t,e){if(n.y>-.51)return;let i=Yt+xr,s=t[0];for(let r=1;r<t.length;r++){let a=t[r],o=a.x-s.x,U=a.y-s.y,l=a.z-s.z,c=Math.max(0,Math.min(1,((n.x-s.x)*o+(n.y-s.y)*U+(n.z-s.z)*l)/(o*o+U*U+l*l))),d=s.x+o*c,h=s.z+l*c,u=n.x-d,p=n.y-s.y-U*c,g=n.z-h,m=u*u+p*p+g*g;if(m<i*i){let f=Math.sqrt(m);_n(n,f?u/f:0,f?p/f:1,f?g/f:0,i-f,.54,.3,-e*h,0,e*d)}s=a}}function qf(n){n.vy-=Rh*ue,n.vx*=.9994,n.vy*=.9994,n.vz*=.9994,n.x+=n.vx*ue,n.y+=n.vy*ue,n.z+=n.vz*ue,n.wx*=.9992,n.wy*=.9992,n.wz*=.9992,n.ax+=n.wx*ue,n.ay+=n.wy*ue,n.az+=n.wz*ue}function fr(n){return n=Math.min(1,Math.max(0,n)),n*n*(3-2*n)}function Zf(n,t,e){let i=.094+Yt,s=Math.hypot(n.x,n.z);if(n.y>t+Yt||s>=i)return;let r=t+Yt-n.y;r<i-s?_n(n,0,1,0,r,.25,.16,0,e,0):s>0&&_n(n,n.x/s,0,n.z/s,i-s,.28,.16,0,e,0)}function Jf(n){if(n.y<qi-Yt||n.x*n.x+n.z*n.z>=(mr+Yt)**2)return;let t=Math.hypot(n.x,n.z),e=mr+Yt-t,i=n.y-qi+Yt;i<e?_n(n,0,-1,0,i,.3):_n(n,t?n.x/t:1,0,t?n.z/t:0,e,.32)}function Ch(n,t,e){let i=n.x-t.x,s=n.y-t.y,r=n.z-t.z,a=i*i+s*s+r*r;if(a>=Ms**2)return;let o=Math.sqrt(a),U=Ms+1e-8;if(s>0&&t.y+Ms>=qi-Yt&&n.y<=qi&&Math.hypot(n.x,n.z)<mr+Yt){let l=Math.hypot(i,r),c=Math.sqrt(U*U-s*s)-l;_n(n,l?i/l:1,0,l?r/l:0,c,.18,.1,e.x,e.y,e.z)}else _n(n,o?i/o:1,o?s/o:0,o?r/o:0,U-o,.32,.12,e.x,e.y,e.z)}function jf(){return crypto.getRandomValues(new Uint32Array(1))[0]/4294967296*dl}var Oa=class{constructor(t=xi(),e=jf(),i={}){this.mixDelay=i.delay??0,this.rack=[...t],this.restitution=i.restitution??Lh,this.friction=i.friction??.22,this.random=Xf(e),this.balls=Wf(t,this.random),this.inFeed=this.balls.length,this.motorSpeeds=Gf.map(s=>s*(.9+.2*this.random())*(i.motor??1)),this.angles=[e,Math.PI+e*.63],this.time=0,this.power=0,this.impact=0,this.drawn=[],this.release=null,this.liftY=xn-Yt,this.liftSpeed=0,this.gateOpen=!1,this.nextGate=1/0,this.state="idle",this.parkedAt=0}start(){this.state==="idle"&&(this.state="running")}get feedGate(){return fr(this.time/Ah)}advance(){if(this.impact=0,this.state==="idle"||this.state==="complete"&&this.time-this.parkedAt>=2.4)return;let t=this.release?.phase==="lift"?this.carriedPosition:null;if(this.time+=ue,this.time<Ah)return;let e=this.state==="running";this.power=e&&this.inFeed===0?Math.min(1,this.power+ue*1.3):Math.max(0,this.power-ue*2),this.gateOpen=e&&!this.release&&this.time>=this.nextGate;let i=this.gateOpen?Math.max(0,this.time-this.nextGate-2):0,s=this.motorSpeeds.map((l,c)=>{let d=Math.sin(Math.min(i,.5)*Math.PI)*Math.sin(i*(2.9+c));return l*this.power*(1-.79*d)}),r=this.angles.map((l,c)=>(this.angles[c]=(l+s[c]*ue)%dl,ka(c,this.angles[c])));for(let l of this.balls)l.impact=0,qf(l),l.feedLane!==null&&l.y+Yt<=_i&&(l.feedLane=null,this.inFeed--,this.inFeed===0&&(this.nextGate=this.time+kf+this.random()*1.6+this.mixDelay));let a,o=t?this.carriedPosition:null,U=o&&{x:(o.x-t.x)/ue,y:(o.y-t.y)/ue,z:(o.z-t.z)/ue};for(let l=0;l<3;l+=1){for(let c=0;c<this.balls.length;c+=1){let d=this.balls[c];for(let h=c+1;h<this.balls.length;h+=1)$f(d,this.balls[h],this.restitution,this.friction);wh(d,r[0],s[0]),wh(d,r[1],s[1]),Jf(d),this.release&&Zf(d,o?o.y-Yt:this.liftY,o?U.y:this.liftSpeed)}for(let c of this.balls){if(c.feedLane!==null){Th(c,vn[c.feedLane]);continue}if(c.y+Yt>=_i)for(let d of vn)Th(c,d);if(Yf(c,this.gateOpen)){a=c,this.gateOpen=!1;break}o&&Ch(c,o,U)}if(a)break}for(let l of this.balls)this.impact=Math.max(this.impact,l.impact);if(a){this.balls.splice(this.balls.indexOf(a),1),a.y=xn;let l={x:0,y:0,z:0};for(let c of this.balls)Ch(c,a,l);this.release={ball:a,startedAt:this.time,angle:0,omega:.42,phase:"lift"}}if(this.release){let l=this.liftY,c=this.advanceRelease();return this.liftSpeed=(this.liftY-l)/ue,c}}advanceRelease(){let t=this.release,e=this.time-t.startedAt,i=xn-Yt,s=Ve-Yt;if(e<Ia){this.liftY=i+(s-i)*fr(e/Ia);return}if(this.liftY=s+(i-s)*fr((e-Ia)/Of),t.phase="rail",t.omega+=(5/7*Rh*Math.sin(t.angle)/Ve-.22*t.omega)*ue,t.angle+=t.omega*ue,!(t.angle<Ih(this.drawn.length)))return this.parkedAt=this.time,this.drawn.push(t.ball.number),this.release=null,this.liftY=i,this.nextGate=this.time+Hf+.4*this.random(),this.drawn.length===7&&(this.state="complete"),t.ball.number}get carriedPosition(){if(!this.release)return null;if(this.release.phase==="rail")return ei(this.drawn.length,this.release.angle);let t=this.release.ball,e=fr((this.time-this.release.startedAt)/Ia),i=xn+(Ve-xn)*e,s=1-fr((i-xn)/(qi-Yt-xn));return{x:t.x*s,y:i,z:t.z*s}}};var vr="2.0",Kf=Object.freeze({motor:1,delay:0,friction:.22,restitution:.63}),Qf=()=>crypto.getRandomValues(new Uint32Array(1))[0];function yr(n){return n?.version===vr&&ti(n.rack,49)&&Number.isInteger(n.seed)&&n.seed>=0&&n.seed<2**32&&Object.entries({motor:[.85,1.15],delay:[0,10],friction:[.12,.32],restitution:[.5,.75]}).every(([t,[e,i]])=>Number.isFinite(n[t])&&n[t]>=e&&n[t]<=i)}function fl(n){let t=n??{version:vr,...Kf,seed:Qf(),rack:xi()};if(!yr(t))throw new RangeError("Invalid round parameters");return{machine:new Oa(t.rack,t.seed/2**32*(2*Math.PI),t),recipe:t,experimental:!!n}}function Ha(n){if(!n||!Array.isArray(n.pool)||!Array.isArray(n.bank))return!1;let t=n.pool.length+n.bank.length;return t>=6&&t<=Cn.length&&n.bank.length<=5&&ti([...n.bank,...n.pool],t)}function ul(n,t){if(t>n||t<0)return 0;let e=1;for(let i=1;i<=t;i++)e=e*(n-i+1)/i;return e}function pl(n){return Ha(n)?ul(n.pool.length,6-n.bank.length):0}var Dh=n=>n.reduce((t,e)=>t+pl(e),0);function Fh(n,t){if(!ti(t,7))return null;let e=new Set(t.slice(0,6)),i=t[6],s=mi.map(()=>0);for(let r of n){if(!Ha(r))continue;let{bank:a,pool:o}=r,U=a.filter(h=>e.has(h)).length,l=o.filter(h=>e.has(h)).length,c=Number(o.includes(i)),d=o.length-l-c;for(let h=0;h<=l;h++)for(let u=0;u<=c;u++){let p=mi.findIndex(g=>g.main===U+h&&g.extra===(a.includes(i)||u===1));p>=0&&(s[p]+=ul(l,h)*ul(d,6-a.length-h-u))}}return s}var _r=class{frames=[];cues=[];capture(t){if(this.frames.length>90/ue)return;let e=new Float32Array(t.balls.length*7),i=0;for(let a of t.balls)e[i++]=a.number,e[i++]=a.x,e[i++]=a.y,e[i++]=a.z,e[i++]=a.ax,e[i++]=a.ay,e[i++]=a.az;let s=t.release;s&&!this.cues[t.drawn.length]&&this.cues.push({number:s.ball.number,start:Math.max(0,this.frames.length-42)});let r=this.cues[t.drawn.length-1];r&&r.end==null&&(r.end=this.frames.length),this.frames.push({data:e,time:t.time,state:t.state,inFeed:t.inFeed,angles:[...t.angles],drawn:[...t.drawn],feedGate:t.feedGate,liftY:t.liftY,parkedAt:t.parkedAt,release:s&&{phase:s.phase,angle:s.angle,startedAt:s.startedAt,ball:{number:s.ball.number}},carriedPosition:t.carriedPosition})}at(t){let{data:e,...i}=this.frames[t],s=[];for(let r=0;r<e.length;r+=7)s.push({number:e[r],x:e[r+1],y:e[r+2],z:e[r+3],ax:e[r+4],ay:e[r+5],az:e[r+6]});return{...i,balls:s}}};var jt=n=>document.getElementById(n),ml=n=>n.toLocaleString("en-US"),br=n=>n.map(ze).join(" \xB7 "),Nh=(n,t)=>n-t;function on(n,t){let e=document.createElement(n);return e.textContent=t,e}function Bh(n,t,e){for(let i of jt(n).children)i.setAttribute("aria-pressed",String(i.dataset[t]===e))}function Oh({bank:n,pool:t}){return n.length?"\u81BD "+br(n)+"\u3000\u62D6 "+br(t):(t.length===6?"\u55AE\u5F0F\u3000":"\u8907\u5F0F\u3000")+br(t)}function Es(n,t){let e=Fh(n,t),i=e?.map((s,r)=>s?mi[r].name+" \xD7 "+ml(s):"").filter(Boolean);return ml(Dh(n))+" \u6CE8"+(e?" \xB7 "+(i.join("\u3001")||"\u672A\u4E2D\u734E"):"")}function kh(n,t,e){let i=jt("tickets"),s=[],r=[],a="single",o="pool";function U(u){return s.includes(u)?s:r.includes(u)?r:null}let l=Cn.map(u=>{let p=on("button",ze(u));return p.className="ball "+On(u),p.onclick=()=>{let g=U(u);g?g.splice(g.indexOf(u),1):(o==="bank"?s:r).push(u),d()},p});jt("extra-grid").append(...l);function c(){s=[],r=[],o=a==="banker"?"bank":"pool",d()}function d(){Bh("entry-types","kind",a),jt("bank-types").hidden=a!=="banker",Bh("bank-types","part",o),l.forEach((g,m)=>{let f=U(m+1);g.setAttribute("aria-pressed",String(!!f)),g.classList.toggle("bank",f===s),g.disabled=!f&&(o==="bank"&&s.length>=5||a==="single"&&r.length===6)});let u=pl({bank:s,pool:r}),p=u&&(a==="multi"?r.length>=7:a==="banker"?s.length>=1:!0);jt("entry-note").textContent=(a==="banker"?s.length+" \u81BD \xB7 "+r.length+" \u914D\u8173":"\u5DF2\u63C0 "+r.length+" \u500B")+"\u3000"+(p?"\u5171 "+ml(u)+" \u6CE8":a==="multi"?"\u8907\u5F0F\u6700\u5C11 7 \u500B\u865F\u78BC":a==="banker"?"\u63C0 1 \u81F3 5 \u500B\u81BD\uFF0C\u9023\u914D\u8173\u6700\u5C11 6 \u500B":"\u55AE\u5F0F\u63C0 6 \u500B\u865F\u78BC"),jt("add-entry").disabled=!p,jt("empty-entry").disabled=!s.length&&!r.length}function h(){let u=n(),p=jt("saved-entries");p.replaceChildren(),u.length&&(p.append(on("h3","\u984D\u5916\u7D44\u5408 \xB7 "+Es(u,e()))),u.forEach((g,m)=>{let f=document.createElement("div"),y=on("div",Oh(g));y.append(on("p",Es([g],e())));let b=on("button","\u79FB\u9664");b.setAttribute("aria-label","\u79FB\u9664\u7B2C "+(m+1)+" \u7D44"),b.onclick=()=>{t(n().filter((v,w)=>w!==m)),h()},f.append(y,b),p.append(f)}))}for(let u of jt("entry-types").children)u.onclick=()=>{a=u.dataset.kind,c()};for(let u of jt("bank-types").children)u.onclick=()=>{o=u.dataset.part,d()};jt("empty-entry").onclick=c,jt("random-entry").onclick=()=>{let u=xi();s=a==="banker"?u.splice(0,2):[],r=u.slice(0,a==="banker"?5:a==="multi"?7:6),d()},jt("add-entry").onclick=()=>{t([...n(),{bank:s.sort(Nh),pool:r.sort(Nh)}]),c(),h(),jt("saved-entries").lastElementChild.scrollIntoView({block:"nearest"})},jt("entries-summary").onclick=jt("more-tickets").onclick=()=>{jt("more-tickets").disabled||(c(),h(),i.showModal(),i.scrollTop=0)}}function Hh(n){let t,e=jt("lab-form");function i(){for(let[r,a]of[["motor","\xD7"],["delay"," \u79D2"],["friction",""],["restitution",""]])jt(r).nextElementSibling.value=jt(r).value+a}function s(){for(let r of["seed","motor","delay","restitution","friction"])jt(r).value=t[r];jt("layout").value="original",i()}return e.oninput=i,jt("lab-reset").onclick=s,e.onsubmit=r=>{r.preventDefault();let a=jt("layout").value,o={version:vr,rack:a==="ordered"?[...Cn]:a==="shuffle"?xi():[...t.rack]};for(let U of["seed","motor","delay","restitution","friction"])o[U]=jt(U).valueAsNumber;yr(o)&&(jt("lab").close(),n(o))},(r,a,o)=>{t=r,s(),jt("lab-source").textContent="\u6A21\u578B "+vr+"\u3000\xB7\u3000"+a,jt("lab-go").disabled=o,jt("lab-go").textContent=o?"\u652A\u73E0\u9032\u884C\u4E2D":"\u5957\u7528\u4E26\u4E0A\u73E0",jt("lab").showModal()}}function tp(n,t,e){let i=document.createElement("canvas");i.width=1200,i.height=630;let s=i.getContext("2d"),r=s.createLinearGradient(0,0,1200,630);r.addColorStop(0,"#1c355b"),r.addColorStop(1,"#081022"),s.fillStyle=r,s.fillRect(0,0,1200,630),s.strokeStyle="#8bbfff24",s.lineWidth=1.5;for(let l=0;l<28;l++)s.beginPath(),s.moveTo(0,460+l*5),s.bezierCurveTo(280,600,970,500,1200,90+l*8),s.stroke();let a=(l,c,d,h,u,p="left")=>{s.font="700 "+h+'px Arial, "PingFang TC", sans-serif',s.textAlign=p,s.textBaseline="middle",s.fillStyle=u,s.fillText(l,c,d)};a("MARK SIX LAB",70,86,29,"#ffda92"),a(e?"\u5BE6\u9A57\u5BA4 \xB7 \u6A21\u64EC\u7D50\u679C":"\u516D\u5408\u5F69 \xB7 \u6A21\u64EC\u7D50\u679C",70,172,58,"#fff"),a(new Date(t).toLocaleString("zh-HK"),1130,90,25,"#d0def3","right");let o=(l,c,d)=>{s.beginPath(),s.arc(l,335,c,0,Math.PI*2),s.fillStyle=d,s.fill()};gi(n).forEach((l,c)=>{let d=c===6?1052:137+137*c;c===6&&(a("+",931,335,44,"#ffda92","center"),o(d,69,"#ffda92"),o(d,65,"#101c34"),a("\u7279\u5225\u865F\u78BC",d,454,26,"#ffda92","center")),o(d,59,{red:"#e12847",green:"#11976b",blue:"#287ee6"}[On(l)]),o(d,44,"#fff"),a(ze(l),d,338,50,"#111b2f","center")}),a("\u7368\u7ACB\u6A21\u64EC \xB7 \u7D14\u4F9B\u5A1B\u6A02 \xB7 \u975E\u5B98\u65B9\u958B\u734E\u7D50\u679C",70,555,28,"#b7cae7");let U=document.createElement("a");U.download="mark-six-simulation-"+t+".png",U.href=i.toDataURL("image/png"),U.click()}function zh(n,t,e,i){let{numbers:s,time:r,entries:a,recipe:o}=n;jt("timestamp").textContent=(t?"\u5BE6\u9A57\u7D00\u9304":"\u6A21\u64EC\u652A\u73E0")+" \xB7 "+new Date(r).toLocaleString("zh-HK");let U=document.createElement("div");U.className="result-balls",U.append(...gi(s).map((c,d)=>e(c,{extra:d===6}))),jt("record-strip").replaceChildren(U),jt("raw-order").textContent="\u51FA\u73E0\u6B21\u5E8F\u3000"+br(s.slice(0,6))+" \uFF0B "+ze(s[6]);let l=jt("record-tickets");if(l.replaceChildren(on("h3","\u958B\u5C40\u9078\u865F")),!a?.length)l.append(on("p",a?"\u4ECA\u8F2A\u5187\u9078\u865F\u3002":"\u820A\u7D00\u9304\u672A\u6709\u4FDD\u5B58\u9078\u865F\u3002"));else{l.append(on("strong",Es(a,s)));for(let c of a)l.append(on("p",Oh(c)),on("span",Es([c],s)))}if(jt("rerun").hidden=!yr(o),yr(o)){let c=document.createElement("details");c.append(on("summary","\u6A21\u578B "+o.version+" \xB7 \u7A2E\u5B50 "+o.seed+" \xB7 \u6392\u4F4D")),c.append(on("p","\u8F49\u901F "+o.motor+"\xD7 \xB7 \u5EF6\u9072 "+o.delay+" \u79D2 \xB7 \u6469\u64E6 "+o.friction+" \xB7 \u56DE\u5F48 "+o.restitution));for(let d=0;d<5;d++)c.append(on("p","\u69FD "+(d+1)+"\u3000"+br(o.rack.slice(d*10,d*10+10))));l.append(c),jt("rerun").onclick=()=>{jt("detail").close(),i(o)}}jt("save-image").onclick=()=>tp(s,r,t),jt("detail").showModal(),jt("detail").scrollTop=0}function Vh(n,t){let e=p=>document.getElementById(p),i=e("seek"),s,r,a,o,U,l,c;function d(p){o=p,U=performance.now(),e("play-replay").textContent=o?"\u66AB\u505C":"\u64AD\u653E"}function h(p){a=Math.min(r.end,Math.max(r.start,p)),i.value=Math.floor(a),e("previous-frame").disabled=a<=r.start,e("next-frame").disabled=a>=r.end,a>=r.end&&d(!1)}function u(){s&&(d(!1),s=r=l=null,e("replay-bar").hidden=!0,document.querySelector(".draw-controls").hidden=!1,t())}return e("exit-replay").onclick=u,e("play-replay").onclick=()=>{a>=r.end&&h(r.start),d(!o)},i.oninput=()=>{d(!1),h(i.valueAsNumber)},e("previous-frame").onclick=()=>{d(!1),h(Math.floor(a)-1)},e("next-frame").onclick=()=>{d(!1),h(Math.floor(a)+1)},document.addEventListener("visibilitychange",()=>{U=performance.now()}),{close:u,get active(){return!!s},open(p,g){let m=p.cues.find(f=>f.number===g);!m||m.end==null||(s||n(),s=p,r=m,c=-1,e("replay-bar").hidden=!1,document.querySelector(".draw-controls").hidden=!0,e("replay-title").textContent=ze(g)+" \u865F\u6162\u93E1",i.min=r.start,i.max=r.end,h(r.start),d(!0))},frame(p){o&&h(a+Math.min(.16,Math.max(0,(p-U)/1e3))*Number(e("speed").value)/ue),U=p;let g=Math.floor(a);return c!==g&&(l=s.at(g),c=g),l}}}var Gh="./cantonese-H3F5FGPO.mp3";var Xh=[[0,.84626],[.9312,.45152],[1.46766,.53279],[2.0854,.61406],[2.7844,.62567],[3.49501,.53279],[4.11274,.52118],[4.71887,.61406],[5.41787,.4283],[5.93111,.5444],[6.56045,.63728],[7.28268,.71855],[8.08617,.70694],[8.87805,.88109],[9.84408,.71855],[10.64757,.67211],[11.40463,.73016],[12.21973,.83465],[13.13932,.68372],[13.90798,.83465],[14.82757,.69533],[15.60785,.83465],[16.52744,.79982],[17.4122,.90431],[18.40145,.8927],[19.37909,.76499],[20.22902,.8927],[21.20667,.95075],[22.24236,.81143],[23.13873,.91592],[24.13959,.86948],[25.09401,.95075],[26.12971,1.03202],[27.24667,1.02041],[28.35202,1.04363],[29.48059,.92753],[30.49306,.97397],[31.55197,1.03202],[32.66893,1.03202],[33.7859,1.03202],[34.90286,.8927],[35.8805,.96236],[36.9278,.95075],[37.96349,1.05524],[39.10367,1.0088],[40.19741,.93914],[41.2215,1.03202],[42.33846,1.07846],[43.50186,1.03202],[44.61882,1.06685],[45.77061,.83465]];function Wh(n,t,e){let i,s,r,a=0,o=new Set;function U(){let d=t();return d?(i||(i=d.createGain(),i.connect(d.destination)),r||(r=fetch(new URL(Gh,import.meta.url)).then(h=>{if(!h.ok)throw new Error("Missing voice track");return h.arrayBuffer()}).then(h=>d.decodeAudioData(h)).then(h=>{s=h}).catch(h=>{throw r=null,h})),r):Promise.reject(new Error("Audio unavailable"))}function l(){a++;for(let d of o)d.stop();o.clear(),n.duck(!1)}async function c(d,h){if(l(),!h||document.hidden)return;let u=a;try{if(s||await U(),u!==a||document.hidden||(i.context.state==="suspended"&&await i.context.resume(),u!==a||document.hidden))return;let p=i.context;i.gain.value=h;let g=p.currentTime+.055;n.duck(!0);for(let m of d){let[f,y]=Xh[m],b=p.createBufferSource();b.buffer=s,b.connect(i),o.add(b),b.onended=()=>{b.disconnect(),o.delete(b),a===u&&!o.size&&n.duck(!1)},b.start(g,f,y),g+=y+.08}}catch{u===a&&(l(),e())}}return{stop:l,say:c,preload(){U().catch(e)},setLevel(d){i&&(i.gain.value=d)}}}var Ni={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Bi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},xd=0,ec=1,_d=2;var os=1,vd=2,tr=3,Ui=0,Ae=1,nn=2,$n=0,es=1,nc=2,ic=3,sc=4,yd=5;var wi=100,bd=101,Md=102,Sd=103,Ed=104,Ad=200,Td=201,wd=202,Cd=203,uo=204,fo=205,Rd=206,Pd=207,Ld=208,Id=209,Dd=210,Fd=211,Nd=212,Bd=213,Od=214,po=0,mo=1,go=2,ns=3,xo=4,_o=5,vo=6,yo=7,rc=0,kd=1,Hd=2,Fn=0,ac=1,oc=2,Uc=3,ha=4,lc=5,cc=6,hc=7;var dc=300,Oi=301,Us=302,Jo=303,jo=304,da=306,bo=1e3,zn=1001,Mo=1002,De=1003,zd=1004;var ua=1005;var Oe=1006,Ko=1007;var ki=1008;var sn=1009,uc=1010,fc=1011,er=1012,Qo=1013,Nn=1014,Sn=1015,Yn=1016,tU=1017,eU=1018,nr=1020,pc=35902,mc=35899,gc=1021,xc=1022,En=1023,Vn=1026,Hi=1027,nU=1028,iU=1029,ls=1030,sU=1031;var rU=1033,fa=33776,pa=33777,ma=33778,ga=33779,aU=35840,oU=35841,UU=35842,lU=35843,cU=36196,hU=37492,dU=37496,uU=37488,fU=37489,pU=37490,mU=37491,gU=37808,xU=37809,_U=37810,vU=37811,yU=37812,bU=37813,MU=37814,SU=37815,EU=37816,AU=37817,TU=37818,wU=37819,CU=37820,RU=37821,PU=36492,LU=36494,IU=36495,DU=36283,FU=36284,NU=36285,BU=36286;var Dr=2300,So=2301,ho=2302,Vl=2303,Gl=2400,Xl=2401,Wl=2402;var Vd=3200;var _c=0,Gd=1,ci="",Te="srgb",is="srgb-linear",Fr="linear",se="srgb";var Qi=7680;var $l=519,Xd=512,Wd=513,$d=514,OU=515,Yd=516,qd=517,kU=518,Zd=519,Yl=35044;var vc="300 es",In=2e3,zs=2001;function ip(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function sp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Nr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Jd(){let n=Nr("canvas");return n.style.display="block",n}var $h={},Vs=null;function yc(...n){let t="THREE."+n.shift();Vs?Vs("log",t,...n):console.log(t,...n)}function jd(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ht(...n){n=jd(n);let t="THREE."+n.shift();if(Vs)Vs("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function zt(...n){n=jd(n);let t="THREE."+n.shift();if(Vs)Vs("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Br(...n){let t=n.join(" ");t in $h||($h[t]=!0,Ht(...n))}function Kd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Qd={[po]:mo,[go]:vo,[xo]:yo,[ns]:_o,[mo]:po,[vo]:go,[yo]:xo,[_o]:ns},Gn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yh=1234567,Rr=Math.PI/180,Gs=180/Math.PI;function cs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ge[n&255]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[i&255]+Ge[i>>8&255]+Ge[i>>16&255]+Ge[i>>24&255]).toLowerCase()}function Zt(n,t,e){return Math.max(t,Math.min(e,n))}function bc(n,t){return(n%t+t)%t}function rp(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function ap(n,t,e){return n!==t?(e-n)/(t-n):0}function Pr(n,t,e){return(1-e)*n+e*t}function op(n,t,e,i){return Pr(n,t,1-Math.exp(-e*i))}function Up(n,t=1){return t-Math.abs(bc(n,t*2)-t)}function lp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function cp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function hp(n,t){return n+Math.floor(Math.random()*(t-n+1))}function dp(n,t){return n+Math.random()*(t-n)}function up(n){return n*(.5-Math.random())}function fp(n){n!==void 0&&(Yh=n);let t=Yh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function pp(n){return n*Rr}function mp(n){return n*Gs}function gp(n){return(n&n-1)===0&&n!==0}function xp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function _p(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function vp(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),U=a(e/2),l=r((t+i)/2),c=a((t+i)/2),d=r((t-i)/2),h=a((t-i)/2),u=r((i-t)/2),p=a((i-t)/2);switch(s){case"XYX":n.set(o*c,U*d,U*h,o*l);break;case"YZY":n.set(U*h,o*c,U*d,o*l);break;case"ZXZ":n.set(U*d,U*h,o*c,o*l);break;case"XZX":n.set(o*c,U*p,U*u,o*l);break;case"YXY":n.set(U*u,o*c,U*p,o*l);break;case"ZYZ":n.set(U*p,U*u,o*c,o*l);break;default:Ht("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ks(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Je(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var _e={DEG2RAD:Rr,RAD2DEG:Gs,generateUUID:cs,clamp:Zt,euclideanModulo:bc,mapLinear:rp,inverseLerp:ap,lerp:Pr,damp:op,pingpong:Up,smoothstep:lp,smootherstep:cp,randInt:hp,randFloat:dp,randFloatSpread:up,seededRandom:fp,degToRad:pp,radToDeg:mp,isPowerOfTwo:gp,ceilPowerOfTwo:xp,floorPowerOfTwo:_p,setQuaternionFromProperEuler:vp,normalize:Je,denormalize:ks},lt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Zt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},je=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let U=i[s+0],l=i[s+1],c=i[s+2],d=i[s+3],h=r[a+0],u=r[a+1],p=r[a+2],g=r[a+3];if(d!==g||U!==h||l!==u||c!==p){let m=U*h+l*u+c*p+d*g;m<0&&(h=-h,u=-u,p=-p,g=-g,m=-m);let f=1-o;if(m<.9995){let y=Math.acos(m),b=Math.sin(y);f=Math.sin(f*y)/b,o=Math.sin(o*y)/b,U=U*f+h*o,l=l*f+u*o,c=c*f+p*o,d=d*f+g*o}else{U=U*f+h*o,l=l*f+u*o,c=c*f+p*o,d=d*f+g*o;let y=1/Math.sqrt(U*U+l*l+c*c+d*d);U*=y,l*=y,c*=y,d*=y}}t[e]=U,t[e+1]=l,t[e+2]=c,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],U=i[s+1],l=i[s+2],c=i[s+3],d=r[a],h=r[a+1],u=r[a+2],p=r[a+3];return t[e]=o*p+c*d+U*u-l*h,t[e+1]=U*p+c*h+l*d-o*u,t[e+2]=l*p+c*u+o*h-U*d,t[e+3]=c*p-o*d-U*h-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,U=Math.sin,l=o(i/2),c=o(s/2),d=o(r/2),h=U(i/2),u=U(s/2),p=U(r/2);switch(a){case"XYZ":this._x=h*c*d+l*u*p,this._y=l*u*d-h*c*p,this._z=l*c*p+h*u*d,this._w=l*c*d-h*u*p;break;case"YXZ":this._x=h*c*d+l*u*p,this._y=l*u*d-h*c*p,this._z=l*c*p-h*u*d,this._w=l*c*d+h*u*p;break;case"ZXY":this._x=h*c*d-l*u*p,this._y=l*u*d+h*c*p,this._z=l*c*p+h*u*d,this._w=l*c*d-h*u*p;break;case"ZYX":this._x=h*c*d-l*u*p,this._y=l*u*d+h*c*p,this._z=l*c*p-h*u*d,this._w=l*c*d+h*u*p;break;case"YZX":this._x=h*c*d+l*u*p,this._y=l*u*d+h*c*p,this._z=l*c*p-h*u*d,this._w=l*c*d-h*u*p;break;case"XZY":this._x=h*c*d-l*u*p,this._y=l*u*d-h*c*p,this._z=l*c*p+h*u*d,this._w=l*c*d+h*u*p;break;default:Ht("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],U=e[9],l=e[2],c=e[6],d=e[10],h=i+o+d;if(h>0){let u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(c-U)*u,this._y=(r-l)*u,this._z=(a-s)*u}else if(i>o&&i>d){let u=2*Math.sqrt(1+i-o-d);this._w=(c-U)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+l)/u}else if(o>d){let u=2*Math.sqrt(1+o-i-d);this._w=(r-l)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(U+c)/u}else{let u=2*Math.sqrt(1+d-i-o);this._w=(a-s)/u,this._x=(r+l)/u,this._y=(U+c)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,U=e._y,l=e._z,c=e._w;return this._x=i*c+a*o+s*l-r*U,this._y=s*c+a*U+r*o-i*l,this._z=r*c+a*l+i*U-s*o,this._w=a*c-i*o-s*U-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let U=1-e;if(o<.9995){let l=Math.acos(o),c=Math.sin(l);U=Math.sin(U*l)/c,e=Math.sin(e*l)/c,this._x=this._x*U+i*e,this._y=this._y*U+s*e,this._z=this._z*U+r*e,this._w=this._w*U+a*e,this._onChangeCallback()}else this._x=this._x*U+i*e,this._y=this._y*U+s*e,this._z=this._z*U+r*e,this._w=this._w*U+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,U=t.w,l=2*(a*s-o*i),c=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+U*l+a*d-o*c,this.y=i+U*c+o*l-r*d,this.z=s+U*d+r*c-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,U=e.z;return this.x=s*U-r*o,this.y=r*a-i*U,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return gl.copy(this).projectOnVector(t),this.sub(gl)}reflect(t){return this.sub(gl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Zt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gl=new D,qh=new je,qt=class n{constructor(t,e,i,s,r,a,o,U,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,U,l)}set(t,e,i,s,r,a,o,U,l){let c=this.elements;return c[0]=t,c[1]=s,c[2]=o,c[3]=e,c[4]=r,c[5]=U,c[6]=i,c[7]=a,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],U=i[6],l=i[1],c=i[4],d=i[7],h=i[2],u=i[5],p=i[8],g=s[0],m=s[3],f=s[6],y=s[1],b=s[4],v=s[7],w=s[2],T=s[5],L=s[8];return r[0]=a*g+o*y+U*w,r[3]=a*m+o*b+U*T,r[6]=a*f+o*v+U*L,r[1]=l*g+c*y+d*w,r[4]=l*m+c*b+d*T,r[7]=l*f+c*v+d*L,r[2]=h*g+u*y+p*w,r[5]=h*m+u*b+p*T,r[8]=h*f+u*v+p*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],U=t[6],l=t[7],c=t[8];return e*a*c-e*o*l-i*r*c+i*o*U+s*r*l-s*a*U}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],U=t[6],l=t[7],c=t[8],d=c*a-o*l,h=o*U-c*r,u=l*r-a*U,p=e*d+i*h+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return t[0]=d*g,t[1]=(s*l-c*i)*g,t[2]=(o*i-s*a)*g,t[3]=h*g,t[4]=(c*e-s*U)*g,t[5]=(s*r-o*e)*g,t[6]=u*g,t[7]=(i*U-l*e)*g,t[8]=(a*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let U=Math.cos(r),l=Math.sin(r);return this.set(i*U,i*l,-i*(U*a+l*o)+a+t,-s*l,s*U,-s*(-l*a+U*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(xl.makeScale(t,e)),this}rotate(t){return this.premultiply(xl.makeRotation(-t)),this}translate(t,e){return this.premultiply(xl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},xl=new qt,Zh=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jh=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yp(){let n={enabled:!0,workingColorSpace:is,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===se&&(s.r=oi(s.r),s.g=oi(s.g),s.b=oi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===se&&(s.r=Hs(s.r),s.g=Hs(s.g),s.b=Hs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ci?Fr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Br("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Br("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[is]:{primaries:t,whitePoint:i,transfer:Fr,toXYZ:Zh,fromXYZ:Jh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Te},outputColorSpaceConfig:{drawingBufferColorSpace:Te}},[Te]:{primaries:t,whitePoint:i,transfer:se,toXYZ:Zh,fromXYZ:Jh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Te}}}),n}var ee=yp();function oi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Hs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var As,Eo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{As===void 0&&(As=Nr("canvas")),As.width=t.width,As.height=t.height;let s=As.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=As}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Nr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=oi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(oi(e[i]/255)*255):e[i]=oi(e[i]);return{data:e,width:t.width,height:t.height}}else return Ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},bp=0,Xs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=cs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(_l(s[a].image)):r.push(_l(s[a]))}else r=_l(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function _l(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Eo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ht("Texture: Unable to serialize Texture."),{})}var Mp=0,vl=new D,Ke=class n extends Gn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=zn,s=zn,r=Oe,a=ki,o=En,U=sn,l=n.DEFAULT_ANISOTROPY,c=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=cs(),this.name="",this.source=new Xs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=U,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(vl).x}get height(){return this.source.getSize(vl).y}get depth(){return this.source.getSize(vl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ht(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==dc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bo:t.x=t.x-Math.floor(t.x);break;case zn:t.x=t.x<0?0:1;break;case Mo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bo:t.y=t.y-Math.floor(t.y);break;case zn:t.y=t.y<0?0:1;break;case Mo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=dc;Ke.DEFAULT_ANISOTROPY=1;var ge=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,U=t.elements,l=U[0],c=U[4],d=U[8],h=U[1],u=U[5],p=U[9],g=U[2],m=U[6],f=U[10];if(Math.abs(c-h)<.01&&Math.abs(d-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(c+h)<.1&&Math.abs(d+g)<.1&&Math.abs(p+m)<.1&&Math.abs(l+u+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,v=(u+1)/2,w=(f+1)/2,T=(c+h)/4,L=(d+g)/4,_=(p+m)/4;return b>v&&b>w?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=T/i,r=L/i):v>w?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=T/s,r=_/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=L/r,s=_/r),this.set(i,s,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(d-g)*(d-g)+(h-c)*(h-c));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(d-g)/y,this.z=(h-c)/y,this.w=Math.acos((l+u+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ao=class extends Gn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Oe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:i.depth},r=new Ke(s),a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Oe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Xs(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends Ao{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Or=class extends Ke{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var To=class extends Ke{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fe=class n{constructor(t,e,i,s,r,a,o,U,l,c,d,h,u,p,g,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,U,l,c,d,h,u,p,g,m)}set(t,e,i,s,r,a,o,U,l,c,d,h,u,p,g,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=U,f[2]=l,f[6]=c,f[10]=d,f[14]=h,f[3]=u,f[7]=p,f[11]=g,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Ts.setFromMatrixColumn(t,0).length(),r=1/Ts.setFromMatrixColumn(t,1).length(),a=1/Ts.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),U=Math.cos(s),l=Math.sin(s),c=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=a*c,u=a*d,p=o*c,g=o*d;e[0]=U*c,e[4]=-U*d,e[8]=l,e[1]=u+p*l,e[5]=h-g*l,e[9]=-o*U,e[2]=g-h*l,e[6]=p+u*l,e[10]=a*U}else if(t.order==="YXZ"){let h=U*c,u=U*d,p=l*c,g=l*d;e[0]=h+g*o,e[4]=p*o-u,e[8]=a*l,e[1]=a*d,e[5]=a*c,e[9]=-o,e[2]=u*o-p,e[6]=g+h*o,e[10]=a*U}else if(t.order==="ZXY"){let h=U*c,u=U*d,p=l*c,g=l*d;e[0]=h-g*o,e[4]=-a*d,e[8]=p+u*o,e[1]=u+p*o,e[5]=a*c,e[9]=g-h*o,e[2]=-a*l,e[6]=o,e[10]=a*U}else if(t.order==="ZYX"){let h=a*c,u=a*d,p=o*c,g=o*d;e[0]=U*c,e[4]=p*l-u,e[8]=h*l+g,e[1]=U*d,e[5]=g*l+h,e[9]=u*l-p,e[2]=-l,e[6]=o*U,e[10]=a*U}else if(t.order==="YZX"){let h=a*U,u=a*l,p=o*U,g=o*l;e[0]=U*c,e[4]=g-h*d,e[8]=p*d+u,e[1]=d,e[5]=a*c,e[9]=-o*c,e[2]=-l*c,e[6]=u*d+p,e[10]=h-g*d}else if(t.order==="XZY"){let h=a*U,u=a*l,p=o*U,g=o*l;e[0]=U*c,e[4]=-d,e[8]=l*c,e[1]=h*d+g,e[5]=a*c,e[9]=u*d-p,e[2]=p*d-u,e[6]=o*c,e[10]=g*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Sp,t,Ep)}lookAt(t,e,i){let s=this.elements;return Un.subVectors(t,e),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),yi.crossVectors(i,Un),yi.lengthSq()===0&&(Math.abs(i.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),yi.crossVectors(i,Un)),yi.normalize(),za.crossVectors(Un,yi),s[0]=yi.x,s[4]=za.x,s[8]=Un.x,s[1]=yi.y,s[5]=za.y,s[9]=Un.y,s[2]=yi.z,s[6]=za.z,s[10]=Un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],U=i[8],l=i[12],c=i[1],d=i[5],h=i[9],u=i[13],p=i[2],g=i[6],m=i[10],f=i[14],y=i[3],b=i[7],v=i[11],w=i[15],T=s[0],L=s[4],_=s[8],S=s[12],H=s[1],E=s[5],I=s[9],P=s[13],R=s[2],F=s[6],N=s[10],B=s[14],X=s[3],V=s[7],Q=s[11],K=s[15];return r[0]=a*T+o*H+U*R+l*X,r[4]=a*L+o*E+U*F+l*V,r[8]=a*_+o*I+U*N+l*Q,r[12]=a*S+o*P+U*B+l*K,r[1]=c*T+d*H+h*R+u*X,r[5]=c*L+d*E+h*F+u*V,r[9]=c*_+d*I+h*N+u*Q,r[13]=c*S+d*P+h*B+u*K,r[2]=p*T+g*H+m*R+f*X,r[6]=p*L+g*E+m*F+f*V,r[10]=p*_+g*I+m*N+f*Q,r[14]=p*S+g*P+m*B+f*K,r[3]=y*T+b*H+v*R+w*X,r[7]=y*L+b*E+v*F+w*V,r[11]=y*_+b*I+v*N+w*Q,r[15]=y*S+b*P+v*B+w*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],U=t[9],l=t[13],c=t[2],d=t[6],h=t[10],u=t[14],p=t[3],g=t[7],m=t[11],f=t[15],y=U*u-l*h,b=o*u-l*d,v=o*h-U*d,w=a*u-l*c,T=a*h-U*c,L=a*d-o*c;return e*(g*y-m*b+f*v)-i*(p*y-m*w+f*T)+s*(p*b-g*w+f*L)-r*(p*v-g*T+m*L)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],U=t[6],l=t[7],c=t[8],d=t[9],h=t[10],u=t[11],p=t[12],g=t[13],m=t[14],f=t[15],y=e*o-i*a,b=e*U-s*a,v=e*l-r*a,w=i*U-s*o,T=i*l-r*o,L=s*l-r*U,_=c*g-d*p,S=c*m-h*p,H=c*f-u*p,E=d*m-h*g,I=d*f-u*g,P=h*f-u*m,R=y*P-b*I+v*E+w*H-T*S+L*_;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/R;return t[0]=(o*P-U*I+l*E)*F,t[1]=(s*I-i*P-r*E)*F,t[2]=(g*L-m*T+f*w)*F,t[3]=(h*T-d*L-u*w)*F,t[4]=(U*H-a*P-l*S)*F,t[5]=(e*P-s*H+r*S)*F,t[6]=(m*v-p*L-f*b)*F,t[7]=(c*L-h*v+u*b)*F,t[8]=(a*I-o*H+l*_)*F,t[9]=(i*H-e*I-r*_)*F,t[10]=(p*T-g*v+f*y)*F,t[11]=(d*v-c*T-u*y)*F,t[12]=(o*S-a*E-U*_)*F,t[13]=(e*E-i*S+s*_)*F,t[14]=(g*b-p*w-m*y)*F,t[15]=(c*w-d*b+h*y)*F,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,U=t.z,l=r*a,c=r*o;return this.set(l*a+i,l*o-s*U,l*U+s*o,0,l*o+s*U,c*o+i,c*U-s*a,0,l*U-s*o,c*U+s*a,r*U*U+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,U=e._w,l=r+r,c=a+a,d=o+o,h=r*l,u=r*c,p=r*d,g=a*c,m=a*d,f=o*d,y=U*l,b=U*c,v=U*d,w=i.x,T=i.y,L=i.z;return s[0]=(1-(g+f))*w,s[1]=(u+v)*w,s[2]=(p-b)*w,s[3]=0,s[4]=(u-v)*T,s[5]=(1-(h+f))*T,s[6]=(m+y)*T,s[7]=0,s[8]=(p+b)*L,s[9]=(m-y)*L,s[10]=(1-(h+g))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinant();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Ts.set(s[0],s[1],s[2]).length(),o=Ts.set(s[4],s[5],s[6]).length(),U=Ts.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Rn.copy(this);let l=1/a,c=1/o,d=1/U;return Rn.elements[0]*=l,Rn.elements[1]*=l,Rn.elements[2]*=l,Rn.elements[4]*=c,Rn.elements[5]*=c,Rn.elements[6]*=c,Rn.elements[8]*=d,Rn.elements[9]*=d,Rn.elements[10]*=d,e.setFromRotationMatrix(Rn),i.x=a,i.y=o,i.z=U,this}makePerspective(t,e,i,s,r,a,o=In,U=!1){let l=this.elements,c=2*r/(e-t),d=2*r/(i-s),h=(e+t)/(e-t),u=(i+s)/(i-s),p,g;if(U)p=r/(a-r),g=a*r/(a-r);else if(o===In)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===zs)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=In,U=!1){let l=this.elements,c=2/(e-t),d=2/(i-s),h=-(e+t)/(e-t),u=-(i+s)/(i-s),p,g;if(U)p=1/(a-r),g=a/(a-r);else if(o===In)p=-2/(a-r),g=-(a+r)/(a-r);else if(o===zs)p=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ts=new D,Rn=new fe,Sp=new D(0,0,0),Ep=new D(1,1,1),yi=new D,za=new D,Un=new D,jh=new fe,Kh=new je,dn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],U=s[1],l=s[5],c=s[9],d=s[2],h=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(U,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(U,r));break;case"ZYX":this._y=Math.asin(-Zt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,u),this._z=Math.atan2(U,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Zt(U,-1,1)),Math.abs(U)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,u),this._y=0);break;default:Ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return jh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Kh.setFromEuler(this),this.setFromQuaternion(Kh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dn.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ap=0,Qh=new D,ws=new je,ni=new fe,Va=new D,Mr=new D,Tp=new D,wp=new je,td=new D(1,0,0),ed=new D(0,1,0),nd=new D(0,0,1),id={type:"added"},Cp={type:"removed"},Cs={type:"childadded",child:null},yl={type:"childremoved",child:null},Fe=class n extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new D,e=new dn,i=new je,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new qt}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ws.setFromAxisAngle(t,e),this.quaternion.multiply(ws),this}rotateOnWorldAxis(t,e){return ws.setFromAxisAngle(t,e),this.quaternion.premultiply(ws),this}rotateX(t){return this.rotateOnAxis(td,t)}rotateY(t){return this.rotateOnAxis(ed,t)}rotateZ(t){return this.rotateOnAxis(nd,t)}translateOnAxis(t,e){return Qh.copy(t).applyQuaternion(this.quaternion),this.position.add(Qh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(td,t)}translateY(t){return this.translateOnAxis(ed,t)}translateZ(t){return this.translateOnAxis(nd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Va.copy(t):Va.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(Mr,Va,this.up):ni.lookAt(Va,Mr,this.up),this.quaternion.setFromRotationMatrix(ni),s&&(ni.extractRotation(s.matrixWorld),ws.setFromRotationMatrix(ni),this.quaternion.premultiply(ws.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(id),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null):zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cp),yl.child=t,this.dispatchEvent(yl),yl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(id),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,t,Tp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,wp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,U){return o[U.uuid]===void 0&&(o[U.uuid]=U.toJSON(t)),U.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let U=o.shapes;if(Array.isArray(U))for(let l=0,c=U.length;l<c;l++){let d=U[l];r(t.shapes,d)}else r(t.shapes,U)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let U=0,l=this.material.length;U<l;U++)o.push(r(t.materials,this.material[U]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let U=this.animations[o];s.animations.push(r(t.animations,U))}}if(e){let o=a(t.geometries),U=a(t.materials),l=a(t.textures),c=a(t.images),d=a(t.shapes),h=a(t.skeletons),u=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),U.length>0&&(i.materials=U),l.length>0&&(i.textures=l),c.length>0&&(i.images=c),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),u.length>0&&(i.animations=u),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let U=[];for(let l in o){let c=o[l];delete c.metadata,U.push(c)}return U}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),t.pivot!==null&&(this.pivot=t.pivot.clone()),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Fe.DEFAULT_UP=new D(0,1,0);Fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var cn=class extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rp={type:"move"},Ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,U=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,i),f=this._getHandJoint(l,g);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let c=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=c.position.distanceTo(d.position),u=.02,p=.005;l.inputState.pinching&&h>u+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=u-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else U!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(U.matrix.fromArray(r.transform.matrix),U.matrix.decompose(U.position,U.rotation,U.scale),U.matrixWorldNeedsUpdate=!0,r.linearVelocity?(U.hasLinearVelocity=!0,U.linearVelocity.copy(r.linearVelocity)):U.hasLinearVelocity=!1,r.angularVelocity?(U.hasAngularVelocity=!0,U.angularVelocity.copy(r.angularVelocity)):U.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Rp)))}return o!==null&&(o.visible=s!==null),U!==null&&(U.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new cn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},tu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},Ga={h:0,s:0,l:0};function bl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Wt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Te){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,ee.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ee.workingColorSpace){if(t=bc(t,1),e=Zt(e,0,1),i=Zt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=bl(a,r,t+1/3),this.g=bl(a,r,t),this.b=bl(a,r,t-1/3)}return ee.colorSpaceToWorking(this,s),this}setStyle(t,e=Te){function i(r){r!==void 0&&parseFloat(r)<1&&Ht("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ht("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ht("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Te){let i=tu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ht("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=oi(t.r),this.g=oi(t.g),this.b=oi(t.b),this}copyLinearToSRGB(t){return this.r=Hs(t.r),this.g=Hs(t.g),this.b=Hs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Te){return ee.workingToColorSpace(Xe.copy(this),t),Math.round(Zt(Xe.r*255,0,255))*65536+Math.round(Zt(Xe.g*255,0,255))*256+Math.round(Zt(Xe.b*255,0,255))}getHexString(t=Te){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(Xe.copy(this),e);let i=Xe.r,s=Xe.g,r=Xe.b,a=Math.max(i,s,r),o=Math.min(i,s,r),U,l,c=(o+a)/2;if(o===a)U=0,l=0;else{let d=a-o;switch(l=c<=.5?d/(a+o):d/(2-a-o),a){case i:U=(s-r)/d+(s<r?6:0);break;case s:U=(r-i)/d+2;break;case r:U=(i-s)/d+4;break}U/=6}return t.h=U,t.s=l,t.l=c,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=Te){ee.workingToColorSpace(Xe.copy(this),t);let e=Xe.r,i=Xe.g,s=Xe.b;return t!==Te?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(bi),this.setHSL(bi.h+t,bi.s+e,bi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(bi),t.getHSL(Ga);let i=Pr(bi.h,Ga.h,e),s=Pr(bi.s,Ga.s,e),r=Pr(bi.l,Ga.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xe=new Wt;Wt.NAMES=tu;var $s=class extends Fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Pn=new D,ii=new D,Ml=new D,si=new D,Rs=new D,Ps=new D,sd=new D,Sl=new D,El=new D,Al=new D,Tl=new ge,wl=new ge,Cl=new ge,Ti=class n{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Pn.subVectors(t,e),s.cross(Pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Pn.subVectors(s,e),ii.subVectors(i,e),Ml.subVectors(t,e);let a=Pn.dot(Pn),o=Pn.dot(ii),U=Pn.dot(Ml),l=ii.dot(ii),c=ii.dot(Ml),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,u=(l*U-o*c)*h,p=(a*c-o*U)*h;return r.set(1-u-p,p,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(t,e,i,s,r,a,o,U){return this.getBarycoord(t,e,i,s,si)===null?(U.x=0,U.y=0,"z"in U&&(U.z=0),"w"in U&&(U.w=0),null):(U.setScalar(0),U.addScaledVector(r,si.x),U.addScaledVector(a,si.y),U.addScaledVector(o,si.z),U)}static getInterpolatedAttribute(t,e,i,s,r,a){return Tl.setScalar(0),wl.setScalar(0),Cl.setScalar(0),Tl.fromBufferAttribute(t,e),wl.fromBufferAttribute(t,i),Cl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Tl,r.x),a.addScaledVector(wl,r.y),a.addScaledVector(Cl,r.z),a}static isFrontFacing(t,e,i,s){return Pn.subVectors(i,e),ii.subVectors(t,e),Pn.cross(ii).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Pn.cross(ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Rs.subVectors(s,i),Ps.subVectors(r,i),Sl.subVectors(t,i);let U=Rs.dot(Sl),l=Ps.dot(Sl);if(U<=0&&l<=0)return e.copy(i);El.subVectors(t,s);let c=Rs.dot(El),d=Ps.dot(El);if(c>=0&&d<=c)return e.copy(s);let h=U*d-c*l;if(h<=0&&U>=0&&c<=0)return a=U/(U-c),e.copy(i).addScaledVector(Rs,a);Al.subVectors(t,r);let u=Rs.dot(Al),p=Ps.dot(Al);if(p>=0&&u<=p)return e.copy(r);let g=u*l-U*p;if(g<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(i).addScaledVector(Ps,o);let m=c*p-u*d;if(m<=0&&d-c>=0&&u-p>=0)return sd.subVectors(r,s),o=(d-c)/(d-c+(u-p)),e.copy(s).addScaledVector(sd,o);let f=1/(m+g+h);return a=g*f,o=h*f,e.copy(i).addScaledVector(Rs,a).addScaledVector(Ps,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Xn=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ln):Ln.fromBufferAttribute(r,a),Ln.applyMatrix4(t.matrixWorld),this.expandByPoint(Ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Xa.copy(i.boundingBox)),Xa.applyMatrix4(t.matrixWorld),this.union(Xa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ln),Ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Sr),Wa.subVectors(this.max,Sr),Ls.subVectors(t.a,Sr),Is.subVectors(t.b,Sr),Ds.subVectors(t.c,Sr),Mi.subVectors(Is,Ls),Si.subVectors(Ds,Is),Zi.subVectors(Ls,Ds);let e=[0,-Mi.z,Mi.y,0,-Si.z,Si.y,0,-Zi.z,Zi.y,Mi.z,0,-Mi.x,Si.z,0,-Si.x,Zi.z,0,-Zi.x,-Mi.y,Mi.x,0,-Si.y,Si.x,0,-Zi.y,Zi.x,0];return!Rl(e,Ls,Is,Ds,Wa)||(e=[1,0,0,0,1,0,0,0,1],!Rl(e,Ls,Is,Ds,Wa))?!1:($a.crossVectors(Mi,Si),e=[$a.x,$a.y,$a.z],Rl(e,Ls,Is,Ds,Wa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ri=[new D,new D,new D,new D,new D,new D,new D,new D],Ln=new D,Xa=new Xn,Ls=new D,Is=new D,Ds=new D,Mi=new D,Si=new D,Zi=new D,Sr=new D,Wa=new D,$a=new D,Ji=new D;function Rl(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ji.fromArray(n,r);let o=s.x*Math.abs(Ji.x)+s.y*Math.abs(Ji.y)+s.z*Math.abs(Ji.z),U=t.dot(Ji),l=e.dot(Ji),c=i.dot(Ji);if(Math.max(-Math.max(U,l,c),Math.min(U,l,c))>o)return!1}return!0}var Se=new D,Ya=new lt,Pp=0,en=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Yl,this.updateRanges=[],this.gpuType=Sn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ya.fromBufferAttribute(this,e),Ya.applyMatrix3(t),this.setXY(e,Ya.x,Ya.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ks(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Je(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ks(e,this.array)),e}setX(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ks(e,this.array)),e}setY(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ks(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ks(e,this.array)),e}setW(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),i=Je(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),i=Je(i,this.array),s=Je(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),i=Je(i,this.array),s=Je(s,this.array),r=Je(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Yl&&(t.usage=this.usage),t}};var Hr=class extends en{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var zr=class extends en{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ie=class extends en{constructor(t,e,i){super(new Float32Array(t),e,i)}},Lp=new Xn,Er=new D,Pl=new D,Ci=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Lp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Er.subVectors(t,this.center);let e=Er.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Er,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Er.copy(t.center).add(Pl)),this.expandByPoint(Er.copy(t.center).sub(Pl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ip=0,bn=new fe,Ll=new Fe,Fs=new D,ln=new Xn,Ar=new Xn,Ie=new D,Ne=class n extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ip(t)?zr:Hr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new qt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return bn.makeRotationFromQuaternion(t),this.applyMatrix4(bn),this}rotateX(t){return bn.makeRotationX(t),this.applyMatrix4(bn),this}rotateY(t){return bn.makeRotationY(t),this.applyMatrix4(bn),this}rotateZ(t){return bn.makeRotationZ(t),this.applyMatrix4(bn),this}translate(t,e,i){return bn.makeTranslation(t,e,i),this.applyMatrix4(bn),this}scale(t,e,i){return bn.makeScale(t,e,i),this.applyMatrix4(bn),this}lookAt(t){return Ll.lookAt(t),Ll.updateMatrix(),this.applyMatrix4(Ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ie(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Ie.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(Ie),Ie.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Ie)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(ln.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ar.setFromBufferAttribute(o),this.morphTargetsRelative?(Ie.addVectors(ln.min,Ar.min),ln.expandByPoint(Ie),Ie.addVectors(ln.max,Ar.max),ln.expandByPoint(Ie)):(ln.expandByPoint(Ar.min),ln.expandByPoint(Ar.max))}ln.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Ie.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ie));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],U=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++)Ie.fromBufferAttribute(o,l),U&&(Fs.fromBufferAttribute(t,l),Ie.add(Fs)),s=Math.max(s,i.distanceToSquared(Ie))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new en(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],U=[];for(let _=0;_<i.count;_++)o[_]=new D,U[_]=new D;let l=new D,c=new D,d=new D,h=new lt,u=new lt,p=new lt,g=new D,m=new D;function f(_,S,H){l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,S),d.fromBufferAttribute(i,H),h.fromBufferAttribute(r,_),u.fromBufferAttribute(r,S),p.fromBufferAttribute(r,H),c.sub(l),d.sub(l),u.sub(h),p.sub(h);let E=1/(u.x*p.y-p.x*u.y);isFinite(E)&&(g.copy(c).multiplyScalar(p.y).addScaledVector(d,-u.y).multiplyScalar(E),m.copy(d).multiplyScalar(u.x).addScaledVector(c,-p.x).multiplyScalar(E),o[_].add(g),o[S].add(g),o[H].add(g),U[_].add(m),U[S].add(m),U[H].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let _=0,S=y.length;_<S;++_){let H=y[_],E=H.start,I=H.count;for(let P=E,R=E+I;P<R;P+=3)f(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let b=new D,v=new D,w=new D,T=new D;function L(_){w.fromBufferAttribute(s,_),T.copy(w);let S=o[_];b.copy(S),b.sub(w.multiplyScalar(w.dot(S))).normalize(),v.crossVectors(T,S);let E=v.dot(U[_])<0?-1:1;a.setXYZW(_,b.x,b.y,b.z,E)}for(let _=0,S=y.length;_<S;++_){let H=y[_],E=H.start,I=H.count;for(let P=E,R=E+I;P<R;P+=3)L(t.getX(P+0)),L(t.getX(P+1)),L(t.getX(P+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new en(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,u=i.count;h<u;h++)i.setXYZ(h,0,0,0);let s=new D,r=new D,a=new D,o=new D,U=new D,l=new D,c=new D,d=new D;if(t)for(let h=0,u=t.count;h<u;h+=3){let p=t.getX(h+0),g=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,m),c.subVectors(a,r),d.subVectors(s,r),c.cross(d),o.fromBufferAttribute(i,p),U.fromBufferAttribute(i,g),l.fromBufferAttribute(i,m),o.add(c),U.add(c),l.add(c),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(g,U.x,U.y,U.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,u=e.count;h<u;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),c.subVectors(a,r),d.subVectors(s,r),c.cross(d),i.setXYZ(h+0,c.x,c.y,c.z),i.setXYZ(h+1,c.x,c.y,c.z),i.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ie.fromBufferAttribute(t,e),Ie.normalize(),t.setXYZ(e,Ie.x,Ie.y,Ie.z)}toNonIndexed(){function t(o,U){let l=o.array,c=o.itemSize,d=o.normalized,h=new l.constructor(U.length*c),u=0,p=0;for(let g=0,m=U.length;g<m;g++){o.isInterleavedBufferAttribute?u=U[g]*o.data.stride+o.offset:u=U[g]*c;for(let f=0;f<c;f++)h[p++]=l[u++]}return new en(h,c,d)}if(this.index===null)return Ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let U=s[o],l=t(U,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let U=[],l=r[o];for(let c=0,d=l.length;c<d;c++){let h=l[c],u=t(h,i);U.push(u)}e.morphAttributes[o]=U}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,U=a.length;o<U;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let U=this.parameters;for(let l in U)U[l]!==void 0&&(t[l]=U[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let U in i){let l=i[U];t.data.attributes[U]=l.toJSON(t.data)}let s={},r=!1;for(let U in this.morphAttributes){let l=this.morphAttributes[U],c=[];for(let d=0,h=l.length;d<h;d++){let u=l[d];c.push(u.toJSON(t.data))}c.length>0&&(s[U]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let c=s[l];this.setAttribute(l,c.clone(e))}let r=t.morphAttributes;for(let l in r){let c=[],d=r[l];for(let h=0,u=d.length;h<u;h++)c.push(d[h].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,c=a.length;l<c;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let U=t.boundingSphere;return U!==null&&(this.boundingSphere=U.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Dp=0,li=class extends Gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=cs(),this.name="",this.type="Material",this.blending=es,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uo,this.blendDst=fo,this.blendEquation=wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$l,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qi,this.stencilZFail=Qi,this.stencilZPass=Qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ht(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==es&&(i.blending=this.blending),this.side!==Ui&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==uo&&(i.blendSrc=this.blendSrc),this.blendDst!==fo&&(i.blendDst=this.blendDst),this.blendEquation!==wi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ns&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$l&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Qi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Qi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let U=r[o];delete U.metadata,a.push(U)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ai=new D,Il=new D,qa=new D,Ei=new D,Dl=new D,Za=new D,Fl=new D,Ys=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ai.copy(this.origin).addScaledVector(this.direction,e),ai.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Il.copy(t).add(e).multiplyScalar(.5),qa.copy(e).sub(t).normalize(),Ei.copy(this.origin).sub(Il);let r=t.distanceTo(e)*.5,a=-this.direction.dot(qa),o=Ei.dot(this.direction),U=-Ei.dot(qa),l=Ei.lengthSq(),c=Math.abs(1-a*a),d,h,u,p;if(c>0)if(d=a*U-o,h=a*o-U,p=r*c,d>=0)if(h>=-p)if(h<=p){let g=1/c;d*=g,h*=g,u=d*(d+a*h+2*o)+h*(a*d+h+2*U)+l}else h=r,d=Math.max(0,-(a*h+o)),u=-d*d+h*(h+2*U)+l;else h=-r,d=Math.max(0,-(a*h+o)),u=-d*d+h*(h+2*U)+l;else h<=-p?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-U),r),u=-d*d+h*(h+2*U)+l):h<=p?(d=0,h=Math.min(Math.max(-r,-U),r),u=h*(h+2*U)+l):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-U),r),u=-d*d+h*(h+2*U)+l);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),u=-d*d+h*(h+2*U)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Il).addScaledVector(qa,h),u}intersectSphere(t,e){ai.subVectors(t.center,this.origin);let i=ai.dot(this.direction),s=ai.dot(ai)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,U=i+a;return U<0?null:o<0?this.at(U,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,U,l=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(i=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(i=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),c>=0?(r=(t.min.y-h.y)*c,a=(t.max.y-h.y)*c):(r=(t.max.y-h.y)*c,a=(t.min.y-h.y)*c),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-h.z)*d,U=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,U=(t.min.z-h.z)*d),i>U||o>s)||((o>i||i!==i)&&(i=o),(U<s||s!==s)&&(s=U),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ai)!==null}intersectTriangle(t,e,i,s,r){Dl.subVectors(e,t),Za.subVectors(i,t),Fl.crossVectors(Dl,Za);let a=this.direction.dot(Fl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ei.subVectors(this.origin,t);let U=o*this.direction.dot(Za.crossVectors(Ei,Za));if(U<0)return null;let l=o*this.direction.dot(Dl.cross(Ei));if(l<0||U+l>a)return null;let c=-o*Ei.dot(Fl);return c<0?null:this.at(c/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xe=class extends li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},rd=new fe,ji=new Ys,Ja=new Ci,ad=new D,ja=new D,Ka=new D,Qa=new D,Nl=new D,to=new D,od=new D,eo=new D,ke=class extends Fe{constructor(t=new Ne,e=new xe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){to.set(0,0,0);for(let U=0,l=r.length;U<l;U++){let c=o[U],d=r[U];c!==0&&(Nl.fromBufferAttribute(d,t),a?to.addScaledVector(Nl,c):to.addScaledVector(Nl.sub(e),c))}e.add(to)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ja.copy(i.boundingSphere),Ja.applyMatrix4(r),ji.copy(t.ray).recast(t.near),!(Ja.containsPoint(ji.origin)===!1&&(ji.intersectSphere(Ja,ad)===null||ji.origin.distanceToSquared(ad)>(t.far-t.near)**2))&&(rd.copy(r).invert(),ji.copy(t.ray).applyMatrix4(rd),!(i.boundingBox!==null&&ji.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ji)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,U=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,d=r.attributes.normal,h=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,g=h.length;p<g;p++){let m=h[p],f=a[m.materialIndex],y=Math.max(m.start,u.start),b=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let v=y,w=b;v<w;v+=3){let T=o.getX(v),L=o.getX(v+1),_=o.getX(v+2);s=no(this,f,t,i,l,c,d,T,L,_),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),g=Math.min(o.count,u.start+u.count);for(let m=p,f=g;m<f;m+=3){let y=o.getX(m),b=o.getX(m+1),v=o.getX(m+2);s=no(this,a,t,i,l,c,d,y,b,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(U!==void 0)if(Array.isArray(a))for(let p=0,g=h.length;p<g;p++){let m=h[p],f=a[m.materialIndex],y=Math.max(m.start,u.start),b=Math.min(U.count,Math.min(m.start+m.count,u.start+u.count));for(let v=y,w=b;v<w;v+=3){let T=v,L=v+1,_=v+2;s=no(this,f,t,i,l,c,d,T,L,_),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),g=Math.min(U.count,u.start+u.count);for(let m=p,f=g;m<f;m+=3){let y=m,b=m+1,v=m+2;s=no(this,a,t,i,l,c,d,y,b,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Fp(n,t,e,i,s,r,a,o){let U;if(t.side===Ae?U=i.intersectTriangle(a,r,s,!0,o):U=i.intersectTriangle(s,r,a,t.side===Ui,o),U===null)return null;eo.copy(o),eo.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(eo);return l<e.near||l>e.far?null:{distance:l,point:eo.clone(),object:n}}function no(n,t,e,i,s,r,a,o,U,l){n.getVertexPosition(o,ja),n.getVertexPosition(U,Ka),n.getVertexPosition(l,Qa);let c=Fp(n,t,e,i,ja,Ka,Qa,od);if(c){let d=new D;Ti.getBarycoord(od,ja,Ka,Qa,d),s&&(c.uv=Ti.getInterpolatedAttribute(s,o,U,l,d,new lt)),r&&(c.uv1=Ti.getInterpolatedAttribute(r,o,U,l,d,new lt)),a&&(c.normal=Ti.getInterpolatedAttribute(a,o,U,l,d,new D),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let h={a:o,b:U,c:l,normal:new D,materialIndex:0};Ti.getNormal(ja,Ka,Qa,h.normal),c.face=h,c.barycoord=d}return c}var Vr=class extends Ke{constructor(t=null,e=1,i=1,s,r,a,o,U,l=De,c=De,d,h){super(null,a,o,U,l,c,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gr=class extends en{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ns=new fe,Ud=new fe,io=[],ld=new Xn,Np=new fe,Tr=new ke,wr=new Ci,Xr=class extends ke{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Gr(new Float32Array(i*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Np)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Xn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ns),ld.copy(t.boundingBox).applyMatrix4(Ns),this.boundingBox.union(ld)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ci),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ns),wr.copy(t.boundingSphere).applyMatrix4(Ns),this.boundingSphere.union(wr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=t.previousInstanceMatrix.clone()),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Tr.geometry=this.geometry,Tr.material=this.material,Tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wr.copy(this.boundingSphere),wr.applyMatrix4(i),t.ray.intersectsSphere(wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ns),Ud.multiplyMatrices(i,Ns),Tr.matrixWorld=Ud,Tr.raycast(t,io);for(let a=0,o=io.length;a<o;a++){let U=io[a];U.instanceId=r,U.object=this,e.push(U)}io.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Gr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Vr(new Float32Array(s*this.count),s,this.count,nU,Sn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,U=s*t;r[U]=o,r.set(i,U+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Bl=new D,Bp=new D,Op=new qt,Mn=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Bl.subVectors(i,e).cross(Bp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Bl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Op.getNormalMatrix(t),s=this.coplanarPoint(Bl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ki=new Ci,kp=new lt(.5,.5),so=new D,qs=class{constructor(t=new Mn,e=new Mn,i=new Mn,s=new Mn,r=new Mn,a=new Mn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=In,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],U=r[2],l=r[3],c=r[4],d=r[5],h=r[6],u=r[7],p=r[8],g=r[9],m=r[10],f=r[11],y=r[12],b=r[13],v=r[14],w=r[15];if(s[0].setComponents(l-a,u-c,f-p,w-y).normalize(),s[1].setComponents(l+a,u+c,f+p,w+y).normalize(),s[2].setComponents(l+o,u+d,f+g,w+b).normalize(),s[3].setComponents(l-o,u-d,f-g,w-b).normalize(),i)s[4].setComponents(U,h,m,v).normalize(),s[5].setComponents(l-U,u-h,f-m,w-v).normalize();else if(s[4].setComponents(l-U,u-h,f-m,w-v).normalize(),e===In)s[5].setComponents(l+U,u+h,f+m,w+v).normalize();else if(e===zs)s[5].setComponents(U,h,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(t){Ki.center.set(0,0,0);let e=kp.distanceTo(t.center);return Ki.radius=.7071067811865476+e,Ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(so.x=s.normal.x>0?t.max.x:t.min.x,so.y=s.normal.y>0?t.max.y:t.min.y,so.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(so)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Wr=class extends Ke{constructor(t=[],e=Oi,i,s,r,a,o,U,l,c){super(t,e,i,s,r,a,o,U,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Wn=class extends Ke{constructor(t,e,i,s,r,a,o,U,l){super(t,e,i,s,r,a,o,U,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ri=class extends Ke{constructor(t,e,i=Nn,s,r,a,o=De,U=De,l,c=Vn,d=1){if(c!==Vn&&c!==Hi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,s,r,a,o,U,c,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},wo=class extends Ri{constructor(t,e=Nn,i=Oi,s,r,a=De,o=De,U,l=Vn){let c={width:t,height:t,depth:1},d=[c,c,c,c,c,c];super(t,t,e,i,s,r,a,o,U,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},$r=class extends Ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ee=class n extends Ne{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let U=[],l=[],c=[],d=[],h=0,u=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(U),this.setAttribute("position",new ie(l,3)),this.setAttribute("normal",new ie(c,3)),this.setAttribute("uv",new ie(d,2));function p(g,m,f,y,b,v,w,T,L,_,S){let H=v/L,E=w/_,I=v/2,P=w/2,R=T/2,F=L+1,N=_+1,B=0,X=0,V=new D;for(let Q=0;Q<N;Q++){let K=Q*E-P;for(let Y=0;Y<F;Y++){let st=Y*H-I;V[g]=st*y,V[m]=K*b,V[f]=R,l.push(V.x,V.y,V.z),V[g]=0,V[m]=0,V[f]=T>0?1:-1,c.push(V.x,V.y,V.z),d.push(Y/L),d.push(1-Q/_),B+=1}}for(let Q=0;Q<_;Q++)for(let K=0;K<L;K++){let Y=h+K+F*Q,st=h+K+F*(Q+1),Bt=h+(K+1)+F*(Q+1),Jt=h+(K+1)+F*Q;U.push(Y,st,Jt),U.push(st,Bt,Jt),X+=6}o.addGroup(u,X,S),u+=X,h+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Yr=class n extends Ne{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],U=[],l=new D,c=new lt;a.push(0,0,0),o.push(0,0,1),U.push(.5,.5);for(let d=0,h=3;d<=e;d++,h+=3){let u=i+d/e*s;l.x=t*Math.cos(u),l.y=t*Math.sin(u),a.push(l.x,l.y,l.z),o.push(0,0,1),c.x=(a[h]/t+1)/2,c.y=(a[h+1]/t+1)/2,U.push(c.x,c.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ie(a,3)),this.setAttribute("normal",new ie(o,3)),this.setAttribute("uv",new ie(U,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Pi=class n extends Ne{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,U=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:U};let l=this;s=Math.floor(s),r=Math.floor(r);let c=[],d=[],h=[],u=[],p=0,g=[],m=i/2,f=0;y(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(c),this.setAttribute("position",new ie(d,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(u,2));function y(){let v=new D,w=new D,T=0,L=(e-t)/i;for(let _=0;_<=r;_++){let S=[],H=_/r,E=H*(e-t)+t;for(let I=0;I<=s;I++){let P=I/s,R=P*U+o,F=Math.sin(R),N=Math.cos(R);w.x=E*F,w.y=-H*i+m,w.z=E*N,d.push(w.x,w.y,w.z),v.set(F,L,N).normalize(),h.push(v.x,v.y,v.z),u.push(P,1-H),S.push(p++)}g.push(S)}for(let _=0;_<s;_++)for(let S=0;S<r;S++){let H=g[S][_],E=g[S+1][_],I=g[S+1][_+1],P=g[S][_+1];(t>0||S!==0)&&(c.push(H,E,P),T+=3),(e>0||S!==r-1)&&(c.push(E,I,P),T+=3)}l.addGroup(f,T,0),f+=T}function b(v){let w=p,T=new lt,L=new D,_=0,S=v===!0?t:e,H=v===!0?1:-1;for(let I=1;I<=s;I++)d.push(0,m*H,0),h.push(0,H,0),u.push(.5,.5),p++;let E=p;for(let I=0;I<=s;I++){let R=I/s*U+o,F=Math.cos(R),N=Math.sin(R);L.x=S*N,L.y=m*H,L.z=S*F,d.push(L.x,L.y,L.z),h.push(0,H,0),T.x=F*.5+.5,T.y=N*.5*H+.5,u.push(T.x,T.y),p++}for(let I=0;I<s;I++){let P=w+I,R=E+I;v===!0?c.push(R,R+1,P):c.push(R+1,R,P),_+=3}l.addGroup(f,_,v===!0?1:2),f+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ht("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,U=r-1,l;for(;o<=U;)if(s=Math.floor(o+(U-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)U=s-1;else{U=s;break}if(s=U,i[s]===a)return s/(r-1);let c=i[s],h=i[s+1]-c,u=(a-c)/h;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),U=e||(a.isVector2?new lt:new D);return U.copy(o).sub(a).normalize(),U}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new D,s=[],r=[],a=[],o=new D,U=new fe;for(let u=0;u<=t;u++){let p=u/t;s[u]=this.getTangentAt(p,new D)}r[0]=new D,a[0]=new D;let l=Number.MAX_VALUE,c=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);c<=l&&(l=c,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),h<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Zt(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(U.makeRotationAxis(o,p))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Zt(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let p=1;p<=t;p++)r[p].applyMatrix4(U.makeRotationAxis(s[p],u*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Zs=class extends un{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,U=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=U}getPoint(t,e=new lt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,U=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=U-this.aX,u=l-this.aY;U=h*c-u*d+this.aX,l=h*d+u*c+this.aY}return i.set(U,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Co=class extends Zs{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Mc(){let n=0,t=0,e=0,i=0;function s(r,a,o,U){n=r,t=o,e=-3*r+3*a-2*o-U,i=2*r-2*a+o+U}return{initCatmullRom:function(r,a,o,U,l){s(a,o,l*(o-r),l*(U-a))},initNonuniformCatmullRom:function(r,a,o,U,l,c,d){let h=(a-r)/l-(o-r)/(l+c)+(o-a)/c,u=(o-a)/c-(U-a)/(c+d)+(U-o)/d;h*=c,u*=c,s(a,o,h,u)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var ro=new D,Ol=new Mc,kl=new Mc,Hl=new Mc,Ro=class extends un{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new D){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),U=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:U===0&&o===r-1&&(o=r-2,U=1);let l,c;this.closed||o>0?l=s[(o-1)%r]:(ro.subVectors(s[0],s[1]).add(s[0]),l=ro);let d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?c=s[(o+2)%r]:(ro.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=ro),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(h),u),m=Math.pow(h.distanceToSquared(c),u);g<1e-4&&(g=1),p<1e-4&&(p=g),m<1e-4&&(m=g),Ol.initNonuniformCatmullRom(l.x,d.x,h.x,c.x,p,g,m),kl.initNonuniformCatmullRom(l.y,d.y,h.y,c.y,p,g,m),Hl.initNonuniformCatmullRom(l.z,d.z,h.z,c.z,p,g,m)}else this.curveType==="catmullrom"&&(Ol.initCatmullRom(l.x,d.x,h.x,c.x,this.tension),kl.initCatmullRom(l.y,d.y,h.y,c.y,this.tension),Hl.initCatmullRom(l.z,d.z,h.z,c.z,this.tension));return i.set(Ol.calc(U),kl.calc(U),Hl.calc(U)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function cd(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,U=n*o;return(2*e-2*i+r+a)*U+(-3*e+3*i-2*r-a)*o+r*n+e}function Hp(n,t){let e=1-n;return e*e*t}function zp(n,t){return 2*(1-n)*n*t}function Vp(n,t){return n*n*t}function Lr(n,t,e,i){return Hp(n,t)+zp(n,e)+Vp(n,i)}function Gp(n,t){let e=1-n;return e*e*e*t}function Xp(n,t){let e=1-n;return 3*e*e*n*t}function Wp(n,t){return 3*(1-n)*n*n*t}function $p(n,t){return n*n*n*t}function Ir(n,t,e,i,s){return Gp(n,t)+Xp(n,e)+Wp(n,i)+$p(n,s)}var qr=class extends un{constructor(t=new lt,e=new lt,i=new lt,s=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new lt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ir(t,s.x,r.x,a.x,o.x),Ir(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Po=class extends un{constructor(t=new D,e=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ir(t,s.x,r.x,a.x,o.x),Ir(t,s.y,r.y,a.y,o.y),Ir(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Zr=class extends un{constructor(t=new lt,e=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new lt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lo=class extends un{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jr=class extends un{constructor(t=new lt,e=new lt,i=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new lt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Lr(t,s.x,r.x,a.x),Lr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Io=class extends un{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Lr(t,s.x,r.x,a.x),Lr(t,s.y,r.y,a.y),Lr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jr=class extends un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new lt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,U=s[a===0?a:a-1],l=s[a],c=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(cd(o,U.x,l.x,c.x,d.x),cd(o,U.y,l.y,c.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new lt().fromArray(s))}return this}},ql=Object.freeze({__proto__:null,ArcCurve:Co,CatmullRomCurve3:Ro,CubicBezierCurve:qr,CubicBezierCurve3:Po,EllipseCurve:Zs,LineCurve:Zr,LineCurve3:Lo,QuadraticBezierCurve:Jr,QuadraticBezierCurve3:Io,SplineCurve:jr}),Do=class extends un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ql[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],U=o.getLength(),l=U===0?0:1-a/U;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,U=a.getPoints(o);for(let l=0;l<U.length;l++){let c=U[l];i&&i.equals(c)||(e.push(c),i=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new ql[s.type]().fromJSON(s))}return this}},Kr=class extends Do{constructor(t){super(),this.type="Path",this.currentPoint=new lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Zr(this.currentPoint.clone(),new lt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Jr(this.currentPoint.clone(),new lt(t,e),new lt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new qr(this.currentPoint.clone(),new lt(t,e),new lt(i,s),new lt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new jr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,U=this.currentPoint.y;return this.absarc(t+o,e+U,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,U){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+l,e+c,i,s,r,a,o,U),this}absellipse(t,e,i,s,r,a,o,U){let l=new Zs(t,e,i,s,r,a,o,U);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Js=class extends Kr{constructor(t){super(t),this.uuid=cs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Kr().fromJSON(s))}return this}};function Yp(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=eu(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,U,l;if(i&&(r=Kp(n,t,r,e)),n.length>80*e){o=n[0],U=n[1];let c=o,d=U;for(let h=e;h<s;h+=e){let u=n[h],p=n[h+1];u<o&&(o=u),p<U&&(U=p),u>c&&(c=u),p>d&&(d=p)}l=Math.max(c-o,d-U),l=l!==0?32767/l:0}return Qr(r,a,e,o,U,l,0),a}function eu(n,t,e,i,s){let r;if(s===lm(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=hd(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=hd(a/i|0,n[a],n[a+1],r);return r&&js(r,r.next)&&(ea(r),r=r.next),r}function ss(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(js(e,e.next)||me(e.prev,e,e.next)===0)){if(ea(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Qr(n,t,e,i,s,r,a){if(!n)return;!a&&r&&im(n,i,s,r);let o=n;for(;n.prev!==n.next;){let U=n.prev,l=n.next;if(r?Zp(n,i,s,r):qp(n)){t.push(U.i,n.i,l.i),ea(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=Jp(ss(n),t),Qr(n,t,e,i,s,r,2)):a===2&&jp(n,t,e,i,s,r):Qr(ss(n),t,e,i,s,r,1);break}}}function qp(n){let t=n.prev,e=n,i=n.next;if(me(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,U=e.y,l=i.y,c=Math.min(s,r,a),d=Math.min(o,U,l),h=Math.max(s,r,a),u=Math.max(o,U,l),p=i.next;for(;p!==t;){if(p.x>=c&&p.x<=h&&p.y>=d&&p.y<=u&&Cr(s,o,r,U,a,l,p.x,p.y)&&me(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Zp(n,t,e,i){let s=n.prev,r=n,a=n.next;if(me(s,r,a)>=0)return!1;let o=s.x,U=r.x,l=a.x,c=s.y,d=r.y,h=a.y,u=Math.min(o,U,l),p=Math.min(c,d,h),g=Math.max(o,U,l),m=Math.max(c,d,h),f=Zl(u,p,t,e,i),y=Zl(g,m,t,e,i),b=n.prevZ,v=n.nextZ;for(;b&&b.z>=f&&v&&v.z<=y;){if(b.x>=u&&b.x<=g&&b.y>=p&&b.y<=m&&b!==s&&b!==a&&Cr(o,c,U,d,l,h,b.x,b.y)&&me(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=u&&v.x<=g&&v.y>=p&&v.y<=m&&v!==s&&v!==a&&Cr(o,c,U,d,l,h,v.x,v.y)&&me(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=f;){if(b.x>=u&&b.x<=g&&b.y>=p&&b.y<=m&&b!==s&&b!==a&&Cr(o,c,U,d,l,h,b.x,b.y)&&me(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=y;){if(v.x>=u&&v.x<=g&&v.y>=p&&v.y<=m&&v!==s&&v!==a&&Cr(o,c,U,d,l,h,v.x,v.y)&&me(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Jp(n,t){let e=n;do{let i=e.prev,s=e.next.next;!js(i,s)&&iu(i,e,e.next,s)&&ta(i,s)&&ta(s,i)&&(t.push(i.i,e.i,s.i),ea(e),ea(e.next),e=n=s),e=e.next}while(e!==n);return ss(e)}function jp(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&am(a,o)){let U=su(a,o);a=ss(a,a.next),U=ss(U,U.next),Qr(a,t,e,i,s,r,0),Qr(U,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Kp(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,U=r<a-1?t[r+1]*i:n.length,l=eu(n,o,U,i,!1);l===l.next&&(l.steiner=!0),s.push(rm(l))}s.sort(Qp);for(let r=0;r<s.length;r++)e=tm(s[r],e);return e}function Qp(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function tm(n,t){let e=em(n,t);if(!e)return t;let i=su(e,n);return ss(i,i.next),ss(e,e.next)}function em(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(js(n,e))return e;do{if(js(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,U=a.x,l=a.y,c=1/0;e=a;do{if(i>=e.x&&e.x>=U&&i!==e.x&&nu(s<l?i:r,s,U,l,s<l?r:i,s,e.x,e.y)){let d=Math.abs(s-e.y)/(i-e.x);ta(e,n)&&(d<c||d===c&&(e.x>a.x||e.x===a.x&&nm(a,e)))&&(a=e,c=d)}e=e.next}while(e!==o);return a}function nm(n,t){return me(n.prev,n,t.prev)<0&&me(t.next,n,n.next)<0}function im(n,t,e,i){let s=n;do s.z===0&&(s.z=Zl(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,sm(s)}function sm(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let U=e;for(;o>0||U>0&&a;)o!==0&&(U===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,U--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function Zl(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function rm(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function nu(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Cr(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&nu(n,t,e,i,s,r,a,o)}function am(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!om(n,t)&&(ta(n,t)&&ta(t,n)&&Um(n,t)&&(me(n.prev,n,t.prev)||me(n,t.prev,t))||js(n,t)&&me(n.prev,n,n.next)>0&&me(t.prev,t,t.next)>0)}function me(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function js(n,t){return n.x===t.x&&n.y===t.y}function iu(n,t,e,i){let s=oo(me(n,t,e)),r=oo(me(n,t,i)),a=oo(me(e,i,n)),o=oo(me(e,i,t));return!!(s!==r&&a!==o||s===0&&ao(n,e,t)||r===0&&ao(n,i,t)||a===0&&ao(e,n,i)||o===0&&ao(e,t,i))}function ao(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function oo(n){return n>0?1:n<0?-1:0}function om(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&iu(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ta(n,t){return me(n.prev,n,n.next)<0?me(n,t,n.next)>=0&&me(n,n.prev,t)>=0:me(n,t,n.prev)<0||me(n,n.next,t)<0}function Um(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function su(n,t){let e=Jl(n.i,n.x,n.y),i=Jl(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function hd(n,t,e,i){let s=Jl(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ea(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Jl(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function lm(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var jl=class{static triangulate(t,e,i=2){return Yp(t,e,i)}},ts=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];dd(t),ud(i,t);let a=t.length;e.forEach(dd);for(let U=0;U<e.length;U++)s.push(a),a+=e[U].length,ud(i,e[U]);let o=jl.triangulate(i,s);for(let U=0;U<o.length;U+=3)r.push(o.slice(U,U+3));return r}};function dd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function ud(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var na=class n extends Ne{constructor(t=new Js([new lt(.5,.5),new lt(-.5,.5),new lt(-.5,-.5),new lt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,U=t.length;o<U;o++){let l=t[o];a(l)}this.setAttribute("position",new ie(s,3)),this.setAttribute("uv",new ie(r,2)),this.computeVertexNormals();function a(o){let U=[],l=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:u-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:cm,b,v=!1,w,T,L,_;if(f){b=f.getSpacedPoints(c),v=!0,h=!1;let et=f.isCatmullRomCurve3?f.closed:!1;w=f.computeFrenetFrames(c,et),T=new D,L=new D,_=new D}h||(m=0,u=0,p=0,g=0);let S=o.extractPoints(l),H=S.shape,E=S.holes;if(!ts.isClockWise(H)){H=H.reverse();for(let et=0,ot=E.length;et<ot;et++){let nt=E[et];ts.isClockWise(nt)&&(E[et]=nt.reverse())}}function P(et){let nt=10000000000000001e-36,mt=et[0];for(let C=1;C<=et.length;C++){let Ft=C%et.length,vt=et[Ft],Ot=vt.x-mt.x,ut=vt.y-mt.y,A=Ot*Ot+ut*ut,x=Math.max(Math.abs(vt.x),Math.abs(vt.y),Math.abs(mt.x),Math.abs(mt.y)),k=nt*x*x;if(A<=k){et.splice(Ft,1),C--;continue}mt=vt}}P(H),E.forEach(P);let R=E.length,F=H;for(let et=0;et<R;et++){let ot=E[et];H=H.concat(ot)}function N(et,ot,nt){return ot||zt("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(ot,nt)}let B=H.length;function X(et,ot,nt){let mt,C,Ft,vt=et.x-ot.x,Ot=et.y-ot.y,ut=nt.x-et.x,A=nt.y-et.y,x=vt*vt+Ot*Ot,k=vt*A-Ot*ut;if(Math.abs(k)>Number.EPSILON){let Z=Math.sqrt(x),tt=Math.sqrt(ut*ut+A*A),J=ot.x-Ot/Z,St=ot.y+vt/Z,ft=nt.x-A/tt,Lt=nt.y+ut/tt,kt=((ft-J)*A-(Lt-St)*ut)/(vt*A-Ot*ut);mt=J+vt*kt-et.x,C=St+Ot*kt-et.y;let at=mt*mt+C*C;if(at<=2)return new lt(mt,C);Ft=Math.sqrt(at/2)}else{let Z=!1;vt>Number.EPSILON?ut>Number.EPSILON&&(Z=!0):vt<-Number.EPSILON?ut<-Number.EPSILON&&(Z=!0):Math.sign(Ot)===Math.sign(A)&&(Z=!0),Z?(mt=-Ot,C=vt,Ft=Math.sqrt(x)):(mt=vt,C=Ot,Ft=Math.sqrt(x/2))}return new lt(mt/Ft,C/Ft)}let V=[];for(let et=0,ot=F.length,nt=ot-1,mt=et+1;et<ot;et++,nt++,mt++)nt===ot&&(nt=0),mt===ot&&(mt=0),V[et]=X(F[et],F[nt],F[mt]);let Q=[],K,Y=V.concat();for(let et=0,ot=R;et<ot;et++){let nt=E[et];K=[];for(let mt=0,C=nt.length,Ft=C-1,vt=mt+1;mt<C;mt++,Ft++,vt++)Ft===C&&(Ft=0),vt===C&&(vt=0),K[mt]=X(nt[mt],nt[Ft],nt[vt]);Q.push(K),Y=Y.concat(K)}let st;if(m===0)st=ts.triangulateShape(F,E);else{let et=[],ot=[];for(let nt=0;nt<m;nt++){let mt=nt/m,C=u*Math.cos(mt*Math.PI/2),Ft=p*Math.sin(mt*Math.PI/2)+g;for(let vt=0,Ot=F.length;vt<Ot;vt++){let ut=N(F[vt],V[vt],Ft);Dt(ut.x,ut.y,-C),mt===0&&et.push(ut)}for(let vt=0,Ot=R;vt<Ot;vt++){let ut=E[vt];K=Q[vt];let A=[];for(let x=0,k=ut.length;x<k;x++){let Z=N(ut[x],K[x],Ft);Dt(Z.x,Z.y,-C),mt===0&&A.push(Z)}mt===0&&ot.push(A)}}st=ts.triangulateShape(et,ot)}let Bt=st.length,Jt=p+g;for(let et=0;et<B;et++){let ot=h?N(H[et],Y[et],Jt):H[et];v?(L.copy(w.normals[0]).multiplyScalar(ot.x),T.copy(w.binormals[0]).multiplyScalar(ot.y),_.copy(b[0]).add(L).add(T),Dt(_.x,_.y,_.z)):Dt(ot.x,ot.y,0)}for(let et=1;et<=c;et++)for(let ot=0;ot<B;ot++){let nt=h?N(H[ot],Y[ot],Jt):H[ot];v?(L.copy(w.normals[et]).multiplyScalar(nt.x),T.copy(w.binormals[et]).multiplyScalar(nt.y),_.copy(b[et]).add(L).add(T),Dt(_.x,_.y,_.z)):Dt(nt.x,nt.y,d/c*et)}for(let et=m-1;et>=0;et--){let ot=et/m,nt=u*Math.cos(ot*Math.PI/2),mt=p*Math.sin(ot*Math.PI/2)+g;for(let C=0,Ft=F.length;C<Ft;C++){let vt=N(F[C],V[C],mt);Dt(vt.x,vt.y,d+nt)}for(let C=0,Ft=E.length;C<Ft;C++){let vt=E[C];K=Q[C];for(let Ot=0,ut=vt.length;Ot<ut;Ot++){let A=N(vt[Ot],K[Ot],mt);v?Dt(A.x,A.y+b[c-1].y,b[c-1].x+nt):Dt(A.x,A.y,d+nt)}}}$(),it();function $(){let et=s.length/3;if(h){let ot=0,nt=B*ot;for(let mt=0;mt<Bt;mt++){let C=st[mt];Pt(C[2]+nt,C[1]+nt,C[0]+nt)}ot=c+m*2,nt=B*ot;for(let mt=0;mt<Bt;mt++){let C=st[mt];Pt(C[0]+nt,C[1]+nt,C[2]+nt)}}else{for(let ot=0;ot<Bt;ot++){let nt=st[ot];Pt(nt[2],nt[1],nt[0])}for(let ot=0;ot<Bt;ot++){let nt=st[ot];Pt(nt[0]+B*c,nt[1]+B*c,nt[2]+B*c)}}i.addGroup(et,s.length/3-et,0)}function it(){let et=s.length/3,ot=0;ct(F,ot),ot+=F.length;for(let nt=0,mt=E.length;nt<mt;nt++){let C=E[nt];ct(C,ot),ot+=C.length}i.addGroup(et,s.length/3-et,1)}function ct(et,ot){let nt=et.length;for(;--nt>=0;){let mt=nt,C=nt-1;C<0&&(C=et.length-1);for(let Ft=0,vt=c+m*2;Ft<vt;Ft++){let Ot=B*Ft,ut=B*(Ft+1),A=ot+mt+Ot,x=ot+C+Ot,k=ot+C+ut,Z=ot+mt+ut;Vt(A,x,k,Z)}}}function Dt(et,ot,nt){U.push(et),U.push(ot),U.push(nt)}function Pt(et,ot,nt){oe(et),oe(ot),oe(nt);let mt=s.length/3,C=y.generateTopUV(i,s,mt-3,mt-2,mt-1);Xt(C[0]),Xt(C[1]),Xt(C[2])}function Vt(et,ot,nt,mt){oe(et),oe(ot),oe(mt),oe(ot),oe(nt),oe(mt);let C=s.length/3,Ft=y.generateSideWallUV(i,s,C-6,C-3,C-2,C-1);Xt(Ft[0]),Xt(Ft[1]),Xt(Ft[3]),Xt(Ft[1]),Xt(Ft[2]),Xt(Ft[3])}function oe(et){s.push(U[et*3+0]),s.push(U[et*3+1]),s.push(U[et*3+2])}function Xt(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return hm(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ql[s.type]().fromJSON(s)),new n(i,t.options)}},cm={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],U=t[i*3+1],l=t[s*3],c=t[s*3+1];return[new lt(r,a),new lt(o,U),new lt(l,c)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],U=t[e*3+2],l=t[i*3],c=t[i*3+1],d=t[i*3+2],h=t[s*3],u=t[s*3+1],p=t[s*3+2],g=t[r*3],m=t[r*3+1],f=t[r*3+2];return Math.abs(o-c)<Math.abs(a-l)?[new lt(a,1-U),new lt(l,1-d),new lt(h,1-p),new lt(g,1-f)]:[new lt(o,1-U),new lt(c,1-d),new lt(u,1-p),new lt(m,1-f)]}};function hm(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Dn=class n extends Ne{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),U=Math.floor(s),l=o+1,c=U+1,d=t/o,h=e/U,u=[],p=[],g=[],m=[];for(let f=0;f<c;f++){let y=f*h-a;for(let b=0;b<l;b++){let v=b*d-r;p.push(v,-y,0),g.push(0,0,1),m.push(b/o),m.push(1-f/U)}}for(let f=0;f<U;f++)for(let y=0;y<o;y++){let b=y+l*f,v=y+l*(f+1),w=y+1+l*(f+1),T=y+1+l*f;u.push(b,v,T),u.push(v,w,T)}this.setIndex(u),this.setAttribute("position",new ie(p,3)),this.setAttribute("normal",new ie(g,3)),this.setAttribute("uv",new ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},ia=class n extends Ne{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],U=[],l=[],c=[],d=t,h=(e-t)/s,u=new D,p=new lt;for(let g=0;g<=s;g++){for(let m=0;m<=i;m++){let f=r+m/i*a;u.x=d*Math.cos(f),u.y=d*Math.sin(f),U.push(u.x,u.y,u.z),l.push(0,0,1),p.x=(u.x/e+1)/2,p.y=(u.y/e+1)/2,c.push(p.x,p.y)}d+=h}for(let g=0;g<s;g++){let m=g*(i+1);for(let f=0;f<i;f++){let y=f+m,b=y,v=y+i+1,w=y+i+2,T=y+1;o.push(b,v,T),o.push(v,w,T)}}this.setIndex(o),this.setAttribute("position",new ie(U,3)),this.setAttribute("normal",new ie(l,3)),this.setAttribute("uv",new ie(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var rs=class n extends Ne{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let U=Math.min(a+o,Math.PI),l=0,c=[],d=new D,h=new D,u=[],p=[],g=[],m=[];for(let f=0;f<=i;f++){let y=[],b=f/i,v=0;f===0&&a===0?v=.5/e:f===i&&U===Math.PI&&(v=-.5/e);for(let w=0;w<=e;w++){let T=w/e;d.x=-t*Math.cos(s+T*r)*Math.sin(a+b*o),d.y=t*Math.cos(a+b*o),d.z=t*Math.sin(s+T*r)*Math.sin(a+b*o),p.push(d.x,d.y,d.z),h.copy(d).normalize(),g.push(h.x,h.y,h.z),m.push(T+v,1-b),y.push(l++)}c.push(y)}for(let f=0;f<i;f++)for(let y=0;y<e;y++){let b=c[f][y+1],v=c[f][y],w=c[f+1][y],T=c[f+1][y+1];(f!==0||a>0)&&u.push(b,v,T),(f!==i-1||U<Math.PI)&&u.push(v,w,T)}this.setIndex(u),this.setAttribute("position",new ie(p,3)),this.setAttribute("normal",new ie(g,3)),this.setAttribute("uv",new ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var sa=class n extends Ne{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let U=[],l=[],c=[],d=[],h=new D,u=new D,p=new D;for(let g=0;g<=i;g++){let m=a+g/i*o;for(let f=0;f<=s;f++){let y=f/s*r;u.x=(t+e*Math.cos(m))*Math.cos(y),u.y=(t+e*Math.cos(m))*Math.sin(y),u.z=e*Math.sin(m),l.push(u.x,u.y,u.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),p.subVectors(u,h).normalize(),c.push(p.x,p.y,p.z),d.push(f/s),d.push(g/i)}}for(let g=1;g<=i;g++)for(let m=1;m<=s;m++){let f=(s+1)*g+m-1,y=(s+1)*(g-1)+m-1,b=(s+1)*(g-1)+m,v=(s+1)*g+m;U.push(f,y,v),U.push(y,b,v)}this.setIndex(U),this.setAttribute("position",new ie(l,3)),this.setAttribute("normal",new ie(c,3)),this.setAttribute("uv",new ie(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ra=class extends li{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Wt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function hs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(Ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function $e(n){let t={};for(let e=0;e<n.length;e++){let i=hs(n[e]);for(let s in i)t[s]=i[s]}return t}function dm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Sc(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var ru={clone:hs,merge:$e},um=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fn=class extends li{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=um,this.fragmentShader=fm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hs(t.uniforms),this.uniformsGroups=dm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Fo=class extends fn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},pn=class extends li{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_c,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Li=class extends pn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new lt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Zt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Wt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Wt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Wt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var No=class extends li{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Bo=class extends li{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Uo(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}var Ii=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let U=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===U)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Oo=class extends Ii{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gl,endingEnd:Gl}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],U=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Xl:r=t,o=2*e-i;break;case Wl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(U===void 0)switch(this.getSettings_().endingEnd){case Xl:a=t,U=2*i-e;break;case Wl:a=1,U=i+s[1]-s[0];break;default:a=t-1,U=e}let l=(i-e)*.5,c=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(U-i),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,U=t*o,l=U-o,c=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,u=this._weightNext,p=(i-e)/(s-e),g=p*p,m=g*p,f=-h*m+2*h*g-h*p,y=(1+h)*m+(-1.5-2*h)*g+(-.5+h)*p+1,b=(-1-u)*m+(1.5+u)*g+.5*p,v=u*m-u*g;for(let w=0;w!==o;++w)r[w]=f*a[c+w]+y*a[l+w]+b*a[U+w]+v*a[d+w];return r}},ko=class extends Ii{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,U=t*o,l=U-o,c=(i-e)/(s-e),d=1-c;for(let h=0;h!==o;++h)r[h]=a[l+h]*d+a[U+h]*c;return r}},Ho=class extends Ii{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},zo=class extends Ii{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,U=t*o,l=U-o,c=this.settings||this.DefaultSettings_,d=c.inTangents,h=c.outTangents;if(!d||!h){let g=(i-e)/(s-e),m=1-g;for(let f=0;f!==o;++f)r[f]=a[l+f]*m+a[U+f]*g;return r}let u=o*2,p=t-1;for(let g=0;g!==o;++g){let m=a[l+g],f=a[U+g],y=p*u+g*2,b=h[y],v=h[y+1],w=t*u+g*2,T=d[w],L=d[w+1],_=(i-e)/(s-e),S,H,E,I,P;for(let R=0;R<8;R++){S=_*_,H=S*_,E=1-_,I=E*E,P=I*E;let N=P*e+3*I*_*b+3*E*S*T+H*s-i;if(Math.abs(N)<1e-10)break;let B=3*I*(b-e)+6*E*_*(T-b)+3*S*(s-T);if(Math.abs(B)<1e-10)break;_=_-N/B,_=Math.max(0,Math.min(1,_))}r[g]=P*m+3*I*_*v+3*E*S*L+H*f}return r}},mn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Uo(e,this.TimeBufferType),this.values=Uo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Uo(t.times,Array),values:Uo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ho(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new zo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.settings=this.settings),e}setInterpolation(t){let e;switch(t){case Dr:e=this.InterpolantFactoryMethodDiscrete;break;case So:e=this.InterpolantFactoryMethodLinear;break;case ho:e=this.InterpolantFactoryMethodSmooth;break;case Vl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ht("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Dr;case this.InterpolantFactoryMethodLinear:return So;case this.InterpolantFactoryMethodSmooth:return ho;case this.InterpolantFactoryMethodBezier:return Vl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let U=i[o];if(typeof U=="number"&&isNaN(U)){zt("KeyframeTrack: Time is not a valid number.",this,o,U),t=!1;break}if(a!==null&&a>U){zt("KeyframeTrack: Out of order keys.",this,o,U,a),t=!1;break}a=U}if(s!==void 0&&sp(s))for(let o=0,U=s.length;o!==U;++o){let l=s[o];if(isNaN(l)){zt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ho,r=t.length-1,a=1;for(let o=1;o<r;++o){let U=!1,l=t[o],c=t[o+1];if(l!==c&&(o!==1||l!==t[0]))if(s)U=!0;else{let d=o*i,h=d-i,u=d+i;for(let p=0;p!==i;++p){let g=e[d+p];if(g!==e[h+p]||g!==e[u+p]){U=!0;break}}}if(U){if(o!==a){t[a]=t[o];let d=o*i,h=a*i;for(let u=0;u!==i;++u)e[h+u]=e[d+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,U=a*i,l=0;l!==i;++l)e[U+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};mn.prototype.ValueTypeName="";mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=So;var Di=class extends mn{constructor(t,e,i){super(t,e,i)}};Di.prototype.ValueTypeName="bool";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=Dr;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var Vo=class extends mn{constructor(t,e,i,s){super(t,e,i,s)}};Vo.prototype.ValueTypeName="color";var Go=class extends mn{constructor(t,e,i,s){super(t,e,i,s)}};Go.prototype.ValueTypeName="number";var Xo=class extends Ii{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,U=(i-e)/(s-e),l=t*o;for(let c=l+o;l!==c;l+=4)je.slerpFlat(r,0,a,l-o,a,l,U);return r}},aa=class extends mn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Xo(this.times,this.values,this.getValueSize(),t)}};aa.prototype.ValueTypeName="quaternion";aa.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends mn{constructor(t,e,i){super(t,e,i)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=Dr;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Wo=class extends mn{constructor(t,e,i,s){super(t,e,i,s)}};Wo.prototype.ValueTypeName="vector";var $o=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,U,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return U?U(c):c},this.setURLModifier=function(c){return U=c,this},this.addHandler=function(c,d){return l.push(c,d),this},this.removeHandler=function(c){let d=l.indexOf(c);return d!==-1&&l.splice(d,2),this},this.getHandler=function(c){for(let d=0,h=l.length;d<h;d+=2){let u=l[d],p=l[d+1];if(u.global&&(u.lastIndex=0),u.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},au=new $o,Yo=class{constructor(t){this.manager=t!==void 0?t:au,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Yo.DEFAULT_MATERIAL_NAME="__DEFAULT";var oa=class extends Fe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ua=class extends oa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},zl=new fe,fd=new D,pd=new D,Kl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.mapType=sn,this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qs,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;fd.setFromMatrixPosition(t.matrixWorld),e.position.copy(fd),pd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(pd),e.updateMatrixWorld(),zl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zl,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===zs||e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(zl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},lo=new D,co=new je,Hn=new D,la=class extends Fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(lo,co,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lo,co,Hn.set(1,1,1)).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorld.decompose(lo,co,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lo,co,Hn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ai=new D,md=new lt,gd=new lt,We=class extends la{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Gs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Rr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Gs*2*Math.atan(Math.tan(Rr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z)}getViewSize(t,e){return this.getViewBounds(t,md,gd),e.subVectors(gd,md)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Rr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let U=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/U,e-=a.offsetY*i/l,s*=a.width/U,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ks=class extends la{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,U=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=c*this.view.offsetY,U=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,U,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ql=class extends Kl{constructor(){super(new Ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},as=class extends oa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.shadow=new Ql}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Bs=-90,Os=1,qo=class extends Fe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new We(Bs,Os,t,e);s.layers=this.layers,this.add(s);let r=new We(Bs,Os,t,e);r.layers=this.layers,this.add(r);let a=new We(Bs,Os,t,e);a.layers=this.layers,this.add(a);let o=new We(Bs,Os,t,e);o.layers=this.layers,this.add(o);let U=new We(Bs,Os,t,e);U.layers=this.layers,this.add(U);let l=new We(Bs,Os,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,U]=e;for(let l of e)this.remove(l);if(t===In)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),U.up.set(0,1,0),U.lookAt(0,0,-1);else if(t===zs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),U.up.set(0,-1,0),U.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,U,l,c]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,U),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(d,h,u),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Zo=class extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Ec="\\[\\]\\.:\\/",pm=new RegExp("["+Ec+"]","g"),Ac="[^"+Ec+"]",mm="[^"+Ec.replace("\\.","")+"]",gm=/((?:WC+[\/:])*)/.source.replace("WC",Ac),xm=/(WCOD+)?/.source.replace("WCOD",mm),_m=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ac),vm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ac),ym=new RegExp("^"+gm+xm+_m+vm+"$"),bm=["material","materials","bones","map"],tc=class{constructor(t,e,i){let s=i||pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},pe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(pm,"")}static parseTrackName(t){let e=ym.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);bm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let U=i(o.children);if(U)return U}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;zt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let U=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}U=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(U=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(U=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[U],this.setValue=this.SetterByBindingTypeAndVersioning[U][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pe.Composite=tc;pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pe.prototype.GetterByBindingType=[pe.prototype._getValue_direct,pe.prototype._getValue_array,pe.prototype._getValue_arrayElement,pe.prototype._getValue_toArray];pe.prototype.SetterByBindingTypeAndVersioning=[[pe.prototype._setValue_direct,pe.prototype._setValue_direct_setNeedsUpdate,pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_array,pe.prototype._setValue_array_setNeedsUpdate,pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_arrayElement,pe.prototype._setValue_arrayElement_setNeedsUpdate,pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_fromArray,pe.prototype._setValue_fromArray_setNeedsUpdate,pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dy=new Float32Array(1);var Qs=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Zt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Zt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var ca=class extends Gn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){Ht("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Tc(n,t,e,i){let s=Mm(i);switch(e){case gc:return n*t;case nU:return n*t/s.components*s.byteLength;case iU:return n*t/s.components*s.byteLength;case ls:return n*t*2/s.components*s.byteLength;case sU:return n*t*2/s.components*s.byteLength;case xc:return n*t*3/s.components*s.byteLength;case En:return n*t*4/s.components*s.byteLength;case rU:return n*t*4/s.components*s.byteLength;case fa:case pa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ma:case ga:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case oU:case lU:return Math.max(n,16)*Math.max(t,8)/4;case aU:case UU:return Math.max(n,8)*Math.max(t,8)/2;case cU:case hU:case uU:case fU:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case dU:case pU:case mU:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case gU:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case xU:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case _U:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case vU:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case yU:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case bU:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case MU:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case SU:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case EU:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case AU:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case TU:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case wU:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case CU:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case RU:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case PU:case LU:case IU:return Math.ceil(n/4)*Math.ceil(t/4)*16;case DU:case FU:return Math.ceil(n/4)*Math.ceil(t/4)*8;case NU:case BU:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Mm(n){switch(n){case sn:case uc:return{byteLength:1,components:1};case er:case fc:case Yn:return{byteLength:2,components:1};case tU:case eU:return{byteLength:2,components:4};case Nn:case Qo:case Sn:return{byteLength:4,components:1};case pc:case mc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}}));typeof window<"u"&&(window.__THREE__?Ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");function Cu(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Em(n){let t=new WeakMap;function e(o,U){let l=o.array,c=o.usage,d=l.byteLength,h=n.createBuffer();n.bindBuffer(U,h),n.bufferData(U,l,c),o.onUploadCallback();let u;if(l instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=n.SHORT;else if(l instanceof Uint32Array)u=n.UNSIGNED_INT;else if(l instanceof Int32Array)u=n.INT;else if(l instanceof Int8Array)u=n.BYTE;else if(l instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,U,l){let c=U.array,d=U.updateRanges;if(n.bindBuffer(l,o),d.length===0)n.bufferSubData(l,0,c);else{d.sort((u,p)=>u.start-p.start);let h=0;for(let u=1;u<d.length;u++){let p=d[h],g=d[u];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++h,d[h]=g)}d.length=h+1;for(let u=0,p=d.length;u<p;u++){let g=d[u];n.bufferSubData(l,g.start*c.BYTES_PER_ELEMENT,c,g.start,g.count)}U.clearUpdateRanges()}U.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let U=t.get(o);U&&(n.deleteBuffer(U.buffer),t.delete(o))}function a(o,U){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,U));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,U),l.version=o.version}}return{get:s,remove:r,update:a}}var Am=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,wm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Im=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Fm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Om=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,km=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Hm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Zm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Jm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,jm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Km=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,t0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,e0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,n0="gl_FragColor = linearToOutputTexel( gl_FragColor );",i0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,s0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,r0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,a0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,o0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,U0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,l0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,c0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,h0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,d0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,u0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,f0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,p0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,m0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,g0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,x0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,_0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,v0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,y0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,b0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,M0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,S0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return v;
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,E0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,A0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,T0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,w0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,C0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,L0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,I0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,D0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,F0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,N0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,B0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,O0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,k0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,H0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,V0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,X0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,W0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,q0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Z0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,J0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,j0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,K0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Q0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,eg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ng=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ig=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ag=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,og=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Ug=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,lg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,cg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,hg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,ug=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,pg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,_g=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,vg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Sg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Eg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ag=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Lg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ig=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Dg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ng=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Og=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,kg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Hg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Xg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,$g=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Yg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Jg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Kg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,tx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ex=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ix=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Kt={alphahash_fragment:Am,alphahash_pars_fragment:Tm,alphamap_fragment:wm,alphamap_pars_fragment:Cm,alphatest_fragment:Rm,alphatest_pars_fragment:Pm,aomap_fragment:Lm,aomap_pars_fragment:Im,batching_pars_vertex:Dm,batching_vertex:Fm,begin_vertex:Nm,beginnormal_vertex:Bm,bsdfs:Om,iridescence_fragment:km,bumpmap_pars_fragment:Hm,clipping_planes_fragment:zm,clipping_planes_pars_fragment:Vm,clipping_planes_pars_vertex:Gm,clipping_planes_vertex:Xm,color_fragment:Wm,color_pars_fragment:$m,color_pars_vertex:Ym,color_vertex:qm,common:Zm,cube_uv_reflection_fragment:Jm,defaultnormal_vertex:jm,displacementmap_pars_vertex:Km,displacementmap_vertex:Qm,emissivemap_fragment:t0,emissivemap_pars_fragment:e0,colorspace_fragment:n0,colorspace_pars_fragment:i0,envmap_fragment:s0,envmap_common_pars_fragment:r0,envmap_pars_fragment:a0,envmap_pars_vertex:o0,envmap_physical_pars_fragment:x0,envmap_vertex:U0,fog_vertex:l0,fog_pars_vertex:c0,fog_fragment:h0,fog_pars_fragment:d0,gradientmap_pars_fragment:u0,lightmap_pars_fragment:f0,lights_lambert_fragment:p0,lights_lambert_pars_fragment:m0,lights_pars_begin:g0,lights_toon_fragment:_0,lights_toon_pars_fragment:v0,lights_phong_fragment:y0,lights_phong_pars_fragment:b0,lights_physical_fragment:M0,lights_physical_pars_fragment:S0,lights_fragment_begin:E0,lights_fragment_maps:A0,lights_fragment_end:T0,logdepthbuf_fragment:w0,logdepthbuf_pars_fragment:C0,logdepthbuf_pars_vertex:R0,logdepthbuf_vertex:P0,map_fragment:L0,map_pars_fragment:I0,map_particle_fragment:D0,map_particle_pars_fragment:F0,metalnessmap_fragment:N0,metalnessmap_pars_fragment:B0,morphinstance_vertex:O0,morphcolor_vertex:k0,morphnormal_vertex:H0,morphtarget_pars_vertex:z0,morphtarget_vertex:V0,normal_fragment_begin:G0,normal_fragment_maps:X0,normal_pars_fragment:W0,normal_pars_vertex:$0,normal_vertex:Y0,normalmap_pars_fragment:q0,clearcoat_normal_fragment_begin:Z0,clearcoat_normal_fragment_maps:J0,clearcoat_pars_fragment:j0,iridescence_pars_fragment:K0,opaque_fragment:Q0,packing:tg,premultiplied_alpha_fragment:eg,project_vertex:ng,dithering_fragment:ig,dithering_pars_fragment:sg,roughnessmap_fragment:rg,roughnessmap_pars_fragment:ag,shadowmap_pars_fragment:og,shadowmap_pars_vertex:Ug,shadowmap_vertex:lg,shadowmask_pars_fragment:cg,skinbase_vertex:hg,skinning_pars_vertex:dg,skinning_vertex:ug,skinnormal_vertex:fg,specularmap_fragment:pg,specularmap_pars_fragment:mg,tonemapping_fragment:gg,tonemapping_pars_fragment:xg,transmission_fragment:_g,transmission_pars_fragment:vg,uv_pars_fragment:yg,uv_pars_vertex:bg,uv_vertex:Mg,worldpos_vertex:Sg,background_vert:Eg,background_frag:Ag,backgroundCube_vert:Tg,backgroundCube_frag:wg,cube_vert:Cg,cube_frag:Rg,depth_vert:Pg,depth_frag:Lg,distance_vert:Ig,distance_frag:Dg,equirect_vert:Fg,equirect_frag:Ng,linedashed_vert:Bg,linedashed_frag:Og,meshbasic_vert:kg,meshbasic_frag:Hg,meshlambert_vert:zg,meshlambert_frag:Vg,meshmatcap_vert:Gg,meshmatcap_frag:Xg,meshnormal_vert:Wg,meshnormal_frag:$g,meshphong_vert:Yg,meshphong_frag:qg,meshphysical_vert:Zg,meshphysical_frag:Jg,meshtoon_vert:jg,meshtoon_frag:Kg,points_vert:Qg,points_frag:tx,shadow_vert:ex,shadow_frag:nx,sprite_vert:ix,sprite_frag:sx},gt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Zn={basic:{uniforms:$e([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:$e([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Wt(0)},envMapIntensity:{value:1}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:$e([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:$e([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:$e([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:$e([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:$e([gt.points,gt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:$e([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:$e([gt.common,gt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:$e([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:$e([gt.sprite,gt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distance:{uniforms:$e([gt.common,gt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distance_vert,fragmentShader:Kt.distance_frag},shadow:{uniforms:$e([gt.lights,gt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};Zn.physical={uniforms:$e([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var HU={r:0,b:0,g:0},ds=new dn,rx=new fe;function ax(n,t,e,i,s,r){let a=new Wt(0),o=s===!0?0:1,U,l,c=null,d=0,h=null;function u(y){let b=y.isScene===!0?y.background:null;if(b&&b.isTexture){let v=y.backgroundBlurriness>0;b=t.get(b,v)}return b}function p(y){let b=!1,v=u(y);v===null?m(a,o):v&&v.isColor&&(m(v,1),b=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(y,b){let v=u(b);v&&(v.isCubeTexture||v.mapping===da)?(l===void 0&&(l=new ke(new Ee(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:hs(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:Ae,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,T,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),ds.copy(b.backgroundRotation),ds.x*=-1,ds.y*=-1,ds.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ds.y*=-1,ds.z*=-1),l.material.uniforms.envMap.value=v,l.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(rx.makeRotationFromEuler(ds)),l.material.toneMapped=ee.getTransfer(v.colorSpace)!==se,(c!==v||d!==v.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,c=v,d=v.version,h=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(U===void 0&&(U=new ke(new Dn(2,2),new fn({name:"BackgroundMaterial",uniforms:hs(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),U.geometry.deleteAttribute("normal"),Object.defineProperty(U.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(U)),U.material.uniforms.t2D.value=v,U.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,U.material.toneMapped=ee.getTransfer(v.colorSpace)!==se,v.matrixAutoUpdate===!0&&v.updateMatrix(),U.material.uniforms.uvTransform.value.copy(v.matrix),(c!==v||d!==v.version||h!==n.toneMapping)&&(U.material.needsUpdate=!0,c=v,d=v.version,h=n.toneMapping),U.layers.enableAll(),y.unshift(U,U.geometry,U.material,0,0,null))}function m(y,b){y.getRGB(HU,Sc(n)),e.buffers.color.setClear(HU.r,HU.g,HU.b,b,r)}function f(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),U!==void 0&&(U.geometry.dispose(),U.material.dispose(),U=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,b=1){a.set(y),o=b,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,m(a,o)},render:p,addToRenderList:g,dispose:f}}function ox(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(E,I,P,R,F){let N=!1,B=d(E,R,P,I);r!==B&&(r=B,l(r.object)),N=u(E,R,P,F),N&&p(E,R,P,F),F!==null&&t.update(F,n.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,v(E,I,P,R),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function U(){return n.createVertexArray()}function l(E){return n.bindVertexArray(E)}function c(E){return n.deleteVertexArray(E)}function d(E,I,P,R){let F=R.wireframe===!0,N=i[I.id];N===void 0&&(N={},i[I.id]=N);let B=E.isInstancedMesh===!0?E.id:0,X=N[B];X===void 0&&(X={},N[B]=X);let V=X[P.id];V===void 0&&(V={},X[P.id]=V);let Q=V[F];return Q===void 0&&(Q=h(U()),V[F]=Q),Q}function h(E){let I=[],P=[],R=[];for(let F=0;F<e;F++)I[F]=0,P[F]=0,R[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:P,attributeDivisors:R,object:E,attributes:{},index:null}}function u(E,I,P,R){let F=r.attributes,N=I.attributes,B=0,X=P.getAttributes();for(let V in X)if(X[V].location>=0){let K=F[V],Y=N[V];if(Y===void 0&&(V==="instanceMatrix"&&E.instanceMatrix&&(Y=E.instanceMatrix),V==="instanceColor"&&E.instanceColor&&(Y=E.instanceColor)),K===void 0||K.attribute!==Y||Y&&K.data!==Y.data)return!0;B++}return r.attributesNum!==B||r.index!==R}function p(E,I,P,R){let F={},N=I.attributes,B=0,X=P.getAttributes();for(let V in X)if(X[V].location>=0){let K=N[V];K===void 0&&(V==="instanceMatrix"&&E.instanceMatrix&&(K=E.instanceMatrix),V==="instanceColor"&&E.instanceColor&&(K=E.instanceColor));let Y={};Y.attribute=K,K&&K.data&&(Y.data=K.data),F[V]=Y,B++}r.attributes=F,r.attributesNum=B,r.index=R}function g(){let E=r.newAttributes;for(let I=0,P=E.length;I<P;I++)E[I]=0}function m(E){f(E,0)}function f(E,I){let P=r.newAttributes,R=r.enabledAttributes,F=r.attributeDivisors;P[E]=1,R[E]===0&&(n.enableVertexAttribArray(E),R[E]=1),F[E]!==I&&(n.vertexAttribDivisor(E,I),F[E]=I)}function y(){let E=r.newAttributes,I=r.enabledAttributes;for(let P=0,R=I.length;P<R;P++)I[P]!==E[P]&&(n.disableVertexAttribArray(P),I[P]=0)}function b(E,I,P,R,F,N,B){B===!0?n.vertexAttribIPointer(E,I,P,F,N):n.vertexAttribPointer(E,I,P,R,F,N)}function v(E,I,P,R){g();let F=R.attributes,N=P.getAttributes(),B=I.defaultAttributeValues;for(let X in N){let V=N[X];if(V.location>=0){let Q=F[X];if(Q===void 0&&(X==="instanceMatrix"&&E.instanceMatrix&&(Q=E.instanceMatrix),X==="instanceColor"&&E.instanceColor&&(Q=E.instanceColor)),Q!==void 0){let K=Q.normalized,Y=Q.itemSize,st=t.get(Q);if(st===void 0)continue;let Bt=st.buffer,Jt=st.type,$=st.bytesPerElement,it=Jt===n.INT||Jt===n.UNSIGNED_INT||Q.gpuType===Qo;if(Q.isInterleavedBufferAttribute){let ct=Q.data,Dt=ct.stride,Pt=Q.offset;if(ct.isInstancedInterleavedBuffer){for(let Vt=0;Vt<V.locationSize;Vt++)f(V.location+Vt,ct.meshPerAttribute);E.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Vt=0;Vt<V.locationSize;Vt++)m(V.location+Vt);n.bindBuffer(n.ARRAY_BUFFER,Bt);for(let Vt=0;Vt<V.locationSize;Vt++)b(V.location+Vt,Y/V.locationSize,Jt,K,Dt*$,(Pt+Y/V.locationSize*Vt)*$,it)}else{if(Q.isInstancedBufferAttribute){for(let ct=0;ct<V.locationSize;ct++)f(V.location+ct,Q.meshPerAttribute);E.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ct=0;ct<V.locationSize;ct++)m(V.location+ct);n.bindBuffer(n.ARRAY_BUFFER,Bt);for(let ct=0;ct<V.locationSize;ct++)b(V.location+ct,Y/V.locationSize,Jt,K,Y*$,Y/V.locationSize*ct*$,it)}}else if(B!==void 0){let K=B[X];if(K!==void 0)switch(K.length){case 2:n.vertexAttrib2fv(V.location,K);break;case 3:n.vertexAttrib3fv(V.location,K);break;case 4:n.vertexAttrib4fv(V.location,K);break;default:n.vertexAttrib1fv(V.location,K)}}}}y()}function w(){S();for(let E in i){let I=i[E];for(let P in I){let R=I[P];for(let F in R){let N=R[F];for(let B in N)c(N[B].object),delete N[B];delete R[F]}}delete i[E]}}function T(E){if(i[E.id]===void 0)return;let I=i[E.id];for(let P in I){let R=I[P];for(let F in R){let N=R[F];for(let B in N)c(N[B].object),delete N[B];delete R[F]}}delete i[E.id]}function L(E){for(let I in i){let P=i[I];for(let R in P){let F=P[R];if(F[E.id]===void 0)continue;let N=F[E.id];for(let B in N)c(N[B].object),delete N[B];delete F[E.id]}}}function _(E){for(let I in i){let P=i[I],R=E.isInstancedMesh===!0?E.id:0,F=P[R];if(F!==void 0){for(let N in F){let B=F[N];for(let X in B)c(B[X].object),delete B[X];delete F[N]}delete P[R],Object.keys(P).length===0&&delete i[I]}}}function S(){H(),a=!0,r!==s&&(r=s,l(r.object))}function H(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:S,resetDefaultState:H,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:_,releaseStatesOfProgram:L,initAttributes:g,enableAttribute:m,disableUnusedAttributes:y}}function Ux(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,d){d!==0&&(n.drawArraysInstanced(i,l,c,d),e.update(c,i,d))}function o(l,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,d);let u=0;for(let p=0;p<d;p++)u+=c[p];e.update(u,i,1)}function U(l,c,d,h){if(d===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let p=0;p<l.length;p++)a(l[p],c[p],h[p]);else{u.multiDrawArraysInstancedWEBGL(i,l,0,c,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=c[g]*h[g];e.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=U}function lx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let L=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(L){return!(L!==En&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(L){let _=L===Yn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==sn&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Sn&&!_)}function U(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",c=U(l);c!==l&&(Ht("WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let d=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:U,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:u,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:v,maxSamples:w,samples:T}}function cx(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Mn,o=new qt,U={value:null,needsUpdate:!1};this.uniform=U,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let u=d.length!==0||h||i!==0||s;return s=h,i=d.length,u},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=c(d,h,0)},this.setState=function(d,h,u){let p=d.clippingPlanes,g=d.clipIntersection,m=d.clipShadows,f=n.get(d);if(!s||p===null||p.length===0||r&&!m)r?c(null):l();else{let y=r?0:i,b=y*4,v=f.clippingState||null;U.value=v,v=c(p,h,b,u);for(let w=0;w!==b;++w)v[w]=e[w];f.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function l(){U.value!==e&&(U.value=e,U.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(d,h,u,p){let g=d!==null?d.length:0,m=null;if(g!==0){if(m=U.value,p!==!0||m===null){let f=u+g*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let b=0,v=u;b!==g;++b,v+=4)a.copy(d[b]).applyMatrix4(y,o),a.normal.toArray(m,v),m[v+3]=a.constant}U.value=m,U.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}var zi=4,ou=[.125,.215,.35,.446,.526,.582],fs=20,hx=256,xa=new Ks,Uu=new Wt,wc=null,Cc=0,Rc=0,Pc=!1,dx=new D,rr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=dx}=r;wc=this._renderer.getRenderTarget(),Cc=this._renderer.getActiveCubeFace(),Rc=this._renderer.getActiveMipmapLevel(),Pc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let U=this._allocateTargets();return U.depthBuffer=!0,this._sceneToCubeUV(t,i,s,U,o),e>0&&this._blur(U,0,0,e),this._applyPMREM(U),this._cleanup(U),U}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(wc,Cc,Rc),this._renderer.xr.enabled=Pc,t.scissorTest=!1,ir(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Oi||t.mapping===Us?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),wc=this._renderer.getRenderTarget(),Cc=this._renderer.getActiveCubeFace(),Rc=this._renderer.getActiveMipmapLevel(),Pc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Oe,minFilter:Oe,generateMipmaps:!1,type:Yn,format:En,colorSpace:is,depthBuffer:!1},s=lu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lu(t,e,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=ux(r)),this._blurMaterial=px(r,t,e),this._ggxMaterial=fx(r,t,e)}return s}_compileMaterial(t){let e=new ke(new Ne,t);this._renderer.compile(e,xa)}_sceneToCubeUV(t,e,i,s,r){let U=new We(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,u=d.toneMapping;d.getClearColor(Uu),d.toneMapping=Fn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ke(new Ee,new xe({name:"PMREM.Background",side:Ae,depthWrite:!1,depthTest:!1})));let g=this._backgroundBox,m=g.material,f=!1,y=t.background;y?y.isColor&&(m.color.copy(y),t.background=null,f=!0):(m.color.copy(Uu),f=!0);for(let b=0;b<6;b++){let v=b%3;v===0?(U.up.set(0,l[b],0),U.position.set(r.x,r.y,r.z),U.lookAt(r.x+c[b],r.y,r.z)):v===1?(U.up.set(0,0,l[b]),U.position.set(r.x,r.y,r.z),U.lookAt(r.x,r.y+c[b],r.z)):(U.up.set(0,l[b],0),U.position.set(r.x,r.y,r.z),U.lookAt(r.x,r.y,r.z+c[b]));let w=this._cubeSize;ir(s,v*w,b>2?w:0,w,w),d.setRenderTarget(s),f&&d.render(g,U),d.render(t,U)}d.toneMapping=u,d.autoClear=h,t.background=y}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Oi||t.mapping===Us;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=t;let U=this._cubeSize;ir(e,0,0,3*U,2*U),i.setRenderTarget(e),i.render(a,xa)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=i}_applyGGXFilter(t,e,i){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;let U=a.uniforms,l=i/(this._lodMeshes.length-1),c=e/(this._lodMeshes.length-1),d=Math.sqrt(l*l-c*c),h=0+l*1.25,u=d*h,{_lodMax:p}=this,g=this._sizeLods[i],m=3*g*(i>p-zi?i-p+zi:0),f=4*(this._cubeSize-g);U.envMap.value=t.texture,U.roughness.value=u,U.mipInt.value=p-e,ir(r,m,f,3*g,2*g),s.setRenderTarget(r),s.render(o,xa),U.envMap.value=r.texture,U.roughness.value=0,U.mipInt.value=p-i,ir(t,m,f,3*g,2*g),s.setRenderTarget(t),s.render(o,xa)}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let U=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&zt("blur direction must be either latitudinal or longitudinal!");let c=3,d=this._lodMeshes[s];d.material=l;let h=l.uniforms,u=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*fs-1),g=r/p,m=isFinite(r)?1+Math.floor(c*g):fs;m>fs&&Ht(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${fs}`);let f=[],y=0;for(let L=0;L<fs;++L){let _=L/g,S=Math.exp(-_*_/2);f.push(S),L===0?y+=S:L<m&&(y+=2*S)}for(let L=0;L<f.length;L++)f[L]=f[L]/y;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=f,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:b}=this;h.dTheta.value=p,h.mipInt.value=b-i;let v=this._sizeLods[s],w=3*v*(s>b-zi?s-b+zi:0),T=4*(this._cubeSize-v);ir(e,w,T,3*v,2*v),U.setRenderTarget(e),U.render(d,xa)}};function ux(n){let t=[],e=[],i=[],s=n,r=n-zi+1+ou.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let U=1/o;a>n-zi?U=ou[a-n+zi-1]:a===0&&(U=0),e.push(U);let l=1/(o-2),c=-l,d=1+l,h=[c,c,d,c,d,d,c,c,d,d,c,d],u=6,p=6,g=3,m=2,f=1,y=new Float32Array(g*p*u),b=new Float32Array(m*p*u),v=new Float32Array(f*p*u);for(let T=0;T<u;T++){let L=T%3*2/3-1,_=T>2?0:-1,S=[L,_,0,L+2/3,_,0,L+2/3,_+1,0,L,_,0,L+2/3,_+1,0,L,_+1,0];y.set(S,g*p*T),b.set(h,m*p*T);let H=[T,T,T,T,T,T];v.set(H,f*p*T)}let w=new Ne;w.setAttribute("position",new en(y,g)),w.setAttribute("uv",new en(b,m)),w.setAttribute("faceIndex",new en(v,f)),i.push(new ke(w,null)),s>zi&&s--}return{lodMeshes:i,sizeLods:t,sigmas:e}}function lu(n,t,e){let i=new hn(n,t,e);return i.texture.mapping=da,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ir(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function fx(n,t,e){return new fn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:hx,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:XU(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function px(n,t,e){let i=new Float32Array(fs),s=new D(0,1,0);return new fn({name:"SphericalGaussianBlur",defines:{n:fs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:XU(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function cu(){return new fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:XU(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function hu(){return new fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:XU(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function XU(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}var VU=class extends hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Wr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ee(5,5,5),r=new fn({name:"CubemapFromEquirect",uniforms:hs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ae,blending:$n});r.uniforms.tEquirect.value=e;let a=new ke(s,r),o=e.minFilter;return e.minFilter===ki&&(e.minFilter=Oe),new qo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}};function mx(n){let t=new WeakMap,e=new WeakMap,i=null;function s(h,u=!1){return h==null?null:u?a(h):r(h)}function r(h){if(h&&h.isTexture){let u=h.mapping;if(u===Jo||u===jo)if(t.has(h)){let p=t.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let g=new VU(p.height);return g.fromEquirectangularTexture(n,h),t.set(h,g),h.addEventListener("dispose",l),o(g.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){let u=h.mapping,p=u===Jo||u===jo,g=u===Oi||u===Us;if(p||g){let m=e.get(h),f=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==f)return i===null&&(i=new rr(n)),m=p?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let y=h.image;return p&&y&&y.height>0||g&&y&&U(y)?(i===null&&(i=new rr(n)),m=p?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",c),m.texture):null}}}return h}function o(h,u){return u===Jo?h.mapping=Oi:u===jo&&(h.mapping=Us),h}function U(h){let u=0,p=6;for(let g=0;g<p;g++)h[g]!==void 0&&u++;return u===p}function l(h){let u=h.target;u.removeEventListener("dispose",l);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function c(h){let u=h.target;u.removeEventListener("dispose",c);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function gx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Br("WebGLRenderer: "+i+" extension not supported."),s}}}function xx(n,t,e,i){let s={},r=new WeakMap;function a(d){let h=d.target;h.index!==null&&t.remove(h.index);for(let p in h.attributes)t.remove(h.attributes[p]);h.removeEventListener("dispose",a),delete s[h.id];let u=r.get(h);u&&(t.remove(u),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(d,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,e.memory.geometries++),h}function U(d){let h=d.attributes;for(let u in h)t.update(h[u],n.ARRAY_BUFFER)}function l(d){let h=[],u=d.index,p=d.attributes.position,g=0;if(p===void 0)return;if(u!==null){let y=u.array;g=u.version;for(let b=0,v=y.length;b<v;b+=3){let w=y[b+0],T=y[b+1],L=y[b+2];h.push(w,T,T,L,L,w)}}else{let y=p.array;g=p.version;for(let b=0,v=y.length/3-1;b<v;b+=3){let w=b+0,T=b+1,L=b+2;h.push(w,T,T,L,L,w)}}let m=new(p.count>=65535?zr:Hr)(h,1);m.version=g;let f=r.get(d);f&&t.remove(f),r.set(d,m)}function c(d){let h=r.get(d);if(h){let u=d.index;u!==null&&h.version<u.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:U,getWireframeAttribute:c}}function _x(n,t,e){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function U(h,u){n.drawElements(i,u,r,h*a),e.update(u,i,1)}function l(h,u,p){p!==0&&(n.drawElementsInstanced(i,u,r,h*a,p),e.update(u,i,p))}function c(h,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,h,0,p);let m=0;for(let f=0;f<p;f++)m+=u[f];e.update(m,i,1)}function d(h,u,p,g){if(p===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<h.length;f++)l(h[f]/a,u[f],g[f]);else{m.multiDrawElementsInstancedWEBGL(i,u,0,r,h,0,g,0,p);let f=0;for(let y=0;y<p;y++)f+=u[y]*g[y];e.update(f,i,1)}}this.setMode=s,this.setIndex=o,this.render=U,this.renderInstances=l,this.renderMultiDraw=c,this.renderMultiDrawInstances=d}function vx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:zt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function yx(n,t,e){let i=new WeakMap,s=new ge;function r(a,o,U){let l=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0,h=i.get(o);if(h===void 0||h.count!==d){let S=function(){L.dispose(),i.delete(o),o.removeEventListener("dispose",S)};h!==void 0&&h.texture.dispose();let u=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],b=0;u===!0&&(b=1),p===!0&&(b=2),g===!0&&(b=3);let v=o.attributes.position.count*b,w=1;v>t.maxTextureSize&&(w=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let T=new Float32Array(v*w*4*d),L=new Or(T,v,w,d);L.type=Sn,L.needsUpdate=!0;let _=b*4;for(let H=0;H<d;H++){let E=m[H],I=f[H],P=y[H],R=v*w*4*H;for(let F=0;F<E.count;F++){let N=F*_;u===!0&&(s.fromBufferAttribute(E,F),T[R+N+0]=s.x,T[R+N+1]=s.y,T[R+N+2]=s.z,T[R+N+3]=0),p===!0&&(s.fromBufferAttribute(I,F),T[R+N+4]=s.x,T[R+N+5]=s.y,T[R+N+6]=s.z,T[R+N+7]=0),g===!0&&(s.fromBufferAttribute(P,F),T[R+N+8]=s.x,T[R+N+9]=s.y,T[R+N+10]=s.z,T[R+N+11]=P.itemSize===4?s.w:1)}}h={count:d,texture:L,size:new lt(v,w)},i.set(o,h),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)U.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let u=0;for(let g=0;g<l.length;g++)u+=l[g];let p=o.morphTargetsRelative?1:1-u;U.getUniforms().setValue(n,"morphTargetBaseInfluence",p),U.getUniforms().setValue(n,"morphTargetInfluences",l)}U.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),U.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function bx(n,t,e,i,s){let r=new WeakMap;function a(l){let c=s.render.frame,d=l.geometry,h=t.get(l,d);if(r.get(h)!==c&&(t.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",U)===!1&&l.addEventListener("dispose",U),r.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;r.get(u)!==c&&(u.update(),r.set(u,c))}return h}function o(){r=new WeakMap}function U(l){let c=l.target;c.removeEventListener("dispose",U),i.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:o}}var Mx={[ac]:"LINEAR_TONE_MAPPING",[oc]:"REINHARD_TONE_MAPPING",[Uc]:"CINEON_TONE_MAPPING",[ha]:"ACES_FILMIC_TONE_MAPPING",[cc]:"AGX_TONE_MAPPING",[hc]:"NEUTRAL_TONE_MAPPING",[lc]:"CUSTOM_TONE_MAPPING"};function Sx(n,t,e,i,s){let r=new hn(t,e,{type:n,depthBuffer:i,stencilBuffer:s}),a=new hn(t,e,{type:Yn,depthBuffer:!1,stencilBuffer:!1}),o=new Ne;o.setAttribute("position",new ie([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new ie([0,2,0,0,2,0],2));let U=new Fo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),l=new ke(o,U),c=new Ks(-1,1,1,-1,0,1),d=null,h=null,u=!1,p,g=null,m=[],f=!1;this.setSize=function(y,b){r.setSize(y,b),a.setSize(y,b);for(let v=0;v<m.length;v++){let w=m[v];w.setSize&&w.setSize(y,b)}},this.setEffects=function(y){m=y,f=m.length>0&&m[0].isRenderPass===!0;let b=r.width,v=r.height;for(let w=0;w<m.length;w++){let T=m[w];T.setSize&&T.setSize(b,v)}},this.begin=function(y,b){if(u||y.toneMapping===Fn&&m.length===0)return!1;if(g=b,b!==null){let v=b.width,w=b.height;(r.width!==v||r.height!==w)&&this.setSize(v,w)}return f===!1&&y.setRenderTarget(r),p=y.toneMapping,y.toneMapping=Fn,!0},this.hasRenderPass=function(){return f},this.end=function(y,b){y.toneMapping=p,u=!0;let v=r,w=a;for(let T=0;T<m.length;T++){let L=m[T];if(L.enabled!==!1&&(L.render(y,w,v,b),L.needsSwap!==!1)){let _=v;v=w,w=_}}if(d!==y.outputColorSpace||h!==y.toneMapping){d=y.outputColorSpace,h=y.toneMapping,U.defines={},ee.getTransfer(d)===se&&(U.defines.SRGB_TRANSFER="");let T=Mx[h];T&&(U.defines[T]=""),U.needsUpdate=!0}U.uniforms.tDiffuse.value=v.texture,y.setRenderTarget(g),y.render(l,c),g=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){r.dispose(),a.dispose(),o.dispose(),U.dispose()}}var Ru=new Ke,Dc=new Ri(1,1),Pu=new Or,Lu=new To,Iu=new Wr,du=[],uu=[],fu=new Float32Array(16),pu=new Float32Array(9),mu=new Float32Array(4);function ar(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=du[s];if(r===void 0&&(r=new Float32Array(s),du[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function we(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ce(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function WU(n,t){let e=uu[t];e===void 0&&(e=new Int32Array(t),uu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Ex(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Ax(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;n.uniform2fv(this.addr,t),Ce(e,t)}}function Tx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;n.uniform3fv(this.addr,t),Ce(e,t)}}function wx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;n.uniform4fv(this.addr,t),Ce(e,t)}}function Cx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(we(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(we(e,i))return;mu.set(i),n.uniformMatrix2fv(this.addr,!1,mu),Ce(e,i)}}function Rx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(we(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(we(e,i))return;pu.set(i),n.uniformMatrix3fv(this.addr,!1,pu),Ce(e,i)}}function Px(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(we(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(we(e,i))return;fu.set(i),n.uniformMatrix4fv(this.addr,!1,fu),Ce(e,i)}}function Lx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Ix(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;n.uniform2iv(this.addr,t),Ce(e,t)}}function Dx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;n.uniform3iv(this.addr,t),Ce(e,t)}}function Fx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;n.uniform4iv(this.addr,t),Ce(e,t)}}function Nx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Bx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;n.uniform2uiv(this.addr,t),Ce(e,t)}}function Ox(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;n.uniform3uiv(this.addr,t),Ce(e,t)}}function kx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;n.uniform4uiv(this.addr,t),Ce(e,t)}}function Hx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Dc.compareFunction=e.isReversedDepthBuffer()?kU:OU,r=Dc):r=Ru,e.setTexture2D(t||r,s)}function zx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Lu,s)}function Vx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Iu,s)}function Gx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Pu,s)}function Xx(n){switch(n){case 5126:return Ex;case 35664:return Ax;case 35665:return Tx;case 35666:return wx;case 35674:return Cx;case 35675:return Rx;case 35676:return Px;case 5124:case 35670:return Lx;case 35667:case 35671:return Ix;case 35668:case 35672:return Dx;case 35669:case 35673:return Fx;case 5125:return Nx;case 36294:return Bx;case 36295:return Ox;case 36296:return kx;case 35678:case 36198:case 36298:case 36306:case 35682:return Hx;case 35679:case 36299:case 36307:return zx;case 35680:case 36300:case 36308:case 36293:return Vx;case 36289:case 36303:case 36311:case 36292:return Gx}}function Wx(n,t){n.uniform1fv(this.addr,t)}function $x(n,t){let e=ar(t,this.size,2);n.uniform2fv(this.addr,e)}function Yx(n,t){let e=ar(t,this.size,3);n.uniform3fv(this.addr,e)}function qx(n,t){let e=ar(t,this.size,4);n.uniform4fv(this.addr,e)}function Zx(n,t){let e=ar(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Jx(n,t){let e=ar(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function jx(n,t){let e=ar(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Kx(n,t){n.uniform1iv(this.addr,t)}function Qx(n,t){n.uniform2iv(this.addr,t)}function t_(n,t){n.uniform3iv(this.addr,t)}function e_(n,t){n.uniform4iv(this.addr,t)}function n_(n,t){n.uniform1uiv(this.addr,t)}function i_(n,t){n.uniform2uiv(this.addr,t)}function s_(n,t){n.uniform3uiv(this.addr,t)}function r_(n,t){n.uniform4uiv(this.addr,t)}function a_(n,t,e){let i=this.cache,s=t.length,r=WU(e,s);we(i,r)||(n.uniform1iv(this.addr,r),Ce(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Dc:a=Ru;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function o_(n,t,e){let i=this.cache,s=t.length,r=WU(e,s);we(i,r)||(n.uniform1iv(this.addr,r),Ce(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Lu,r[a])}function U_(n,t,e){let i=this.cache,s=t.length,r=WU(e,s);we(i,r)||(n.uniform1iv(this.addr,r),Ce(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Iu,r[a])}function l_(n,t,e){let i=this.cache,s=t.length,r=WU(e,s);we(i,r)||(n.uniform1iv(this.addr,r),Ce(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Pu,r[a])}function c_(n){switch(n){case 5126:return Wx;case 35664:return $x;case 35665:return Yx;case 35666:return qx;case 35674:return Zx;case 35675:return Jx;case 35676:return jx;case 5124:case 35670:return Kx;case 35667:case 35671:return Qx;case 35668:case 35672:return t_;case 35669:case 35673:return e_;case 5125:return n_;case 36294:return i_;case 36295:return s_;case 36296:return r_;case 35678:case 36198:case 36298:case 36306:case 35682:return a_;case 35679:case 36299:case 36307:return o_;case 35680:case 36300:case 36308:case 36293:return U_;case 36289:case 36303:case 36311:case 36292:return l_}}var Fc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Xx(e.type)}},Nc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=c_(e.type)}},Bc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Lc=/(\w+)(\])?(\[|\.)?/g;function gu(n,t){n.seq.push(t),n.map[t.id]=t}function h_(n,t,e){let i=n.name,s=i.length;for(Lc.lastIndex=0;;){let r=Lc.exec(i),a=Lc.lastIndex,o=r[1],U=r[2]==="]",l=r[3];if(U&&(o=o|0),l===void 0||l==="["&&a+2===s){gu(e,l===void 0?new Fc(o,n,t):new Nc(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new Bc(o),gu(e,d)),e=d}}}var sr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),U=t.getUniformLocation(e,o.name);h_(o,U,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],U=i[o.id];U.needsUpdate!==!1&&o.setValue(t,U.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function xu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var d_=37297,u_=0;function f_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var _u=new qt;function p_(n){ee._getMatrix(_u,ee.workingColorSpace,n);let t=`mat3( ${_u.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(n)){case Fr:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return Ht("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function vu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+f_(n.getShaderSource(t),o)}else return r}function m_(n,t){let e=p_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var g_={[ac]:"Linear",[oc]:"Reinhard",[Uc]:"Cineon",[ha]:"ACESFilmic",[cc]:"AgX",[hc]:"Neutral",[lc]:"Custom"};function x_(n,t){let e=g_[t];return e===void 0?(Ht("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var zU=new D;function __(){ee.getLuminanceCoefficients(zU);let n=zU.x.toFixed(4),t=zU.y.toFixed(4),e=zU.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function v_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(va).join(`
`)}function y_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function b_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function va(n){return n!==""}function yu(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function bu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var M_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oc(n){return n.replace(M_,E_)}var S_=new Map;function E_(n,t){let e=Kt[t];if(e===void 0){let i=S_.get(t);if(i!==void 0)e=Kt[i],Ht('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Oc(e)}var A_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mu(n){return n.replace(A_,T_)}function T_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Su(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var w_={[os]:"SHADOWMAP_TYPE_PCF",[tr]:"SHADOWMAP_TYPE_VSM"};function C_(n){return w_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var R_={[Oi]:"ENVMAP_TYPE_CUBE",[Us]:"ENVMAP_TYPE_CUBE",[da]:"ENVMAP_TYPE_CUBE_UV"};function P_(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":R_[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var L_={[Us]:"ENVMAP_MODE_REFRACTION"};function I_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":L_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var D_={[rc]:"ENVMAP_BLENDING_MULTIPLY",[kd]:"ENVMAP_BLENDING_MIX",[Hd]:"ENVMAP_BLENDING_ADD"};function F_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":D_[n.combine]||"ENVMAP_BLENDING_NONE"}function N_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function B_(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,U=C_(e),l=P_(e),c=I_(e),d=F_(e),h=N_(e),u=v_(e),p=y_(r),g=s.createProgram(),m,f,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(va).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(va).join(`
`),f.length>0&&(f+=`
`)):(m=[Su(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+U:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(va).join(`
`),f=[Su(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+U:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fn?"#define TONE_MAPPING":"",e.toneMapping!==Fn?Kt.tonemapping_pars_fragment:"",e.toneMapping!==Fn?x_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,m_("linearToOutputTexel",e.outputColorSpace),__(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(va).join(`
`)),a=Oc(a),a=yu(a,e),a=bu(a,e),o=Oc(o),o=yu(o,e),o=bu(o,e),a=Mu(a),o=Mu(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===vc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let b=y+m+a,v=y+f+o,w=xu(s,s.VERTEX_SHADER,b),T=xu(s,s.FRAGMENT_SHADER,v);s.attachShader(g,w),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function L(E){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(g)||"",P=s.getShaderInfoLog(w)||"",R=s.getShaderInfoLog(T)||"",F=I.trim(),N=P.trim(),B=R.trim(),X=!0,V=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,w,T);else{let Q=vu(s,w,"vertex"),K=vu(s,T,"fragment");zt("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+F+`
`+Q+`
`+K)}else F!==""?Ht("WebGLProgram: Program Info Log:",F):(N===""||B==="")&&(V=!1);V&&(E.diagnostics={runnable:X,programLog:F,vertexShader:{log:N,prefix:m},fragmentShader:{log:B,prefix:f}})}s.deleteShader(w),s.deleteShader(T),_=new sr(s,g),S=b_(s,g)}let _;this.getUniforms=function(){return _===void 0&&L(this),_};let S;this.getAttributes=function(){return S===void 0&&L(this),S};let H=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=s.getProgramParameter(g,d_)),H},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=u_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=T,this}var O_=0,kc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Hc(t),e.set(t,i)),i}},Hc=class{constructor(t){this.id=O_++,this.code=t,this.usedTimes=0}};function k_(n,t,e,i,s,r){let a=new kr,o=new kc,U=new Set,l=[],c=new Map,d=i.logarithmicDepthBuffer,h=i.precision,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return U.add(_),_===0?"uv":`uv${_}`}function g(_,S,H,E,I){let P=E.fog,R=I.geometry,F=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?E.environment:null,N=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,B=t.get(_.envMap||F,N),X=B&&B.mapping===da?B.image.height:null,V=u[_.type];_.precision!==null&&(h=i.getMaxPrecision(_.precision),h!==_.precision&&Ht("WebGLProgram.getParameters:",_.precision,"not supported, using",h,"instead."));let Q=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,K=Q!==void 0?Q.length:0,Y=0;R.morphAttributes.position!==void 0&&(Y=1),R.morphAttributes.normal!==void 0&&(Y=2),R.morphAttributes.color!==void 0&&(Y=3);let st,Bt,Jt,$;if(V){let ae=Zn[V];st=ae.vertexShader,Bt=ae.fragmentShader}else st=_.vertexShader,Bt=_.fragmentShader,o.update(_),Jt=o.getVertexShaderID(_),$=o.getFragmentShaderID(_);let it=n.getRenderTarget(),ct=n.state.buffers.depth.getReversed(),Dt=I.isInstancedMesh===!0,Pt=I.isBatchedMesh===!0,Vt=!!_.map,oe=!!_.matcap,Xt=!!B,et=!!_.aoMap,ot=!!_.lightMap,nt=!!_.bumpMap,mt=!!_.normalMap,C=!!_.displacementMap,Ft=!!_.emissiveMap,vt=!!_.metalnessMap,Ot=!!_.roughnessMap,ut=_.anisotropy>0,A=_.clearcoat>0,x=_.dispersion>0,k=_.iridescence>0,Z=_.sheen>0,tt=_.transmission>0,J=ut&&!!_.anisotropyMap,St=A&&!!_.clearcoatMap,ft=A&&!!_.clearcoatNormalMap,Lt=A&&!!_.clearcoatRoughnessMap,kt=k&&!!_.iridescenceMap,at=k&&!!_.iridescenceThicknessMap,ht=Z&&!!_.sheenColorMap,Et=Z&&!!_.sheenRoughnessMap,Tt=!!_.specularMap,yt=!!_.specularColorMap,Qt=!!_.specularIntensityMap,O=tt&&!!_.transmissionMap,pt=tt&&!!_.thicknessMap,dt=!!_.gradientMap,Mt=!!_.alphaMap,Ut=_.alphaTest>0,j=!!_.alphaHash,At=!!_.extensions,Gt=Fn;_.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Gt=n.toneMapping);let de={shaderID:V,shaderType:_.type,shaderName:_.name,vertexShader:st,fragmentShader:Bt,defines:_.defines,customVertexShaderID:Jt,customFragmentShaderID:$,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:h,batching:Pt,batchingColor:Pt&&I._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&I.instanceColor!==null,instancingMorph:Dt&&I.morphTexture!==null,outputColorSpace:it===null?n.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:is,alphaToCoverage:!!_.alphaToCoverage,map:Vt,matcap:oe,envMap:Xt,envMapMode:Xt&&B.mapping,envMapCubeUVHeight:X,aoMap:et,lightMap:ot,bumpMap:nt,normalMap:mt,displacementMap:C,emissiveMap:Ft,normalMapObjectSpace:mt&&_.normalMapType===Gd,normalMapTangentSpace:mt&&_.normalMapType===_c,metalnessMap:vt,roughnessMap:Ot,anisotropy:ut,anisotropyMap:J,clearcoat:A,clearcoatMap:St,clearcoatNormalMap:ft,clearcoatRoughnessMap:Lt,dispersion:x,iridescence:k,iridescenceMap:kt,iridescenceThicknessMap:at,sheen:Z,sheenColorMap:ht,sheenRoughnessMap:Et,specularMap:Tt,specularColorMap:yt,specularIntensityMap:Qt,transmission:tt,transmissionMap:O,thicknessMap:pt,gradientMap:dt,opaque:_.transparent===!1&&_.blending===es&&_.alphaToCoverage===!1,alphaMap:Mt,alphaTest:Ut,alphaHash:j,combine:_.combine,mapUv:Vt&&p(_.map.channel),aoMapUv:et&&p(_.aoMap.channel),lightMapUv:ot&&p(_.lightMap.channel),bumpMapUv:nt&&p(_.bumpMap.channel),normalMapUv:mt&&p(_.normalMap.channel),displacementMapUv:C&&p(_.displacementMap.channel),emissiveMapUv:Ft&&p(_.emissiveMap.channel),metalnessMapUv:vt&&p(_.metalnessMap.channel),roughnessMapUv:Ot&&p(_.roughnessMap.channel),anisotropyMapUv:J&&p(_.anisotropyMap.channel),clearcoatMapUv:St&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:ft&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Lt&&p(_.clearcoatRoughnessMap.channel),iridescenceMapUv:kt&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:at&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:Et&&p(_.sheenRoughnessMap.channel),specularMapUv:Tt&&p(_.specularMap.channel),specularColorMapUv:yt&&p(_.specularColorMap.channel),specularIntensityMapUv:Qt&&p(_.specularIntensityMap.channel),transmissionMapUv:O&&p(_.transmissionMap.channel),thicknessMapUv:pt&&p(_.thicknessMap.channel),alphaMapUv:Mt&&p(_.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(mt||ut),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!R.attributes.uv&&(Vt||Mt),fog:!!P,useFog:_.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||R.attributes.normal===void 0&&mt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ct,skinning:I.isSkinnedMesh===!0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:Y,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&H.length>0,shadowMapType:n.shadowMap.type,toneMapping:Gt,decodeVideoTexture:Vt&&_.map.isVideoTexture===!0&&ee.getTransfer(_.map.colorSpace)===se,decodeVideoTextureEmissive:Ft&&_.emissiveMap.isVideoTexture===!0&&ee.getTransfer(_.emissiveMap.colorSpace)===se,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===nn,flipSided:_.side===Ae,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:At&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(At&&_.extensions.multiDraw===!0||Pt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return de.vertexUv1s=U.has(1),de.vertexUv2s=U.has(2),de.vertexUv3s=U.has(3),U.clear(),de}function m(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let H in _.defines)S.push(H),S.push(_.defines[H]);return _.isRawShaderMaterial===!1&&(f(S,_),y(S,_),S.push(n.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function f(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapCubeUVHeight),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.morphAttributeCount),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function y(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),_.push(a.mask)}function b(_){let S=u[_.type],H;if(S){let E=Zn[S];H=ru.clone(E.uniforms)}else H=_.uniforms;return H}function v(_,S){let H=c.get(S);return H!==void 0?++H.usedTimes:(H=new B_(n,S,_,s),l.push(H),c.set(S,H)),H}function w(_){if(--_.usedTimes===0){let S=l.indexOf(_);l[S]=l[l.length-1],l.pop(),c.delete(_.cacheKey),_.destroy()}}function T(_){o.remove(_)}function L(){o.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:b,acquireProgram:v,releaseProgram:w,releaseShaderCache:T,programs:l,dispose:L}}function H_(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,U){n.get(a)[o]=U}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function z_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Eu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Au(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(h){let u=0;return h.isInstancedMesh&&(u+=2),h.isSkinnedMesh&&(u+=1),u}function o(h,u,p,g,m,f){let y=n[t];return y===void 0?(y={id:h.id,object:h,geometry:u,material:p,materialVariant:a(h),groupOrder:g,renderOrder:h.renderOrder,z:m,group:f},n[t]=y):(y.id=h.id,y.object=h,y.geometry=u,y.material=p,y.materialVariant=a(h),y.groupOrder=g,y.renderOrder=h.renderOrder,y.z=m,y.group=f),t++,y}function U(h,u,p,g,m,f){let y=o(h,u,p,g,m,f);p.transmission>0?i.push(y):p.transparent===!0?s.push(y):e.push(y)}function l(h,u,p,g,m,f){let y=o(h,u,p,g,m,f);p.transmission>0?i.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function c(h,u){e.length>1&&e.sort(h||z_),i.length>1&&i.sort(u||Eu),s.length>1&&s.sort(u||Eu)}function d(){for(let h=t,u=n.length;h<u;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:U,unshift:l,finish:d,sort:c}}function V_(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Au,n.set(i,[a])):s>=r.length?(a=new Au,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function G_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Wt};break;case"SpotLight":e={position:new D,direction:new D,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function X_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var W_=0;function $_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Y_(n){let t=new G_,e=X_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new D);let s=new D,r=new fe,a=new fe;function o(l){let c=0,d=0,h=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let u=0,p=0,g=0,m=0,f=0,y=0,b=0,v=0,w=0,T=0,L=0;l.sort($_);for(let S=0,H=l.length;S<H;S++){let E=l[S],I=E.color,P=E.intensity,R=E.distance,F=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===ls?F=E.shadow.map.texture:F=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)c+=I.r*P,d+=I.g*P,h+=I.b*P;else if(E.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(E.sh.coefficients[N],P);L++}else if(E.isDirectionalLight){let N=t.get(E);if(N.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let B=E.shadow,X=e.get(E);X.shadowIntensity=B.intensity,X.shadowBias=B.bias,X.shadowNormalBias=B.normalBias,X.shadowRadius=B.radius,X.shadowMapSize=B.mapSize,i.directionalShadow[u]=X,i.directionalShadowMap[u]=F,i.directionalShadowMatrix[u]=E.shadow.matrix,y++}i.directional[u]=N,u++}else if(E.isSpotLight){let N=t.get(E);N.position.setFromMatrixPosition(E.matrixWorld),N.color.copy(I).multiplyScalar(P),N.distance=R,N.coneCos=Math.cos(E.angle),N.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),N.decay=E.decay,i.spot[g]=N;let B=E.shadow;if(E.map&&(i.spotLightMap[w]=E.map,w++,B.updateMatrices(E),E.castShadow&&T++),i.spotLightMatrix[g]=B.matrix,E.castShadow){let X=e.get(E);X.shadowIntensity=B.intensity,X.shadowBias=B.bias,X.shadowNormalBias=B.normalBias,X.shadowRadius=B.radius,X.shadowMapSize=B.mapSize,i.spotShadow[g]=X,i.spotShadowMap[g]=F,v++}g++}else if(E.isRectAreaLight){let N=t.get(E);N.color.copy(I).multiplyScalar(P),N.halfWidth.set(E.width*.5,0,0),N.halfHeight.set(0,E.height*.5,0),i.rectArea[m]=N,m++}else if(E.isPointLight){let N=t.get(E);if(N.color.copy(E.color).multiplyScalar(E.intensity),N.distance=E.distance,N.decay=E.decay,E.castShadow){let B=E.shadow,X=e.get(E);X.shadowIntensity=B.intensity,X.shadowBias=B.bias,X.shadowNormalBias=B.normalBias,X.shadowRadius=B.radius,X.shadowMapSize=B.mapSize,X.shadowCameraNear=B.camera.near,X.shadowCameraFar=B.camera.far,i.pointShadow[p]=X,i.pointShadowMap[p]=F,i.pointShadowMatrix[p]=E.shadow.matrix,b++}i.point[p]=N,p++}else if(E.isHemisphereLight){let N=t.get(E);N.skyColor.copy(E.color).multiplyScalar(P),N.groundColor.copy(E.groundColor).multiplyScalar(P),i.hemi[f]=N,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=gt.LTC_FLOAT_1,i.rectAreaLTC2=gt.LTC_FLOAT_2):(i.rectAreaLTC1=gt.LTC_HALF_1,i.rectAreaLTC2=gt.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=d,i.ambient[2]=h;let _=i.hash;(_.directionalLength!==u||_.pointLength!==p||_.spotLength!==g||_.rectAreaLength!==m||_.hemiLength!==f||_.numDirectionalShadows!==y||_.numPointShadows!==b||_.numSpotShadows!==v||_.numSpotMaps!==w||_.numLightProbes!==L)&&(i.directional.length=u,i.spot.length=g,i.rectArea.length=m,i.point.length=p,i.hemi.length=f,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=v+w-T,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=L,_.directionalLength=u,_.pointLength=p,_.spotLength=g,_.rectAreaLength=m,_.hemiLength=f,_.numDirectionalShadows=y,_.numPointShadows=b,_.numSpotShadows=v,_.numSpotMaps=w,_.numLightProbes=L,i.version=W_++)}function U(l,c){let d=0,h=0,u=0,p=0,g=0,m=c.matrixWorldInverse;for(let f=0,y=l.length;f<y;f++){let b=l[f];if(b.isDirectionalLight){let v=i.directional[d];v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(b.isSpotLight){let v=i.spot[u];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(b.isRectAreaLight){let v=i.rectArea[p];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),p++}else if(b.isPointLight){let v=i.point[h];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),h++}else if(b.isHemisphereLight){let v=i.hemi[g];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(m),g++}}}return{setup:o,setupView:U,state:i}}function Tu(n){let t=new Y_(n),e=[],i=[];function s(c){l.camera=c,e.length=0,i.length=0}function r(c){e.push(c)}function a(c){i.push(c)}function o(){t.setup(e)}function U(c){t.setupView(e,c)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:U,pushLight:r,pushShadow:a}}function q_(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Tu(n),t.set(s,[o])):r>=a.length?(o=new Tu(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Z_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,J_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,j_=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],K_=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],wu=new fe,_a=new D,Ic=new D;function Q_(n,t,e){let i=new qs,s=new lt,r=new lt,a=new ge,o=new No,U=new Bo,l={},c=e.maxTextureSize,d={[Ui]:Ae,[Ae]:Ui,[nn]:nn},h=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:Z_,fragmentShader:J_}),u=h.clone();u.defines.HORIZONTAL_PASS=1;let p=new Ne;p.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ke(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=os;let f=this.type;this.render=function(T,L,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===vd&&(Ht("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=os);let S=n.getRenderTarget(),H=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),I=n.state;I.setBlending($n),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let P=f!==this.type;P&&L.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(F=>F.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,F=T.length;R<F;R++){let N=T[R],B=N.shadow;if(B===void 0){Ht("WebGLShadowMap:",N,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let X=B.getFrameExtents();s.multiply(X),r.copy(B.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/X.x),s.x=r.x*X.x,B.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/X.y),s.y=r.y*X.y,B.mapSize.y=r.y));let V=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=V,B.map===null||P===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===tr){if(N.isPointLight){Ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new hn(s.x,s.y,{format:ls,type:Yn,minFilter:Oe,magFilter:Oe,generateMipmaps:!1}),B.map.texture.name=N.name+".shadowMap",B.map.depthTexture=new Ri(s.x,s.y,Sn),B.map.depthTexture.name=N.name+".shadowMapDepth",B.map.depthTexture.format=Vn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=De,B.map.depthTexture.magFilter=De}else N.isPointLight?(B.map=new VU(s.x),B.map.depthTexture=new wo(s.x,Nn)):(B.map=new hn(s.x,s.y),B.map.depthTexture=new Ri(s.x,s.y,Nn)),B.map.depthTexture.name=N.name+".shadowMap",B.map.depthTexture.format=Vn,this.type===os?(B.map.depthTexture.compareFunction=V?kU:OU,B.map.depthTexture.minFilter=Oe,B.map.depthTexture.magFilter=Oe):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=De,B.map.depthTexture.magFilter=De);B.camera.updateProjectionMatrix()}let Q=B.map.isWebGLCubeRenderTarget?6:1;for(let K=0;K<Q;K++){if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,K),n.clear();else{K===0&&(n.setRenderTarget(B.map),n.clear());let Y=B.getViewport(K);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),I.viewport(a)}if(N.isPointLight){let Y=B.camera,st=B.matrix,Bt=N.distance||Y.far;Bt!==Y.far&&(Y.far=Bt,Y.updateProjectionMatrix()),_a.setFromMatrixPosition(N.matrixWorld),Y.position.copy(_a),Ic.copy(Y.position),Ic.add(j_[K]),Y.up.copy(K_[K]),Y.lookAt(Ic),Y.updateMatrixWorld(),st.makeTranslation(-_a.x,-_a.y,-_a.z),wu.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),B._frustum.setFromProjectionMatrix(wu,Y.coordinateSystem,Y.reversedDepth)}else B.updateMatrices(N);i=B.getFrustum(),v(L,_,B.camera,N,this.type)}B.isPointLightShadow!==!0&&this.type===tr&&y(B,_),B.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(S,H,E)};function y(T,L){let _=t.update(g);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,u.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,u.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new hn(s.x,s.y,{format:ls,type:Yn})),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(L,null,_,h,g,null),u.uniforms.shadow_pass.value=T.mapPass.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(L,null,_,u,g,null)}function b(T,L,_,S){let H=null,E=_.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(E!==void 0)H=E;else if(H=_.isPointLight===!0?U:o,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let I=H.uuid,P=L.uuid,R=l[I];R===void 0&&(R={},l[I]=R);let F=R[P];F===void 0&&(F=H.clone(),R[P]=F,L.addEventListener("dispose",w)),H=F}if(H.visible=L.visible,H.wireframe=L.wireframe,S===tr?H.side=L.shadowSide!==null?L.shadowSide:L.side:H.side=L.shadowSide!==null?L.shadowSide:d[L.side],H.alphaMap=L.alphaMap,H.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,H.map=L.map,H.clipShadows=L.clipShadows,H.clippingPlanes=L.clippingPlanes,H.clipIntersection=L.clipIntersection,H.displacementMap=L.displacementMap,H.displacementScale=L.displacementScale,H.displacementBias=L.displacementBias,H.wireframeLinewidth=L.wireframeLinewidth,H.linewidth=L.linewidth,_.isPointLight===!0&&H.isMeshDistanceMaterial===!0){let I=n.properties.get(H);I.light=_}return H}function v(T,L,_,S,H){if(T.visible===!1)return;if(T.layers.test(L.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&H===tr)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,T.matrixWorld);let P=t.update(T),R=T.material;if(Array.isArray(R)){let F=P.groups;for(let N=0,B=F.length;N<B;N++){let X=F[N],V=R[X.materialIndex];if(V&&V.visible){let Q=b(T,V,S,H);T.onBeforeShadow(n,T,L,_,P,Q,X),n.renderBufferDirect(_,null,P,Q,T,X),T.onAfterShadow(n,T,L,_,P,Q,X)}}}else if(R.visible){let F=b(T,R,S,H);T.onBeforeShadow(n,T,L,_,P,F,null),n.renderBufferDirect(_,null,P,F,T,null),T.onAfterShadow(n,T,L,_,P,F,null)}}let I=T.children;for(let P=0,R=I.length;P<R;P++)v(I[P],L,_,S,H)}function w(T){T.target.removeEventListener("dispose",w);for(let _ in l){let S=l[_],H=T.target.uuid;H in S&&(S[H].dispose(),delete S[H])}}}function tv(n,t){function e(){let O=!1,pt=new ge,dt=null,Mt=new ge(0,0,0,0);return{setMask:function(Ut){dt!==Ut&&!O&&(n.colorMask(Ut,Ut,Ut,Ut),dt=Ut)},setLocked:function(Ut){O=Ut},setClear:function(Ut,j,At,Gt,de){de===!0&&(Ut*=Gt,j*=Gt,At*=Gt),pt.set(Ut,j,At,Gt),Mt.equals(pt)===!1&&(n.clearColor(Ut,j,At,Gt),Mt.copy(pt))},reset:function(){O=!1,dt=null,Mt.set(-1,0,0,0)}}}function i(){let O=!1,pt=!1,dt=null,Mt=null,Ut=null;return{setReversed:function(j){if(pt!==j){let At=t.get("EXT_clip_control");j?At.clipControlEXT(At.LOWER_LEFT_EXT,At.ZERO_TO_ONE_EXT):At.clipControlEXT(At.LOWER_LEFT_EXT,At.NEGATIVE_ONE_TO_ONE_EXT),pt=j;let Gt=Ut;Ut=null,this.setClear(Gt)}},getReversed:function(){return pt},setTest:function(j){j?it(n.DEPTH_TEST):ct(n.DEPTH_TEST)},setMask:function(j){dt!==j&&!O&&(n.depthMask(j),dt=j)},setFunc:function(j){if(pt&&(j=Qd[j]),Mt!==j){switch(j){case po:n.depthFunc(n.NEVER);break;case mo:n.depthFunc(n.ALWAYS);break;case go:n.depthFunc(n.LESS);break;case ns:n.depthFunc(n.LEQUAL);break;case xo:n.depthFunc(n.EQUAL);break;case _o:n.depthFunc(n.GEQUAL);break;case vo:n.depthFunc(n.GREATER);break;case yo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Mt=j}},setLocked:function(j){O=j},setClear:function(j){Ut!==j&&(Ut=j,pt&&(j=1-j),n.clearDepth(j))},reset:function(){O=!1,dt=null,Mt=null,Ut=null,pt=!1}}}function s(){let O=!1,pt=null,dt=null,Mt=null,Ut=null,j=null,At=null,Gt=null,de=null;return{setTest:function(ae){O||(ae?it(n.STENCIL_TEST):ct(n.STENCIL_TEST))},setMask:function(ae){pt!==ae&&!O&&(n.stencilMask(ae),pt=ae)},setFunc:function(ae,Kn,Qn){(dt!==ae||Mt!==Kn||Ut!==Qn)&&(n.stencilFunc(ae,Kn,Qn),dt=ae,Mt=Kn,Ut=Qn)},setOp:function(ae,Kn,Qn){(j!==ae||At!==Kn||Gt!==Qn)&&(n.stencilOp(ae,Kn,Qn),j=ae,At=Kn,Gt=Qn)},setLocked:function(ae){O=ae},setClear:function(ae){de!==ae&&(n.clearStencil(ae),de=ae)},reset:function(){O=!1,pt=null,dt=null,Mt=null,Ut=null,j=null,At=null,Gt=null,de=null}}}let r=new e,a=new i,o=new s,U=new WeakMap,l=new WeakMap,c={},d={},h=new WeakMap,u=[],p=null,g=!1,m=null,f=null,y=null,b=null,v=null,w=null,T=null,L=new Wt(0,0,0),_=0,S=!1,H=null,E=null,I=null,P=null,R=null,F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,B=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(X)[1]),N=B>=1):X.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),N=B>=2);let V=null,Q={},K=n.getParameter(n.SCISSOR_BOX),Y=n.getParameter(n.VIEWPORT),st=new ge().fromArray(K),Bt=new ge().fromArray(Y);function Jt(O,pt,dt,Mt){let Ut=new Uint8Array(4),j=n.createTexture();n.bindTexture(O,j),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let At=0;At<dt;At++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(pt,0,n.RGBA,1,1,Mt,0,n.RGBA,n.UNSIGNED_BYTE,Ut):n.texImage2D(pt+At,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ut);return j}let $={};$[n.TEXTURE_2D]=Jt(n.TEXTURE_2D,n.TEXTURE_2D,1),$[n.TEXTURE_CUBE_MAP]=Jt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[n.TEXTURE_2D_ARRAY]=Jt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$[n.TEXTURE_3D]=Jt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),it(n.DEPTH_TEST),a.setFunc(ns),nt(!1),mt(ec),it(n.CULL_FACE),et($n);function it(O){c[O]!==!0&&(n.enable(O),c[O]=!0)}function ct(O){c[O]!==!1&&(n.disable(O),c[O]=!1)}function Dt(O,pt){return d[O]!==pt?(n.bindFramebuffer(O,pt),d[O]=pt,O===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=pt),O===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=pt),!0):!1}function Pt(O,pt){let dt=u,Mt=!1;if(O){dt=h.get(pt),dt===void 0&&(dt=[],h.set(pt,dt));let Ut=O.textures;if(dt.length!==Ut.length||dt[0]!==n.COLOR_ATTACHMENT0){for(let j=0,At=Ut.length;j<At;j++)dt[j]=n.COLOR_ATTACHMENT0+j;dt.length=Ut.length,Mt=!0}}else dt[0]!==n.BACK&&(dt[0]=n.BACK,Mt=!0);Mt&&n.drawBuffers(dt)}function Vt(O){return p!==O?(n.useProgram(O),p=O,!0):!1}let oe={[wi]:n.FUNC_ADD,[bd]:n.FUNC_SUBTRACT,[Md]:n.FUNC_REVERSE_SUBTRACT};oe[Sd]=n.MIN,oe[Ed]=n.MAX;let Xt={[Ad]:n.ZERO,[Td]:n.ONE,[wd]:n.SRC_COLOR,[uo]:n.SRC_ALPHA,[Dd]:n.SRC_ALPHA_SATURATE,[Ld]:n.DST_COLOR,[Rd]:n.DST_ALPHA,[Cd]:n.ONE_MINUS_SRC_COLOR,[fo]:n.ONE_MINUS_SRC_ALPHA,[Id]:n.ONE_MINUS_DST_COLOR,[Pd]:n.ONE_MINUS_DST_ALPHA,[Fd]:n.CONSTANT_COLOR,[Nd]:n.ONE_MINUS_CONSTANT_COLOR,[Bd]:n.CONSTANT_ALPHA,[Od]:n.ONE_MINUS_CONSTANT_ALPHA};function et(O,pt,dt,Mt,Ut,j,At,Gt,de,ae){if(O===$n){g===!0&&(ct(n.BLEND),g=!1);return}if(g===!1&&(it(n.BLEND),g=!0),O!==yd){if(O!==m||ae!==S){if((f!==wi||v!==wi)&&(n.blendEquation(n.FUNC_ADD),f=wi,v=wi),ae)switch(O){case es:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case nc:n.blendFunc(n.ONE,n.ONE);break;case ic:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case sc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:zt("WebGLState: Invalid blending: ",O);break}else switch(O){case es:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case nc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ic:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sc:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",O);break}y=null,b=null,w=null,T=null,L.set(0,0,0),_=0,m=O,S=ae}return}Ut=Ut||pt,j=j||dt,At=At||Mt,(pt!==f||Ut!==v)&&(n.blendEquationSeparate(oe[pt],oe[Ut]),f=pt,v=Ut),(dt!==y||Mt!==b||j!==w||At!==T)&&(n.blendFuncSeparate(Xt[dt],Xt[Mt],Xt[j],Xt[At]),y=dt,b=Mt,w=j,T=At),(Gt.equals(L)===!1||de!==_)&&(n.blendColor(Gt.r,Gt.g,Gt.b,de),L.copy(Gt),_=de),m=O,S=!1}function ot(O,pt){O.side===nn?ct(n.CULL_FACE):it(n.CULL_FACE);let dt=O.side===Ae;pt&&(dt=!dt),nt(dt),O.blending===es&&O.transparent===!1?et($n):et(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let Mt=O.stencilWrite;o.setTest(Mt),Mt&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ft(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?it(n.SAMPLE_ALPHA_TO_COVERAGE):ct(n.SAMPLE_ALPHA_TO_COVERAGE)}function nt(O){H!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),H=O)}function mt(O){O!==xd?(it(n.CULL_FACE),O!==E&&(O===ec?n.cullFace(n.BACK):O===_d?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ct(n.CULL_FACE),E=O}function C(O){O!==I&&(N&&n.lineWidth(O),I=O)}function Ft(O,pt,dt){O?(it(n.POLYGON_OFFSET_FILL),(P!==pt||R!==dt)&&(P=pt,R=dt,a.getReversed()&&(pt=-pt),n.polygonOffset(pt,dt))):ct(n.POLYGON_OFFSET_FILL)}function vt(O){O?it(n.SCISSOR_TEST):ct(n.SCISSOR_TEST)}function Ot(O){O===void 0&&(O=n.TEXTURE0+F-1),V!==O&&(n.activeTexture(O),V=O)}function ut(O,pt,dt){dt===void 0&&(V===null?dt=n.TEXTURE0+F-1:dt=V);let Mt=Q[dt];Mt===void 0&&(Mt={type:void 0,texture:void 0},Q[dt]=Mt),(Mt.type!==O||Mt.texture!==pt)&&(V!==dt&&(n.activeTexture(dt),V=dt),n.bindTexture(O,pt||$[O]),Mt.type=O,Mt.texture=pt)}function A(){let O=Q[V];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function x(){try{n.compressedTexImage2D(...arguments)}catch(O){zt("WebGLState:",O)}}function k(){try{n.compressedTexImage3D(...arguments)}catch(O){zt("WebGLState:",O)}}function Z(){try{n.texSubImage2D(...arguments)}catch(O){zt("WebGLState:",O)}}function tt(){try{n.texSubImage3D(...arguments)}catch(O){zt("WebGLState:",O)}}function J(){try{n.compressedTexSubImage2D(...arguments)}catch(O){zt("WebGLState:",O)}}function St(){try{n.compressedTexSubImage3D(...arguments)}catch(O){zt("WebGLState:",O)}}function ft(){try{n.texStorage2D(...arguments)}catch(O){zt("WebGLState:",O)}}function Lt(){try{n.texStorage3D(...arguments)}catch(O){zt("WebGLState:",O)}}function kt(){try{n.texImage2D(...arguments)}catch(O){zt("WebGLState:",O)}}function at(){try{n.texImage3D(...arguments)}catch(O){zt("WebGLState:",O)}}function ht(O){st.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),st.copy(O))}function Et(O){Bt.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),Bt.copy(O))}function Tt(O,pt){let dt=l.get(pt);dt===void 0&&(dt=new WeakMap,l.set(pt,dt));let Mt=dt.get(O);Mt===void 0&&(Mt=n.getUniformBlockIndex(pt,O.name),dt.set(O,Mt))}function yt(O,pt){let Mt=l.get(pt).get(O);U.get(pt)!==Mt&&(n.uniformBlockBinding(pt,Mt,O.__bindingPointIndex),U.set(pt,Mt))}function Qt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},V=null,Q={},d={},h=new WeakMap,u=[],p=null,g=!1,m=null,f=null,y=null,b=null,v=null,w=null,T=null,L=new Wt(0,0,0),_=0,S=!1,H=null,E=null,I=null,P=null,R=null,st.set(0,0,n.canvas.width,n.canvas.height),Bt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:it,disable:ct,bindFramebuffer:Dt,drawBuffers:Pt,useProgram:Vt,setBlending:et,setMaterial:ot,setFlipSided:nt,setCullFace:mt,setLineWidth:C,setPolygonOffset:Ft,setScissorTest:vt,activeTexture:Ot,bindTexture:ut,unbindTexture:A,compressedTexImage2D:x,compressedTexImage3D:k,texImage2D:kt,texImage3D:at,updateUBOMapping:Tt,uniformBlockBinding:yt,texStorage2D:ft,texStorage3D:Lt,texSubImage2D:Z,texSubImage3D:tt,compressedTexSubImage2D:J,compressedTexSubImage3D:St,scissor:ht,viewport:Et,reset:Qt}}function ev(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,U=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new lt,c=new WeakMap,d,h=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,x){return u?new OffscreenCanvas(A,x):Nr("canvas")}function g(A,x,k){let Z=1,tt=ut(A);if((tt.width>k||tt.height>k)&&(Z=k/Math.max(tt.width,tt.height)),Z<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let J=Math.floor(Z*tt.width),St=Math.floor(Z*tt.height);d===void 0&&(d=p(J,St));let ft=x?p(J,St):d;return ft.width=J,ft.height=St,ft.getContext("2d").drawImage(A,0,0,J,St),Ht("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+J+"x"+St+")."),ft}else return"data"in A&&Ht("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),A;return A}function m(A){return A.generateMipmaps}function f(A){n.generateMipmap(A)}function y(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(A,x,k,Z,tt=!1){if(A!==null){if(n[A]!==void 0)return n[A];Ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let J=x;if(x===n.RED&&(k===n.FLOAT&&(J=n.R32F),k===n.HALF_FLOAT&&(J=n.R16F),k===n.UNSIGNED_BYTE&&(J=n.R8)),x===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.R8UI),k===n.UNSIGNED_SHORT&&(J=n.R16UI),k===n.UNSIGNED_INT&&(J=n.R32UI),k===n.BYTE&&(J=n.R8I),k===n.SHORT&&(J=n.R16I),k===n.INT&&(J=n.R32I)),x===n.RG&&(k===n.FLOAT&&(J=n.RG32F),k===n.HALF_FLOAT&&(J=n.RG16F),k===n.UNSIGNED_BYTE&&(J=n.RG8)),x===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.RG8UI),k===n.UNSIGNED_SHORT&&(J=n.RG16UI),k===n.UNSIGNED_INT&&(J=n.RG32UI),k===n.BYTE&&(J=n.RG8I),k===n.SHORT&&(J=n.RG16I),k===n.INT&&(J=n.RG32I)),x===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.RGB8UI),k===n.UNSIGNED_SHORT&&(J=n.RGB16UI),k===n.UNSIGNED_INT&&(J=n.RGB32UI),k===n.BYTE&&(J=n.RGB8I),k===n.SHORT&&(J=n.RGB16I),k===n.INT&&(J=n.RGB32I)),x===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),k===n.UNSIGNED_INT&&(J=n.RGBA32UI),k===n.BYTE&&(J=n.RGBA8I),k===n.SHORT&&(J=n.RGBA16I),k===n.INT&&(J=n.RGBA32I)),x===n.RGB&&(k===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),x===n.RGBA){let St=tt?Fr:ee.getTransfer(Z);k===n.FLOAT&&(J=n.RGBA32F),k===n.HALF_FLOAT&&(J=n.RGBA16F),k===n.UNSIGNED_BYTE&&(J=St===se?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function v(A,x){let k;return A?x===null||x===Nn||x===nr?k=n.DEPTH24_STENCIL8:x===Sn?k=n.DEPTH32F_STENCIL8:x===er&&(k=n.DEPTH24_STENCIL8,Ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Nn||x===nr?k=n.DEPTH_COMPONENT24:x===Sn?k=n.DEPTH_COMPONENT32F:x===er&&(k=n.DEPTH_COMPONENT16),k}function w(A,x){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==De&&A.minFilter!==Oe?Math.log2(Math.max(x.width,x.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?x.mipmaps.length:1}function T(A){let x=A.target;x.removeEventListener("dispose",T),_(x),x.isVideoTexture&&c.delete(x)}function L(A){let x=A.target;x.removeEventListener("dispose",L),H(x)}function _(A){let x=i.get(A);if(x.__webglInit===void 0)return;let k=A.source,Z=h.get(k);if(Z){let tt=Z[x.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&S(A),Object.keys(Z).length===0&&h.delete(k)}i.remove(A)}function S(A){let x=i.get(A);n.deleteTexture(x.__webglTexture);let k=A.source,Z=h.get(k);delete Z[x.__cacheKey],a.memory.textures--}function H(A){let x=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(x.__webglFramebuffer[Z]))for(let tt=0;tt<x.__webglFramebuffer[Z].length;tt++)n.deleteFramebuffer(x.__webglFramebuffer[Z][tt]);else n.deleteFramebuffer(x.__webglFramebuffer[Z]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[Z])}else{if(Array.isArray(x.__webglFramebuffer))for(let Z=0;Z<x.__webglFramebuffer.length;Z++)n.deleteFramebuffer(x.__webglFramebuffer[Z]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Z=0;Z<x.__webglColorRenderbuffer.length;Z++)x.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[Z]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let k=A.textures;for(let Z=0,tt=k.length;Z<tt;Z++){let J=i.get(k[Z]);J.__webglTexture&&(n.deleteTexture(J.__webglTexture),a.memory.textures--),i.remove(k[Z])}i.remove(A)}let E=0;function I(){E=0}function P(){let A=E;return A>=s.maxTextures&&Ht("WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),E+=1,A}function R(A){let x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()}function F(A,x){let k=i.get(A);if(A.isVideoTexture&&vt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){let Z=A.image;if(Z===null)Ht("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)Ht("WebGLRenderer: Texture marked for update but image is incomplete");else{$(k,A,x);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+x)}function N(A,x){let k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){$(k,A,x);return}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+x)}function B(A,x){let k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){$(k,A,x);return}e.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+x)}function X(A,x){let k=i.get(A);if(A.isCubeDepthTexture!==!0&&A.version>0&&k.__version!==A.version){it(k,A,x);return}e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+x)}let V={[bo]:n.REPEAT,[zn]:n.CLAMP_TO_EDGE,[Mo]:n.MIRRORED_REPEAT},Q={[De]:n.NEAREST,[zd]:n.NEAREST_MIPMAP_NEAREST,[ua]:n.NEAREST_MIPMAP_LINEAR,[Oe]:n.LINEAR,[Ko]:n.LINEAR_MIPMAP_NEAREST,[ki]:n.LINEAR_MIPMAP_LINEAR},K={[Xd]:n.NEVER,[Zd]:n.ALWAYS,[Wd]:n.LESS,[OU]:n.LEQUAL,[$d]:n.EQUAL,[kU]:n.GEQUAL,[Yd]:n.GREATER,[qd]:n.NOTEQUAL};function Y(A,x){if(x.type===Sn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Oe||x.magFilter===Ko||x.magFilter===ua||x.magFilter===ki||x.minFilter===Oe||x.minFilter===Ko||x.minFilter===ua||x.minFilter===ki)&&Ht("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,V[x.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,V[x.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,V[x.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,Q[x.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,Q[x.minFilter]),x.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,K[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===De||x.minFilter!==ua&&x.minFilter!==ki||x.type===Sn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function st(A,x){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,x.addEventListener("dispose",T));let Z=x.source,tt=h.get(Z);tt===void 0&&(tt={},h.set(Z,tt));let J=R(x);if(J!==A.__cacheKey){tt[J]===void 0&&(tt[J]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,k=!0),tt[J].usedTimes++;let St=tt[A.__cacheKey];St!==void 0&&(tt[A.__cacheKey].usedTimes--,St.usedTimes===0&&S(x)),A.__cacheKey=J,A.__webglTexture=tt[J].texture}return k}function Bt(A,x,k){return Math.floor(Math.floor(A/k)/x)}function Jt(A,x,k,Z){let J=A.updateRanges;if(J.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,k,Z,x.data);else{J.sort((at,ht)=>at.start-ht.start);let St=0;for(let at=1;at<J.length;at++){let ht=J[St],Et=J[at],Tt=ht.start+ht.count,yt=Bt(Et.start,x.width,4),Qt=Bt(ht.start,x.width,4);Et.start<=Tt+1&&yt===Qt&&Bt(Et.start+Et.count-1,x.width,4)===yt?ht.count=Math.max(ht.count,Et.start+Et.count-ht.start):(++St,J[St]=Et)}J.length=St+1;let ft=n.getParameter(n.UNPACK_ROW_LENGTH),Lt=n.getParameter(n.UNPACK_SKIP_PIXELS),kt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let at=0,ht=J.length;at<ht;at++){let Et=J[at],Tt=Math.floor(Et.start/4),yt=Math.ceil(Et.count/4),Qt=Tt%x.width,O=Math.floor(Tt/x.width),pt=yt,dt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Qt),n.pixelStorei(n.UNPACK_SKIP_ROWS,O),e.texSubImage2D(n.TEXTURE_2D,0,Qt,O,pt,dt,k,Z,x.data)}A.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ft),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Lt),n.pixelStorei(n.UNPACK_SKIP_ROWS,kt)}}function $(A,x,k){let Z=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Z=n.TEXTURE_3D);let tt=st(A,x),J=x.source;e.bindTexture(Z,A.__webglTexture,n.TEXTURE0+k);let St=i.get(J);if(J.version!==St.__version||tt===!0){e.activeTexture(n.TEXTURE0+k);let ft=ee.getPrimaries(ee.workingColorSpace),Lt=x.colorSpace===ci?null:ee.getPrimaries(x.colorSpace),kt=x.colorSpace===ci||ft===Lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);let at=g(x.image,!1,s.maxTextureSize);at=Ot(x,at);let ht=r.convert(x.format,x.colorSpace),Et=r.convert(x.type),Tt=b(x.internalFormat,ht,Et,x.colorSpace,x.isVideoTexture);Y(Z,x);let yt,Qt=x.mipmaps,O=x.isVideoTexture!==!0,pt=St.__version===void 0||tt===!0,dt=J.dataReady,Mt=w(x,at);if(x.isDepthTexture)Tt=v(x.format===Hi,x.type),pt&&(O?e.texStorage2D(n.TEXTURE_2D,1,Tt,at.width,at.height):e.texImage2D(n.TEXTURE_2D,0,Tt,at.width,at.height,0,ht,Et,null));else if(x.isDataTexture)if(Qt.length>0){O&&pt&&e.texStorage2D(n.TEXTURE_2D,Mt,Tt,Qt[0].width,Qt[0].height);for(let Ut=0,j=Qt.length;Ut<j;Ut++)yt=Qt[Ut],O?dt&&e.texSubImage2D(n.TEXTURE_2D,Ut,0,0,yt.width,yt.height,ht,Et,yt.data):e.texImage2D(n.TEXTURE_2D,Ut,Tt,yt.width,yt.height,0,ht,Et,yt.data);x.generateMipmaps=!1}else O?(pt&&e.texStorage2D(n.TEXTURE_2D,Mt,Tt,at.width,at.height),dt&&Jt(x,at,ht,Et)):e.texImage2D(n.TEXTURE_2D,0,Tt,at.width,at.height,0,ht,Et,at.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){O&&pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Mt,Tt,Qt[0].width,Qt[0].height,at.depth);for(let Ut=0,j=Qt.length;Ut<j;Ut++)if(yt=Qt[Ut],x.format!==En)if(ht!==null)if(O){if(dt)if(x.layerUpdates.size>0){let At=Tc(yt.width,yt.height,x.format,x.type);for(let Gt of x.layerUpdates){let de=yt.data.subarray(Gt*At/yt.data.BYTES_PER_ELEMENT,(Gt+1)*At/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ut,0,0,Gt,yt.width,yt.height,1,ht,de)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ut,0,0,0,yt.width,yt.height,at.depth,ht,yt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Ut,Tt,yt.width,yt.height,at.depth,0,yt.data,0,0);else Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?dt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Ut,0,0,0,yt.width,yt.height,at.depth,ht,Et,yt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Ut,Tt,yt.width,yt.height,at.depth,0,ht,Et,yt.data)}else{O&&pt&&e.texStorage2D(n.TEXTURE_2D,Mt,Tt,Qt[0].width,Qt[0].height);for(let Ut=0,j=Qt.length;Ut<j;Ut++)yt=Qt[Ut],x.format!==En?ht!==null?O?dt&&e.compressedTexSubImage2D(n.TEXTURE_2D,Ut,0,0,yt.width,yt.height,ht,yt.data):e.compressedTexImage2D(n.TEXTURE_2D,Ut,Tt,yt.width,yt.height,0,yt.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?dt&&e.texSubImage2D(n.TEXTURE_2D,Ut,0,0,yt.width,yt.height,ht,Et,yt.data):e.texImage2D(n.TEXTURE_2D,Ut,Tt,yt.width,yt.height,0,ht,Et,yt.data)}else if(x.isDataArrayTexture)if(O){if(pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Mt,Tt,at.width,at.height,at.depth),dt)if(x.layerUpdates.size>0){let Ut=Tc(at.width,at.height,x.format,x.type);for(let j of x.layerUpdates){let At=at.data.subarray(j*Ut/at.data.BYTES_PER_ELEMENT,(j+1)*Ut/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,j,at.width,at.height,1,ht,Et,At)}x.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,ht,Et,at.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Tt,at.width,at.height,at.depth,0,ht,Et,at.data);else if(x.isData3DTexture)O?(pt&&e.texStorage3D(n.TEXTURE_3D,Mt,Tt,at.width,at.height,at.depth),dt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,ht,Et,at.data)):e.texImage3D(n.TEXTURE_3D,0,Tt,at.width,at.height,at.depth,0,ht,Et,at.data);else if(x.isFramebufferTexture){if(pt)if(O)e.texStorage2D(n.TEXTURE_2D,Mt,Tt,at.width,at.height);else{let Ut=at.width,j=at.height;for(let At=0;At<Mt;At++)e.texImage2D(n.TEXTURE_2D,At,Tt,Ut,j,0,ht,Et,null),Ut>>=1,j>>=1}}else if(Qt.length>0){if(O&&pt){let Ut=ut(Qt[0]);e.texStorage2D(n.TEXTURE_2D,Mt,Tt,Ut.width,Ut.height)}for(let Ut=0,j=Qt.length;Ut<j;Ut++)yt=Qt[Ut],O?dt&&e.texSubImage2D(n.TEXTURE_2D,Ut,0,0,ht,Et,yt):e.texImage2D(n.TEXTURE_2D,Ut,Tt,ht,Et,yt);x.generateMipmaps=!1}else if(O){if(pt){let Ut=ut(at);e.texStorage2D(n.TEXTURE_2D,Mt,Tt,Ut.width,Ut.height)}dt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ht,Et,at)}else e.texImage2D(n.TEXTURE_2D,0,Tt,ht,Et,at);m(x)&&f(Z),St.__version=J.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function it(A,x,k){if(x.image.length!==6)return;let Z=st(A,x),tt=x.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+k);let J=i.get(tt);if(tt.version!==J.__version||Z===!0){e.activeTexture(n.TEXTURE0+k);let St=ee.getPrimaries(ee.workingColorSpace),ft=x.colorSpace===ci?null:ee.getPrimaries(x.colorSpace),Lt=x.colorSpace===ci||St===ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let kt=x.isCompressedTexture||x.image[0].isCompressedTexture,at=x.image[0]&&x.image[0].isDataTexture,ht=[];for(let j=0;j<6;j++)!kt&&!at?ht[j]=g(x.image[j],!0,s.maxCubemapSize):ht[j]=at?x.image[j].image:x.image[j],ht[j]=Ot(x,ht[j]);let Et=ht[0],Tt=r.convert(x.format,x.colorSpace),yt=r.convert(x.type),Qt=b(x.internalFormat,Tt,yt,x.colorSpace),O=x.isVideoTexture!==!0,pt=J.__version===void 0||Z===!0,dt=tt.dataReady,Mt=w(x,Et);Y(n.TEXTURE_CUBE_MAP,x);let Ut;if(kt){O&&pt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Mt,Qt,Et.width,Et.height);for(let j=0;j<6;j++){Ut=ht[j].mipmaps;for(let At=0;At<Ut.length;At++){let Gt=Ut[At];x.format!==En?Tt!==null?O?dt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,At,0,0,Gt.width,Gt.height,Tt,Gt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,At,Qt,Gt.width,Gt.height,0,Gt.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,At,0,0,Gt.width,Gt.height,Tt,yt,Gt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,At,Qt,Gt.width,Gt.height,0,Tt,yt,Gt.data)}}}else{if(Ut=x.mipmaps,O&&pt){Ut.length>0&&Mt++;let j=ut(ht[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Mt,Qt,j.width,j.height)}for(let j=0;j<6;j++)if(at){O?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ht[j].width,ht[j].height,Tt,yt,ht[j].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Qt,ht[j].width,ht[j].height,0,Tt,yt,ht[j].data);for(let At=0;At<Ut.length;At++){let de=Ut[At].image[j].image;O?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,At+1,0,0,de.width,de.height,Tt,yt,de.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,At+1,Qt,de.width,de.height,0,Tt,yt,de.data)}}else{O?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Tt,yt,ht[j]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Qt,Tt,yt,ht[j]);for(let At=0;At<Ut.length;At++){let Gt=Ut[At];O?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,At+1,0,0,Tt,yt,Gt.image[j]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,At+1,Qt,Tt,yt,Gt.image[j])}}}m(x)&&f(n.TEXTURE_CUBE_MAP),J.__version=tt.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function ct(A,x,k,Z,tt,J){let St=r.convert(k.format,k.colorSpace),ft=r.convert(k.type),Lt=b(k.internalFormat,St,ft,k.colorSpace),kt=i.get(x),at=i.get(k);if(at.__renderTarget=x,!kt.__hasExternalTextures){let ht=Math.max(1,x.width>>J),Et=Math.max(1,x.height>>J);tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?e.texImage3D(tt,J,Lt,ht,Et,x.depth,0,St,ft,null):e.texImage2D(tt,J,Lt,ht,Et,0,St,ft,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),Ft(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,tt,at.__webglTexture,0,C(x)):(tt===n.TEXTURE_2D||tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,tt,at.__webglTexture,J),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Dt(A,x,k){if(n.bindRenderbuffer(n.RENDERBUFFER,A),x.depthBuffer){let Z=x.depthTexture,tt=Z&&Z.isDepthTexture?Z.type:null,J=v(x.stencilBuffer,tt),St=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ft(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,C(x),J,x.width,x.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,C(x),J,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,J,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,St,n.RENDERBUFFER,A)}else{let Z=x.textures;for(let tt=0;tt<Z.length;tt++){let J=Z[tt],St=r.convert(J.format,J.colorSpace),ft=r.convert(J.type),Lt=b(J.internalFormat,St,ft,J.colorSpace);Ft(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,C(x),Lt,x.width,x.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,C(x),Lt,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,Lt,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Pt(A,x,k){let Z=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let tt=i.get(x.depthTexture);if(tt.__renderTarget=x,(!tt.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),Z){if(tt.__webglInit===void 0&&(tt.__webglInit=!0,x.depthTexture.addEventListener("dispose",T)),tt.__webglTexture===void 0){tt.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,tt.__webglTexture),Y(n.TEXTURE_CUBE_MAP,x.depthTexture);let kt=r.convert(x.depthTexture.format),at=r.convert(x.depthTexture.type),ht;x.depthTexture.format===Vn?ht=n.DEPTH_COMPONENT24:x.depthTexture.format===Hi&&(ht=n.DEPTH24_STENCIL8);for(let Et=0;Et<6;Et++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,ht,x.width,x.height,0,kt,at,null)}}else F(x.depthTexture,0);let J=tt.__webglTexture,St=C(x),ft=Z?n.TEXTURE_CUBE_MAP_POSITIVE_X+k:n.TEXTURE_2D,Lt=x.depthTexture.format===Hi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(x.depthTexture.format===Vn)Ft(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Lt,ft,J,0,St):n.framebufferTexture2D(n.FRAMEBUFFER,Lt,ft,J,0);else if(x.depthTexture.format===Hi)Ft(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Lt,ft,J,0,St):n.framebufferTexture2D(n.FRAMEBUFFER,Lt,ft,J,0);else throw new Error("Unknown depthTexture format")}function Vt(A){let x=i.get(A),k=A.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==A.depthTexture){let Z=A.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Z){let tt=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Z.removeEventListener("dispose",tt)};Z.addEventListener("dispose",tt),x.__depthDisposeCallback=tt}x.__boundDepthTexture=Z}if(A.depthTexture&&!x.__autoAllocateDepthBuffer)if(k)for(let Z=0;Z<6;Z++)Pt(x.__webglFramebuffer[Z],A,Z);else{let Z=A.texture.mipmaps;Z&&Z.length>0?Pt(x.__webglFramebuffer[0],A,0):Pt(x.__webglFramebuffer,A,0)}else if(k){x.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[Z]),x.__webglDepthbuffer[Z]===void 0)x.__webglDepthbuffer[Z]=n.createRenderbuffer(),Dt(x.__webglDepthbuffer[Z],A,!1);else{let tt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=x.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,J)}}else{let Z=A.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),Dt(x.__webglDepthbuffer,A,!1);else{let tt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,J)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(A,x,k){let Z=i.get(A);x!==void 0&&ct(Z.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&Vt(A)}function Xt(A){let x=A.texture,k=i.get(A),Z=i.get(x);A.addEventListener("dispose",L);let tt=A.textures,J=A.isWebGLCubeRenderTarget===!0,St=tt.length>1;if(St||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=x.version,a.memory.textures++),J){k.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer[ft]=[];for(let Lt=0;Lt<x.mipmaps.length;Lt++)k.__webglFramebuffer[ft][Lt]=n.createFramebuffer()}else k.__webglFramebuffer[ft]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer=[];for(let ft=0;ft<x.mipmaps.length;ft++)k.__webglFramebuffer[ft]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(St)for(let ft=0,Lt=tt.length;ft<Lt;ft++){let kt=i.get(tt[ft]);kt.__webglTexture===void 0&&(kt.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&Ft(A)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ft=0;ft<tt.length;ft++){let Lt=tt[ft];k.__webglColorRenderbuffer[ft]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[ft]);let kt=r.convert(Lt.format,Lt.colorSpace),at=r.convert(Lt.type),ht=b(Lt.internalFormat,kt,at,Lt.colorSpace,A.isXRRenderTarget===!0),Et=C(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Et,ht,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,k.__webglColorRenderbuffer[ft])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),Dt(k.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(J){e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),Y(n.TEXTURE_CUBE_MAP,x);for(let ft=0;ft<6;ft++)if(x.mipmaps&&x.mipmaps.length>0)for(let Lt=0;Lt<x.mipmaps.length;Lt++)ct(k.__webglFramebuffer[ft][Lt],A,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Lt);else ct(k.__webglFramebuffer[ft],A,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(x)&&f(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let ft=0,Lt=tt.length;ft<Lt;ft++){let kt=tt[ft],at=i.get(kt),ht=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ht=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,at.__webglTexture),Y(ht,kt),ct(k.__webglFramebuffer,A,kt,n.COLOR_ATTACHMENT0+ft,ht,0),m(kt)&&f(ht)}e.unbindTexture()}else{let ft=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ft=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ft,Z.__webglTexture),Y(ft,x),x.mipmaps&&x.mipmaps.length>0)for(let Lt=0;Lt<x.mipmaps.length;Lt++)ct(k.__webglFramebuffer[Lt],A,x,n.COLOR_ATTACHMENT0,ft,Lt);else ct(k.__webglFramebuffer,A,x,n.COLOR_ATTACHMENT0,ft,0);m(x)&&f(ft),e.unbindTexture()}A.depthBuffer&&Vt(A)}function et(A){let x=A.textures;for(let k=0,Z=x.length;k<Z;k++){let tt=x[k];if(m(tt)){let J=y(A),St=i.get(tt).__webglTexture;e.bindTexture(J,St),f(J),e.unbindTexture()}}}let ot=[],nt=[];function mt(A){if(A.samples>0){if(Ft(A)===!1){let x=A.textures,k=A.width,Z=A.height,tt=n.COLOR_BUFFER_BIT,J=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,St=i.get(A),ft=x.length>1;if(ft)for(let kt=0;kt<x.length;kt++)e.bindFramebuffer(n.FRAMEBUFFER,St.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+kt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,St.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+kt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer);let Lt=A.texture.mipmaps;Lt&&Lt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let kt=0;kt<x.length;kt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(tt|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(tt|=n.STENCIL_BUFFER_BIT)),ft){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,St.__webglColorRenderbuffer[kt]);let at=i.get(x[kt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,at,0)}n.blitFramebuffer(0,0,k,Z,0,0,k,Z,tt,n.NEAREST),U===!0&&(ot.length=0,nt.length=0,ot.push(n.COLOR_ATTACHMENT0+kt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(ot.push(J),nt.push(J),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,nt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ot))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ft)for(let kt=0;kt<x.length;kt++){e.bindFramebuffer(n.FRAMEBUFFER,St.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+kt,n.RENDERBUFFER,St.__webglColorRenderbuffer[kt]);let at=i.get(x[kt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,St.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+kt,n.TEXTURE_2D,at,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&U){let x=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function C(A){return Math.min(s.maxSamples,A.samples)}function Ft(A){let x=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function vt(A){let x=a.render.frame;c.get(A)!==x&&(c.set(A,x),A.update())}function Ot(A,x){let k=A.colorSpace,Z=A.format,tt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==is&&k!==ci&&(ee.getTransfer(k)===se?(Z!==En||tt!==sn)&&Ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):zt("WebGLTextures: Unsupported texture color space:",k)),x}function ut(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=P,this.resetTextureUnits=I,this.setTexture2D=F,this.setTexture2DArray=N,this.setTexture3D=B,this.setTextureCube=X,this.rebindTextures=oe,this.setupRenderTarget=Xt,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=Vt,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=Ft,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function nv(n,t){function e(i,s=ci){let r,a=ee.getTransfer(s);if(i===sn)return n.UNSIGNED_BYTE;if(i===tU)return n.UNSIGNED_SHORT_4_4_4_4;if(i===eU)return n.UNSIGNED_SHORT_5_5_5_1;if(i===pc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===mc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===uc)return n.BYTE;if(i===fc)return n.SHORT;if(i===er)return n.UNSIGNED_SHORT;if(i===Qo)return n.INT;if(i===Nn)return n.UNSIGNED_INT;if(i===Sn)return n.FLOAT;if(i===Yn)return n.HALF_FLOAT;if(i===gc)return n.ALPHA;if(i===xc)return n.RGB;if(i===En)return n.RGBA;if(i===Vn)return n.DEPTH_COMPONENT;if(i===Hi)return n.DEPTH_STENCIL;if(i===nU)return n.RED;if(i===iU)return n.RED_INTEGER;if(i===ls)return n.RG;if(i===sU)return n.RG_INTEGER;if(i===rU)return n.RGBA_INTEGER;if(i===fa||i===pa||i===ma||i===ga)if(a===se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===fa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===fa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===aU||i===oU||i===UU||i===lU)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===aU)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===oU)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===UU)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===lU)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===cU||i===hU||i===dU||i===uU||i===fU||i===pU||i===mU)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===cU||i===hU)return a===se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===dU)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===uU)return r.COMPRESSED_R11_EAC;if(i===fU)return r.COMPRESSED_SIGNED_R11_EAC;if(i===pU)return r.COMPRESSED_RG11_EAC;if(i===mU)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===gU||i===xU||i===_U||i===vU||i===yU||i===bU||i===MU||i===SU||i===EU||i===AU||i===TU||i===wU||i===CU||i===RU)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===gU)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xU)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_U)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===vU)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===yU)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===bU)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===MU)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===SU)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===EU)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===AU)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===TU)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wU)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===CU)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===RU)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===PU||i===LU||i===IU)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===PU)return a===se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===LU)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===IU)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===DU||i===FU||i===NU||i===BU)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===DU)return r.COMPRESSED_RED_RGTC1_EXT;if(i===FU)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===NU)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===BU)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===nr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var iv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,zc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new $r(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new fn({vertexShader:iv,fragmentShader:sv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ke(new Dn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vc=class extends Gn{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",U=1,l=null,c=null,d=null,h=null,u=null,p=null,g=typeof XRWebGLBinding<"u",m=new zc,f={},y=e.getContextAttributes(),b=null,v=null,w=[],T=[],L=new lt,_=null,S=new We;S.viewport=new ge;let H=new We;H.viewport=new ge;let E=[S,H],I=new Zo,P=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let it=w[$];return it===void 0&&(it=new Ws,w[$]=it),it.getTargetRaySpace()},this.getControllerGrip=function($){let it=w[$];return it===void 0&&(it=new Ws,w[$]=it),it.getGripSpace()},this.getHand=function($){let it=w[$];return it===void 0&&(it=new Ws,w[$]=it),it.getHandSpace()};function F($){let it=T.indexOf($.inputSource);if(it===-1)return;let ct=w[it];ct!==void 0&&(ct.update($.inputSource,$.frame,l||a),ct.dispatchEvent({type:$.type,data:$.inputSource}))}function N(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",B);for(let $=0;$<w.length;$++){let it=T[$];it!==null&&(T[$]=null,w[$].disconnect(it))}P=null,R=null,m.reset();for(let $ in f)delete f[$];t.setRenderTarget(b),u=null,h=null,d=null,s=null,v=null,Jt.stop(),i.isPresenting=!1,t.setPixelRatio(_),t.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&Ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&Ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",N),s.addEventListener("inputsourceschange",B),y.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(L),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ct=null,Dt=null,Pt=null;y.depth&&(Pt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=y.stencil?Hi:Vn,Dt=y.stencil?nr:Nn);let Vt={colorFormat:e.RGBA8,depthFormat:Pt,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Vt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),v=new hn(h.textureWidth,h.textureHeight,{format:En,type:sn,depthTexture:new Ri(h.textureWidth,h.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let ct={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new hn(u.framebufferWidth,u.framebufferHeight,{format:En,type:sn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(U),l=null,a=await s.requestReferenceSpace(o),Jt.setContext(s),Jt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function B($){for(let it=0;it<$.removed.length;it++){let ct=$.removed[it],Dt=T.indexOf(ct);Dt>=0&&(T[Dt]=null,w[Dt].disconnect(ct))}for(let it=0;it<$.added.length;it++){let ct=$.added[it],Dt=T.indexOf(ct);if(Dt===-1){for(let Vt=0;Vt<w.length;Vt++)if(Vt>=T.length){T.push(ct),Dt=Vt;break}else if(T[Vt]===null){T[Vt]=ct,Dt=Vt;break}if(Dt===-1)break}let Pt=w[Dt];Pt&&Pt.connect(ct)}}let X=new D,V=new D;function Q($,it,ct){X.setFromMatrixPosition(it.matrixWorld),V.setFromMatrixPosition(ct.matrixWorld);let Dt=X.distanceTo(V),Pt=it.projectionMatrix.elements,Vt=ct.projectionMatrix.elements,oe=Pt[14]/(Pt[10]-1),Xt=Pt[14]/(Pt[10]+1),et=(Pt[9]+1)/Pt[5],ot=(Pt[9]-1)/Pt[5],nt=(Pt[8]-1)/Pt[0],mt=(Vt[8]+1)/Vt[0],C=oe*nt,Ft=oe*mt,vt=Dt/(-nt+mt),Ot=vt*-nt;if(it.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Ot),$.translateZ(vt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Pt[10]===-1)$.projectionMatrix.copy(it.projectionMatrix),$.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{let ut=oe+vt,A=Xt+vt,x=C-Ot,k=Ft+(Dt-Ot),Z=et*Xt/A*ut,tt=ot*Xt/A*ut;$.projectionMatrix.makePerspective(x,k,Z,tt,ut,A),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function K($,it){it===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(it.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let it=$.near,ct=$.far;m.texture!==null&&(m.depthNear>0&&(it=m.depthNear),m.depthFar>0&&(ct=m.depthFar)),I.near=H.near=S.near=it,I.far=H.far=S.far=ct,(P!==I.near||R!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),P=I.near,R=I.far),I.layers.mask=$.layers.mask|6,S.layers.mask=I.layers.mask&-5,H.layers.mask=I.layers.mask&-3;let Dt=$.parent,Pt=I.cameras;K(I,Dt);for(let Vt=0;Vt<Pt.length;Vt++)K(Pt[Vt],Dt);Pt.length===2?Q(I,S,H):I.projectionMatrix.copy(S.projectionMatrix),Y($,I,Dt)};function Y($,it,ct){ct===null?$.matrix.copy(it.matrixWorld):($.matrix.copy(ct.matrixWorld),$.matrix.invert(),$.matrix.multiply(it.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(it.projectionMatrix),$.projectionMatrixInverse.copy(it.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Gs*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&u===null))return U},this.setFoveation=function($){U=$,h!==null&&(h.fixedFoveation=$),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function($){return f[$]};let st=null;function Bt($,it){if(c=it.getViewerPose(l||a),p=it,c!==null){let ct=c.views;u!==null&&(t.setRenderTargetFramebuffer(v,u.framebuffer),t.setRenderTarget(v));let Dt=!1;ct.length!==I.cameras.length&&(I.cameras.length=0,Dt=!0);for(let Xt=0;Xt<ct.length;Xt++){let et=ct[Xt],ot=null;if(u!==null)ot=u.getViewport(et);else{let mt=d.getViewSubImage(h,et);ot=mt.viewport,Xt===0&&(t.setRenderTargetTextures(v,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(v))}let nt=E[Xt];nt===void 0&&(nt=new We,nt.layers.enable(Xt),nt.viewport=new ge,E[Xt]=nt),nt.matrix.fromArray(et.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(et.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(ot.x,ot.y,ot.width,ot.height),Xt===0&&(I.matrix.copy(nt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Dt===!0&&I.cameras.push(nt)}let Pt=s.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){d=i.getBinding();let Xt=d.getDepthInformation(ct[0]);Xt&&Xt.isValid&&Xt.texture&&m.init(Xt,s.renderState)}if(Pt&&Pt.includes("camera-access")&&g){t.state.unbindTexture(),d=i.getBinding();for(let Xt=0;Xt<ct.length;Xt++){let et=ct[Xt].camera;if(et){let ot=f[et];ot||(ot=new $r,f[et]=ot);let nt=d.getCameraImage(et);ot.sourceTexture=nt}}}}for(let ct=0;ct<w.length;ct++){let Dt=T[ct],Pt=w[ct];Dt!==null&&Pt!==void 0&&Pt.update(Dt,it,l||a)}st&&st($,it),it.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:it}),p=null}let Jt=new Cu;Jt.setAnimationLoop(Bt),this.setAnimationLoop=function($){st=$},this.dispose=function(){}}},us=new dn,rv=new fe;function av(n,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Sc(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,y,b,v){f.isMeshBasicMaterial?r(m,f):f.isMeshLambertMaterial?(r(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),c(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(m,f),h(m,f),f.isMeshPhysicalMaterial&&u(m,f,v)):f.isMeshMatcapMaterial?(r(m,f),p(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),g(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?U(m,f,y,b):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Ae&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Ae&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let y=t.get(f),b=y.envMap,v=y.envMapRotation;b&&(m.envMap.value=b,us.copy(v),us.x*=-1,us.y*=-1,us.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(us.y*=-1,us.z*=-1),m.envMapRotation.value.setFromMatrix4(rv.makeRotationFromEuler(us)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function U(m,f,y,b){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=b*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function h(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function u(m,f,y){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ae&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,f){f.matcap&&(m.matcap.value=f.matcap)}function g(m,f){let y=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ov(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function U(y,b){let v=b.program;i.uniformBlockBinding(y,v)}function l(y,b){let v=s[y.id];v===void 0&&(p(y),v=c(y),s[y.id]=v,y.addEventListener("dispose",m));let w=b.program;i.updateUBOMapping(y,w);let T=t.render.frame;r[y.id]!==T&&(h(y),r[y.id]=T)}function c(y){let b=d();y.__bindingPointIndex=b;let v=n.createBuffer(),w=y.__size,T=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,w,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,v),v}function d(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return zt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){let b=s[y.id],v=y.uniforms,w=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let T=0,L=v.length;T<L;T++){let _=Array.isArray(v[T])?v[T]:[v[T]];for(let S=0,H=_.length;S<H;S++){let E=_[S];if(u(E,T,S,w)===!0){let I=E.__offset,P=Array.isArray(E.value)?E.value:[E.value],R=0;for(let F=0;F<P.length;F++){let N=P[F],B=g(N);typeof N=="number"||typeof N=="boolean"?(E.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,I+R,E.__data)):N.isMatrix3?(E.__data[0]=N.elements[0],E.__data[1]=N.elements[1],E.__data[2]=N.elements[2],E.__data[3]=0,E.__data[4]=N.elements[3],E.__data[5]=N.elements[4],E.__data[6]=N.elements[5],E.__data[7]=0,E.__data[8]=N.elements[6],E.__data[9]=N.elements[7],E.__data[10]=N.elements[8],E.__data[11]=0):(N.toArray(E.__data,R),R+=B.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,E.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,b,v,w){let T=y.value,L=b+"_"+v;if(w[L]===void 0)return typeof T=="number"||typeof T=="boolean"?w[L]=T:w[L]=T.clone(),!0;{let _=w[L];if(typeof T=="number"||typeof T=="boolean"){if(_!==T)return w[L]=T,!0}else if(_.equals(T)===!1)return _.copy(T),!0}return!1}function p(y){let b=y.uniforms,v=0,w=16;for(let L=0,_=b.length;L<_;L++){let S=Array.isArray(b[L])?b[L]:[b[L]];for(let H=0,E=S.length;H<E;H++){let I=S[H],P=Array.isArray(I.value)?I.value:[I.value];for(let R=0,F=P.length;R<F;R++){let N=P[R],B=g(N),X=v%w,V=X%B.boundary,Q=X+V;v+=V,Q!==0&&w-Q<B.storage&&(v+=w-Q),I.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=v,v+=B.storage}}}let T=v%w;return T>0&&(v+=w-T),y.__size=v,y.__cache={},this}function g(y){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?Ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ht("WebGLRenderer: Unsupported uniform value type.",y),b}function m(y){let b=y.target;b.removeEventListener("dispose",m);let v=a.indexOf(b.__bindingPointIndex);a.splice(v,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function f(){for(let y in s)n.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:U,update:l,dispose:f}}var Uv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qn=null;function lv(){return qn===null&&(qn=new Vr(Uv,16,16,ls,Yn),qn.name="DFG_LUT",qn.minFilter=Oe,qn.magFilter=Oe,qn.wrapS=zn,qn.wrapT=zn,qn.generateMipmaps=!1,qn.needsUpdate=!0),qn}var GU=class{constructor(t={}){let{canvas:e=Jd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:U=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:u=sn}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let g=u,m=new Set([rU,sU,iU]),f=new Set([sn,Nn,er,nr,tU,eU]),y=new Uint32Array(4),b=new Int32Array(4),v=null,w=null,T=[],L=[],_=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,H=!1;this._outputColorSpace=Te;let E=0,I=0,P=null,R=-1,F=null,N=new ge,B=new ge,X=null,V=new Wt(0),Q=0,K=e.width,Y=e.height,st=1,Bt=null,Jt=null,$=new ge(0,0,K,Y),it=new ge(0,0,K,Y),ct=!1,Dt=new qs,Pt=!1,Vt=!1,oe=new fe,Xt=new D,et=new ge,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function mt(){return P===null?st:1}let C=i;function Ft(M,z){return e.getContext(M,z)}try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:U,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"183"}`),e.addEventListener("webglcontextlost",At,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",de,!1),C===null){let z="webgl2";if(C=Ft(z,M),C===null)throw Ft(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw zt("WebGLRenderer: "+M.message),M}let vt,Ot,ut,A,x,k,Z,tt,J,St,ft,Lt,kt,at,ht,Et,Tt,yt,Qt,O,pt,dt,Mt;function Ut(){vt=new gx(C),vt.init(),pt=new nv(C,vt),Ot=new lx(C,vt,t,pt),ut=new tv(C,vt),Ot.reversedDepthBuffer&&h&&ut.buffers.depth.setReversed(!0),A=new vx(C),x=new H_,k=new ev(C,vt,ut,x,Ot,pt,A),Z=new mx(S),tt=new Em(C),dt=new ox(C,tt),J=new xx(C,tt,A,dt),St=new bx(C,J,tt,dt,A),yt=new yx(C,Ot,k),ht=new cx(x),ft=new k_(S,Z,vt,Ot,dt,ht),Lt=new av(S,x),kt=new V_,at=new q_(vt),Tt=new ax(S,Z,ut,St,p,U),Et=new Q_(S,St,Ot),Mt=new ov(C,A,Ot,ut),Qt=new Ux(C,vt,A),O=new _x(C,vt,A),A.programs=ft.programs,S.capabilities=Ot,S.extensions=vt,S.properties=x,S.renderLists=kt,S.shadowMap=Et,S.state=ut,S.info=A}Ut(),g!==sn&&(_=new Sx(g,e.width,e.height,s,r));let j=new Vc(S,C);this.xr=j,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let M=vt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=vt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return st},this.setPixelRatio=function(M){M!==void 0&&(st=M,this.setSize(K,Y,!1))},this.getSize=function(M){return M.set(K,Y)},this.setSize=function(M,z,q=!0){if(j.isPresenting){Ht("WebGLRenderer: Can't change size while VR device is presenting.");return}K=M,Y=z,e.width=Math.floor(M*st),e.height=Math.floor(z*st),q===!0&&(e.style.width=M+"px",e.style.height=z+"px"),_!==null&&_.setSize(e.width,e.height),this.setViewport(0,0,M,z)},this.getDrawingBufferSize=function(M){return M.set(K*st,Y*st).floor()},this.setDrawingBufferSize=function(M,z,q){K=M,Y=z,st=q,e.width=Math.floor(M*q),e.height=Math.floor(z*q),this.setViewport(0,0,M,z)},this.setEffects=function(M){if(g===sn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let z=0;z<M.length;z++)if(M[z].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}_.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(N)},this.getViewport=function(M){return M.copy($)},this.setViewport=function(M,z,q,W){M.isVector4?$.set(M.x,M.y,M.z,M.w):$.set(M,z,q,W),ut.viewport(N.copy($).multiplyScalar(st).round())},this.getScissor=function(M){return M.copy(it)},this.setScissor=function(M,z,q,W){M.isVector4?it.set(M.x,M.y,M.z,M.w):it.set(M,z,q,W),ut.scissor(B.copy(it).multiplyScalar(st).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(M){ut.setScissorTest(ct=M)},this.setOpaqueSort=function(M){Bt=M},this.setTransparentSort=function(M){Jt=M},this.getClearColor=function(M){return M.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(M=!0,z=!0,q=!0){let W=0;if(M){let G=!1;if(P!==null){let xt=P.texture.format;G=m.has(xt)}if(G){let xt=P.texture.type,bt=f.has(xt),_t=Tt.getClearColor(),wt=Tt.getClearAlpha(),Rt=_t.r,$t=_t.g,te=_t.b;bt?(y[0]=Rt,y[1]=$t,y[2]=te,y[3]=wt,C.clearBufferuiv(C.COLOR,0,y)):(b[0]=Rt,b[1]=$t,b[2]=te,b[3]=wt,C.clearBufferiv(C.COLOR,0,b))}else W|=C.COLOR_BUFFER_BIT}z&&(W|=C.DEPTH_BUFFER_BIT),q&&(W|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&C.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",At,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",de,!1),Tt.dispose(),kt.dispose(),at.dispose(),x.dispose(),Z.dispose(),St.dispose(),dt.dispose(),Mt.dispose(),ft.dispose(),j.dispose(),j.removeEventListener("sessionstart",mh),j.removeEventListener("sessionend",gh),$i.stop()};function At(M){M.preventDefault(),yc("WebGLRenderer: Context Lost."),H=!0}function Gt(){yc("WebGLRenderer: Context Restored."),H=!1;let M=A.autoReset,z=Et.enabled,q=Et.autoUpdate,W=Et.needsUpdate,G=Et.type;Ut(),A.autoReset=M,Et.enabled=z,Et.autoUpdate=q,Et.needsUpdate=W,Et.type=G}function de(M){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ae(M){let z=M.target;z.removeEventListener("dispose",ae),Kn(z)}function Kn(M){Qn(M),x.remove(M)}function Qn(M){let z=x.get(M).programs;z!==void 0&&(z.forEach(function(q){ft.releaseProgram(q)}),M.isShaderMaterial&&ft.releaseShaderCache(M))}this.renderBufferDirect=function(M,z,q,W,G,xt){z===null&&(z=ot);let bt=G.isMesh&&G.matrixWorld.determinant()<0,_t=wf(M,z,q,W,G);ut.setMaterial(W,bt);let wt=q.index,Rt=1;if(W.wireframe===!0){if(wt=J.getWireframeAttribute(q),wt===void 0)return;Rt=2}let $t=q.drawRange,te=q.attributes.position,It=$t.start*Rt,Ue=($t.start+$t.count)*Rt;xt!==null&&(It=Math.max(It,xt.start*Rt),Ue=Math.min(Ue,(xt.start+xt.count)*Rt)),wt!==null?(It=Math.max(It,0),Ue=Math.min(Ue,wt.count)):te!=null&&(It=Math.max(It,0),Ue=Math.min(Ue,te.count));let Me=Ue-It;if(Me<0||Me===1/0)return;dt.setup(G,W,_t,q,wt);let ye,le=Qt;if(wt!==null&&(ye=tt.get(wt),le=O,le.setIndex(ye)),G.isMesh)W.wireframe===!0?(ut.setLineWidth(W.wireframeLinewidth*mt()),le.setMode(C.LINES)):le.setMode(C.TRIANGLES);else if(G.isLine){let He=W.linewidth;He===void 0&&(He=1),ut.setLineWidth(He*mt()),G.isLineSegments?le.setMode(C.LINES):G.isLineLoop?le.setMode(C.LINE_LOOP):le.setMode(C.LINE_STRIP)}else G.isPoints?le.setMode(C.POINTS):G.isSprite&&le.setMode(C.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Br("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),le.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(vt.get("WEBGL_multi_draw"))le.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let He=G._multiDrawStarts,Ct=G._multiDrawCounts,an=G._multiDrawCount,ne=wt?tt.get(wt).bytesPerElement:1,wn=x.get(W).currentProgram.getUniforms();for(let Bn=0;Bn<an;Bn++)wn.setValue(C,"_gl_DrawID",Bn),le.render(He[Bn]/ne,Ct[Bn])}else if(G.isInstancedMesh)le.renderInstances(It,Me,G.count);else if(q.isInstancedBufferGeometry){let He=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ct=Math.min(q.instanceCount,He);le.renderInstances(It,Me,Ct)}else le.render(It,Me)};function ph(M,z,q){M.transparent===!0&&M.side===nn&&M.forceSinglePass===!1?(M.side=Ae,M.needsUpdate=!0,La(M,z,q),M.side=Ui,M.needsUpdate=!0,La(M,z,q),M.side=nn):La(M,z,q)}this.compile=function(M,z,q=null){q===null&&(q=M),w=at.get(q),w.init(z),L.push(w),q.traverseVisible(function(G){G.isLight&&G.layers.test(z.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),M!==q&&M.traverseVisible(function(G){G.isLight&&G.layers.test(z.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),w.setupLights();let W=new Set;return M.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let xt=G.material;if(xt)if(Array.isArray(xt))for(let bt=0;bt<xt.length;bt++){let _t=xt[bt];ph(_t,q,G),W.add(_t)}else ph(xt,q,G),W.add(xt)}),w=L.pop(),W},this.compileAsync=function(M,z,q=null){let W=this.compile(M,z,q);return new Promise(G=>{function xt(){if(W.forEach(function(bt){x.get(bt).currentProgram.isReady()&&W.delete(bt)}),W.size===0){G(M);return}setTimeout(xt,10)}vt.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let al=null;function Tf(M){al&&al(M)}function mh(){$i.stop()}function gh(){$i.start()}let $i=new Cu;$i.setAnimationLoop(Tf),typeof self<"u"&&$i.setContext(self),this.setAnimationLoop=function(M){al=M,j.setAnimationLoop(M),M===null?$i.stop():$i.start()},j.addEventListener("sessionstart",mh),j.addEventListener("sessionend",gh),this.render=function(M,z){if(z!==void 0&&z.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;let q=j.enabled===!0&&j.isPresenting===!0,W=_!==null&&(P===null||q)&&_.begin(S,P);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(_===null||_.isCompositing()===!1)&&(j.cameraAutoUpdate===!0&&j.updateCamera(z),z=j.getCamera()),M.isScene===!0&&M.onBeforeRender(S,M,z,P),w=at.get(M,L.length),w.init(z),L.push(w),oe.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Dt.setFromProjectionMatrix(oe,In,z.reversedDepth),Vt=this.localClippingEnabled,Pt=ht.init(this.clippingPlanes,Vt),v=kt.get(M,T.length),v.init(),T.push(v),j.enabled===!0&&j.isPresenting===!0){let bt=S.xr.getDepthSensingMesh();bt!==null&&ol(bt,z,-1/0,S.sortObjects)}ol(M,z,0,S.sortObjects),v.finish(),S.sortObjects===!0&&v.sort(Bt,Jt),nt=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,nt&&Tt.addToRenderList(v,M),this.info.render.frame++,Pt===!0&&ht.beginShadows();let G=w.state.shadowsArray;if(Et.render(G,M,z),Pt===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset(),(W&&_.hasRenderPass())===!1){let bt=v.opaque,_t=v.transmissive;if(w.setupLights(),z.isArrayCamera){let wt=z.cameras;if(_t.length>0)for(let Rt=0,$t=wt.length;Rt<$t;Rt++){let te=wt[Rt];_h(bt,_t,M,te)}nt&&Tt.render(M);for(let Rt=0,$t=wt.length;Rt<$t;Rt++){let te=wt[Rt];xh(v,M,te,te.viewport)}}else _t.length>0&&_h(bt,_t,M,z),nt&&Tt.render(M),xh(v,M,z)}P!==null&&I===0&&(k.updateMultisampleRenderTarget(P),k.updateRenderTargetMipmap(P)),W&&_.end(S),M.isScene===!0&&M.onAfterRender(S,M,z),dt.resetDefaultState(),R=-1,F=null,L.pop(),L.length>0?(w=L[L.length-1],Pt===!0&&ht.setGlobalState(S.clippingPlanes,w.state.camera)):w=null,T.pop(),T.length>0?v=T[T.length-1]:v=null};function ol(M,z,q,W){if(M.visible===!1)return;if(M.layers.test(z.layers)){if(M.isGroup)q=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(z);else if(M.isLight)w.pushLight(M),M.castShadow&&w.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||Dt.intersectsSprite(M)){W&&et.setFromMatrixPosition(M.matrixWorld).applyMatrix4(oe);let bt=St.update(M),_t=M.material;_t.visible&&v.push(M,bt,_t,q,et.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||Dt.intersectsObject(M))){let bt=St.update(M),_t=M.material;if(W&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),et.copy(M.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),et.copy(bt.boundingSphere.center)),et.applyMatrix4(M.matrixWorld).applyMatrix4(oe)),Array.isArray(_t)){let wt=bt.groups;for(let Rt=0,$t=wt.length;Rt<$t;Rt++){let te=wt[Rt],It=_t[te.materialIndex];It&&It.visible&&v.push(M,bt,It,q,et.z,te)}}else _t.visible&&v.push(M,bt,_t,q,et.z,null)}}let xt=M.children;for(let bt=0,_t=xt.length;bt<_t;bt++)ol(xt[bt],z,q,W)}function xh(M,z,q,W){let{opaque:G,transmissive:xt,transparent:bt}=M;w.setupLightsView(q),Pt===!0&&ht.setGlobalState(S.clippingPlanes,q),W&&ut.viewport(N.copy(W)),G.length>0&&Pa(G,z,q),xt.length>0&&Pa(xt,z,q),bt.length>0&&Pa(bt,z,q),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function _h(M,z,q,W){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[W.id]===void 0){let It=vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[W.id]=new hn(1,1,{generateMipmaps:!0,type:It?Yn:sn,minFilter:ki,samples:Math.max(4,Ot.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace})}let xt=w.state.transmissionRenderTarget[W.id],bt=W.viewport||N;xt.setSize(bt.z*S.transmissionResolutionScale,bt.w*S.transmissionResolutionScale);let _t=S.getRenderTarget(),wt=S.getActiveCubeFace(),Rt=S.getActiveMipmapLevel();S.setRenderTarget(xt),S.getClearColor(V),Q=S.getClearAlpha(),Q<1&&S.setClearColor(16777215,.5),S.clear(),nt&&Tt.render(q);let $t=S.toneMapping;S.toneMapping=Fn;let te=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),w.setupLightsView(W),Pt===!0&&ht.setGlobalState(S.clippingPlanes,W),Pa(M,q,W),k.updateMultisampleRenderTarget(xt),k.updateRenderTargetMipmap(xt),vt.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let Ue=0,Me=z.length;Ue<Me;Ue++){let ye=z[Ue],{object:le,geometry:He,material:Ct,group:an}=ye;if(Ct.side===nn&&le.layers.test(W.layers)){let ne=Ct.side;Ct.side=Ae,Ct.needsUpdate=!0,vh(le,q,W,He,Ct,an),Ct.side=ne,Ct.needsUpdate=!0,It=!0}}It===!0&&(k.updateMultisampleRenderTarget(xt),k.updateRenderTargetMipmap(xt))}S.setRenderTarget(_t,wt,Rt),S.setClearColor(V,Q),te!==void 0&&(W.viewport=te),S.toneMapping=$t}function Pa(M,z,q){let W=z.isScene===!0?z.overrideMaterial:null;for(let G=0,xt=M.length;G<xt;G++){let bt=M[G],{object:_t,geometry:wt,group:Rt}=bt,$t=bt.material;$t.allowOverride===!0&&W!==null&&($t=W),_t.layers.test(q.layers)&&vh(_t,z,q,wt,$t,Rt)}}function vh(M,z,q,W,G,xt){M.onBeforeRender(S,z,q,W,G,xt),M.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),G.onBeforeRender(S,z,q,W,M,xt),G.transparent===!0&&G.side===nn&&G.forceSinglePass===!1?(G.side=Ae,G.needsUpdate=!0,S.renderBufferDirect(q,z,W,G,M,xt),G.side=Ui,G.needsUpdate=!0,S.renderBufferDirect(q,z,W,G,M,xt),G.side=nn):S.renderBufferDirect(q,z,W,G,M,xt),M.onAfterRender(S,z,q,W,G,xt)}function La(M,z,q){z.isScene!==!0&&(z=ot);let W=x.get(M),G=w.state.lights,xt=w.state.shadowsArray,bt=G.state.version,_t=ft.getParameters(M,G.state,xt,z,q),wt=ft.getProgramCacheKey(_t),Rt=W.programs;W.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?z.environment:null,W.fog=z.fog;let $t=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;W.envMap=Z.get(M.envMap||W.environment,$t),W.envMapRotation=W.environment!==null&&M.envMap===null?z.environmentRotation:M.envMapRotation,Rt===void 0&&(M.addEventListener("dispose",ae),Rt=new Map,W.programs=Rt);let te=Rt.get(wt);if(te!==void 0){if(W.currentProgram===te&&W.lightsStateVersion===bt)return bh(M,_t),te}else _t.uniforms=ft.getUniforms(M),M.onBeforeCompile(_t,S),te=ft.acquireProgram(_t,wt),Rt.set(wt,te),W.uniforms=_t.uniforms;let It=W.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(It.clippingPlanes=ht.uniform),bh(M,_t),W.needsLights=Rf(M),W.lightsStateVersion=bt,W.needsLights&&(It.ambientLightColor.value=G.state.ambient,It.lightProbe.value=G.state.probe,It.directionalLights.value=G.state.directional,It.directionalLightShadows.value=G.state.directionalShadow,It.spotLights.value=G.state.spot,It.spotLightShadows.value=G.state.spotShadow,It.rectAreaLights.value=G.state.rectArea,It.ltc_1.value=G.state.rectAreaLTC1,It.ltc_2.value=G.state.rectAreaLTC2,It.pointLights.value=G.state.point,It.pointLightShadows.value=G.state.pointShadow,It.hemisphereLights.value=G.state.hemi,It.directionalShadowMatrix.value=G.state.directionalShadowMatrix,It.spotLightMatrix.value=G.state.spotLightMatrix,It.spotLightMap.value=G.state.spotLightMap,It.pointShadowMatrix.value=G.state.pointShadowMatrix),W.currentProgram=te,W.uniformsList=null,te}function yh(M){if(M.uniformsList===null){let z=M.currentProgram.getUniforms();M.uniformsList=sr.seqWithValue(z.seq,M.uniforms)}return M.uniformsList}function bh(M,z){let q=x.get(M);q.outputColorSpace=z.outputColorSpace,q.batching=z.batching,q.batchingColor=z.batchingColor,q.instancing=z.instancing,q.instancingColor=z.instancingColor,q.instancingMorph=z.instancingMorph,q.skinning=z.skinning,q.morphTargets=z.morphTargets,q.morphNormals=z.morphNormals,q.morphColors=z.morphColors,q.morphTargetsCount=z.morphTargetsCount,q.numClippingPlanes=z.numClippingPlanes,q.numIntersection=z.numClipIntersection,q.vertexAlphas=z.vertexAlphas,q.vertexTangents=z.vertexTangents,q.toneMapping=z.toneMapping}function wf(M,z,q,W,G){z.isScene!==!0&&(z=ot),k.resetTextureUnits();let xt=z.fog,bt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?z.environment:null,_t=P===null?S.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:is,wt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Rt=Z.get(W.envMap||bt,wt),$t=W.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,te=!!q.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),It=!!q.morphAttributes.position,Ue=!!q.morphAttributes.normal,Me=!!q.morphAttributes.color,ye=Fn;W.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(ye=S.toneMapping);let le=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,He=le!==void 0?le.length:0,Ct=x.get(W),an=w.state.lights;if(Pt===!0&&(Vt===!0||M!==F)){let Le=M===F&&W.id===R;ht.setState(W,M,Le)}let ne=!1;W.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==an.state.version||Ct.outputColorSpace!==_t||G.isBatchedMesh&&Ct.batching===!1||!G.isBatchedMesh&&Ct.batching===!0||G.isBatchedMesh&&Ct.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Ct.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Ct.instancing===!1||!G.isInstancedMesh&&Ct.instancing===!0||G.isSkinnedMesh&&Ct.skinning===!1||!G.isSkinnedMesh&&Ct.skinning===!0||G.isInstancedMesh&&Ct.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ct.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ct.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ct.instancingMorph===!1&&G.morphTexture!==null||Ct.envMap!==Rt||W.fog===!0&&Ct.fog!==xt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==ht.numPlanes||Ct.numIntersection!==ht.numIntersection)||Ct.vertexAlphas!==$t||Ct.vertexTangents!==te||Ct.morphTargets!==It||Ct.morphNormals!==Ue||Ct.morphColors!==Me||Ct.toneMapping!==ye||Ct.morphTargetsCount!==He)&&(ne=!0):(ne=!0,Ct.__version=W.version);let wn=Ct.currentProgram;ne===!0&&(wn=La(W,z,G));let Bn=!1,Yi=!1,ys=!1,he=wn.getUniforms(),Be=Ct.uniforms;if(ut.useProgram(wn.program)&&(Bn=!0,Yi=!0,ys=!0),W.id!==R&&(R=W.id,Yi=!0),Bn||F!==M){ut.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),he.setValue(C,"projectionMatrix",M.projectionMatrix),he.setValue(C,"viewMatrix",M.matrixWorldInverse);let pi=he.map.cameraPosition;pi!==void 0&&pi.setValue(C,Xt.setFromMatrixPosition(M.matrixWorld)),Ot.logarithmicDepthBuffer&&he.setValue(C,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&he.setValue(C,"isOrthographic",M.isOrthographicCamera===!0),F!==M&&(F=M,Yi=!0,ys=!0)}if(Ct.needsLights&&(an.state.directionalShadowMap.length>0&&he.setValue(C,"directionalShadowMap",an.state.directionalShadowMap,k),an.state.spotShadowMap.length>0&&he.setValue(C,"spotShadowMap",an.state.spotShadowMap,k),an.state.pointShadowMap.length>0&&he.setValue(C,"pointShadowMap",an.state.pointShadowMap,k)),G.isSkinnedMesh){he.setOptional(C,G,"bindMatrix"),he.setOptional(C,G,"bindMatrixInverse");let Le=G.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),he.setValue(C,"boneTexture",Le.boneTexture,k))}G.isBatchedMesh&&(he.setOptional(C,G,"batchingTexture"),he.setValue(C,"batchingTexture",G._matricesTexture,k),he.setOptional(C,G,"batchingIdTexture"),he.setValue(C,"batchingIdTexture",G._indirectTexture,k),he.setOptional(C,G,"batchingColorTexture"),G._colorsTexture!==null&&he.setValue(C,"batchingColorTexture",G._colorsTexture,k));let fi=q.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&yt.update(G,q,wn),(Yi||Ct.receiveShadow!==G.receiveShadow)&&(Ct.receiveShadow=G.receiveShadow,he.setValue(C,"receiveShadow",G.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&z.environment!==null&&(Be.envMapIntensity.value=z.environmentIntensity),Be.dfgLUT!==void 0&&(Be.dfgLUT.value=lv()),Yi&&(he.setValue(C,"toneMappingExposure",S.toneMappingExposure),Ct.needsLights&&Cf(Be,ys),xt&&W.fog===!0&&Lt.refreshFogUniforms(Be,xt),Lt.refreshMaterialUniforms(Be,W,st,Y,w.state.transmissionRenderTarget[M.id]),sr.upload(C,yh(Ct),Be,k)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(sr.upload(C,yh(Ct),Be,k),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&he.setValue(C,"center",G.center),he.setValue(C,"modelViewMatrix",G.modelViewMatrix),he.setValue(C,"normalMatrix",G.normalMatrix),he.setValue(C,"modelMatrix",G.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let Le=W.uniformsGroups;for(let pi=0,bs=Le.length;pi<bs;pi++){let Mh=Le[pi];Mt.update(Mh,wn),Mt.bind(Mh,wn)}}return wn}function Cf(M,z){M.ambientLightColor.needsUpdate=z,M.lightProbe.needsUpdate=z,M.directionalLights.needsUpdate=z,M.directionalLightShadows.needsUpdate=z,M.pointLights.needsUpdate=z,M.pointLightShadows.needsUpdate=z,M.spotLights.needsUpdate=z,M.spotLightShadows.needsUpdate=z,M.rectAreaLights.needsUpdate=z,M.hemisphereLights.needsUpdate=z}function Rf(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(M,z,q){let W=x.get(M);W.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),x.get(M.texture).__webglTexture=z,x.get(M.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:q,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,z){let q=x.get(M);q.__webglFramebuffer=z,q.__useDefaultFramebuffer=z===void 0};let Pf=C.createFramebuffer();this.setRenderTarget=function(M,z=0,q=0){P=M,E=z,I=q;let W=null,G=!1,xt=!1;if(M){let _t=x.get(M);if(_t.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(C.FRAMEBUFFER,_t.__webglFramebuffer),N.copy(M.viewport),B.copy(M.scissor),X=M.scissorTest,ut.viewport(N),ut.scissor(B),ut.setScissorTest(X),R=-1;return}else if(_t.__webglFramebuffer===void 0)k.setupRenderTarget(M);else if(_t.__hasExternalTextures)k.rebindTextures(M,x.get(M.texture).__webglTexture,x.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let $t=M.depthTexture;if(_t.__boundDepthTexture!==$t){if($t!==null&&x.has($t)&&(M.width!==$t.image.width||M.height!==$t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");k.setupDepthRenderbuffer(M)}}let wt=M.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(xt=!0);let Rt=x.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Rt[z])?W=Rt[z][q]:W=Rt[z],G=!0):M.samples>0&&k.useMultisampledRTT(M)===!1?W=x.get(M).__webglMultisampledFramebuffer:Array.isArray(Rt)?W=Rt[q]:W=Rt,N.copy(M.viewport),B.copy(M.scissor),X=M.scissorTest}else N.copy($).multiplyScalar(st).floor(),B.copy(it).multiplyScalar(st).floor(),X=ct;if(q!==0&&(W=Pf),ut.bindFramebuffer(C.FRAMEBUFFER,W)&&ut.drawBuffers(M,W),ut.viewport(N),ut.scissor(B),ut.setScissorTest(X),G){let _t=x.get(M.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+z,_t.__webglTexture,q)}else if(xt){let _t=z;for(let wt=0;wt<M.textures.length;wt++){let Rt=x.get(M.textures[wt]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+wt,Rt.__webglTexture,q,_t)}}else if(M!==null&&q!==0){let _t=x.get(M.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,_t.__webglTexture,q)}R=-1},this.readRenderTargetPixels=function(M,z,q,W,G,xt,bt,_t=0){if(!(M&&M.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=x.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&bt!==void 0&&(wt=wt[bt]),wt){ut.bindFramebuffer(C.FRAMEBUFFER,wt);try{let Rt=M.textures[_t],$t=Rt.format,te=Rt.type;if(M.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+_t),!Ot.textureFormatReadable($t)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ot.textureTypeReadable(te)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=M.width-W&&q>=0&&q<=M.height-G&&C.readPixels(z,q,W,G,pt.convert($t),pt.convert(te),xt)}finally{let Rt=P!==null?x.get(P).__webglFramebuffer:null;ut.bindFramebuffer(C.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(M,z,q,W,G,xt,bt,_t=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=x.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&bt!==void 0&&(wt=wt[bt]),wt)if(z>=0&&z<=M.width-W&&q>=0&&q<=M.height-G){ut.bindFramebuffer(C.FRAMEBUFFER,wt);let Rt=M.textures[_t],$t=Rt.format,te=Rt.type;if(M.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+_t),!Ot.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ot.textureTypeReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let It=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,It),C.bufferData(C.PIXEL_PACK_BUFFER,xt.byteLength,C.STREAM_READ),C.readPixels(z,q,W,G,pt.convert($t),pt.convert(te),0);let Ue=P!==null?x.get(P).__webglFramebuffer:null;ut.bindFramebuffer(C.FRAMEBUFFER,Ue);let Me=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Kd(C,Me,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,It),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,xt),C.deleteBuffer(It),C.deleteSync(Me),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,z=null,q=0){let W=Math.pow(2,-q),G=Math.floor(M.image.width*W),xt=Math.floor(M.image.height*W),bt=z!==null?z.x:0,_t=z!==null?z.y:0;k.setTexture2D(M,0),C.copyTexSubImage2D(C.TEXTURE_2D,q,0,0,bt,_t,G,xt),ut.unbindTexture()};let Lf=C.createFramebuffer(),If=C.createFramebuffer();this.copyTextureToTexture=function(M,z,q=null,W=null,G=0,xt=0){let bt,_t,wt,Rt,$t,te,It,Ue,Me,ye=M.isCompressedTexture?M.mipmaps[xt]:M.image;if(q!==null)bt=q.max.x-q.min.x,_t=q.max.y-q.min.y,wt=q.isBox3?q.max.z-q.min.z:1,Rt=q.min.x,$t=q.min.y,te=q.isBox3?q.min.z:0;else{let Be=Math.pow(2,-G);bt=Math.floor(ye.width*Be),_t=Math.floor(ye.height*Be),M.isDataArrayTexture?wt=ye.depth:M.isData3DTexture?wt=Math.floor(ye.depth*Be):wt=1,Rt=0,$t=0,te=0}W!==null?(It=W.x,Ue=W.y,Me=W.z):(It=0,Ue=0,Me=0);let le=pt.convert(z.format),He=pt.convert(z.type),Ct;z.isData3DTexture?(k.setTexture3D(z,0),Ct=C.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(k.setTexture2DArray(z,0),Ct=C.TEXTURE_2D_ARRAY):(k.setTexture2D(z,0),Ct=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,z.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,z.unpackAlignment);let an=C.getParameter(C.UNPACK_ROW_LENGTH),ne=C.getParameter(C.UNPACK_IMAGE_HEIGHT),wn=C.getParameter(C.UNPACK_SKIP_PIXELS),Bn=C.getParameter(C.UNPACK_SKIP_ROWS),Yi=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,ye.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ye.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Rt),C.pixelStorei(C.UNPACK_SKIP_ROWS,$t),C.pixelStorei(C.UNPACK_SKIP_IMAGES,te);let ys=M.isDataArrayTexture||M.isData3DTexture,he=z.isDataArrayTexture||z.isData3DTexture;if(M.isDepthTexture){let Be=x.get(M),fi=x.get(z),Le=x.get(Be.__renderTarget),pi=x.get(fi.__renderTarget);ut.bindFramebuffer(C.READ_FRAMEBUFFER,Le.__webglFramebuffer),ut.bindFramebuffer(C.DRAW_FRAMEBUFFER,pi.__webglFramebuffer);for(let bs=0;bs<wt;bs++)ys&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,x.get(M).__webglTexture,G,te+bs),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,x.get(z).__webglTexture,xt,Me+bs)),C.blitFramebuffer(Rt,$t,bt,_t,It,Ue,bt,_t,C.DEPTH_BUFFER_BIT,C.NEAREST);ut.bindFramebuffer(C.READ_FRAMEBUFFER,null),ut.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(G!==0||M.isRenderTargetTexture||x.has(M)){let Be=x.get(M),fi=x.get(z);ut.bindFramebuffer(C.READ_FRAMEBUFFER,Lf),ut.bindFramebuffer(C.DRAW_FRAMEBUFFER,If);for(let Le=0;Le<wt;Le++)ys?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Be.__webglTexture,G,te+Le):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Be.__webglTexture,G),he?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,fi.__webglTexture,xt,Me+Le):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,fi.__webglTexture,xt),G!==0?C.blitFramebuffer(Rt,$t,bt,_t,It,Ue,bt,_t,C.COLOR_BUFFER_BIT,C.NEAREST):he?C.copyTexSubImage3D(Ct,xt,It,Ue,Me+Le,Rt,$t,bt,_t):C.copyTexSubImage2D(Ct,xt,It,Ue,Rt,$t,bt,_t);ut.bindFramebuffer(C.READ_FRAMEBUFFER,null),ut.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else he?M.isDataTexture||M.isData3DTexture?C.texSubImage3D(Ct,xt,It,Ue,Me,bt,_t,wt,le,He,ye.data):z.isCompressedArrayTexture?C.compressedTexSubImage3D(Ct,xt,It,Ue,Me,bt,_t,wt,le,ye.data):C.texSubImage3D(Ct,xt,It,Ue,Me,bt,_t,wt,le,He,ye):M.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,xt,It,Ue,bt,_t,le,He,ye.data):M.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,xt,It,Ue,ye.width,ye.height,le,ye.data):C.texSubImage2D(C.TEXTURE_2D,xt,It,Ue,bt,_t,le,He,ye);C.pixelStorei(C.UNPACK_ROW_LENGTH,an),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ne),C.pixelStorei(C.UNPACK_SKIP_PIXELS,wn),C.pixelStorei(C.UNPACK_SKIP_ROWS,Bn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Yi),xt===0&&z.generateMipmaps&&C.generateMipmap(Ct),ut.unbindTexture()},this.initRenderTarget=function(M){x.get(M).__webglFramebuffer===void 0&&k.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?k.setTextureCube(M,0):M.isData3DTexture?k.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?k.setTexture2DArray(M,0):k.setTexture2D(M,0),ut.unbindTexture()},this.resetState=function(){E=0,I=0,P=null,ut.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var ps="MARK SIX";function Gc(n,t,e,i,s=!1){let r=[],a=[],o=[],l=n/((e+i)/2);for(let d of[0,1]){let h=d?i:e;for(let u=0;u<=64;u++){let p=u/64,g=(p-.5)*l;if(r.push(h*Math.sin(g),(d-.5)*t,(s?-1:1)*h*Math.cos(g)),a.push(p,d),d===0&&u<64){let m=65+u;o.push(u,u+1,m,u+1,m+1,m)}}}let c=new Ne;return c.setAttribute("position",new ie(r,3)),c.setAttribute("uv",new ie(a,2)),c.setIndex(o),c.computeVertexNormals(),c.computeBoundingSphere(),c}var ya=9.7*Math.PI*1.14,hi=9.15,Xc=-1.5;function An(n,t,e,i,s,r){n.save(),n.translate(t,e),n.scale(i,s);let a=n.createRadialGradient(0,0,0,0,0,1);a.addColorStop(0,r),a.addColorStop(1,r.slice(0,7)+"00"),n.fillStyle=a,n.fillRect(-1,-1,2,2),n.restore()}function Wc(n){let t=document.createElement("canvas");t.width=4096,t.height=1024;let e=t.getContext("2d");e.scale(t.width/ya,t.height/hi),e.translate(ya/2,0);let i=e.createLinearGradient(0,0,0,hi),s=n?["#746e7e","#baadb4","#d8ced1","#bcb9cf","#7979db","#4447c3"]:["#080e27","#102855","#224688","#416ebe","#5984e2","#a3e4ff"];[0,.23,.51,.74,.95,1].forEach((a,o)=>i.addColorStop(a,s[o])),e.fillStyle=i,e.fillRect(-18,0,36,hi);for(let a=-15;a<=15;a+=3)An(e,a,4.3,2.5,6,n?"#ffe1c270":"#75aaff45"),An(e,a,hi,2.6,2.4,n?"#4c54ffa8":"#9de4ffc9"),e.fillStyle=n?"#3331510a":"#b5dfff12",e.fillRect(a+1.5,0,.015,hi);e.textAlign="center",e.textBaseline="middle";function r(a,o,U,l,c,d){e.font="600 "+l*100+'px Arial, "Noto Sans CJK TC", sans-serif',e.save(),e.translate(o,U),e.scale(.01,.01),"letterSpacing"in e&&(e.letterSpacing=c*100+"px"),e.fillStyle=d,e.fillText(a,c*50,0),e.restore()}if(n){for(let a=0;a<3;a++)for(let o=-3;o<=3;o++){if(!o)continue;let U=Math.abs(o+a)%2?ps:"\u516D\u5408\u5F69";r(U,o*5-Math.sign(o)*(a%2?1.1:-.6),4+a*1.93,.56,.12,"#39344bc9")}r("\u516D\u5408\u5F69",0,5.35,.6,.13,"#39344b55")}else{for(let a of[-1,1]){e.save(),e.scale(a,1);for(let o=0;o<32;o++)e.beginPath(),e.moveTo(0,9.8-o*.034),e.bezierCurveTo(6,8.8-o*.019,10,7.05-o*.079,16,.3-o*.16),e.lineWidth=o%8===0?.016:.009,e.strokeStyle=o%8===0?"#d2efff80":"#badaff52",e.stroke();for(let o=0;o<33;o++){let U=10.6+o*.19;e.fillStyle="#060f2a61",e.fillRect(U,0,.115,9.15),e.fillStyle="#b0dbff70",e.fillRect(U,0,.018,9.15)}for(let o of[4.5,8.7,12.8])e.save(),e.translate(o,0),e.rotate(.22),An(e,0,1,1.7,6.2,"#9ac8ff66"),e.restore();e.restore()}An(e,0,5,4.5,6,"#0c194caa")}return e.shadowBlur=0,An(e,0,9.12,18,.45,n?"#736cffce":"#e3ffff80"),t}function $c(){let n=document.createElement("canvas");n.width=768,n.height=448;let t=n.getContext("2d");t.textAlign="center",t.textBaseline="middle",t.shadowColor="#07173fcc",t.shadowBlur=16;for(let[e,i,s,r,a]of[["\u516D\u5408\u5F69",140,158,36,"#f0f5ff"],[ps,325,69,21,"#d4e7ff"]])t.font="600 "+s+'px Arial, "Noto Sans CJK TC", sans-serif',t.fillStyle=a,"letterSpacing"in t&&(t.letterSpacing=r+"px"),t.fillText(e,384+r/2,i);return n}function Du(n){let t=document.createElement("canvas");t.width=t.height=1024;let e=t.getContext("2d");e.translate(512,512),e.scale(32,32),e.fillStyle=n?"#555771":"#0e162f",e.fillRect(-16,-16,32,32),An(e,0,0,12,12,n?"#7c80a3":"#334a8d");for(let i=0;i<16;i++)e.rotate(Math.PI/8),An(e,0,9.1,2.3,3.9,n?"#b0afff4a":"#88baff80"),An(e,0,9.8,5,1.1,n?"#f0595929":"#60a0fc50");for(let i of[-1,1])An(e,i*1.55,.94,.52,3,"#effaff32"),An(e,i*4.1,-2.8,1.1,4.6,"#baddff30");return An(e,0,1.1,1.9,3,"#e4f3ff3b"),An(e,0,1.6,1.1,.6,"#ff73432e"),t}var Fu={type:"change"},qc={type:"start"},Bu={type:"end"},$U=new Ys,Nu=new Mn,hv=Math.cos(70*_e.DEG2RAD),Re=new D,rn=2*Math.PI,ce={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Yc=1e-6,YU=class extends ca{constructor(t,e=null){super(t,e),this.state=ce.NONE,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ni.ROTATE,MIDDLE:Ni.DOLLY,RIGHT:Ni.PAN},this.touches={ONE:Bi.ROTATE,TWO:Bi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new je,this._lastTargetPosition=new D,this._quat=new je().setFromUnitVectors(t.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Qs,this._sphericalDelta=new Qs,this._scale=1,this._panOffset=new D,this._rotateStart=new lt,this._rotateEnd=new lt,this._rotateDelta=new lt,this._panStart=new lt,this._panEnd=new lt,this._panDelta=new lt,this._dollyStart=new lt,this._dollyEnd=new lt,this._dollyDelta=new lt,this._dollyDirection=new D,this._mouse=new lt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=uv.bind(this),this._onPointerDown=dv.bind(this),this._onPointerUp=fv.bind(this),this._onContextMenu=yv.bind(this),this._onMouseWheel=gv.bind(this),this._onKeyDown=xv.bind(this),this._onTouchStart=_v.bind(this),this._onTouchMove=vv.bind(this),this._onMouseDown=pv.bind(this),this._onMouseMove=mv.bind(this),this._interceptControlDown=bv.bind(this),this._interceptControlUp=Mv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Fu),this.update(),this.state=ce.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Re.copy(e).sub(this.target),Re.applyQuaternion(this._quat),this._spherical.setFromVector3(Re),this.autoRotate&&this.state===ce.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=rn:i>Math.PI&&(i-=rn),s<-Math.PI?s+=rn:s>Math.PI&&(s-=rn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Re.setFromSpherical(this._spherical),Re.applyQuaternion(this._quatInverse),e.copy(this.target).add(Re),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Re.length();a=this._clampDistance(o*this._scale);let U=o-a;this.object.position.addScaledVector(this._dollyDirection,U),this.object.updateMatrixWorld(),r=!!U}else if(this.object.isOrthographicCamera){let o=new D(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let U=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=U!==this.object.zoom;let l=new D(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=Re.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):($U.origin.copy(this.object.position),$U.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot($U.direction))<hv?this.object.lookAt(this.target):(Nu.setFromNormalAndCoplanarPoint(this.object.up,this.target),$U.intersectPlane(Nu,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Yc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Yc||this._lastTargetPosition.distanceToSquared(this.target)>Yc?(this.dispatchEvent(Fu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?rn/60*this.autoRotateSpeed*t:rn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Re.setFromMatrixColumn(e,0),Re.multiplyScalar(-t),this._panOffset.add(Re)}_panUp(t,e){this.screenSpacePanning===!0?Re.setFromMatrixColumn(e,1):(Re.setFromMatrixColumn(e,0),Re.crossVectors(this.object.up,Re)),Re.multiplyScalar(t),this._panOffset.add(Re)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Re.copy(s).sub(this.target);let r=Re.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(rn*this._rotateDelta.x/e.clientHeight),this._rotateUp(rn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(rn*this._rotateDelta.x/e.clientHeight),this._rotateUp(rn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new lt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function dv(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function uv(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function fv(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Bu),this.state=ce.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function pv(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ni.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ce.DOLLY;break;case Ni.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ce.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ce.ROTATE}break;case Ni.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ce.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ce.PAN}break;default:this.state=ce.NONE}this.state!==ce.NONE&&this.dispatchEvent(qc)}function mv(n){switch(this.state){case ce.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ce.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ce.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function gv(n){this.enabled===!1||this.enableZoom===!1||this.state!==ce.NONE||(n.preventDefault(),this.dispatchEvent(qc),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Bu))}function xv(n){this.enabled!==!1&&this._handleKeyDown(n)}function _v(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Bi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=ce.TOUCH_ROTATE;break;case Bi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=ce.TOUCH_PAN;break;default:this.state=ce.NONE}break;case 2:switch(this.touches.TWO){case Bi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ce.TOUCH_DOLLY_PAN;break;case Bi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ce.TOUCH_DOLLY_ROTATE;break;default:this.state=ce.NONE}break;default:this.state=ce.NONE}this.state!==ce.NONE&&this.dispatchEvent(qc)}function vv(n){switch(this._trackPointer(n),this.state){case ce.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ce.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ce.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ce.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ce.NONE}}function yv(n){this.enabled!==!1&&n.preventDefault()}function bv(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Mv(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ou(n,t,e){let i=new dn(0,0,0,"YXZ"),s=new D,r=new D,a=new Map,o=t.ownerDocument,U=o?.defaultView??t,l=0,c=0,d=0,h=0,u=0,p=0,g=0;function m(){i.setFromQuaternion(n.quaternion,"YXZ"),l=d=i.y,c=h=i.x,s.set(0,0,0),g=0}function f(){let[E,I]=a.values();return Math.hypot(E.x-I.x,E.y-I.y)}function y(E){if(E.button===0){if(E.isPrimary)for(let[I,P]of a)P.type===E.pointerType&&a.delete(I);if(!(a.size>=2)){a.set(E.pointerId,{x:E.clientX,y:E.clientY,type:E.pointerType});try{t.setPointerCapture(E.pointerId)}catch{}}}}function b(E){let I=a.get(E.pointerId);if(!I)return;e();let P=a.size===2,R=P?f():0,F=E.clientX-I.x,N=E.clientY-I.y;if(I.x=E.clientX,I.y=E.clientY,P)g+=(f()-R)*.018;else{let B=Math.PI/Math.max(380,Math.min(880,t.clientWidth));d-=F*B,h=_e.clamp(h-N*B,-1.34,1.34)}}let v=E=>a.delete(E.pointerId);function w(E){E.preventDefault(),e();let I=E.deltaY*(E.deltaMode===1?16:1);g-=_e.clamp(I*.009,-1.25,1.25)}function T(){a.clear(),u=p=g=0,s.set(0,0,0)}function L(E){if(!Array.from(E.touches).some(I=>I.target===t))for(let[I,P]of a)P.type==="touch"&&a.delete(I)}let _=[[t,"pointerdown",y],[t,"lostpointercapture",v],[t,"wheel",w],[U,"pointermove",b],[U,"pointerup",v],[U,"pointercancel",v],[U,"touchend",L],[U,"touchcancel",L],[U,"blur",T],[U,"pagehide",T]];o&&_.push([o,"visibilitychange",()=>{o.hidden&&T()}]);function S(E,I,P){let R=n.position.x-E,F=n.position.z-I,N=Math.hypot(R,F);N<P&&(n.position.x=E+(N?R/N:0)*P,n.position.z=I+(N?F/N:1)*P)}function H(E,I){let P=1-Math.exp(-19*E);l+=(d-l)*P,c+=(h-c)*P,n.quaternion.setFromEuler(i.set(c,l,0,"YXZ"));let R=p+Number(I.has("KeyW")||I.has("ArrowUp"))-Number(I.has("KeyS")||I.has("ArrowDown")),F=u+Number(I.has("KeyD")||I.has("ArrowRight"))-Number(I.has("KeyA")||I.has("ArrowLeft")),N=Number(I.has("KeyE"))-Number(I.has("KeyQ")),B=I.has("ShiftLeft")||I.has("ShiftRight")?5:3.1;r.set(Math.cos(l)*F-Math.sin(l)*R,N,-Math.sin(l)*F-Math.cos(l)*R).clampLength(0,1).multiplyScalar(B),s.lerp(r,1-Math.exp(-13*E));let X=n.position.x,V=n.position.z;n.position.addScaledVector(s,E);let Q=g*P;n.position.x-=Math.sin(l)*Q,n.position.z-=Math.cos(l)*Q,g-=Q,n.position.y=_e.clamp(n.position.y,-2.3,6.6);let K=n.position.x,Y=n.position.z,st=Math.hypot(K,Y),Bt=_e.smoothstep(n.position.z/(st||1),.23,.6),Jt=_e.lerp(9.15,13.65,Bt);st>Jt&&(n.position.x*=Jt/st,n.position.z*=Jt/st),S(0,0,n.position.y<2.05?2.1:1.04),n.position.y<.3&&(S(-8.8,5.1,1.1),S(8.8,5.1,1.1));let $=n.position.x-K,it=n.position.z-Y,ct=$**2+it**2;if(ct<1e-12)return!1;let Dt=Math.min(0,s.x*$+s.z*it)/ct;s.x-=Dt*$,s.z-=Dt*it;let Pt=Math.hypot(n.position.x-X,n.position.z-V);return(u!==0||p!==0)&&Pt<.25*Math.hypot(K-X,Y-V)}return{sync:m,update:H,setEnabled(E){for(let[I,P,R]of _)E?I.addEventListener(P,R,{capture:!0,passive:P!=="wheel"}):I.removeEventListener(P,R,!0);T(),m()},setStick(E,I){(E||I)&&e(),u=E,p=I}}}var Sv={director:new D(.012,.09,1).normalize(),front:new D(0,.075,1).normalize(),side:new D(.63,.26,.78).normalize(),overhead:new D(.042,.762,.646).normalize(),close:new D(.025,.09,1).normalize()},Ev=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowLeft","ArrowDown","ArrowRight","KeyQ","KeyE"]);function Zc(n,t,e=!1){if(t==="director"){if(n.state==="idle"||n.accelerated)return Zc(n,"front");if(n.inFeed>0){let i=_e.smoothstep(n.time,.18,.82);return{target:{x:0,y:3.22-i*2.85,z:-.52+i*.52},distance:5.45+i*6.2,across:.235}}if(n.release){let i=n.carriedPosition,s=n.release.phase==="rail";return{target:{x:i.x*(s?.94:0),y:i.y*(s?.9:.53),z:0},distance:s?3.65:6.85,across:.34,fov:39}}return n.drawn.length&&n.time-n.parkedAt<.23?{target:ei(n.drawn.length-1),distance:3.75,fov:39,across:.34}:n.state==="complete"?Zc(n,"front"):{target:{x:0,y:-.2,z:0},distance:7.6,across:.33,fov:38}}if(t==="overhead")return n.inFeed>0?{target:{x:0,y:1.89,z:-.27},distance:6.13,fov:64,across:.36}:{target:{x:0,y:-.31,z:0},distance:7.83,fov:39,across:.32};if(t==="close"){if(n.state==="idle")return{target:{x:0,y:(Ze+kn)/2,z:-.56},distance:4.85,across:.23};if(n.inFeed>0)return{target:{x:0,y:1.16,z:-.2},distance:11.5};if(n.release){let i=n.carriedPosition;return n.release.phase==="rail"?{target:{x:i.x*.81,y:i.y*.79,z:0},distance:4.35,fov:38,across:.33}:{target:{x:0,y:i.y*.22-.2,z:0},distance:7.1,fov:39,across:.34}}return n.state==="complete"&&(e||n.time-n.parkedAt<1.3)?{target:ei(n.drawn.length-1),distance:2.75}:{target:{x:0,y:-.14,z:0},distance:7.1,fov:38.5,across:.34}}return n.inFeed>0?{target:{x:0,y:.27,z:-.12},distance:12.25,fov:t==="side"?44.5:41.8,across:.2}:{target:{x:0,y:-.85,z:0},distance:9.85,across:.265}}function Jc(n){let t=new We(34.6,1,.04,65),e=new D,i=new D,s=new D,r=new D,a=new D,o=new D,U=new Set,l="front",c=!1,d=!1,h="walk",u=!1,p=!1,g,m=performance.now(),f=-1/0,y=34.6,b=.285,v=Ou(t,n,w);function w(){c||(c=!0,h==="walk"&&v.sync(),n.dispatchEvent(new Event("studio-navigate",{bubbles:!0})))}function T(R){if(!R.target.matches?.("input,select,textarea")){if(R.code==="ShiftLeft"||R.code==="ShiftRight"){U.add(R.code);return}!Ev.has(R.code)||R.altKey||R.metaKey||R.ctrlKey||(R.preventDefault(),w(),U.add(R.code))}}let L=R=>U.delete(R.code),_=()=>U.clear();function S(){g?.dispose(),g=void 0,v.setEnabled(d&&h==="walk"),n.style.touchAction=d?"none":"",_(),d&&h==="orbit"&&(g=new YU(t,n),g.minDistance=.65,g.maxDistance=13.6,g.minPolarAngle=.06,g.maxPolarAngle=Math.PI*.91,g.rotateSpeed=.65,g.enableDamping=!0,g.dampingFactor=.13,g.zoomToCursor=!0,g.target.copy(e),g.update(),g.addEventListener("start",w))}function H(R){d!==R&&(d=R,c=!1,S(),R?(window.addEventListener("keydown",T),window.addEventListener("keyup",L),window.addEventListener("blur",_)):(window.removeEventListener("keydown",T),window.removeEventListener("keyup",L),window.removeEventListener("blur",_),i.copy(t.position).sub(e)))}function E(R){h!==R&&(h=R,h==="orbit"&&e.set(0,.35,0),S(),d&&(c=!1,w()))}function I(R){let F=performance.now(),N=Math.min(.65,(F-m)/1e3),B=Math.min(.15,N);m=F;let X=!u;if(c)d&&h==="walk"&&(y=56,b=.32);else{let K=Zc(R,l,F-f<1300),Y=l==="director"&&R.release?13:l==="close"?5.4:7.5,st=u?1-Math.exp(-Y*N):1;y=K.fov??34.6,b=K.across??.285,e.lerp(K.target,st),s.copy(Sv[l]).multiplyScalar(K.distance),i.lerp(s,st),t.position.copy(e).add(i),t.lookAt(e),g?.target.copy(e),u=!0}let V=Math.max(y,2*Math.atan(b/t.aspect)*_e.RAD2DEG);Math.abs(V-t.fov)>.02&&(t.fov=X?V:_e.lerp(t.fov,V,1-Math.exp(-9*N)),t.updateProjectionMatrix());let Q=!1;if(d&&h==="walk"&&c){Q=v.update(B,U);let K=_e.clamp(t.position.length(),1.3,13);t.getWorldDirection(a),e.copy(t.position).addScaledVector(a,K),i.copy(t.position).sub(e)}if(p!==Q&&(p=Q,n.toggleAttribute("data-walk-blocked",Q)),!!g){if(U.size){a.copy(g.target).sub(t.position).setY(0).normalize(),o.crossVectors(a,t.up).normalize();let K=Number(U.has("KeyW")||U.has("ArrowUp"))-Number(U.has("KeyS")||U.has("ArrowDown")),Y=Number(U.has("KeyD")||U.has("ArrowRight"))-Number(U.has("KeyA")||U.has("ArrowLeft")),st=Number(U.has("KeyE"))-Number(U.has("KeyQ"));r.copy(a).multiplyScalar(K).addScaledVector(o,Y).addScaledVector(t.up,st).normalize(),r.multiplyScalar(B*3.2),g.target.add(r),t.position.add(r)}if(g.update(B),c){g.target.clampScalar(-8,8),g.target.y=_e.clamp(g.target.y,-2.85,5.9),t.position.y=_e.clamp(t.position.y,-2.96,6.85);let K=Math.hypot(t.position.x,t.position.z),Y=t.position.z<0?9.1:13.6;K>Y&&(t.position.x*=Y/K,t.position.z*=Y/K),e.copy(g.target),t.lookAt(e),i.copy(t.position).sub(e)}}}function P(R){let F=N=>Array.isArray(N)&&N.length===3&&N.every(B=>Number.isFinite(B)&&Math.abs(B)<40);!F(R?.eye)||!F(R.target)||(_(),t.position.fromArray(R.eye),e.fromArray(R.target),i.copy(t.position).sub(e),i.lengthSq()<.001&&(e.z-=1),t.lookAt(e),y=Number.isFinite(R.lens)?_e.clamp(R.lens,25,75):56,b=.32,c=!0,g&&(g.target.copy(e),g.update()),v.sync(),n.dispatchEvent(new Event("studio-navigate",{bubbles:!0})))}return{snapshot:()=>({eye:t.position.toArray(),target:e.toArray(),lens:y}),restore:P,faceMachine(){P({eye:t.position.toArray(),target:[0,.3,0],lens:56})},camera:t,target:e,offset:i,update:I,setExplore:H,setNavigationMode:E,setStick:v.setStick,setView(R){l=R,f=performance.now(),c=!1,_()},resize(R,F){t.aspect=R/F,t.fov=Math.max(y,2*Math.atan(b/t.aspect)*_e.RAD2DEG),t.updateProjectionMatrix()}}}var jc={red:"#e00921",blue:"#0075c5",green:"#029045"},zu=.605;function Av(n){let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d");e.fillStyle=jc[On(n)],e.fillRect(0,0,256,256);let i=t.width/2,s=i*zu;e.beginPath(),e.arc(i,i,s,0,Math.PI*2),e.fillStyle="#fffbee",e.fill(),e.textAlign="center";let r=String(n);e.font="900 110px Arial, sans-serif";let a=e.measureText(r);e.fillStyle="#080b0e",e.fillText(r,i,i+(a.actualBoundingBoxAscent-a.actualBoundingBoxDescent)/2),(n===6||n===9)&&e.fillRect(i-19,i+50,38,6);let o=new Wn(t);return o.colorSpace=Te,o.anisotropy=4,o}function ku(n=16){let t=new Ee(2,2,2,n,n,n),{position:e,normal:i,uv:s}=t.attributes,r=new D;for(let a=0;a<e.count;a++){r.fromBufferAttribute(e,a);let o=1/r.length();r.multiplyScalar(o),s.setXY(a,.5+(s.getX(a)-.5)*o,.5+(s.getY(a)-.5)*o),i.setXYZ(a,r.x,r.y,r.z),e.setXYZ(a,r.x*Yt,r.y*Yt,r.z*Yt)}return t.computeBoundingSphere(),t}function re(n,t,e,i=0,s=0,r=0){let a=new ke(n,t);return a.position.set(i,s,r),e.add(a),a}function Vi(n,t,e,i,s=0,r=Math.PI*2,a=0){let o=re(new sa(t,e,10,120,r),i,n,0,0,s);return o.rotation.z=a,o}function Pe(n,t,e,i,s,r,a,o){return re(new Pi(t,e,i,64),s,n,r,a,o)}function Tv(){let n=new Li({color:16777215,roughness:.055,transparent:!0,opacity:.035,envMapIntensity:1.05,depthWrite:!1});return n.onBeforeCompile=t=>{t.uniforms.feedCenters={value:vn.map(e=>new lt(e.x,e.z))},t.vertexShader=`varying vec3 bowlPoint;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 bowlPoint = position;`),t.fragmentShader=`varying vec3 bowlPoint;
uniform vec2 feedCenters[`+vn.length+`];
`+t.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
 if (bowlPoint.y > 0.0) { for (int i = 0; i < `+vn.length+"; i++) { if (distance(bowlPoint.xz, feedCenters[i]) < "+(yn+.004)+") discard; } }"),t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",["float edge = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)),0.,1.), 2.5);","vec3 glints = reflectedLight.indirectSpecular + reflectedLight.directSpecular;","diffuseColor.a = clamp(0.021 + edge * 0.52 + dot(glints,vec3(0.66)),0.0,0.82);","outgoingLight = mix(vec3(0.36,0.62,0.98),vec3(0.89,0.96,1.0),edge) + glints;","#include <opaque_fragment>"].join(`
`))},n}function Hu(n){let t=new $s;t.background=new Wt(3489889);let e=[{position:[-2.95,4.1,4.1],size:[2.8,.18],color:15662079,power:6},{position:[0,5.9,-1.3],size:[5,1.1],color:15726847,power:6.2},{position:[3.7,0,-2.1],size:[.2,5.5],color:12312575,power:5.7},{position:[-5.1,-1.8,1],size:[1.8,3.2],color:8956671,power:1.9},{position:[-3.8,5.3,4.2],size:[3.8,.62],color:16774111,power:7},{position:[4.2,2.5,2],size:[.55,3.2],color:14740735,power:5.1},{position:[-2.4,2.8,-3.8],size:[3.4,1.1],color:15199999,power:3.4},{position:[-2.7,1,3.2],size:[.18,2.5],color:16774633,power:5.6},{position:[1.4,3.1,2.8],size:[.9,.17],color:16251903,power:5.3}];for(let{position:r,size:a,color:o,power:U}of e){let l=new ke(new Dn(...a),new xe({color:new Wt(o).multiplyScalar(U),side:nn,toneMapped:!1}));l.position.set(...r),l.lookAt(0,0,0),t.add(l)}let i=new rr(n),s=i.fromScene(t,.02);i.dispose();for(let r of t.children)r.material.dispose(),r.geometry.dispose();return s.texture}function qU(n,t,e,i,s,r=!1){let a=new D(t.x,t.y,t.z),o=new D(e.x,e.y,e.z).sub(a),U=re(new Pi(i,i,o.length(),24,1,r),s,n);return U.position.copy(a).addScaledVector(o,.5),U.quaternion.setFromUnitVectors(new D(0,1,0),o.normalize()),U}function Kc(n,t,e,i=0){let s=document.createElement("canvas");s.width=1024,s.height=184;let r=s.getContext("2d");r.font="500 "+t+'px Arial, Helvetica, "Noto Sans CJK TC", sans-serif',r.textAlign="center",r.fillStyle=e,"letterSpacing"in r&&(r.letterSpacing=i+"px");let a=r.measureText(n),o=s.width/2+(a.actualBoundingBoxLeft-a.actualBoundingBoxRight)/2,U=(s.height+a.actualBoundingBoxAscent-a.actualBoundingBoxDescent)/2;r.fillText(n,o,U);let l=new Wn(s);return l.colorSpace=Te,l.anisotropy=8,new xe({map:l,transparent:!0,depthWrite:!1,toneMapped:!1})}function wv(n){n.background=new Wt(12171204);let t=-3.12,e=9.7,i=Math.PI*.43,s=Math.PI*1.14;function r(S,H,E,I){return re(new Pi(S,S,H,120,1,!0,i,s),I,n,0,E,0)}let a=new xe({side:Ae,toneMapped:!1});r(e,hi,Xc+hi/2,a);let o=new pn({color:11188692,roughness:.29,metalness:.64,side:Ae}),U=new xe({color:1054256,side:Ae,toneMapped:!1}),l=new xe({color:14087423,side:Ae,toneMapped:!1}),c=l.clone();for(let[S,H]of[l,o,U,o,l,U,o,U,c,o].entries()){let E=[.045,.17,.22,.15,.03,.24,.17,.36,.055,.25],I=Xc-E.slice(0,S).reduce((P,R)=>P+R,0);r(e-.025-S*.018,E[S]+.025,I-E[S]/2,H)}let d=new xe({toneMapped:!1}),h=re(new Dn(32,32),d,n,0,t-.015,0);h.rotation.x=-Math.PI/2;let u=re(h.geometry,new ra({opacity:.38,color:67091,depthWrite:!1}),n,0,t-.009,0);u.rotation.x=-Math.PI/2,u.receiveShadow=!0;let p=new Wn($c());p.colorSpace=Te,p.anisotropy=4;let g=Gc(3.84,2.24,e-.04,e-.04,!0),m=[-1,1].map(S=>{let H=new xe({map:p,transparent:!0,depthWrite:!1,toneMapped:!1}),E=re(g,H,n,0,1.87,0);return E.rotation.y=S*5.58/e,E.renderOrder=-1,E}),f=new D;function y(S){S.updateMatrixWorld();for(let H of m){if(!H.visible)continue;H.updateMatrixWorld();let E=0;for(let I of[-1.53,1.53])for(let P of[-.75,.93])f.set(I,P,-9.54).applyMatrix4(H.matrixWorld).project(S),E=Math.max(E,Math.abs(f.x),Math.abs(f.y));H.material.opacity=1-_e.smoothstep(E,.9,1.01)}}function b(S){for(let E of m)E.visible=!S;let H=new Wn(Wc(S));H.colorSpace=Te,H.anisotropy=4,H.repeat.x=-1,H.offset.x=1,a.map?.dispose(),a.map=H,d.map?.dispose(),d.map=new Wn(Du(S)),d.map.colorSpace=Te,c.color.set(S?16737097:6732799),o.color.set(S?16774632:11981055),o.metalness=S?.19:.56,U.color.set(S?2564657:660011)}let v=document.createElement("canvas");v.width=v.height=128;let w=v.getContext("2d"),T=w.createRadialGradient(64,64,0,64,64,64);T.addColorStop(0,"#181725a8"),T.addColorStop(.56,"#191a265c"),T.addColorStop(1,"#26293900"),w.fillStyle=T,w.fillRect(0,0,128,128);let L=re(new Dn(4.5,3.6),new xe({map:new Wn(v),transparent:!0,depthWrite:!1}),n,.12,t+.002,-.09);L.rotation.x=-Math.PI/2;let _=new xe({color:8493501});for(let S of[2.58,2.64,4.2,6.6,6.72]){let H=re(new ia(S,S+.021,120),_,n,0,t,0);H.rotation.x=-Math.PI/2}return Cv(n,t),{relight:b,frameSigns:y}}function Cv(n,t){let e=h=>new pn({color:h,roughness:.66,side:nn}),i=e(10529473),s=e(1845052),r=new pn({color:11775920,metalness:.68,roughness:.34}),a=new xe({color:9886719}),o=14.6,U=(h,u,p,g)=>re(new Pi(h,h,u,96,1,!0),g,n,0,p,0);U(o,11,2.18,i);for(let h of[-2.68,-2.24,-1.78,.15,2.55,3.05,3.69])U(o-.065,.13,h,s);for(let h of[-2,2.86])U(o-.08,.085,h,a);for(let h of[-1.15,-.56,-.23,.23,.56,1.15])re(new Ee(.36,7.45,.46),i,n,14.2*Math.sin(h),.5,14.2*Math.cos(h)).rotation.set(0,h,h<0?-.063:.063);let l=new cn;l.position.set(0,.52,14.25),l.rotation.y=Math.PI,n.add(l),re(new Ee(4.26,2.49,.15),r,l),re(new Ee(4.1,2.32,.1),e(1254973),l,0,0,.09),re(new Dn(3.8,.7),Kc("\u516D\u5408\u5F69",125,"#e4eaf2",11),l,0,.1,.15),re(new Dn(2.3,.414),Kc(ps,106,"#bacbd9",16),l,0,-.44,.15);for(let h of[-1,1]){let u=new cn;u.position.set(8.8*h,t,5.1),u.rotation.y=h*.85,n.add(u),Pe(u,.83,.89,1.73,i,0,.89,0),Pe(u,.93,.94,.08,r,0,.08,0),Pe(u,.91,.92,.1,r,0,1.75,0);let p=re(new rs(.88,32,20),new Li({color:14016745,roughness:.18,transparent:!0,opacity:.16,depthWrite:!1}),u,0,2.43,0);Vi(p,.88,.024,r),Pe(u,.035,.035,1.38,r,0,2.44,0)}let c=re(new Yr(15,64),s,n,0,7.65,0);c.rotation.x=Math.PI/2;let d=new xe({color:16774109});for(let h of[-4,2.5,8.5]){re(new Ee(22,.16,.15),s,n,0,7.36,h);for(let u of[-5.1,-2.6,2.6,5.1]){let p=new cn;p.position.set(u,6.98,h),p.rotation.set(-h*.035,0,u*.09),n.add(p),re(new Ee(.29,.4,.28),s,p),Pe(p,.16,.21,.22,s,0,-.23,0),Pe(p,.17,.17,.012,d,0,-.35,0)}}}function Rv(n){let t=new cn;n.add(t);let e=new pn({color:16448255,roughness:.23,metalness:.24}),i=new pn({color:14082285,roughness:.14,metalness:.88}),s=new pn({color:3487808,roughness:.32,metalness:.65}),r=new Li({color:13228527,roughness:.1,metalness:.05,transparent:!0,opacity:.23,depthWrite:!1,side:nn});r.onBeforeCompile=P=>{P.fragmentShader=P.fragmentShader.replace("#include <opaque_fragment>",["float grazing = 1.0 - abs(dot(normal, normalize(vViewPosition)));","diffuseColor.a *= 0.18 + 0.82 * grazing * grazing;","#include <opaque_fragment>"].join(`
`))};let a=new xe({color:14476788,transparent:!0,opacity:.56,depthWrite:!1}),o=new xe({color:16777215,toneMapped:!1}),U=new xe({color:15859199,transparent:!0,opacity:.56,depthWrite:!1}),l=new xe({color:13035519,transparent:!0,opacity:.17,depthWrite:!1}),c=new pn({color:15934230,emissive:16721681,emissiveIntensity:1.12,roughness:.29}),d=new xe({color:14941439,toneMapped:!1}),h=re(new rs(Ss,72,52,0,Math.PI*2,.1,Math.PI-.24),Tv(),t);h.renderOrder=1,Vi(t,1.64,.01,a,-.2);for(let[P,R,F,N]of[[1.49,.014,.32,.64],[1.45,.007,.27,.68],[1.2,.025,2.14,.68],[1.26,.009,2.12,.62],[1.57,.009,2.83,.53]]){let B=Math.sqrt(Ss**2-P*P);Vi(t,P,R,U,B,N,F).renderOrder=5,Vi(t,P,R*2.7,l,B,N,F).renderOrder=5}for(let P of[-1,1]){let R=(V,Q,K,Y,st=gr+.09)=>{let Bt=P===-1?Math.PI/2:Math.PI/2-st;return Vi(t,V,Q,K,Y,st,Bt)};R(Ve+.045,.116,e,-.175),R(Ve+.046,.092,o,-.082),R(Ve-.078,.014,o,-.045),R(Ve+.006,.18,l,-.125),R(Ve,Yt+.033,r,0).renderOrder=4,R(Ve+.14,.016,i,.064),R(Ve-.142,.013,a,.067),R(Ve+.126,.01,a,.116);let F=ei(P===-1?0:6,gr+.085),N=re(new Ee(.24,.04,.25),r,t,F.x,F.y,0);N.rotation.z=P===-1?-.42:.42;let B=new Js;B.moveTo(.34,-1.8),B.lineTo(1.26,-1.8),B.quadraticCurveTo(1.45,-1.78,1.51,-1.54),B.quadraticCurveTo(1.91,-1.06,1.96,-.66),B.lineTo(1.66,-.81),B.quadraticCurveTo(1.46,-1.27,.97,-1.56),B.quadraticCurveTo(.7,-1.71,.34,-1.68),B.closePath();let X=re(new na(B,{depth:.68,bevelEnabled:!0,bevelThickness:.035,bevelSize:.035,bevelSegments:3,steps:1}),e,t,0,0,-.35);X.scale.x=P}let u=[];for(let{x:P,z:R}of vn){qU(t,{x:P,y:_i,z:R},{x:P,y:kn,z:R},yn,r,!0);for(let X of[_i,kn]){let V=Vi(t,yn,.008,a);V.position.set(P,X,R),V.rotation.x=Math.PI/2}for(let X of[-1,1]){let V=P+X*yn;qU(t,{x:V,y:_i,z:R},{x:V,y:kn,z:R},.006,a)}let B=re(new Ee(yn*2,.034,yn*2),i,t,P,Ze-.017,R);u.push(B)}let p=vn.at(-1).x-vn[0].x+2*yn;for(let P of[Ze+.03,Ze+1.22,kn-.035]){re(new Ee(p+.09,.055,.06),r,t,0,P,-.39),re(new Ee(p+.07,.014,.025),a,t,0,P-.024,-.37);for(let R of[-1,1]){let F=Pe(t,.022,.022,.055,i,R*(p/2),P,-.38);F.rotation.x=Math.PI/2}}for(let P of[-1,1]){let R=P*(p/2+.032),F=kn-Ze;re(new Ee(.055,F,.32),r,t,R,Ze+F/2,-.48),Pe(t,.012,.012,F,a,R,Ze+F/2,-.3)}let g=re(new Ee(.65,.2,.41),r,t,0,1.88,-.025);g.renderOrder=2;for(let P of[-.29,.29])Pe(t,.046,.046,.065,i,P,1.95,.1),Pe(t,.051,.051,.045,i,P,1.76,-.12);qU(t,{x:0,y:qi,z:0},{x:0,y:1.76,z:0},mr,r,!0),Pe(t,.34,.26,.065,i,0,-1.63,0);let m=Pe(t,.092,.092,1,d,0,xn,0),f=Pe(t,.142,.102,.054,i,0,xn,0),y=[0,1].map(P=>{let R=new cn;t.add(R);let F=ka(P,0),N=Vi(R,F[0].x,.028,i);N.position.y=F[0].y,N.rotation.x=Math.PI/2,F.slice(1).forEach((B,X)=>qU(R,F[X],B,xr,i));for(let B of F)re(new rs(xr,12,8),i,R,B.x,B.y,B.z);return R});Pe(t,1.36,1.38,.17,e,0,-1.82,-.04),Pe(t,1.55,1.55,.049,i,0,-1.925,-.04),Pe(t,1.55,1.53,.058,c,0,-1.975,-.04);let b=new Xr(new Ee(.034,.026,.009),new xe({color:16765574,toneMapped:!1}),144),v=new Fe;for(let P=0;P<b.count;P++){let R=P/b.count*2*Math.PI;v.position.set(1.546*Math.sin(R),-1.974,1.546*Math.cos(R)-.04),v.rotation.y=R,v.updateMatrix(),b.setMatrixAt(P,v.matrix)}t.add(b),Pe(t,1.5,1.47,.055,s,0,-2.024,-.04);let w=Pe(t,1.37,1.15,1.03,e,0,-2.54,-.04);Pe(t,1.16,1.18,.065,i,0,-3.073,-.04);for(let[P,R]of[[1.19,-2.958],[1.35,-2.16]]){let F=Vi(t,P,.012,i,-.04);F.rotation.x=Math.PI/2,F.position.y=R}let{radiusTop:T,radiusBottom:L,height:_}=w.geometry.parameters,S=w.position.y+.03,H=.285,E=P=>_e.lerp(L,T,.5+(P-w.position.y)/_)+.008,I=Gc(1.58,H,E(S-H/2),E(S+H/2));return re(I,Kc(ps,124,"#343749",12),t,0,S,w.position.z),t.traverse(P=>{P.isMesh&&P.material.isMeshStandardMaterial&&!P.material.transparent&&!P.material.transmission&&(P.castShadow=!0,P.receiveShadow=!0)}),{paddles:y,piston:m,cup:f,feedSlides:u}}function Pv(n){let t=new GU({antialias:!0,powerPreference:"high-performance"});t.toneMapping=ha,t.toneMappingExposure=.99,t.shadowMap.enabled=!0,t.shadowMap.type=os,t.domElement.setAttribute("aria-hidden","true");let e=new $s;e.environment=Hu(t),e.environmentIntensity=.83,e.add(new Ua(15133171,6049889,.4));let i=new as(16773339,1.94);i.position.set(-3.8,5.3,4.2),i.castShadow=!0,i.shadow.camera.left=-4.2,i.shadow.camera.right=4.2,i.shadow.camera.top=5.2,i.shadow.camera.bottom=-3.9,i.shadow.camera.far=18,i.shadow.mapSize.set(1024,1024),i.shadow.normalBias=.009,i.shadow.bias=-45e-5,i.shadow.radius=4.6,i.shadow.intensity=.62;let s=new as(13885439,.68);s.position.set(4.2,2.5,2);let r=new as(14805759,.92);r.position.set(-2.4,2.8,-3.8),e.add(i,s,r);let{relight:a,frameSigns:o}=wv(e),{paddles:U,piston:l,cup:c,feedSlides:d}=Rv(e),h=ku(),u=new Map;for(let Y of Cn){let st=new Li({map:Av(Y),roughness:.31,metalness:0,clearcoat:.23,clearcoatRoughness:.19,envMapIntensity:.76}),Bt=re(h,st,e);Bt.castShadow=!0,Bt.receiveShadow=!0,u.set(Y,Bt)}let p=Jc(t.domElement),g=ku(7),m=new Map;for(let Y of u.values())Y.userData.finish=Y.material,m.set(Y,new pn({map:Y.material.map,roughness:.47}));let f="auto",y=!1;function b(Y){if(y!==Y){y=Y,t.shadowMap.enabled=!y;for(let st of u.values())st.geometry=y?g:h,st.material=y?m.get(st):st.userData.finish;H=!0}}let v=1,w,T=0,L=0,_=0,S=!1,H=!0,E,I=-1,P=0,R=-1/0,F=0,N=0,B=0,X=new D,V=new je;function Q(){if(!n.contains(t.domElement))return;let Y=n.clientWidth,st=n.clientHeight;if(!Y||!st)return;let Bt=Math.max(v===1?1.25:1,window.devicePixelRatio||1),$=Math.min(Bt,2,Math.sqrt(2e6/(Y*st)))*v;Y===F&&st===N&&$===B||(F=Y,N=st,B=$,p.resize(Y,st),t.setDrawingBufferSize(Y,st,$),H=!0)}function K(Y){if(f!=="auto")return;let st=performance.now(),Bt=v;if(Y.state!=="running"&&st-R>500)T=0,L=_=0,Bt=1;else{let Jt=T?st-T:0;T=st,L=Jt>85?L+1:0,_=Jt>0&&Jt<25?_+1:0,L>=3&&!y?(b(!0),L=0):L>=3?(Bt=Math.max(S?.72:.5,v-.2),L=0):_>90&&(v>=1&&b(!1),Bt=Math.min(1,v+.1),_=0)}Bt!==v&&(v=Bt,Q())}return n.replaceChildren(t.domElement),new ResizeObserver(()=>{Q(),n.contains(t.domElement)&&H&&E&&(o(p.camera),t.render(e,p.camera),H=!1)}).observe(n),Q(),{mode:"3d",canvas:t.domElement,navigation:p,resize:Q,restoreLighting(){e.environment.dispose(),e.environment=Hu(t),H=!0},setQuality(Y){f=Y,L=_=T=0,b(f==="smooth"),v=f==="smooth"?.72:1,H=!0,Q()},setLook(Y){if(Y===w)return;w=Y;let st=w==="studio";a(st),i.color.set(st?16770503:16774632),s.color.set(st?15460095:11193599),r.color.set(st?16772832:9094399),r.intensity=st?1.22:2.28,e.environmentIntensity=st?.97:1.07,H=!0},setView(Y){S=Y==="close"||Y==="director",p.setView(Y)},setExplore:p.setExplore,setNavigationMode:p.setNavigationMode,setStick:p.setStick,render(Y){p.update(Y);let st=p.camera,Bt=X.distanceToSquared(st.position)>1e-9||1-Math.abs(V.dot(st.quaternion))>1e-10;if(Bt&&(R=performance.now()),K(Y),!H&&!Bt&&E===Y&&I===Y.time&&Math.abs(P-st.fov)<.02)return;H=!1,E=Y,I=Y.time,P=st.fov,X.copy(st.position),V.copy(st.quaternion);for(let $ of u.values())$.visible=!1;for(let $ of Y.balls){let it=u.get($.number);it.visible=!0,it.position.set($.x,$.y,$.z),it.rotation.set($.ax,$.ay,$.az)}if(Y.release){let $=u.get(Y.release.ball.number);$.visible=!0,$.position.copy(Y.carriedPosition),$.rotation.set(0,0,Y.release.angle*Ve/Yt)}Y.drawn.forEach(($,it)=>{let ct=u.get($);ct.visible=!0,ct.position.copy(ei(it)),ct.rotation.set(.02,it<6?.08:-.08,-.045)}),d.forEach(($,it)=>{$.position.z=vn[it].z-.38*Y.feedGate}),U.forEach(($,it)=>{$.rotation.y=-Y.angles[it]});let Jt=xn-.19;l.scale.y=Math.max(.01,Y.liftY-Jt),l.position.y=Jt+l.scale.y/2,c.position.y=Y.liftY,o(p.camera),t.render(e,p.camera)}}}function Lv(n){let t=document.createElement("canvas");t.setAttribute("aria-hidden","true");let e=t.getContext("2d"),i,s,r=$c(),a=Jc(t);n.replaceChildren(t);function o(){let U=Math.min(window.devicePixelRatio||1,1.65);n.contains(t)&&(t.width=n.clientWidth*U,t.height=n.clientHeight*U,t.height&&a.resize(t.width,t.height))}return new ResizeObserver(o).observe(n),o(),{mode:"2d",canvas:t,navigation:a,resize:o,setLook(U){i&&s===(U==="studio")||(s=U==="studio",i=Wc(s))},setView:a.setView,setExplore:a.setExplore,setNavigationMode:a.setNavigationMode,setStick:a.setStick,render(U){let{width:l,height:c}=t;if(!e||!l||!c)return;a.update(U);let d=a.target,h=a.offset.length(),u=Math.atan2(a.offset.x,a.offset.z),p=Math.asin(a.offset.y/h),g=c/(2*Math.tan(_e.degToRad(a.camera.fov)/2)*h),m=Math.cos(u),f=Math.sin(u),y=X=>[X.x*m-X.z*f,-X.y*Math.cos(p)+(X.x*f+X.z*m)*Math.sin(p)],[b,v]=y(d),w=g*ya*.575,T=Math.max(c,g*hi*.68),L=_e.clamp(c/2+(d.y+1.1*Math.cos(p)-6*Math.sin(p))*g,0,c),_=e.createLinearGradient(0,L,0,c+1);_.addColorStop(0,s?"#9b9bc2":"#405fa0"),_.addColorStop(1,s?"#454661":"#112143"),e.fillStyle=_,e.fillRect(0,0,l,c);let H=(-(-l/2+u/Math.PI*w)-w/2)%w;for(let X=H-w;X<l;X+=w)if(e.drawImage(i,X,L-T,w,T),!s){let V=w/ya,Q=L-3.37*V;for(let K of[-1,1]){let Y=X+w/2+K*5.58*V;Y-1.6*V<0||Y+1.6*V>l||Q<V*1.1||e.drawImage(r,Y-1.92*V,Q-1.12*V,3.84*V,2.24*V)}}e.fillStyle="#cedfff",e.fillRect(0,L,l,g*.05),e.fillStyle="#111831",e.fillRect(0,L+g*.05,l,g*.15),e.fillRect(0,L+g*.29,l,g*.13),e.fillStyle=s?"#f86c51":"#74cffe",e.fillRect(0,L+g*.49,l,g*.026),e.save(),e.translate(l/2-b*g,c/2-v*g),e.scale(g,g);let E=3.12*Math.cos(p);function I(X,V,Q,K){e.beginPath(),e.ellipse(0,X,V,Q,0,0,Math.PI*2),e.fillStyle=K,e.fill()}let P=Math.max(.09,Math.abs(Math.sin(p)));for(let X of[2.58,2.66,4.2])e.beginPath(),e.ellipse(0,E,X,X*P,0,0,Math.PI*2),e.strokeStyle="#adcbff80",e.lineWidth=.02,e.stroke();I(E,1.54,.18+P,"#06102165"),e.save(),e.scale(1,Math.max(.18,Math.cos(p)));let R=e.createLinearGradient(-1.4,0,1.4,0);for(let[X,V]of[[0,"#667aa1"],[.14,"#a1b4d0"],[.36,"#fafbff"],[.58,"#cdd6ed"],[.82,"#90a1c5"],[.94,"#c1d2e2"],[1,"#637696"]])R.addColorStop(X,V);I(3.05,1.15,.1,"#54648c"),e.beginPath(),e.moveTo(-1.36,1.97),e.lineTo(1.36,1.97),e.lineTo(1.15,3.04),e.quadraticCurveTo(0,3.22,-1.15,3.04),e.closePath(),e.fillStyle=R,e.fill();for(let[X,V]of[[2.07,"#374966"],[2.015,"#ef3a16"],[1.97,"#ffae7d"],[1.936,R]])I(X,1.53,.13,V);e.save(),e.scale(.001,.001),e.font="600 166px Arial,sans-serif",e.textAlign="center",e.fillStyle="#263855",e.fillText(ps,0,2630),e.restore();for(let X of[-1,1])e.save(),e.scale(X,1),e.beginPath(),e.moveTo(.23,1.65),e.quadraticCurveTo(1.19,1.6,1.65,.59),e.lineTo(1.93,.54),e.quadraticCurveTo(1.6,1.85,.33,1.89),e.closePath(),e.fillStyle=R,e.fill(),e.restore();e.restore();let F=e.createRadialGradient(-.85,-1.05,0,0,0,Ss);F.addColorStop(0,"#e6f3ff8a"),F.addColorStop(.55,"#ccdeff10"),F.addColorStop(1,"#daeaff5e"),e.fillStyle=F,e.beginPath(),e.arc(0,0,Ss,0,Math.PI*2),e.fill(),e.lineWidth=.085,e.strokeStyle="#9dc5ea",e.stroke(),e.beginPath(),e.arc(0,0,1.72,Math.PI*.98,Math.PI*1.8),e.lineWidth=.027,e.strokeStyle="#d3edff",e.stroke();for(let[X,V,Q,K]of[[1.3,3.53,4.1,.035],[1.45,5.3,5.9,.022],[1.24,3.47,4,.016],[1.23,4.47,4.96,.06]])e.beginPath(),e.arc(0,0,X,V,Q),e.lineWidth=K,e.strokeStyle="#effaffbf",e.stroke();function N(X,V,Q){e.beginPath(),X.forEach((K,Y)=>{let[st,Bt]=y(K);Y===0?e.moveTo(st,Bt):e.lineTo(st,Bt)}),e.lineWidth=Q,e.strokeStyle=V,e.stroke()}for(let X of[0,6]){let V=Array.from({length:51},(Q,K)=>ei(X,(gr+.08)*K/50));N(V,"#9db4d9",.29),N(V,"#e3e5ef",.24),N(V,"#ffffff",.17)}for(let{x:X,z:V}of vn){for(let K of[-1,1]){let Y=X+K*yn;N([{x:Y,y:_i,z:V},{x:Y,y:kn,z:V}],"#c9d2db",.014)}let Q=V-.38*U.feedGate;N([{x:X-yn,y:Ze,z:Q},{x:X+yn,y:Ze,z:Q}],"#505a68",.031)}for(let X of[Ze+.03,Ze+1.22,kn-.035])N([{x:-.83,y:X,z:-.39},{x:.83,y:X,z:-.39}],"#d3d6df",.03);e.lineCap="round",e.lineJoin="round";for(let[X,V]of U.angles.entries()){let Q=ka(X,V);N(Q,"#485578",2*xr),N(Q.map(K=>({...K,y:K.y+.035})),"#e3eeff",.031)}(U.release||U.liftY>-1.68)&&N([{x:0,y:-1.71,z:0},{x:0,y:Math.max(-1.71,U.liftY),z:0}],"#ebfcff",.18);let B=[...U.balls,...U.drawn.map((X,V)=>({number:X,...ei(V)}))];U.release&&B.push({number:U.release.ball.number,...U.carriedPosition}),B.sort((X,V)=>(X.z-V.z)*m+(X.x-V.x)*f),e.font="900 110px Arial, sans-serif",e.textAlign="center",e.textBaseline="middle";for(let X of B){let[V,Q]=y(X),K=e.createRadialGradient(V-.05,Q-.07,0,V,Q,Yt);K.addColorStop(0,"#fdebcd"),K.addColorStop(.42,jc[On(X.number)]),K.addColorStop(.8,jc[On(X.number)]),K.addColorStop(1,"#182343"),e.beginPath(),e.arc(V,Q,Yt,0,Math.PI*2),e.fillStyle=K,e.fill(),e.beginPath(),e.arc(V,Q,Yt*zu,0,Math.PI*2),e.fillStyle="#f8f1e3",e.fill(),e.fillStyle="#112235",e.save(),e.translate(V,Q),e.scale(.001,.001),e.fillText(String(X.number),0,6),e.restore()}e.restore()}}}function Vu(n,t="auto"){let e,i,s,r,a=!1,o=!1,U="front",l=!1,c="walk";function d(h){if(t=h,t!=="2d"&&!o){o=!0;try{e=Pv(n),e.canvas.addEventListener("webglcontextlost",p=>{p.preventDefault(),a=!0,d(t)}),e.canvas.addEventListener("webglcontextrestored",()=>{a=!1,e.restoreLighting(),d(t)})}catch{e=null}}let u=t!=="2d"&&e&&!a?e:i??=Lv(n);if(u!==s){let p=l&&s?.navigation.snapshot();s?.setExplore(!1),s=u,n.replaceChildren(s.canvas),s.resize(),r&&s.setLook(r),s.setView(U),s.setNavigationMode(c),s.setExplore(l),p&&s.navigation.restore(p),n.dataset.renderer=s.mode}s.setQuality?.(t)}return d(t),{get mode(){return s.mode},setQuality:d,setLook(h){r=h,s.setLook(h)},setView(h){U=h,s.setView(h)},setExplore(h){l=h,s.setExplore(h)},setNavigationMode(h){c=h,s.setNavigationMode(h)},setStick(h,u){s.setStick(h,u)},snapshot(){return s.navigation.snapshot()},restore(h){s.navigation.restore(h)},faceMachine(){s.navigation.faceMachine()},render(h){s.render(h)}}}var Gi=24e3,Tn=(n,t)=>n+Math.random()*(t-n),Gu=n=>n[Math.floor(Math.random()*n.length)],Iv=[[320,5,.65,16],[510,8,1.2,15],[665,8,1.05,10],[852,8,.55,7],[1370,11,.68,5],[1880,11,.78,4],[2390,16,.87,3.5],[3650,16,.69,1.8],[4950,14,.52,1.3]],Dv=[[205,3,.65,24],[320,4,.68,21],[510,6,.88,18],[688,5,.67,15],[1180,8,.34,10],[2220,10,.21,4]],Fv=[[226,4,.59,25],[436,6,.94,17],[635,9,.75,13],[960,9,.6,8],[1810,12,.47,5],[3310,12,.64,3],[5350,10,.42,2]];function Nv(n,t,e,i=!1){let s=n.createBuffer(1,Math.ceil(e*Gi),Gi),r=s.getChannelData(0);for(let[o,U,l,c]of t){let d=2*Math.PI*o*Tn(.93,1.07)/Gi,h=Math.sin(d)/((i?2:7.5)*U),u=2*Math.cos(d)/(1+h),p=(1-h)/(1+h),g=i?1:Math.exp(-1e3/(Gi*c*Tn(.85,1.15))),m=l*(i?Math.sqrt(h):1)*Tn(.85,1.15),f=0,y=0,b=0,v=0;for(let w=0;w<r.length;w++){let T=!i&&w===0?1:Tn(-1,1)*(i?1:.001),L=T-y+u*b-p*v;r[w]+=m*L,y=f,f=T,v=b,b=L,m*=g}}if(!i){let o=r.slice();for(let[U,l]of[[3,.26],[7,-.25],[13,.19],[22,.15],[34,-.12],[50,.105],[65,-.063]]){let c=Math.round(Gi*(U+Tn(-1,1))/1e3);for(let d=c;d<r.length;d++)r[d]+=o[d-c]*l}}let a=0;for(let o=0;o<r.length;o++){let U=o/r.length;r[o]*=i?Math.sin(Math.PI*U):Math.min(1,o/7,(1-U)*6),a=Math.max(a,Math.abs(r[o]))}for(let o=0;o<r.length;o++)r[o]/=a||1;return s}function Bv(n){let t=(s,r,a,o)=>Array.from({length:s},()=>Nv(n,r,a,o)),e=t(16,Iv,.11);function i(s){let r=n.createBuffer(1,Math.ceil(.18*Gi),Gi),a=r.getChannelData(0);for(let o=0;o<s;o++){let U=Gu(e).getChannelData(0),l=o===0?0:Math.floor(Tn(.002,.066)*Gi),c=o===0?1.2:Tn(.28,.81);for(let d=0;d<U.length;d++)a[l+d]+=U[d]*c}return r}return{tap:e,tumble:Array.from({length:18},()=>i(3)),drop:Array.from({length:10},()=>i(9)),knock:t(8,Dv,.16),latch:t(5,Fv,.14),drive:t(4,[[143,1.8,.39],[310,2.8,.49],[480,4.6,.8],[645,4.5,.77],[920,2.4,.33]],.42,!0),slide:t(3,[[270,1.1,.5],[670,1.6,.7],[1320,1,.57],[3480,1.3,.24]],.29,!0)}}var ZU=class{constructor(t){this.context=t,this.bank=Bv(t),this.output=t.createDynamicsCompressor(),this.output.threshold.value=-8,this.output.knee.value=6,this.output.ratio.value=8,this.output.attack.value=.002,this.output.release.value=.09;let e=t.createGain();this.master=e.gain,this.master.value=.7,this.output.connect(e).connect(t.destination),this.voices=new Map,this.reset()}reset(t){this.phase=t?.release?.phase??"",this.count=t?.drawn.length??0,this.nextDrive=this.nextTap=this.nextKnock=this.nextSlide=0,this.peak=this.energy=this.ticks=0}silence(t){let e=this.context.currentTime;for(let[i,s]of this.voices)s.gain.setTargetAtTime(0,e,.003),i.stop(e+.015);this.voices.clear(),this.reset(t)}play(t,e,i=0){if(e<=.001||this.voices.size>=32)return;let s=this.context,r=s.createBufferSource();r.buffer=Gu(this.bank[t]);let a=s.createGain();a.gain.value=e,r.connect(a).connect(this.output),this.voices.set(r,a),r.onended=()=>{this.voices.delete(r),r.disconnect(),a.disconnect()},r.start(s.currentTime+i)}collect(t){this.ticks++,this.peak=Math.max(this.peak,t.impact);for(let e of t.balls){if(e.feedLane!==null||e.impact<.85)continue;let i=Math.min(7,e.impact-.85);this.energy+=i*i}}update(t,e){let i=this.context.currentTime,s=t.state==="running",r=t.release,a=r?.phase??(t.inFeed&&s?"gate":t.state),o=this.peak,U=Math.min(1,Math.sqrt(this.energy/Math.max(1,this.ticks))/8),l=Math.min(.075,this.ticks*ue);if(this.peak=this.energy=this.ticks=0,a!==this.phase&&(a==="gate"&&t.feedGate<1&&!e?(this.play("latch",.38),this.play("slide",.066),this.play("knock",.25,.095),this.play("tap",.18,.29)):a==="lift"&&!e?this.play("latch",.32):a==="rail"&&!e&&(this.play("tap",.28),this.play("tap",.18,.039)),this.phase=a),t.drawn.length>this.count&&(!e||!s)&&(this.play("latch",.34),this.play("tap",.22,.031),this.play("tap",.13,.079)),this.count=t.drawn.length,!s)return;let c=e?.4:r?.73:1;if(t.power&&i>=this.nextDrive&&(this.play("drive",c*t.power*(.126+.017*U)),this.nextDrive=i+Tn(.14,.2)),r&&!e&&i>=this.nextSlide){let u=a==="lift"?Math.abs(t.liftSpeed)/7:r.omega/5;this.play("slide",.035*Math.min(1,u)),this.nextSlide=i+.12}if(!l||!U&&!t.power)return;o>3&&i>=this.nextKnock&&(this.play("knock",c*Math.min(.25,.114+o*.013)),this.play("tap",c*Math.min(.165,o*.016),Tn(.004,.024)),this.nextKnock=i+Tn(.038,.082));let d=t.time<1&&!e,h=(d?.031:e?.07:.034)/(.48+U*.88);for(this.nextTap=Math.max(this.nextTap,i);this.nextTap<i+l;){let u=Tn(.72,1.22)*(.114+.086*U);this.play(d?"drop":"tumble",c*u*(d?.85:1),this.nextTap-i),this.nextTap+=Tn(.53,1.47)*h}}};var $u="0KFnCHVyyzOQvWoJbjXi1n",Xu="spotify:track:"+$u,Wu="\u64AD\u653E\u300AInkpot\u300B \xB7 Shocking Blue \u539F\u5531\u7248";function Yu(n,t,e){let i,s=!1,r=!0,a=!1,o=!1,U=!1,l=!1,c=0,d=!1;function h(){d||!s||!t.checked||!r||document.hidden||(a=!0,i.resume())}function u({data:y}){if(!y||y.playingURI&&y.playingURI!==Xu)return;let{position:b,duration:v,isPaused:w,isBuffering:T}=y;if(!(v>0)||!Number.isFinite(b))return;let L=b>=v||w&&b===0&&o&&c>=v-1250;if(d){w||i.pause(),L&&(l=!0);return}if(t.checked&&L){l||(l=!0,o=!1,a=r=!0,i.play());return}if(w&&o&&document.hidden&&(r=!0),o=!w,c=b,o&&U){U=!1,i.pause();return}T||(o&&b>0?(a=r=l=!1,e.hidden=!0):w&&r&&t.checked&&!document.hidden&&(e.hidden=!1))}t.addEventListener("change",()=>{e.hidden=!(t.checked&&!s&&n.querySelector("iframe")),d=!1,r=t.checked,U=!t.checked&&a,a=l=!1,t.checked?h():o&&i.pause()});function p(y){y.repeat||y.target.closest?.("label")?.contains(t)||h()}document.addEventListener("click",p,!0),document.addEventListener("keydown",p,!0),document.addEventListener("visibilitychange",h),window.addEventListener("pageshow",h);function g(){if(n.querySelector("iframe"))return;let y=document.createElement("iframe");y.src="https://open.spotify.com/embed/track/"+$u+"?theme=0",y.title=Wu,y.allow="autoplay; encrypted-media; fullscreen; picture-in-picture",n.replaceChildren(y),e.hidden=!t.checked}let m=window.setTimeout(g,4e3);window.onSpotifyIframeApiReady=y=>{clearTimeout(m),y.createController(n.firstElementChild,{uri:Xu,width:"100%",height:80,theme:"dark",preferVideo:!1},b=>{i=b;let v=n.querySelector("iframe");v?.setAttribute("title",Wu),v?.setAttribute("loading","eager"),i.addListener("playback_update",u),i.addListener("ready",()=>{s=!0,h()})})};let f=document.createElement("script");return f.src="https://open.spotify.com/embed/iframe-api/v1",f.async=!0,f.onerror=g,document.head.append(f),{duck(y){y&&!d&&s&&o&&t.checked?(d=!0,i.pause()):!y&&d&&(d=!1,o=!1,r=t.checked,l&&t.checked&&!document.hidden?i.play():h())}}}function qu(n,t){let e=document.documentElement,i=null,s=null,r=!1,a=0,o=()=>document.fullscreenElement??document.webkitFullscreenElement,U={capture:!0,passive:!1};n.addEventListener("pointerdown",f=>{!i&&f.target.closest("#machine-view,#explore")&&(s={x:window.scrollX,y:window.scrollY,at:performance.now()})},{capture:!0,passive:!0});function l(){let f=window.visualViewport;e.style.setProperty("--studio-width",(f?.width??window.innerWidth)+"px"),e.style.setProperty("--studio-height",(f?.height??window.innerHeight)+"px"),e.style.setProperty("--studio-left",(f?.offsetLeft??0)+"px"),e.style.setProperty("--studio-top",(f?.offsetTop??0)+"px")}function c(f){f.cancelable&&f.preventDefault()}function d(f){f.altKey||f.ctrlKey||f.metaKey||(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","PageUp","PageDown","Home","End"].includes(f.key)||f.code==="Space"&&!f.target.closest?.("button,a,input"))&&f.preventDefault()}function h(){i||(a++,i=s&&performance.now()-s.at<1200?s:{x:window.scrollX,y:window.scrollY},s=null,e.style.setProperty("--page-left",-i.x+"px"),e.style.setProperty("--page-top",-i.y+"px"),e.classList.add("in-studio"),l(),window.addEventListener("wheel",c,U),window.addEventListener("touchmove",c,U),window.addEventListener("keydown",d,!0),window.addEventListener("resize",l),window.visualViewport?.addEventListener("resize",l),window.visualViewport?.addEventListener("scroll",l))}function u(){if(o()!==n)return Promise.resolve();let f=document.exitFullscreen??document.webkitExitFullscreen;return f?new Promise(y=>{let b=()=>{clearTimeout(w),document.removeEventListener("fullscreenchange",v),document.removeEventListener("webkitfullscreenchange",v),y()},v=()=>{o()!==n&&b()},w=setTimeout(b,1200);document.addEventListener("fullscreenchange",v),document.addEventListener("webkitfullscreenchange",v);try{Promise.resolve(f.call(document)).then(v,b)}catch{b()}}):Promise.resolve()}function p(){let f=n.requestFullscreen??n.webkitRequestFullscreen;if(!(!f||o()))try{Promise.resolve(f.call(n,{navigationUI:"hide"})).catch(()=>{})}catch{}}function g(){if(o()===n){if(!i){u();return}r=!0,l()}else r&&(r=!1,i&&t())}document.addEventListener("fullscreenchange",g),document.addEventListener("webkitfullscreenchange",g);function m(){if(!i)return;let f=i,y=a;i=null,r=!1,window.removeEventListener("wheel",c,!0),window.removeEventListener("touchmove",c,!0),window.removeEventListener("keydown",d,!0),window.removeEventListener("resize",l),window.visualViewport?.removeEventListener("resize",l),window.visualViewport?.removeEventListener("scroll",l),e.classList.remove("in-studio");for(let v of["--page-left","--page-top","--studio-width","--studio-height","--studio-top","--studio-left"])e.style.removeProperty(v);let b=()=>{a===y&&!i&&window.scrollTo(f.x,f.y)};b(),requestAnimationFrame(b)}return{lock:h,enterNative:p,exitNative:u,unlock:m}}function Zu(n,t){let e=n.ownerDocument,i=e.defaultView,s="ontouchstart"in i,r=null,a=null;function o(){let d=a;if(r=a=null,t(0,0),n.style.setProperty("--thumb-x","0px"),n.style.setProperty("--thumb-y","0px"),d!==null&&n.hasPointerCapture?.(d))try{n.releasePointerCapture(d)}catch{}}function U(d,h){let u=n.getBoundingClientRect(),p=Math.min(u.width,u.height)*.33;if(!p){o();return}let g=d-u.left-u.width/2,m=h-u.top-u.height/2,f=1/Math.max(p,Math.hypot(g,m));t(g*f,-m*f),n.style.setProperty("--thumb-x",g*f*p+"px"),n.style.setProperty("--thumb-y",m*f*p+"px")}function l(d){if(a!==null)return;let h=p=>n.contains(p.target),u;r!==null&&(u=Array.from(d.touches).find(p=>p.identifier===r&&h(p)),u||o()),!u&&(d.type==="touchstart"||d.type==="touchmove")&&(u=Array.from(d.changedTouches).find(h),u&&(r=u.identifier)),u&&Array.from(d.changedTouches).some(p=>p.identifier===r)&&U(u.clientX,u.clientY)}if(s)for(let d of["touchstart","touchmove","touchend","touchcancel"])i.addEventListener(d,l,{capture:!0,passive:!0});n.addEventListener("pointerdown",d=>{if(!(s&&d.pointerType==="touch")&&!(d.button!==0||r!==null)){if(a!==null){if(!d.isPrimary)return;o()}a=d.pointerId;try{n.setPointerCapture(a)}catch{}U(d.clientX,d.clientY)}}),i.addEventListener("pointermove",d=>{d.pointerId===a&&(d.pointerType==="mouse"&&!d.buttons?o():U(d.clientX,d.clientY))},!0);function c(d){d.pointerId===a&&o()}for(let d of["pointerup","pointercancel"])i.addEventListener(d,c,!0);return n.addEventListener("lostpointercapture",c),n.addEventListener("contextmenu",d=>d.preventDefault()),i.addEventListener("blur",o),i.addEventListener("pagehide",o),e.addEventListener("visibilitychange",()=>{e.hidden&&o()}),o}var rt=n=>document.getElementById(n),sh="mark-six-lab:v1",Qu=8,Ov=new Intl.DateTimeFormat("zh-HK",{hour:"2-digit",minute:"2-digit",hour12:!1}),tf=window.matchMedia("(prefers-reduced-motion: reduce)"),rh=rt("machine-view"),Ye=rt("studio-dialog"),th=rt("sort-order"),Ur=!1,ef=[],kv=rt("rules-dialog"),nf=rt("result-balls"),sf=rt("selection-balls"),Hv=rt("history-list"),rf=rt("draw"),af=rt("quick");function ba(){try{return JSON.parse(window.localStorage.getItem(sh))??{}}catch{return{}}}var Qe=ba(),JU=rt("music-follow");JU.checked=(Qe.backgroundMusic??Qe.followMusic)!==!1;var zv=Yu(rt("theme-player"),JU,rt("music-hint")),ms=["smooth","hd","2d"].includes(Qe.quality)?Qe.quality:"auto",tn=Vu(rh,ms),of=n=>Array.isArray(n)?n.filter(Ha):[],di=of(Qe.tickets),Uf=()=>ve.length===6?[{bank:[],pool:ve},...di]:di,lf=[],Xi=!1,ve=ti(Qe.selection,6)?Qe.selection:[];function Ma(n,t="history"){return Array.isArray(n[t])?n[t].filter(e=>e&&Number.isFinite(e.time)&&Math.abs(e.time)<=864e13&&ti(e.numbers,7)).slice(0,Qu).map(e=>({...e,entries:e.entries?of(e.entries):null})):[]}var jU=Ma(Qe),lr=Ma(Qe,"experiments"),qe,Jn=Qe.soundEnabled!==!1;function jn(n){try{window.localStorage.setItem(sh,JSON.stringify({...ba(),...n}))}catch{}}function cf(n){document.documentElement.dataset.look=n,tn.setLook(n);for(let t of document.querySelectorAll("button[data-look]"))t.setAttribute("aria-pressed",String(t.dataset.look===n))}cf(Qe.look==="studio"?"studio":"night");for(let n of document.querySelectorAll("button[data-look]"))n.addEventListener("click",()=>{cf(n.dataset.look),jn({look:n.dataset.look}),_s=performance.now()+600});var{machine:Nt,recipe:ah,experimental:or}=fl(),gs=new _r,Ju,hr=Vh(()=>{ui.stop(),Ju=ur,ih("close"),rt("machine-state").lastElementChild.textContent="\u6162\u93E1\u91CD\u64AD",rt("current-ball").hidden=!0},()=>{ih(Ju),KU="",wa(),rt("current-ball").hidden=!1});rt("replay").onclick=()=>hr.open(gs,Nt.drawn[0]);var gn=!1,Wi=0,cr=performance.now(),_s=cr+3e3,ju=0,KU="";function QU(n,t={}){let e=document.createElement("span");return hf(e,n,t),e}function hf(n,t,{extra:e=!1,placeholder:i="\xB7"}={}){n.className=["ball",t?On(t):"empty",e?"extra":""].join(" "),n.textContent=t?ze(t):i,n.removeAttribute("aria-label"),n.removeAttribute("aria-hidden"),e?n.setAttribute("aria-label",t?`\u7279\u5225\u865F\u78BC ${ze(t)}`:"\u7279\u5225\u865F\u78BC\u5F85\u62BD"):t||n.setAttribute("aria-hidden","true")}function il(){let n=Ur?Nt.drawn:gi(Nt.drawn);th.hidden=n.length!==7,th.lastElementChild.textContent=Ur?"\u7531\u7D30\u5230\u5927":"\u51FA\u73E0\u6B21\u5E8F";let t=Array.from({length:7},(s,r)=>QU(n[r],{extra:r===6,placeholder:r===6?"\u7279":String(r+1)})),e=Nt.state==="complete"&&gs.cues.length===7&&gs.cues.at(-1).end!=null;rt("replay").hidden=!e,e&&t.forEach((s,r)=>{let a=n[r],o=document.createElement("button");o.type="button",o.className=s.className,o.textContent=s.textContent,o.title="\u91CD\u64AD "+ze(a)+" \u865F",o.setAttribute("aria-label",(r===6?"\u7279\u5225\u865F\u78BC ":"")+ze(a)+" \u865F\uFF0C\u91CD\u64AD\u7403\u8DEF"),o.onclick=()=>hr.open(gs,a),t[r]=o}),nf.replaceChildren(...t),Nt.state==="running"&&n.length&&t[n.length-1].classList.add("arrival"),rt("result-count").textContent=`${Nt.drawn.length} / ${7}`;let i=Nt.drawn.at(-1);if(rt("current-ball").hidden=i===void 0||hr.active,i!==void 0){let s=Nt.drawn.length===7;hf(rt("current-number"),i,{extra:s}),rt("current-ball").classList.toggle("special",s),rt("current-caption").textContent=s?"\u7279\u5225\u865F\u78BC":`\u7B2C ${Nt.drawn.length} \u7C92\u652A\u51FA\u865F\u78BC`}oh()}th.addEventListener("click",()=>{Ur=!Ur,rt("result-note").textContent=Ur?"\u6309\u51FA\u73E0\u6B21\u5E8F\u986F\u793A\u3002":ff.complete[1],il()});function oh(){let n=Sh(ve,Nt.drawn),t=rt("match-note"),e=Nt.state==="complete"&&ve.join()!==ef.join(),i=Nt.state==="complete"&&JSON.stringify(lf)!==JSON.stringify(di),s=Uf(),r=Nt.drawn.filter(o=>s.some(U=>U.bank.includes(o)||U.pool.includes(o))),a=rt("entries-summary");a.hidden=!di.length,a.textContent=di.length?(i||e?"\u8A66\u7B97 \xB7 ":"")+"\u5408\u5171 "+Es(s,Nt.drawn)+"\u3000\u203A":"",t.dataset.matched=String(!!n?.prize);for(let o of[nf,sf])for(let U of o.children)U.classList.toggle("hit",r.includes(Number(U.textContent))&&!U.classList.contains("empty"));if(n){let o=n.extra?" \xB7 \u4E2D\u7279\u5225\u865F\u78BC":"";t.textContent=(e?"\u8A66\u7B97 \xB7 ":"")+`${n.prize??"\u672A\u4E2D\u734E"} \xB7 \u4E2D ${n.main} \u500B\u652A\u51FA\u865F\u78BC${o}`}else if(ve.length===6){let o=Nt.drawn.filter(U=>ve.includes(U)).length;t.textContent=o?`\u66AB\u6642\u4E2D\u5497 ${o} \u500B\u865F\u78BC\u3002`:"\u5DF2\u63C0 6 \u500B\u865F\u78BC\uFF0C\u7B49\u5019\u958B\u734E\u3002"}else ve.length?t.textContent=`\u4EF2\u5DEE ${6-ve.length} \u500B\u865F\u78BC\uFF0C\u63C0\u9F4A\u6216\u6E05\u9664\u5C31\u53EF\u4EE5\u652A\u73E0\u3002`:t.textContent=di.length?"\u984D\u5916\u7D44\u5408\u5DF2\u5132\u5B58\uFF0C\u53EF\u4EE5\u76F4\u63A5\u652A\u73E0\u3002":"\u63C0 6 \u500B\u865F\u78BC\uFF0C\u958B\u734E\u5F8C\u5373\u6642\u5C0D\u734E\u3002"}function df(){let n=Nt.state==="running",t=ve.length>0&&ve.length<6;rt("draw-label").textContent=t?"\u672A\u63C0\u9F4A\u865F\u78BC":n?"\u652A\u73E0\u9032\u884C\u4E2D":Nt.state==="idle"?"\u958B\u59CB\u652A\u73E0":"\u518D\u652A\u4E00\u8F2A",rf.disabled=n||t,af.disabled=t||n&&gn,mf.forEach((e,i)=>{let s=ve.includes(Cn[i]);e.setAttribute("aria-pressed",String(s)),e.disabled=n||!s&&ve.length===6}),rt("pick-count").textContent=`${ve.length} / ${6}`,rt("clear-pick").disabled=n||ve.length===0,rt("auto-pick").disabled=n,rt("more-tickets").disabled=n,rt("entries-summary").disabled=n}function uf(){sf.replaceChildren(...Array.from({length:6},(n,t)=>QU(ve[t]))),df(),oh()}function Ta(){lr.length||(Xi=!1),rt("history-switch").hidden=!lr.length,rt("normal-rows").setAttribute("aria-pressed",String(!Xi)),rt("lab-rows").setAttribute("aria-pressed",String(Xi));let n=Xi?lr:jU;rt("history-empty").hidden=n.length>0,rt("history-count").textContent=n.length?n.length+" \u8F2A":"";let t=n.map(e=>{let i=document.createElement("li");i.className="history-row";let s=document.createElement("button");s.type="button",s.title="\u958B\u734E\u8A73\u60C5\u53CA\u4E0B\u8F09\u7D50\u679C\u5716",s.onclick=()=>zh(e,Xi,QU,o=>Sf(o,"\u5F9E\u7D00\u9304\u8F09\u5165",Nt.state==="running"));let r=document.createElement("time");r.dateTime=new Date(e.time).toISOString(),r.textContent=Ov.format(e.time);let a=document.createElement("span");return a.className="history-balls",gi(e.numbers).forEach((o,U)=>a.append(QU(o,{extra:U===6}))),s.append(r,a),i.append(s),i});Hv.replaceChildren(...t)}rt("normal-rows").onclick=()=>{Xi=!1,Ta()};rt("lab-rows").onclick=()=>{Xi=!0,Ta()};var ff={idle:["\u5DF2\u4E0A\u73E0","49 \u7C92\u865F\u78BC\u7403\u5DF2\u653E\u5165\u6A5F\u9802\u73E0\u67B6\u3002"],loading:["\u958B\u9598\u843D\u73E0","\u865F\u78BC\u7403\u7531\u6A5F\u9802\u73E0\u67B6\u8DCC\u5165\u7403\u8154\u3002"],running:["\u652A\u73E0\u4E2D","\u652A\u73E0\u9032\u884C\u4E2D\uFF0C\u865F\u78BC\u6309\u51FA\u73E0\u6B21\u5E8F\u986F\u793A\u3002"],lift:["\u4E2D\u592E\u5347\u7403","\u5347\u964D\u687F\u5C07\u5E95\u90E8\u96C6\u7403\u53E3\u5605\u865F\u78BC\u7403\u9001\u4E0A\u6A5F\u9802\u3002"],rail:["\u865F\u78BC\u7403\u5165\u8ECC","\u865F\u78BC\u7403\u6CBF\u5F27\u5F62\u8ECC\u9053\u6EFE\u5165\u5C55\u793A\u4F4D\u7F6E\u3002"],fast:["\u5FEB\u62BD\u4E2D","\u5FEB\u62BD\u4E2D\uFF0C\u7A0D\u5F8C\u986F\u793A\u5168\u90E8 7 \u500B\u865F\u78BC\u3002"],complete:["\u958B\u734E\u5B8C\u6210","\u516D\u500B\u652A\u51FA\u865F\u78BC\u5DF2\u7531\u7D30\u6392\u5230\u5927\u3002"]};function wa(){let n=Nt.state==="running",t=Nt.state;n&&(Nt.inFeed>0?t="loading":gn?t="fast":Nt.release&&(t=Nt.release.phase));let e=gn?t+"-fast":t;if(e===KU)return;KU=e;let i=rt("machine-state");i.dataset.state=t==="fast"?"running":t;let[s,r]=ff[t];i.lastElementChild.textContent=(or?"\u5BE6\u9A57 \xB7 ":"")+s,rt("result-note").textContent=r,rt("quick-label").textContent=n&&!gn?"\u52A0\u901F\u5B8C\u6210":"\u5FEB\u62BD",df()}function Vv(){let n=ba(),t=or?"experiments":"history",e=Array.isArray(n[t])?Ma(n,t):or?lr:jU,i=[{time:Date.now(),numbers:[...Nt.drawn],entries:Uf(),recipe:ah},...e].slice(0,Qu);or?lr=i:jU=i,Xi=or,jn({[t]:i}),Ta();let s=gi(Nt.drawn).slice(0,6).map(ze).join("\u3001");rt("announcement").textContent=`\u958B\u734E\u5B8C\u6210\u3002\u652A\u51FA\u865F\u78BC ${s}\u3002\u7279\u5225\u865F\u78BC ${ze(Nt.drawn[6])}\u3002`}function Uh(n){hr.close(),ui.stop(),{machine:Nt,recipe:ah,experimental:or}=fl(n),gs=new _r,KU="",Ur=!1,qe?.silence(Nt),Wi=0,gn=!1,_s=performance.now()+3e3,rt("remaining").textContent=String(49),rt("announcement").textContent="",il(),wa()}function pf(n){Jn&&sl(),rt("speak").checked&&ui.preload(),Nt.state==="running"?n&&(gn=!0):(Nt.state!=="idle"&&Uh(),gn=n,Wi=0,cr=performance.now(),ef=[...ve],lf=[...di],Nt.start(),gs.capture(Nt)),Nt.accelerated=gn,wa()}function eh(n){if(hr.active){cr=n,tn.render(hr.frame(n)),window.requestAnimationFrame(eh);return}let t=Nt.state==="running",e=Nt.inFeed>0&&(!gn||!tf.matches),i=t&&gn&&!e?22:1,s=Math.max(0,(n-cr)/1e3);Wi=Math.min(2.75,Wi+Math.min(e?.34:1,s)*i),cr=n;let r=performance.now()+Math.min(32,Math.max(10,s*180)),a=!1,o,U=t&&Jn&&qe?.context.state==="running";for(;Wi>=ue;){if(o=Nt.advance(),t&&gs.capture(Nt),U&&qe.collect(Nt),Wi-=ue,o!==void 0&&(a=!0),t&&Nt.state!=="running"){_s=n+3e3,Wi=0;break}if(i>1&&performance.now()>r)break}if(U&&qe.update(Nt,i>1),t){let l=String(Nt.balls.length);if(rt("remaining").textContent!==l&&(rt("remaining").textContent=l),a){if(rt("speak").checked){let c=Nt.drawn;Nt.state==="complete"?ui.say(gn?[50,...gi(c).slice(0,6),0,c[6]]:[0,c[6]],Aa()):gn||ui.say([c.at(-1)],Aa())}il(),Nt.state==="complete"?Vv():gn||(rt("announcement").textContent=`\u7B2C ${Nt.drawn.length} \u7C92\uFF0C${ze(Nt.drawn.at(-1))} \u865F\u3002`)}wa()}(t||Ye.matches(":modal")||n<_s||n-ju>180)&&(tn.render(Nt),ju=n),window.requestAnimationFrame(eh)}var mf=Cn.map(n=>{let t=document.createElement("button");return t.type="button",t.textContent=ze(n),t.className=`ball ${On(n)}`,t.addEventListener("click",()=>{let e=ve.includes(n)?ve.filter(i=>i!==n):[...ve,n];e.length<=6&&lh(e)}),t});rt("number-grid").append(...mf);function lh(n){ve=n.sort((t,e)=>t-e),(!ve.length||ve.length===6)&&jn({selection:ve}),uf()}rt("auto-pick").addEventListener("click",()=>lh(Eh()));rt("clear-pick").addEventListener("click",()=>lh([]));window.addEventListener("storage",n=>{n.key===sh&&(jU=Ma(ba()),lr=Ma(ba(),"experiments"),Ta())});for(let n of mi){let t=document.createElement("tr");for(let e of[n.name,String(n.main),n.extra?"\u2713":"\u2014"])t.insertCell().textContent=e;rt("prizes").append(t)}rt("open-rules").addEventListener("click",()=>kv.showModal());var tl=rt("sound"),nh=window.AudioContext??window.webkitAudioContext;function ch(){tl.setAttribute("aria-pressed",String(Jn)),tl.title=Jn?"\u95DC\u9589\u6A5F\u68B0\u8072\u6548":"\u958B\u555F\u6A5F\u68B0\u8072\u6548",rt("sound-label").textContent=Jn?"\u97F3\u6548\u958B":"\u97F3\u6548\u95DC"}function sl(){if(nh)try{qe??=new ZU(new nh),qe.master.value=rt("fx-volume").valueAsNumber/100,qe.context.state!=="running"&&qe.context.resume().catch(()=>{})}catch{Jn=!1,ch()}}ch();nh||(tl.hidden=!0);tl.addEventListener("click",()=>{Jn=!Jn,qe?.silence(Nt),Jn&&sl(),ch(),jn({soundEnabled:Jn})});JU.addEventListener("change",()=>jn({backgroundMusic:JU.checked}));var rl=rt("music-button"),Sa=rt("audio-deck");function Ca(n){Sa.hidden=!n,rl.setAttribute("aria-expanded",String(n)),n&&rt("close-audio").focus({preventScroll:!0})}rl.addEventListener("click",()=>Ca(Sa.hidden));rt("close-audio").addEventListener("click",()=>{Ca(!1),rl.focus({preventScroll:!0})});document.addEventListener("pointerdown",n=>{!Sa.hidden&&!Sa.contains(n.target)&&!rl.contains(n.target)&&Ca(!1)});document.addEventListener("keydown",n=>{n.key==="Escape"&&!Sa.hidden&&(n.preventDefault(),rt("close-audio").click())});document.addEventListener("visibilitychange",()=>{cr=performance.now(),Wi=0,document.hidden&&ui.stop(),qe&&(qe.silence(Nt),document.hidden?qe.context.suspend().catch(()=>{}):qe.context.resume().catch(()=>{}))});var hh=rt("walk-stick"),Ra=Zu(hh,(n,t)=>tn.setStick(n,t)),dr=[...document.querySelectorAll("[data-view]")],ur=tf.matches?"front":"director";function ih(n){dr.find(t=>t.dataset.view===n)?.click()}for(let n of dr)n.addEventListener("click",()=>{Ra(),ur=n.dataset.view,tn.setView(ur),_s=performance.now()+650;for(let t of dr)t.setAttribute("aria-pressed",String(t===n))});var xs=rt("explore"),el=qu(rt("studio-panel"),()=>uh()),dh=rt("navigation-tools"),gf=rt("studio-console"),vs=rt("explore-help"),xf=[...dh.querySelectorAll("[data-navigation]")],_f="walk",Qc=!1,Ea;function vf(){clearTimeout(Ea),vs.classList.remove("quiet"),Ea=setTimeout(()=>vs.classList.add("quiet"),5500)}function yf(n){Ra(),_f=n,tn.setNavigationMode(n),Ye.dataset.navMode=n;for(let e of xf)e.setAttribute("aria-pressed",String(e.dataset.navigation===n));let t=n==="walk";hh.hidden=!Ye.matches(":modal")||!t,vs.querySelector(".pointer-help").textContent=t?"\u62D6\u66F3\u671B\u56DB\u5468 \xB7 WASD \u884C\u8D70 \xB7 Shift \u5FEB\u884C \xB7 Q\uFF0FE \u5347\u964D":"\u62D6\u66F3\u74B0\u7E5E \xB7 \u6EFE\u8F2A\u62C9\u8FD1\u6307\u4F4F\u5605\u4F4D\u7F6E \xB7 \u53F3\u9375\u5E73\u79FB",vs.querySelector(".touch-help").textContent=t?"\u5DE6\u908A\u6416\u687F\u884C\u8D70 \xB7 \u53F3\u908A\u62D6\u66F3\u671B\u56DB\u5468 \xB7 \u96D9\u6307\u62C9\u8FD1":"\u55AE\u6307\u74B0\u7E5E \xB7 \u96D9\u6307\u5E73\u79FB\u6216\u7E2E\u653E",vf()}for(let n of xf)n.addEventListener("click",()=>yf(n.dataset.navigation));rt("studio-home").addEventListener("click",()=>{dr.find(n=>n.dataset.view==="front").click(),vf()});function bf(n){Ye.dataset.console=n?"open":"closed",gf.setAttribute("aria-expanded",String(n))}gf.addEventListener("click",()=>bf(Ye.dataset.console!=="open"));rh.addEventListener("studio-navigate",()=>{for(let n of dr)n.setAttribute("aria-pressed","false");clearTimeout(Ea),Ea=setTimeout(()=>vs.classList.add("quiet"),1800)});function Mf(){Ye.matches(":modal")||(Ca(!1),el.lock(),Ye.close(),Ye.removeAttribute("role"),Ye.setAttribute("aria-describedby","explore-help"),Ye.showModal(),el.enterNative(),tn.setExplore(!0),yf(_f),bf(!1),dh.hidden=!1,rt("camera-memory").hidden=!1,xs.lastElementChild.textContent="\u96E2\u958B\u73FE\u5834",xs.setAttribute("aria-expanded","true"),vs.hidden=!1,xs.focus({preventScroll:!0}))}rh.addEventListener("click",Mf);xs.addEventListener("click",()=>Ye.matches(":modal")?uh():Mf());async function uh(){if(!(Qc||!Ye.matches(":modal"))){Qc=!0,Ca(!1),await el.exitNative(),Ra(),clearTimeout(Ea),dh.hidden=!0,rt("camera-memory").hidden=!0,rt("camera-toast").hidden=!0,hh.hidden=!0,Ye.close(),Ye.removeAttribute("aria-describedby"),Ye.show(),tn.setExplore(!1),tn.setView(ur);for(let n of dr)n.setAttribute("aria-pressed",String(n.dataset.view===ur));xs.lastElementChild.textContent="\u5165\u73FE\u5834",xs.setAttribute("aria-expanded","false"),vs.hidden=!0,_s=performance.now()+750,xs.focus({preventScroll:!0}),el.unlock(),Qc=!1}}Ye.addEventListener("cancel",n=>{n.preventDefault(),uh()});rf.addEventListener("click",()=>pf(!1));af.addEventListener("click",()=>pf(!0));rt("reset").addEventListener("click",()=>Uh());for(let n of document.querySelectorAll("[data-close]"))n.onclick=()=>n.closest("dialog").close();var Sf=Hh(n=>{Uh(n),rt("studio-panel").scrollIntoView({block:"nearest"})});function Ef(){Sf(ah,Nt.state==="idle"?"\u4F7F\u7528\u76EE\u524D\u73E0\u67B6":"\u6CBF\u7528\u5462\u8F2A\u53C3\u6578",Nt.state==="running")}rt("experiments").onclick=Ef;rt("lab-link").onclick=()=>{rt("settings").close(),Ef()};kh(()=>di,n=>{di=n,jn({tickets:n}),oh()},()=>Nt.drawn);function Af(){for(let n of rt("quality").children)n.setAttribute("aria-pressed",String(ms===n.dataset.quality));rt("quality-label").textContent=tn.mode==="2d"&&ms!=="2d"?"WebGL \u66AB\u6642\u4E0D\u53EF\u7528\uFF0C\u5DF2\u6539\u7528 2D\u3002":{auto:"\u6309\u756B\u9762\u901F\u5EA6\u8ABF\u6574\u9670\u5F71\u3001\u7403\u9762\u7D30\u7BC0\u540C\u89E3\u50CF\u5EA6\u3002",smooth:"\u7C21\u5316\u7403\u9762\u540C\u53CD\u5149\uFF0C\u95DC\u9589\u52D5\u614B\u9670\u5F71\u3002",hd:"\u4FDD\u7559\u9AD8\u89E3\u50CF\u5EA6\u3001\u53CD\u5149\u540C\u52D5\u614B\u9670\u5F71\u3002","2d":"\u4F7F\u7528\u8F15\u91CF\u5E73\u9762\u756B\u9762\uFF0C\u4FDD\u7559\u76F8\u540C\u7269\u7406\u8A08\u7B97\u3002"}[ms]}rt("open-settings").onclick=()=>{Af(),rt("settings").showModal()};for(let n of rt("quality").children)n.onclick=()=>{ms=n.dataset.quality,tn.setQuality(ms),jn({quality:ms}),_s=performance.now()+1e3,Af()};var Aa=()=>rt("voice-volume").valueAsNumber/100,ui=Wh({duck:n=>zv.duck(n&&rt("duck").checked)},()=>(sl(),qe?.context),()=>{rt("voice-message").textContent="\u5EE3\u6771\u8A71\u9304\u97F3\u8F09\u5165\u5931\u6557\uFF0C\u8ACB\u518D\u8A66\u3002"});for(let n of["fx-volume","voice-volume"]){let t=rt(n);Number.isFinite(Qe[n])&&(t.value=Qe[n]),t.nextElementSibling.value=t.value+"%",t.oninput=()=>{t.nextElementSibling.value=t.value+"%",qe&&(qe.master.value=rt("fx-volume").valueAsNumber/100),ui.setLevel(Aa())},t.onchange=()=>jn({[n]:t.valueAsNumber})}for(let n of["speak","duck"]){let t=rt(n);t.checked=Qe[n]!==!1,t.onchange=()=>{jn({[n]:t.checked}),t.checked||ui.stop()}}rt("test-voice").onclick=()=>{rt("voice-message").textContent=Aa()?"":"\u8ACB\u55BA\u8A2D\u5B9A\u8ABF\u9AD8\u5EE3\u6771\u8A71\u97F3\u91CF\u3002",sl(),ui.say([0,18],Aa())};var nl=Qe.camera,Ku;function fh(n){clearTimeout(Ku);let t=rt("camera-toast");t.textContent=n,t.hidden=!1,Ku=setTimeout(()=>{t.hidden=!0},1600)}rt("recall-camera").disabled=!nl;rt("face").onclick=()=>{Ra(),tn.faceMachine(),fh("\u5DF2\u671B\u8FD4\u652A\u73E0\u6A5F")};rt("save-camera").onclick=()=>{nl=tn.snapshot(),jn({camera:nl}),rt("recall-camera").disabled=!1,fh("\u5DF2\u6536\u85CF\u76EE\u524D\u93E1\u4F4D")};rt("recall-camera").onclick=()=>{Ra(),tn.restore(nl),fh("\u5DF2\u8FD4\u56DE\u6536\u85CF\u93E1\u4F4D")};ih(ur);il();uf();Ta();wa();tn.render(Nt);window.requestAnimationFrame(eh);
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
