/* Hệ Vận hành – 3 phương án "Bài toán":
   TRAIL (A) Một tờ trình đi qua các cấp duyệt theo ngày
   FDAY  (B) Ngày đầu đi làm của nhân viên mới
   SLIP  (C) Phiếu lương ghép từ nhiều nguồn */
(function(){
const css=`
.vp-top{display:flex;justify-content:space-between;align-items:center;gap:16px;margin-bottom:16px}
.vp-cap{font:600 11px 'IBM Plex Mono',monospace;letter-spacing:.08em;color:#c0304a;text-transform:uppercase;transition:color .4s}
.vp-af .vp-cap{color:var(--brand)}
.vp-tg{display:inline-flex;padding:5px;border-radius:99px;background:#fff;border:1px solid var(--line);position:relative}
.vp-tg button{all:unset;cursor:pointer;position:relative;z-index:1;height:38px;padding:0 18px;display:flex;align-items:center;font-size:13.5px;font-weight:600;color:#5e6c84;border-radius:99px;transition:color .3s;white-space:nowrap}
.vp-tg .kn{position:absolute;top:5px;bottom:5px;left:5px;width:0;border-radius:99px;background:#c0304a;transition:all .45s cubic-bezier(.6,.1,.2,1)}
.vp-af .vp-tg .kn{background:var(--brand)}
.vp-tg button.on{color:#fff}
.vp-card{border-radius:24px;background:#fff;border:1px solid var(--line);box-shadow:0 30px 60px -40px rgba(0,26,173,.5)}
/* ---- A · TRAIL ---- */
.trl{margin-top:34px}
.trl .vp-card{display:grid;grid-template-columns:270px 1fr}
.trl-l{padding:28px;border-right:1px solid var(--line);display:flex;flex-direction:column}
.trl-l small{font:600 10.5px 'IBM Plex Mono',monospace;letter-spacing:.08em;color:var(--faint);text-transform:uppercase}
.trl-l h3{font-size:19px;color:var(--ink);margin-top:6px;line-height:1.3}
.trl-l .big{margin-top:26px}
.trl-l .big b{display:block;font-size:56px;letter-spacing:-.04em;line-height:1;color:#c0304a;transition:color .4s}
.trl-l .big span{font-size:13.5px;color:var(--muted);font-weight:600}
.vp-af .trl-l .big b{color:var(--brand)}
.trl-l .nt{margin-top:auto;padding:13px 15px;border-radius:14px;background:#fff5f6;border:1px solid #f3d5da;font-size:13.5px;font-weight:600;color:#8c1f33;line-height:1.45;transition:all .4s}
.vp-af .trl-l .nt{background:#eef3ff;border-color:#d6e0ff;color:var(--brand)}
.trl-r{padding:22px 26px 24px}
.trl-hd{display:grid;grid-template-columns:170px 1fr;font:600 10.5px 'IBM Plex Mono',monospace;color:var(--faint);letter-spacing:.04em}
.trl-hd div{display:grid;grid-template-columns:repeat(var(--n),1fr)}
.trl-hd span{text-align:center;padding-bottom:8px;border-bottom:1px solid var(--line)}
.trl-row{display:grid;grid-template-columns:170px 1fr;align-items:center;min-height:74px;border-bottom:1px dashed #edf0f6}
.trl-row .who{display:flex;align-items:center;gap:10px;font-size:13.5px;font-weight:700;color:var(--ink);line-height:1.3}
.trl-row .who i{width:32px;height:32px;border-radius:10px;background:var(--lav);color:var(--brand);display:grid;place-items:center;font-style:normal;font-size:11px;font-weight:800;flex:none}
.trl-tk{position:relative;height:100%;background:repeating-linear-gradient(90deg,transparent 0 calc(100%/var(--n) - 1px),#f1f3f8 calc(100%/var(--n) - 1px) calc(100%/var(--n)))}
.trl-b{position:absolute;top:50%;height:30px;margin-top:-15px;border-radius:8px;display:flex;align-items:center;gap:6px;padding:0 10px;font-size:12px;font-weight:600;white-space:nowrap;overflow:hidden;transition:left .8s cubic-bezier(.6,.1,.2,1),width .8s cubic-bezier(.6,.1,.2,1),background .4s,color .4s}
.trl-b.w{background:repeating-linear-gradient(45deg,#ffe8ec 0 8px,#fff3f5 8px 16px);color:#a0233b;border:1px solid #f3d0d7}
.trl-b.d{background:#c0304a;color:#fff}
.vp-af .trl-b.w{background:#eef3ff;color:var(--brand);border-color:#d6e0ff}
.vp-af .trl-b.d{background:var(--brand)}
/* ---- B · FDAY ---- */
.fdy{margin-top:34px}
.fdy .vp-card{display:grid;grid-template-columns:300px 1fr;overflow:hidden}
.fdy-l{padding:28px;background:linear-gradient(160deg,#fff5f7,#fff);border-right:1px solid var(--line);display:flex;flex-direction:column;transition:background .5s}
.vp-af .fdy-l{background:linear-gradient(160deg,#eef3ff,#fff)}
.fdy-av{width:72px;height:72px;border-radius:22px;background:#fff;border:1px solid var(--line);display:grid;place-items:center;font-size:22px;font-weight:800;color:var(--brand);box-shadow:0 16px 30px -20px rgba(0,26,173,.6)}
.fdy-l small{display:block;margin-top:18px;font:600 10.5px 'IBM Plex Mono',monospace;letter-spacing:.08em;color:var(--faint);text-transform:uppercase}
.fdy-l h3{font-size:22px;color:var(--ink);margin-top:4px}
.fdy-l p{font-size:13.5px;color:var(--muted);margin-top:4px}
.fdy-clk{display:flex;align-items:baseline;gap:8px;margin-top:22px}
.fdy-clk b{font-size:44px;letter-spacing:-.04em;color:var(--ink);line-height:1}
.fdy-clk span{font-size:13px;color:var(--muted);font-weight:600}
.fdy-q{margin-top:auto;padding:14px 16px;border-radius:14px 14px 14px 4px;background:#fff;border:1px solid #f3d5da;font-size:14px;font-weight:600;color:#8c1f33;line-height:1.45;transition:all .4s}
.vp-af .fdy-q{border-color:#d6e0ff;color:var(--brand)}
.fdy-r{padding:24px 26px}
.fdy-g{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.fdy-t{position:relative;padding:18px;border-radius:18px;border:1px dashed #efc9d1;background:#fffafb;min-height:150px;display:flex;flex-direction:column;transition:all .45s}
.fdy-t .ic{width:44px;height:44px;border-radius:13px;background:#fff;border:1px solid #f1dbe0;display:grid;place-items:center;color:#c0304a;transition:all .45s}
.fdy-t .ic svg{width:22px;height:22px}
.fdy-t b{font-size:15px;color:var(--ink);margin-top:12px}
.fdy-t .s{position:relative;margin-top:4px;min-height:38px;font-size:12.5px;line-height:1.45}
.fdy-t .s span{position:absolute;inset:0;transition:opacity .35s,transform .35s}
.fdy-t .s .y{color:#a0233b}.fdy-t .s .n{color:var(--muted);opacity:0;transform:translateY(6px)}
.fdy-t em{margin-top:auto;align-self:flex-start;font-style:normal;font:600 10px 'IBM Plex Mono',monospace;letter-spacing:.06em;padding:4px 9px;border-radius:99px;background:#ffe8ec;color:#c0304a;transition:all .35s}
.fdy-t.ok{border:1px solid #d6e0ff;background:#fff;box-shadow:0 16px 34px -26px rgba(0,26,173,.55)}
.fdy-t.ok .ic{background:var(--brand);border-color:var(--brand);color:#fff}
.fdy-t.ok .s .y{opacity:0;transform:translateY(-6px)}.fdy-t.ok .s .n{opacity:1;transform:none}
.fdy-t.ok em{background:#e7f8ef;color:#087b60}
/* ---- C · SLIP ---- */
.slp-run{margin-top:34px;position:relative}
.slp-ct{display:flex;align-items:center;gap:10px;height:40px;padding:0 16px;border-radius:99px;background:#fff;border:1px solid var(--line);font-size:13px;color:var(--muted);white-space:nowrap}
.slp-ct b{font:700 13px 'IBM Plex Mono',monospace;color:#c0304a;transition:color .4s}
.slp-ct .bar{width:84px;height:6px;border-radius:99px;background:#eef1f7;overflow:hidden}
.slp-ct .bar i{display:block;height:100%;width:0;border-radius:99px;background:linear-gradient(90deg,#10CBFF,#001AAD);transition:width .45s cubic-bezier(.5,0,.3,1)}
.vp-af .slp-ct b{color:var(--brand)}
.slp-re{all:unset;display:block;width:max-content;margin:14px auto 0;padding:6px 14px;border-radius:99px;cursor:pointer;font:600 10.5px 'IBM Plex Mono',monospace;letter-spacing:.08em;color:var(--brand);text-transform:uppercase;opacity:0;pointer-events:none;transition:opacity .4s}
.slp-re:hover{background:#eef3ff}
.vp-af .slp-re{opacity:1;pointer-events:auto}
.pinm .slp-re{display:none}
.slp-run.pinm{margin-top:24px}.pinm .slp .vp-card{padding:24px 30px}.pinm .slp-s{padding:10px 14px}.pinm .vp-top{margin-bottom:12px}
.slp .vp-card{position:relative;display:grid;grid-template-columns:1fr 430px;gap:60px;padding:30px 34px}
.slp-src{display:grid;gap:10px;align-content:center}
.slp-s{display:grid;grid-template-columns:38px 1fr auto;gap:12px;align-items:center;padding:12px 14px;border-radius:14px;border:1px solid var(--line);background:#fafbfe;transition:all .5s cubic-bezier(.5,0,.3,1)}
.slp-s svg{width:36px;height:36px}
.slp-s b{display:block;font-size:13.5px;color:var(--ink)}
.slp-s small{display:block;font-size:12px;color:var(--muted);margin-top:2px}
.slp-s em{font-style:normal;font:600 10px 'IBM Plex Mono',monospace;letter-spacing:.04em;padding:4px 8px;border-radius:99px;background:#ffe8ec;color:#c0304a;white-space:nowrap;transition:all .35s}
.slp-s:nth-child(odd){transform:rotate(-1.4deg) translateX(-6px)}.slp-s:nth-child(even){transform:rotate(1.2deg) translateX(8px)}
.slp-s.lk{transform:none;background:#fff;border-color:#d6e0ff}
.slp-s.lk em{background:#eef3ff;color:var(--brand)}
.slp-p{position:relative;z-index:2;border-radius:18px;background:#fff;border:1px solid var(--line);box-shadow:0 26px 50px -30px rgba(0,26,173,.5);overflow:hidden}
.slp-p .hd{padding:16px 20px;background:linear-gradient(120deg,#001AAD,#2563EB);color:#fff}
.slp-p .hd small{font:600 10px 'IBM Plex Mono',monospace;letter-spacing:.08em;opacity:.75}
.slp-p .hd b{display:block;font-size:17px;margin-top:2px}
.slp-l{display:grid;grid-template-columns:1fr auto;gap:10px;align-items:center;padding:10px 20px;border-bottom:1px dashed #edf0f6;font-size:13.5px}
.slp-l span{color:#5e6c84}
.slp-l b{position:relative;min-width:110px;text-align:right;color:var(--ink)}
.slp-l b i{font-style:normal;transition:opacity .35s}
.slp-l b i.q{position:absolute;right:0;top:0;color:#c0304a}
.slp-l b i.v{opacity:0}
.slp-l.lk b i.q{opacity:0}.slp-l.lk b i.v{opacity:1}
.slp-l{transition:background .4s}.slp-l.now{background:#eef8ff}
.slp-l b i.q.ok{color:var(--ink)}
.slp-tt{display:flex;justify-content:space-between;align-items:center;padding:14px 20px;font-weight:700;color:var(--ink)}
.slp-tt b{font-size:20px;letter-spacing:-.02em;color:#c0304a;transition:color .4s}
.vp-af .slp-tt b{color:var(--brand)}
.slp-w{position:absolute;inset:0;pointer-events:none;z-index:1;overflow:visible}
.slp-w path{fill:none;stroke:#10CBFF;stroke-width:2;stroke-dasharray:5 5;opacity:0;transition:opacity .5s}
.slp-w path.on{opacity:.9}
.slp-ft{grid-column:1/-1;display:flex;align-items:center;gap:12px;padding:13px 16px;border-radius:14px;background:#fff5f6;border:1px solid #f3d5da;font-size:14px;font-weight:600;color:#8c1f33;transition:all .4s}
.slp-ft svg{width:30px;height:30px;flex:none}
.vp-af .slp-ft{background:#eef3ff;border-color:#d6e0ff;color:var(--brand)}
@media(max-width:1080px){.vp-top{flex-direction:column;align-items:flex-start}.trl .vp-card,.fdy .vp-card,.slp .vp-card{grid-template-columns:1fr}.trl-l{border-right:0;border-bottom:1px solid var(--line)}.trl-r{overflow-x:auto}.trl-hd,.trl-row{min-width:640px}.fdy-l{border-right:0;border-bottom:1px solid var(--line)}.fdy-g{grid-template-columns:1fr 1fr}.slp .vp-card{gap:24px;padding:22px 18px}.slp-w{display:none}}
@media(max-width:720px){.fdy-g{grid-template-columns:1fr}.fdy-t{min-height:0}.slp-s{grid-template-columns:32px 1fr}.slp-s em{grid-column:2;justify-self:start}}
`;
const st=document.createElement('style');st.textContent=css;document.head.append(st);
const SV=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const TG=(a,b)=>`<div class="vp-tg"><span class="kn"></span><button>${a}</button><button>${b}</button></div>`;
function ctl(r,before,after,durA,durB,shot){const bt=[...r.querySelectorAll('.vp-tg button')],kn=r.querySelector('.vp-tg .kn');let auto=true,lp;
 const knob=m=>{const b=bt[m];bt.forEach((x,i)=>x.classList.toggle('on',i===m));kn.style.left=b.offsetLeft+'px';kn.style.width=b.offsetWidth+'px'};
 const B=()=>{r.classList.remove('vp-af');knob(0);before()},A=i=>{r.classList.add('vp-af');knob(1);after(i)};
 bt.forEach((b,i)=>b.onclick=()=>{auto=false;clearTimeout(lp);i?A():B()});addEventListener('resize',()=>knob(r.classList.contains('vp-af')?1:0));
 if(shot!=null){shot?A(true):B();return}
 B();const cyc=()=>{if(!auto)return;A();lp=setTimeout(()=>{if(!auto)return;B();lp=setTimeout(cyc,durB)},durA)};
 const io=new IntersectionObserver(e=>{if(e[0].isIntersecting){lp=setTimeout(cyc,durB);io.disconnect()}},{threshold:.4});io.observe(r)}

/* ===== A · TRAIL: rows=[[viết tắt, cấp, [[ngày bắt đầu, độ dài, loại w|d, nhãn]] trước, [...] sau]] ===== */
window.TRAIL={
 html(c){this.c=c;const N=c.days;return `<div class="trl" id="trl" style="--n:${N}"><div class="vp-top"><span class="vp-cap">${c.capB}</span>${TG('Trình bản giấy','Với hệ Vận hành')}</div>
 <div class="vp-card"><div class="trl-l"><small>${c.k}</small><h3>${c.t}</h3><div class="big"><b>${c.totB}</b><span>${c.totLb}</span></div><div class="nt">${c.ntB}</div></div>
 <div class="trl-r"><div class="trl-hd"><span></span><div>${Array.from({length:N},(_,i)=>`<span>${c.dl[i]}</span>`).join('')}</div></div>
 ${c.rows.map(r=>`<div class="trl-row"><div class="who"><i>${r[0]}</i>${r[1]}</div><div class="trl-tk">${r[2].map(b=>`<div class="trl-b ${b[2]}"></div>`).join('')}</div></div>`).join('')}</div></div></div>`},
 init(shot){const r=document.getElementById('trl');if(!r)return;const c=this.c,N=c.days,rows=[...r.querySelectorAll('.trl-row')],big=r.querySelector('.big b'),nt=r.querySelector('.nt'),cap=r.querySelector('.vp-cap');
  const put=k=>rows.forEach((row,i)=>{const bs=[...row.querySelectorAll('.trl-b')];c.rows[i][2].forEach((_,j)=>{const b=c.rows[i][k][j],el=bs[j];el.style.left=b[0]/N*100+'%';el.style.width=Math.max(b[1]/N*100,0)+'%';el.style.opacity=b[1]?1:0;el.textContent=b[3]||''})});
  ctl(r,()=>{put(2);big.textContent=c.totB;nt.textContent=c.ntB;cap.textContent=c.capB},()=>{put(3);big.textContent=c.totA;nt.textContent=c.ntA;cap.textContent=c.capA},6500,5000,shot)}
};

/* ===== B · FDAY ===== */
window.FDAY={
 html(c){this.c=c;return `<div class="fdy" id="fdy"><div class="vp-top"><span class="vp-cap">${c.capB}</span>${TG('Cách làm hiện tại','Với hệ Vận hành')}</div>
 <div class="vp-card"><div class="fdy-l"><div class="fdy-av">${c.ini}</div><small>${c.k}</small><h3>${c.name}</h3><p>${c.role}</p><div class="fdy-clk"><b>08:00</b><span>${c.day}</span></div><div class="fdy-q">${c.qB}</div></div>
 <div class="fdy-r"><div class="fdy-g">${c.tiles.map(t=>`<div class="fdy-t"><span class="ic">${SV(t[0])}</span><b>${t[1]}</b><div class="s"><span class="y">${t[2]}</span><span class="n">${t[3]}</span></div><em data-a="${t[4]}">${c.tagB}</em></div>`).join('')}</div></div></div></div>`},
 init(shot){const r=document.getElementById('fdy');if(!r)return;const c=this.c,ts=[...r.querySelectorAll('.fdy-t')],q=r.querySelector('.fdy-q'),cap=r.querySelector('.vp-cap');let tm=[];const clr=()=>{tm.forEach(clearTimeout);tm=[]};
  ctl(r,()=>{clr();ts.forEach(t=>{t.classList.remove('ok');t.querySelector('em').textContent=c.tagB});q.textContent=c.qB;cap.textContent=c.capB},
   inst=>{clr();q.textContent=c.qA;cap.textContent=c.capA;ts.forEach((t,i)=>{const go=()=>{t.classList.add('ok');t.querySelector('em').textContent=t.querySelector('em').dataset.a};inst?go():tm.push(setTimeout(go,250+i*420))})},
   ts.length*420+5200,4400,shot)}
};

/* Ghim cả section (tiêu đề + khung) ở giữa màn hình; cuộn một đoạn ngắn để đi hết N bước.
   Màn hình nhỏ hoặc thấp: không ghim, tự chạy khi khung hiện ra. */
function CPIN(r,N,go,play){const sec=r.closest('section'),wrap=r.closest('.wrap'),card=r.querySelector('.vp-card,.tq-card'),sp=document.createElement('div'),RUN=N*95+160;sec.append(sp);let pinned=false;
 const lay=()=>{wrap.style.position='';wrap.style.top='';r.classList.add('pinm');const h=wrap.offsetHeight,v=innerHeight,hd=document.querySelector('.header'),nh=hd?Math.max(0,hd.getBoundingClientRect().bottom):73;pinned=innerWidth>1080&&h+32<=v-nh;r.classList.toggle('pinm',pinned);if(pinned){wrap.style.position='sticky';wrap.style.top=(nh+(v-nh-h)/2)+'px'}sp.style.height=pinned?RUN+'px':'0'};
 const tick=()=>{if(!pinned)return;const T=parseFloat(wrap.style.top),pt=parseFloat(getComputedStyle(sec).paddingTop),p=Math.max(0,Math.min(1,(T-(sec.getBoundingClientRect().top+pt))/RUN));go(Math.min(N,Math.floor(p*(N+1.4))))};
 addEventListener('scroll',tick,{passive:true});addEventListener('resize',()=>{lay();tick()});lay();tick();
 const io=new IntersectionObserver(e=>{if(e[0].isIntersecting&&!pinned){io.disconnect();setTimeout(play,350)}},{rootMargin:'0px 0px -30% 0px',threshold:.2});io.observe(card)}

/* ===== C · SLIP: cuộn xuống để nối từng nguồn vào phiếu lương (không có nút chuyển) ===== */
window.SLIP={
 html(c){this.c=c;const N=c.src.length;return `<div class="slp-run" id="slp" style="--k:${N}"><div class="slp"><div class="vp-top"><span class="vp-cap">${c.capB}</span><div class="slp-ct"><span class="bar"><i></i></span><b>0/${N}</b><span>${c.ctLb}</span></div></div>
 <div class="vp-card"><svg class="slp-w"></svg><div class="slp-src">${c.src.map(s=>`<div class="slp-s">${IC(s[0])}<div><b>${s[1]}</b><small>${s[2]}</small></div><em data-b="${s[3]}" data-a="${s[4]}">${s[3]}</em></div>`).join('')}</div>
 <div class="slp-p"><div class="hd"><small>${c.k}</small><b>${c.who}</b></div>${c.lines.map(l=>`<div class="slp-l"><span>${l[0]}</span><b><i class="v">${l[1]}</i><i class="q${l[2]==='?'?'':' ok'}">${l[2]}</i></b></div>`).join('')}<div class="slp-tt"><span>Thực lĩnh</span><b>${c.totB}</b></div></div>
 <div class="slp-ft">${IC('HRM')}<span>${c.ftB}</span></div></div><button class="slp-re" type="button">↻ Xem lại</button></div></div>`},
 init(shot){const r=document.getElementById('slp');if(!r)return;const c=this.c,N=c.src.length,pin=r.querySelector('.slp'),card=r.querySelector('.vp-card'),sv=r.querySelector('.slp-w'),ss=[...r.querySelectorAll('.slp-s')],ls=[...r.querySelectorAll('.slp-l')],tt=r.querySelector('.slp-tt b'),ft=r.querySelector('.slp-ft span'),cap=r.querySelector('.vp-cap'),ctb=r.querySelector('.slp-ct b'),bar=r.querySelector('.slp-ct .bar i');let cur=-1,wt;
  const wire=()=>{const B=card.getBoundingClientRect();if(!B.width)return;sv.setAttribute('viewBox',`0 0 ${B.width} ${B.height}`);sv.innerHTML=c.src.map((s,i)=>{const a=ss[i].getBoundingClientRect(),b=ls[s[5]].getBoundingClientRect();const x1=a.right-B.left,y1=a.top+a.height/2-B.top,x2=b.left-B.left,y2=b.top+b.height/2-B.top,m=(x1+x2)/2;return `<path class="${i<cur?'on':''}" d="M${x1} ${y1} C${m} ${y1} ${m} ${y2} ${x2} ${y2}"/>`}).join('')};
  const set=k=>{if(k===cur)return;cur=k;
   ss.forEach((s,i)=>{const on=i<k,e=s.querySelector('em');s.classList.toggle('lk',on);e.textContent=on?e.dataset.a:e.dataset.b;ls[c.src[i][5]].classList.toggle('lk',on)});
   ls.forEach(l=>l.classList.remove('now'));if(k>0&&k<=N)ls[c.src[k-1][5]].classList.add('now');
   const all=k>=N;r.classList.toggle('vp-af',all);tt.textContent=all?c.totA:c.totB;ft.textContent=all?c.ftA:c.ftB;cap.textContent=all?c.capA:c.capB;
   ctb.textContent=k+'/'+N;bar.style.width=k/N*100+'%';
   wire();clearTimeout(wt);wt=setTimeout(wire,560)};
  addEventListener('resize',wire);
  if(shot!=null){set(Math.min(+shot,N));return}
  /* Chạy tự động khi khung hiện ra trên màn hình, nối lần lượt từng nguồn */
  let tm;const play=()=>{let k=0;cur=-1;set(0);clearInterval(tm);tm=setInterval(()=>{set(++k);if(k>=N)clearInterval(tm)},650)};
  r.querySelector('.slp-re').onclick=play;set(0);CPIN(r,N,set,play)}
};
})();
