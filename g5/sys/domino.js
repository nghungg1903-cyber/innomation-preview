/* Section "Bài toán" dạng domino: một lỗi đầu chuỗi lan qua các bộ phận; bấm "Chặn từ đầu" để dựng lại.
   DOMINO.html({items:[[app,appName,trước,mô tả trước,sau]], sys, alert}) · DOMINO.init(shot) với shot 0 đứng, 1 đổ, 2 chặn */
(function(){
const css=`
.dmn{margin-top:36px}
.dmn-top{display:flex;justify-content:space-between;align-items:center;gap:20px;margin-bottom:22px}
.dmn-cap{font:600 11px 'IBM Plex Mono',monospace;letter-spacing:.08em;color:var(--faint);text-transform:uppercase;transition:color .4s}
.dmn.fall .dmn-cap{color:#c0304a}.dmn.stop .dmn-cap{color:var(--brand)}
.dmn-ctl{display:inline-flex;padding:5px;border-radius:99px;background:#fff;border:1px solid var(--line);position:relative}
.dmn-ctl button{all:unset;cursor:pointer;position:relative;z-index:1;height:38px;padding:0 18px;display:flex;align-items:center;gap:7px;font-size:13.5px;font-weight:600;color:#5e6c84;border-radius:99px;transition:color .3s}
.dmn-ctl .kn{position:absolute;top:5px;bottom:5px;left:5px;width:0;border-radius:99px;background:#c0304a;transition:all .45s cubic-bezier(.6,.1,.2,1);opacity:0}
.dmn.fall .dmn-ctl .kn,.dmn.stop .dmn-ctl .kn{opacity:1}.dmn.stop .dmn-ctl .kn{background:var(--brand)}
.dmn.fall .dmn-ctl button[data-a="fall"],.dmn.stop .dmn-ctl button[data-a="stop"]{color:#fff}
.dmn-row{display:grid;grid-template-columns:repeat(5,1fr);gap:16px;align-items:end;padding:26px 46px 0 4px;border-bottom:3px solid #e3e8f4;transition:border-color .4s}
.dmn.fall .dmn-row{border-color:#ecd3cf}
.dmn-c{position:relative;background:#fff;border:1px solid var(--line);border-top:3px solid #d6deef;border-radius:16px;padding:18px 18px 18px;min-height:228px;display:flex;flex-direction:column;box-shadow:0 22px 40px -26px rgba(0,26,173,.35);transform-origin:100% 100%;transition:transform .55s cubic-bezier(.55,0,.75,.3),border-color .3s,background .3s,box-shadow .3s}
.dmn-c .n{font:700 11px 'IBM Plex Mono',monospace;letter-spacing:.08em;color:var(--faint);transition:color .3s}
.dmn-c .tx{position:relative;margin-top:8px;flex:1;min-height:134px}
.dmn-c .tx>div{position:absolute;inset:0;transition:opacity .35s,transform .35s}
.dmn-c .tx .af{opacity:0;transform:translateY(8px)}
.dmn-c b{display:block;padding-right:20px;font-size:16.5px;line-height:1.35;color:var(--ink);text-wrap:balance}
.dmn-c p{font-size:13px;color:var(--muted);margin-top:8px;line-height:1.5}
.dmn-c .dap{display:flex;align-items:center;gap:6px;font-size:12px;font-weight:600;color:#5e6c84;margin-top:12px}
.dmn-c .dap svg{width:22px;height:22px}
.dmn-c .dst{position:absolute;top:14px;right:14px;width:24px;height:24px;border-radius:50%;display:grid;place-items:center;font-size:12px;font-weight:800;color:#fff;transform:scale(0);transition:transform .35s cubic-bezier(.3,1.6,.5,1)}
.dmn-c .dst i{display:none;line-height:0}.dmn.fall .dmn-c.down .dst .dmx,.dmn.stop .dmn-c .dst .dmk{display:block}
.dmn.fall .dmn-c.down{border-top-color:#c0304a;background:#fffafa}
.dmn.fall .dmn-c.down .n{color:#c0304a}
.dmn.fall .dmn-c.down .dst{background:#c0304a;transform:scale(1)}
.dmn.stop .dmn-c{border-top-color:#0e9f8a;transition:transform .7s cubic-bezier(.3,1.5,.5,1),border-color .3s,background .3s}
.dmn.stop .dmn-c .dst{background:#0e9f8a;transform:scale(1)}
.dmn.stop .dmn-c .n{color:#0e9f8a}
.dmn.stop .dmn-c:first-child{border-color:#c9d6ff;border-top-color:var(--brand);box-shadow:0 0 0 6px rgba(16,203,255,.16),0 26px 50px -26px rgba(0,26,173,.6)}
.dmn.stop .dmn-c:first-child .dst{background:var(--brand)}
.dmn.stop .dmn-c:first-child .n{color:var(--brand)}
.dmn.stop .dmn-c .tx .bf{opacity:0;transform:translateY(-8px)}
.dmn.stop .dmn-c .tx .af{opacity:1;transform:none}
.dmn-ai{display:flex;align-items:center;gap:16px;margin-top:26px;padding:16px 22px;border-radius:18px;background:#fff;border:1px solid var(--line);transition:all .45s}
.dmn-ai svg{width:40px;height:40px;flex:none}
.dmn-ai small{display:block;font:600 10.5px 'IBM Plex Mono',monospace;letter-spacing:.08em;color:var(--faint);text-transform:uppercase}
.dmn-ai b{display:block;font-size:16px;color:var(--ink);margin-top:3px;font-weight:600}
.dmn-ai .t{position:relative;flex:1;min-height:46px}
.dmn-ai .t>div{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;transition:opacity .35s}
.dmn-ai .t .s{opacity:0}
.dmn.stop .dmn-ai{border-color:#c9d6ff;box-shadow:0 24px 50px -30px rgba(0,26,173,.6)}
.dmn.stop .dmn-ai .t .f{opacity:0}.dmn.stop .dmn-ai .t .s{opacity:1}.dmn.stop .dmn-ai small{color:var(--brand)}
.dmn.fall .dmn-ai small{color:#c0304a}
@media(max-width:1080px){.dmn-row{grid-template-columns:1fr;padding:0;border:0;gap:10px}.dmn-c{min-height:0}.dmn-c .tx{min-height:96px}.dmn.fall .dmn-c.down{transform:translateX(10px) rotate(1.5deg)!important}.dmn-top{flex-direction:column;align-items:flex-start}}
`;
const st=document.createElement('style');st.textContent=css;document.head.append(st);
const ANG=[9,12,15,18,22];
window.DOMINO={
 html(c){this.c=c;const it=c.items;return `<div class="dmn" id="dmn"><div class="dmn-top"><span class="dmn-cap">${c.cap0||'Một lỗi nhỏ ở đầu chuỗi'}</span><div class="dmn-ctl"><span class="kn"></span><button data-a="fall">▶ Xem chuỗi đổ</button><button data-a="stop">✓ Chặn từ đầu</button></div></div>
 <div class="dmn-row">${it.map((d,i)=>`<div class="dmn-c"><span class="n">0${i+1}</span><span class="dst"><i class="dmx"><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></i><i class="dmk">${i===0?'<svg viewBox="0 0 24 24" width="13" height="13" fill="#fff"><path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4z"/></svg>':'<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg>'}</i></span><div class="tx"><div class="bf"><b>${d[2]}</b><p>${d[3]}</p></div><div class="af"><b>${d[4]}</b><p>${d[5]||''}</p></div></div><span class="dap">${IC(d[0])}${d[1]}</span></div>`).join('')}</div>
 <div class="dmn-ai">${IC(it[0][0])}<div class="t"><div class="f"><small>${c.fallCap||'Trước đây'}</small><b>${c.fallText}</b></div><div class="s"><small>Với ${c.sys}</small><b>${c.alert}</b></div></div></div></div>`},
 init(shot){const r=document.getElementById('dmn');if(!r)return;const cs=[...r.querySelectorAll('.dmn-c')],cap=r.querySelector('.dmn-cap'),kn=r.querySelector('.dmn-ctl .kn'),bt=[...r.querySelectorAll('.dmn-ctl button')],c=this.c;let tm=[],auto=true,lp=null;
  const clr=()=>{tm.forEach(clearTimeout);tm=[]};
  const knob=a=>{const b=bt.find(x=>x.dataset.a===a);if(!b)return;kn.style.left=b.offsetLeft+'px';kn.style.width=b.offsetWidth+'px'};
  function stand(){clr();r.classList.remove('fall','stop');cs.forEach(x=>{x.classList.remove('down');x.style.transform=''});cap.textContent=c.cap0||'Một lỗi nhỏ ở đầu chuỗi'}
  function fall(instant){clr();r.classList.remove('stop');r.classList.add('fall');knob('fall');cs.forEach(x=>{x.classList.remove('down');x.style.transform=''});cap.textContent=c.capFall||'Lỗi lan dần qua từng bộ phận';
   cs.forEach((x,i)=>{const go=()=>{x.classList.add('down');x.style.transform=`rotate(${ANG[i]}deg)`};instant?go():tm.push(setTimeout(go,250+i*420))})}
  function stop(){clr();r.classList.remove('fall');r.classList.add('stop');knob('stop');cap.textContent=c.capStop||'AI chặn từ quân đầu tiên';cs.forEach((x,i)=>{x.classList.remove('down');tm.push(setTimeout(()=>{x.style.transform=''},i*90))})}
  bt.forEach(b=>b.onclick=()=>{auto=false;clearTimeout(lp);b.dataset.a==='fall'?fall():stop()});
  if(shot!=null){if(shot>=10){fall(true);cs.forEach((x,i)=>{if(i>=shot-10){x.classList.remove('down');x.style.transform=''}})}else shot===1?fall(true):shot===2?stop():stand();return}
  const cycle=()=>{if(!auto)return;fall();lp=setTimeout(()=>{if(!auto)return;stop();lp=setTimeout(()=>{if(!auto)return;stand();lp=setTimeout(cycle,900)},6000)},250+cs.length*420+2600)};
  const io=new IntersectionObserver(e=>{if(e[0].isIntersecting){cycle();io.disconnect()}},{threshold:.45});io.observe(r);
  addEventListener('resize',()=>{if(r.classList.contains('fall'))knob('fall');if(r.classList.contains('stop'))knob('stop')})}
};
})();
