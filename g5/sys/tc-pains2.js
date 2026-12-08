/* Hệ Tài chính – thêm 3 phương án "Bài toán":
   ICEB  (D) Tảng băng ngân sách: con số báo cáo thấy và con số thật
   XRAY  (E) Soi tờ trình duyệt chi: kéo thanh để thấy điều người duyệt không thấy
   PING  (F) Hóa đơn chuyền tay: một tờ hóa đơn đi qua bao nhiêu bàn */
(function(){
const css=`
.tp-top{display:flex;justify-content:space-between;align-items:center;gap:16px;margin-bottom:16px}
.tp-cap{font:600 11px 'IBM Plex Mono',monospace;letter-spacing:.08em;color:#c0304a;text-transform:uppercase;transition:color .4s}
.tp-af .tp-cap{color:var(--brand)}
.tp-tg{display:inline-flex;padding:5px;border-radius:99px;background:#fff;border:1px solid var(--line);position:relative}
.tp-tg button{all:unset;cursor:pointer;position:relative;z-index:1;height:38px;padding:0 18px;display:flex;align-items:center;font-size:13.5px;font-weight:600;color:#5e6c84;border-radius:99px;transition:color .3s}
.tp-tg .kn{position:absolute;top:5px;bottom:5px;left:5px;width:0;border-radius:99px;background:#c0304a;transition:all .45s cubic-bezier(.6,.1,.2,1)}
.tp-af .tp-tg .kn{background:var(--brand)}
.tp-tg button.on{color:#fff}
/* ---- D · ICEB ---- */
.ice{margin-top:34px}
.ice-card{border-radius:24px;background:#fff;border:1px solid var(--line);padding:30px 34px 26px;box-shadow:0 30px 60px -40px rgba(0,26,173,.5)}
.ice-hd{display:flex;justify-content:space-between;align-items:flex-end;gap:20px}
.ice-hd small{font:600 10.5px 'IBM Plex Mono',monospace;letter-spacing:.08em;color:var(--faint);text-transform:uppercase}
.ice-hd h3{font-size:22px;color:var(--ink);margin-top:4px;letter-spacing:-.02em}
.ice-big{text-align:right}
.ice-big b{display:block;font-size:46px;letter-spacing:-.04em;line-height:1;color:#087b60;transition:color .4s}
.ice-big span{display:block;font-size:13.5px;font-weight:600;color:#087b60;margin-top:6px;transition:color .4s}
.tp-af .ice-big b,.tp-af .ice-big span{color:#c0304a}
.ice-bar{position:relative;margin:30px 0 8px;height:64px}
.ice-tr{position:absolute;inset:0;border-radius:14px;background:repeating-linear-gradient(90deg,#f3f5fa 0 calc(10% - 1px),#e6eaf3 calc(10% - 1px) 10%)}
.ice-sg{position:absolute;top:0;bottom:0;border-radius:4px;display:flex;align-items:center;padding:0 14px;font-size:12.5px;font-weight:700;color:#fff;white-space:nowrap;overflow:hidden;transition:width .8s cubic-bezier(.6,.1,.2,1),opacity .4s}
.ice-sg.s0{left:0;border-radius:14px 4px 4px 14px;background:linear-gradient(90deg,#7a4ff0,#9b7bff)}
.ice-sg.h{width:0!important;opacity:0}
.tp-af .ice-sg.h{opacity:1}
.ice-lim{position:absolute;top:-16px;bottom:-16px;width:2px;background:var(--ink);left:calc(100%/1.1)}
.ice-lim span{position:absolute;bottom:-24px;left:50%;transform:translateX(-50%);font:600 10.5px 'IBM Plex Mono',monospace;color:var(--ink);white-space:nowrap}
.ice-ax{display:flex;justify-content:space-between;font:500 10.5px 'IBM Plex Mono',monospace;color:var(--faint);padding-right:calc(100% - 100%/1.1 - 14px)}
.ice-src{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:24px}
.ice-src>div{position:relative;padding:16px;border-radius:16px;border:1px solid var(--line);background:#fafbfe;transition:all .45s}
.ice-src .hd{display:flex;align-items:center;gap:8px;font-size:13px;font-weight:700;color:var(--ink)}
.ice-src .hd svg{width:28px;height:28px}
.ice-src .hd i{margin-left:auto;width:12px;height:12px;border-radius:4px;flex:none}
.ice-src b{display:block;font-size:20px;letter-spacing:-.02em;color:var(--ink);margin-top:10px}
.ice-src p{font-size:12.5px;color:var(--muted);margin-top:3px;line-height:1.45}
.ice-src em{position:absolute;top:14px;right:14px;font-style:normal;font:600 10px 'IBM Plex Mono',monospace;letter-spacing:.06em;padding:3px 8px;border-radius:99px;background:#eef1f7;color:var(--faint)}
.ice-src>div.hid{opacity:.45;filter:grayscale(1)}
.tp-af .ice-src>div.hid{opacity:1;filter:none;background:#fff;border-color:#d6e0ff;box-shadow:0 16px 34px -24px rgba(0,26,173,.5)}
.ice-src>div.hid em{background:#fff1f3;color:#c0304a}
.ice-ft{display:flex;align-items:center;gap:14px;margin-top:22px;padding:14px 18px;border-radius:16px;background:#fff5f6;border:1px solid #f3d5da;font-size:14.5px;font-weight:600;color:#8c1f33;transition:all .4s}
.ice-ft svg{width:34px;height:34px;flex:none}
.tp-af .ice-ft{background:#eef3ff;border-color:#d6e0ff;color:var(--brand)}
/* ---- E · XRAY ---- */
.xr{margin-top:34px;display:grid;grid-template-columns:320px 1fr;gap:34px;align-items:center}
.xr-l h3{font-size:24px;letter-spacing:-.02em;color:var(--ink);line-height:1.25}
.xr-l p{font-size:15px;color:var(--muted);margin-top:12px;line-height:1.6}
.xr-lg{display:grid;gap:10px;margin-top:22px}
.xr-lg div{display:flex;gap:10px;align-items:center;font-size:13.5px;font-weight:600;color:var(--ink)}
.xr-lg i{width:26px;height:26px;border-radius:8px;display:grid;place-items:center;font-style:normal;font-size:12px;font-weight:800}
.xr-box{position:relative;aspect-ratio:16/10;border-radius:22px;overflow:hidden;border:1px solid var(--line);box-shadow:0 30px 60px -36px rgba(0,26,173,.55);user-select:none;cursor:ew-resize;background:#fff}
.xr-ly{position:absolute;inset:0;padding:26px 30px;display:flex;flex-direction:column}
.xr-p{background:#fbf8f1;font-family:'Times New Roman',serif;color:#2b2b2b}
.xr-p .t{text-align:center;font-weight:700;font-size:20px;letter-spacing:.02em}
.xr-p .s{text-align:center;font-size:13px;color:#6b6b6b;margin-top:2px}
.xr-p .f{display:grid;grid-template-columns:150px 1fr;gap:9px 14px;margin-top:22px;font-size:15px}
.xr-p .f span{color:#6b6b6b}
.xr-p .f b{font-weight:600;border-bottom:1px dotted #bbb}
.xr-p .att{margin-top:18px;font-size:13.5px;color:#6b6b6b;font-style:italic}
.xr-p .sg{margin-top:auto;display:grid;grid-template-columns:repeat(3,1fr);text-align:center;font-size:12.5px;gap:10px}
.xr-p .sg div{height:70px;display:flex;flex-direction:column;justify-content:space-between}
.xr-p .sg em{font-family:'Brush Script MT',cursive;font-size:24px;color:#1f3d8a;font-style:normal}
.xr-p .q{position:absolute;width:30px;height:30px;border-radius:50%;background:#c0304a;color:#fff;font:800 15px Inter;display:grid;place-items:center;box-shadow:0 0 0 6px rgba(192,48,74,.15)}
.xr-a{background:#fff;clip-path:inset(0 0 0 var(--x,50%));font-family:Inter}
.xr-a .hd{display:flex;align-items:center;gap:10px}
.xr-a .hd>svg{width:34px;height:34px;flex:none}
.xr-a .hd b{font-size:17px;color:var(--ink)}
.xr-a .hd span{margin-left:auto;font:600 10.5px 'IBM Plex Mono',monospace;padding:4px 9px;border-radius:99px;background:#fff4dd;color:#9a5b00}
.xr-a .am{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:14px}
.xr-a .am div{padding:10px 12px;border:1px solid #eef1f6;border-radius:10px;font-size:12px}
.xr-a .am small{display:block;color:#8a94aa;font-size:10.5px}
.xr-a .am b{font-size:13.5px;color:var(--ink)}
.xr-a .ck{display:grid;gap:0;margin-top:12px;border:1px solid #eef1f6;border-radius:12px;overflow:hidden}
.xr-a .ck div{display:grid;grid-template-columns:24px 1fr auto;gap:10px;align-items:center;padding:9px 12px;font-size:13px;border-top:1px solid #f1f3f8}
.xr-a .ck div:first-child{border-top:0}
.xr-a .ck i{width:20px;height:20px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:11px;font-weight:800;background:#e7f8ef;color:#087b60}
.xr-a .ck .w i{background:#fff4dd;color:#b26a00}
.xr-a .ck .w{background:#fffbf2}
.xr-a .ck small{color:#8a94aa;font-size:11.5px}
.xr-a .ai{margin-top:auto;display:flex;gap:10px;align-items:center;padding:11px 14px;border-radius:12px;background:#eef3ff;border:1px solid #d6e0ff;font-size:13px;font-weight:600;color:var(--brand)}
.xr-a .ai svg{width:26px;height:26px;flex:none}
.xr-h{position:absolute;top:0;bottom:0;left:var(--x,50%);width:3px;margin-left:-1.5px;background:var(--brand);z-index:3}
.xr-h:after{content:"⟷";position:absolute;top:50%;left:50%;width:44px;height:44px;transform:translate(-50%,-50%);border-radius:50%;background:var(--brand);color:#fff;display:grid;place-items:center;font-size:18px;font-weight:700;box-shadow:0 0 0 6px rgba(16,203,255,.25)}
.xr-tag{position:absolute;bottom:14px;z-index:2;font:600 10.5px 'IBM Plex Mono',monospace;letter-spacing:.08em;padding:5px 10px;border-radius:99px}
.xr-tag.l{left:14px;background:#fff1f3;color:#c0304a}.xr-tag.r{right:14px;background:var(--brand);color:#fff}
/* ---- F · PING ---- */
.pg{margin-top:34px;border-radius:24px;background:#fff;border:1px solid var(--line);padding:26px 30px 24px;box-shadow:0 30px 60px -40px rgba(0,26,173,.5)}
.pg-st{position:relative;height:330px}
.pg-st svg.w{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.pg-d{position:absolute;top:196px;width:132px;margin-left:-66px;text-align:center;z-index:2}
.pg-d .ic{width:58px;height:58px;margin:0 auto;border-radius:18px;background:#fff;border:1px solid var(--line);display:grid;place-items:center;box-shadow:0 14px 28px -18px rgba(0,26,173,.5);transition:all .3s}
.pg-d .ic svg{width:40px;height:40px}
.pg-d b{display:block;font-size:13.5px;color:var(--ink);margin-top:8px}
.pg-d small{display:block;font-size:11.5px;color:var(--faint)}
.pg-d.on .ic{border-color:#c0304a;box-shadow:0 0 0 6px rgba(192,48,74,.12)}
.tp-af .pg-d.on .ic{border-color:var(--brand);box-shadow:0 0 0 6px rgba(16,203,255,.18)}
.pg-d.dim{opacity:.35}
.pg-d.pul .ic{border-color:#bfe9ff}
.pg-d.pul:before{content:"✦ AI tự lấy";position:absolute;top:-30px;left:50%;transform:translateX(-50%);white-space:nowrap;font:600 10px 'IBM Plex Mono',monospace;letter-spacing:.04em;padding:3px 8px;border-radius:99px;background:#eef3ff;color:var(--brand)}
.pg-dot{position:absolute;z-index:3;width:44px;height:30px;margin:-15px 0 0 -22px;border-radius:7px;background:#fff;border:1.5px solid #c0304a;display:grid;place-items:center;font:700 9.5px 'IBM Plex Mono',monospace;color:#c0304a;box-shadow:0 10px 20px -10px rgba(0,0,0,.4);transition:left .75s cubic-bezier(.5,0,.3,1),top .75s cubic-bezier(.5,0,.3,1),border-color .3s,color .3s}
.tp-af .pg-dot{border-color:var(--brand);color:var(--brand)}
.pg-bb{position:absolute;z-index:4;top:42px;max-width:250px;padding:10px 13px;border-radius:12px 12px 12px 3px;background:#fff5f6;border:1px solid #f3d5da;font-size:13px;font-weight:600;color:#8c1f33;line-height:1.4;transform:translateX(-50%);transition:left .6s,opacity .3s}
.pg-bb small{display:block;font:600 10px 'IBM Plex Mono',monospace;letter-spacing:.06em;color:#c0304a;margin-bottom:2px;text-transform:uppercase}
.tp-af .pg-bb{background:#eef3ff;border-color:#d6e0ff;color:var(--brand)}.tp-af .pg-bb small{color:var(--brand)}
.pg-ct{display:flex;gap:12px;margin-top:6px}
.pg-ct div{flex:1;display:flex;align-items:baseline;gap:10px;padding:14px 18px;border-radius:16px;background:#fafbfe;border:1px solid var(--line)}
.pg-ct b{font-size:30px;letter-spacing:-.03em;color:#c0304a;transition:color .3s}
.tp-af .pg-ct b{color:var(--brand)}
.pg-ct span{font-size:13.5px;color:var(--muted);font-weight:600}
@media(max-width:720px){.ice-card{padding:22px 18px}.ice-src{grid-template-columns:1fr!important}.ice-src em{position:static!important;display:inline-block;margin-top:8px}.ice-big b{font-size:38px}.ice-sg{font-size:11px;padding:0 10px}.ice-bar{height:54px}.ice-lim span{left:auto;right:0;transform:none}.ice-ft{font-size:13.5px;padding:12px 14px}}
@media(max-width:1080px){.xr{grid-template-columns:1fr}.ice-src{grid-template-columns:1fr 1fr}.ice-hd{flex-direction:column;align-items:flex-start}.ice-big{text-align:left}.tp-top{flex-direction:column;align-items:flex-start}.pg{overflow-x:auto}.pg-st,.pg-ct{min-width:900px}}
`;
const st=document.createElement('style');st.textContent=css;document.head.append(st);
const TG=(a,b)=>`<div class="tp-tg"><span class="kn"></span><button>${a}</button><button>${b}</button></div>`;
/* bộ điều khiển chung: trước / sau, tự chạy khi cuộn tới */
function ctl(r,before,after,durA,durB,shot){const bt=[...r.querySelectorAll('.tp-tg button')],kn=r.querySelector('.tp-tg .kn');let auto=true,lp;
 const knob=m=>{const b=bt[m];bt.forEach((x,i)=>x.classList.toggle('on',i===m));kn.style.left=b.offsetLeft+'px';kn.style.width=b.offsetWidth+'px'};
 const B=()=>{r.classList.remove('tp-af');knob(0);before()},A=i=>{r.classList.add('tp-af');knob(1);after(i)};
 bt.forEach((b,i)=>b.onclick=()=>{auto=false;clearTimeout(lp);i?A():B()});addEventListener('resize',()=>knob(r.classList.contains('tp-af')?1:0));
 if(shot!=null){shot?A(true):B();return}
 B();const cyc=()=>{if(!auto)return;A();lp=setTimeout(()=>{if(!auto)return;B();lp=setTimeout(cyc,durB)},durA)};
 const io=new IntersectionObserver(e=>{if(e[0].isIntersecting){lp=setTimeout(cyc,durB);io.disconnect()}},{threshold:.4});io.observe(r)}

/* ===== D · ICEB ===== */
window.ICEB={
 html(c){this.c=c;const L=c.limit,sc=v=>v/L/1.1*100;let x=sc(c.seen[0]);
  const seg=c.hidden.map((h,i)=>{const s=`<div class="ice-sg h" data-w="${sc(h[2])}" style="left:${x}%;width:${sc(h[2])}%;background:${h[3]}"></div>`;x+=sc(h[2]);return s}).join('');
  return `<div class="ice" id="ice"><div class="tp-top"><span class="tp-cap">${c.capB}</span>${TG('Báo cáo thấy','Hệ Tài chính thấy')}</div>
  <div class="ice-card"><div class="ice-hd"><div><small>${c.k}</small><h3>${c.t}</h3></div><div class="ice-big"><b>${c.pctB}</b><span>${c.subB}</span></div></div>
  <div class="ice-bar"><div class="ice-tr"></div><div class="ice-sg s0" style="width:${sc(c.seen[0])}%">${c.seen[1]}</div>${seg}<div class="ice-lim"><span>Ngân sách ${c.limitTxt}</span></div></div>
  <div class="ice-ax"><span>0</span><span>50%</span><span></span></div>
  <div class="ice-src"><div>${'<div class="hd">'+IC(c.seen[2])+c.seen[3]+'<i style="background:#7a4ff0"></i></div>'}<b>${c.seen[4]}</b><p>${c.seen[5]}</p></div>${c.hidden.map(h=>`<div class="hid"><div class="hd">${IC(h[0])}${h[1]}<i style="background:${h[3]}"></i></div><b>${h[4]}</b><p>${h[5]}</p><em>${c.hidTag}</em></div>`).join('').replace(/<em>/g,'<em style="top:auto;bottom:14px">')}</div>
  <div class="ice-ft">${IC('BUD')}<span>${c.ftB}</span></div></div></div>`},
 init(shot){const r=document.getElementById('ice');if(!r)return;const c=this.c,sg=[...r.querySelectorAll('.ice-sg.h')],big=r.querySelector('.ice-big b'),sub=r.querySelector('.ice-big span'),ft=r.querySelector('.ice-ft span'),cap=r.querySelector('.tp-cap');let tm=[];
  const clr=()=>{tm.forEach(clearTimeout);tm=[]};
  ctl(r,()=>{clr();sg.forEach(s=>s.classList.add('h'));big.textContent=c.pctB;sub.textContent=c.subB;ft.textContent=c.ftB;cap.textContent=c.capB},
   inst=>{clr();cap.textContent=c.capA;ft.textContent=c.ftA;sg.forEach((s,i)=>{const go=()=>s.classList.remove('h');inst?go():tm.push(setTimeout(go,250+i*650))});const fin=()=>{big.textContent=c.pctA;sub.textContent=c.subA};inst?fin():tm.push(setTimeout(fin,250+sg.length*650))},
   6500,4200,shot)}
};

/* ===== E · XRAY ===== */
window.XRAY={
 html(c){this.c=c;return `<div class="xr" id="xr"><div class="xr-l"><h3>${c.h}</h3><p>${c.p}</p><div class="xr-lg"><div><i style="background:#fff1f3;color:#c0304a">?</i>Tờ trình: chỉ có số tiền và chữ ký</div><div><i style="background:#eef3ff;color:var(--brand)">✦</i>Hệ Tài chính: đủ căn cứ để quyết định</div></div></div>
 <div class="xr-box" style="--x:50%"><div class="xr-ly xr-p"><div class="t">GIẤY ĐỀ NGHỊ THANH TOÁN</div><div class="s">Số: 1211/ĐNTT · Ngày 03/12/2026</div><div class="f">${c.paper.map(f=>`<span>${f[0]}</span><b>${f[1]}</b>`).join('')}</div><div class="att">Chứng từ kèm theo: xem email ngày 02/12</div><div class="sg"><div>Người đề nghị<em>đã ký</em></div><div>Kế toán trưởng<em>đã ký</em></div><div>Giám đốc Tài chính<span style="color:#aaa">(ký, ghi rõ họ tên)</span></div></div>${c.q.map(q=>`<span class="q" style="left:${q[0]}%;top:${q[1]}%">?</span>`).join('')}</div>
 <div class="xr-ly xr-a"><div class="hd">${IC('ACC')}<b>ĐNTT-1211 · Thiết bị Đông Á</b><span>CHỜ GIÁM ĐỐC TÀI CHÍNH</span></div><div class="am">${c.am.map(a=>`<div><small>${a[0]}</small><b>${a[1]}</b></div>`).join('')}</div><div class="ck">${c.ck.map(k=>`<div class="${k[2]?'w':''}"><i>${k[2]?'!':'✓'}</i><span>${k[0]}</span><small>${k[1]}</small></div>`).join('')}</div><div class="ai">${IC('ACC')}<span>${c.ai}</span></div></div>
 <div class="xr-h"></div><span class="xr-tag l">TỜ TRÌNH GIẤY</span><span class="xr-tag r">VỚI HỆ TÀI CHÍNH</span></div></div>`},
 init(shot){const r=document.getElementById('xr');if(!r)return;const bx=r.querySelector('.xr-box');let auto=true,raf,t0;
  const set=p=>bx.style.setProperty('--x',Math.max(0,Math.min(100,p))+'%');
  if(shot!=null){set(shot);return}
  let drag=false;const mv=e=>{if(!drag)return;const b=bx.getBoundingClientRect(),x=(e.touches?e.touches[0].clientX:e.clientX);set((x-b.left)/b.width*100)};
  bx.addEventListener('pointerdown',e=>{drag=true;auto=false;cancelAnimationFrame(raf);mv(e)});addEventListener('pointermove',mv);addEventListener('pointerup',()=>drag=false);
  const loop=t=>{if(!auto)return;t0=t0||t;const k=((t-t0)/9000)%1;set(50-47*Math.cos(k*2*Math.PI));raf=requestAnimationFrame(loop)};
  const io=new IntersectionObserver(e=>{if(e[0].isIntersecting){raf=requestAnimationFrame(loop);io.disconnect()}},{threshold:.4});io.observe(r)}
};

/* ===== F · PING ===== */
window.PING={
 html(c){this.c=c;const n=c.desks.length,X=i=>(i+.5)/n*100;this.X=X;
  return `<div class="pg" id="pg"><div class="tp-top"><span class="tp-cap">${c.capB}</span>${TG('Cách làm hiện tại','Với hệ Tài chính')}</div>
  <div class="pg-st"><svg class="w" viewBox="0 0 1000 330" preserveAspectRatio="none"></svg>${c.desks.map((d,i)=>`<div class="pg-d" style="left:${X(i)}%">${IC(d[0])}<b>${d[1]}</b><small>${d[2]}</small></div>`).join('').replace(/<div class="pg-d" style="([^"]+)">(<svg[^]*?<\/svg>)/g,'<div class="pg-d" style="$1"><div class="ic">$2</div>')}<div class="pg-dot">HĐĐT</div><div class="pg-bb"><small></small><span></span></div></div>
  <div class="pg-ct"><div><b class="n1">0</b><span>lần chuyển tay</span></div><div><b class="n2">0</b><span>người phải hỏi lại</span></div><div><b class="n3">0</b><span>bản sao chứng từ</span></div></div></div>`},
 init(shot){const r=document.getElementById('pg');if(!r)return;const c=this.c,X=this.X,ds=[...r.querySelectorAll('.pg-d')],dot=r.querySelector('.pg-dot'),bb=r.querySelector('.pg-bb'),sv=r.querySelector('svg.w'),cap=r.querySelector('.tp-cap'),n=[1,2,3].map(i=>r.querySelector('.n'+i));let tm=[];
  const clr=()=>{tm.forEach(clearTimeout);tm=[]};
  const arc=(a,b,k,col)=>{const x1=X(a)*10,x2=X(b)*10,h=60+Math.abs(b-a)*22+(k%2)*14,y=190;return `<path d="M${x1} ${y} C${x1} ${y-h} ${x2} ${y-h} ${x2} ${y}" fill="none" stroke="${col}" stroke-width="2" stroke-dasharray="6 6" vector-effect="non-scaling-stroke" opacity=".75"/>`};
  const go=(path,msgs,cnt,col,inst)=>{clr();sv.innerHTML='';ds.forEach(d=>d.classList.remove('on','dim','pul'));
   if(c.dimA&&col!=='#c0304a')ds.forEach((d,i)=>{if(!path.includes(i))d.classList.add('pul')});
   const at=(s,last)=>{const p=path[s];dot.style.left=X(p)+'%';dot.style.top='150px';ds.forEach((d,i)=>d.classList.toggle('on',i===p));if(s)sv.innerHTML+=arc(path[s-1],p,s,col);const m=msgs[s];if(m){bb.style.opacity=1;bb.style.left=Math.min(Math.max(X(p),14),86)+'%';bb.querySelector('small').textContent=m[0];bb.querySelector('span').textContent=m[1]}const f=last?1:s/(path.length-1);n.forEach((e,i)=>e.textContent=Math.round(cnt[i]*f))};
   if(inst){path.forEach((_,s)=>{if(s)sv.innerHTML+=arc(path[s-1],path[s],s,col)});at(path.length-1,true);return}
   path.forEach((_,s)=>tm.push(setTimeout(()=>at(s,s===path.length-1),s*1100)))};
  ctl(r,()=>{cap.textContent=c.capB;go(c.pathB,c.msgB,c.cntB,'#c0304a')},inst=>{cap.textContent=c.capA;go(c.pathA,c.msgA,c.cntA,'#001AAD',inst)},c.pathA.length*1100+4500,c.pathB.length*1100+3200,shot)}
};
})();
