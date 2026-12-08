/* Hai section của trang hệ: LANES (chứng từ chia làn AI / người) và FEED (luồng sự kiện xuyên hệ). Tự chạy khi cuộn tới. */
(function(){
const css=`
.sw{margin-top:40px;border-radius:24px;background:#fff;border:1px solid var(--line);overflow:hidden;position:relative}
.sw .hd,.sw .ln{display:grid;grid-template-columns:160px repeat(6,1fr)}
.sw .hd div{padding:14px 8px;font:600 10.5px 'IBM Plex Mono',monospace;letter-spacing:.06em;color:var(--faint);text-align:center;border-bottom:1px solid var(--line);white-space:nowrap}
.sw .ln{position:relative;min-height:136px}
.sw .ln+.ln{border-top:1px dashed var(--line)}
.sw .who{display:flex;align-items:center;gap:10px;padding:0 18px;font-weight:700;font-size:14px;color:var(--ink);border-right:1px solid var(--line);background:#fff;position:relative;z-index:2}
.sw .who i{width:34px;height:34px;border-radius:10px;display:grid;place-items:center;font-style:normal;color:#fff;font-size:15px;flex:none}
.sw .ln.ai{background:linear-gradient(90deg,#f0fbff,#fff 70%)}
.sw .cell{display:flex;align-items:center;justify-content:center;padding:14px 8px;position:relative;z-index:2}
.sw .sch{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:120px;gap:6px;text-align:center;padding:14px 10px;border-radius:14px;background:#fff;border:1px solid var(--line);width:100%;box-shadow:0 14px 24px -20px rgba(0,26,173,.5);transition:opacity .5s,transform .5s,border-color .3s,box-shadow .3s}
.sw .sch svg{width:28px;height:28px}.sw .sch b{font-size:13.5px;color:var(--ink)}.sw .sch span{font-size:11.5px;color:var(--muted);line-height:1.35}
.sw .sch>div{display:flex;flex-direction:column;align-items:center;gap:3px}
.sw .sch small{font:600 10px 'IBM Plex Mono',monospace;color:var(--faint);letter-spacing:.03em}
.sw .ln.ai .sch{border-color:#bfe9fb}
.sw.pre .sch{opacity:0;transform:translateY(14px)}
.sw .sch.cur{border-color:var(--brand);box-shadow:0 0 0 5px rgba(16,203,255,.16),0 20px 34px -22px rgba(0,26,173,.7)}
.sw svg.wire{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:1}
.sw svg.wire path{fill:none;stroke:url(#swg);stroke-width:2.5;stroke-dasharray:6 6}
.sw .ft{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:14px 18px;border-top:1px solid var(--line);font-size:13px;color:var(--muted);background:var(--soft2);position:relative;z-index:2}
.ev{display:grid;grid-template-columns:1fr 1.6fr;gap:48px;margin-top:36px;align-items:center}
.ev .pnl{border-radius:24px;background:#0B1638;color:#cfd8f3;padding:0 0 6px;box-shadow:0 40px 80px -40px rgba(0,14,90,.8);overflow:hidden}
.ev .top{display:flex;justify-content:space-between;align-items:center;padding:16px 22px;border-bottom:1px solid rgba(255,255,255,.08);font:600 11px 'IBM Plex Mono',monospace;letter-spacing:.06em;color:#8fa2d6}
.ev .top em{font-style:normal;color:#38e1b0;display:flex;align-items:center;gap:7px}.ev .top em:before{content:"";width:7px;height:7px;border-radius:50%;background:#38e1b0;animation:evp 1.6s infinite}
@keyframes evp{0%{box-shadow:0 0 0 0 rgba(56,225,176,.5)}100%{box-shadow:0 0 0 9px rgba(56,225,176,0)}}
.ev .row{display:grid;grid-template-columns:52px 1fr 26px 1fr;gap:12px;align-items:center;padding:13px 22px;border-bottom:1px solid rgba(255,255,255,.06);transition:background .4s,opacity .5s,transform .5s}
.ev.pre .row{opacity:0;transform:translateY(-10px)}
.ev .row.cur{background:rgba(16,203,255,.09)}
.ev .row.cur .ar{animation:eva .9s ease-in-out infinite}
@keyframes eva{50%{transform:translateX(4px)}}
.ev .tm{font:500 11px 'IBM Plex Mono',monospace;color:#6f82b8}
.ev .e{display:flex;align-items:center;gap:10px;min-width:0}.ev .e svg{width:28px;height:28px;flex:none;background:#fff;border-radius:8px;padding:2px}
.ev .e b{display:block;font-size:13.5px;color:#fff;font-weight:600}.ev .e small{font:600 9.5px 'IBM Plex Mono',monospace;letter-spacing:.06em}
.ev .ar{color:var(--cyan);font-weight:700;text-align:center}
.ev .side h3{font-size:30px;letter-spacing:-.03em;line-height:1.15}
.ev .side .evs{display:grid;gap:14px;margin-top:22px}
.ev .side .evs div{display:flex;gap:12px;align-items:flex-start;font-size:14.5px;color:var(--muted)}
.ev .side .evs b{color:var(--ink)}
.ev .side .evs i{width:30px;height:30px;border-radius:9px;background:var(--lav);color:var(--brand);display:grid;place-items:center;font-style:normal;font-weight:700;flex:none;font-size:13px}

.ev .row{cursor:pointer}.ev .row:hover{background:rgba(255,255,255,.04)}
.sa{position:relative;display:grid;margin-top:26px}
.sa:before{content:"";position:absolute;left:23px;top:30px;bottom:30px;width:2px;background:#dfe5f3}
.sa .s{position:relative;display:grid;grid-template-columns:48px 1fr;gap:16px;padding:12px 0}
.sa .s i{width:48px;height:48px;border-radius:14px;background:#fff;border:1px solid var(--line);display:grid;place-items:center;color:var(--brand);z-index:1;box-shadow:0 12px 24px -18px rgba(0,26,173,.6);transition:all .35s}
.sa .s i svg{width:22px;height:22px}
.sa .s small{font:600 10.5px 'IBM Plex Mono',monospace;letter-spacing:.08em;color:var(--faint);text-transform:uppercase;transition:color .35s}
.sa .s b{display:block;font-size:16px;color:var(--ink);margin-top:2px}
.sa .s span{display:block;font-size:14px;color:var(--muted);margin-top:3px}
.sa .s em{display:inline-flex;align-items:center;gap:6px;margin-top:8px;font-style:normal;font-size:12.5px;font-weight:600;padding:5px 10px;border-radius:99px;background:#fff;border:1px solid var(--line);color:var(--ink)}
.sa .s em svg{width:18px;height:18px}
.sa .s .tx{transition:opacity .18s,transform .18s}.sa .s .tx.sw0{opacity:0;transform:translateY(4px)}
.sa .s.dn i{border-color:var(--cyan);color:#0b86c4}
.sa .s.on i{background:var(--brand);color:#fff;border-color:var(--brand);box-shadow:0 0 0 6px rgba(16,203,255,.16)}
.sa .s.on small{color:var(--brand)}
@media(max-width:1080px){
 .sw .hd{display:none}.sw .ln{display:block;min-height:0}.sw .who{border:0;padding:16px 18px 6px}
 .sw .cell:empty{display:none}.sw .cell{justify-content:flex-start;padding:6px 18px}.sw .sch{flex-direction:row;justify-content:flex-start;min-height:0;text-align:left;gap:12px}.sw .sch>div{align-items:flex-start}
 .sw svg.wire{display:none}.sw .ln:last-of-type{padding-bottom:12px}.sw .ft{flex-direction:column;align-items:flex-start}
 .ev{grid-template-columns:1fr;gap:28px}.ev .row{grid-template-columns:1fr;gap:6px}.ev .ar{transform:rotate(90deg);width:20px;text-align:left}.ev .row.cur .ar{animation:none}
}`;
;const st=document.createElement('style');st.textContent=css;document.head.append(st);
const once=(el,fn,th)=>{const io=new IntersectionObserver(e=>{if(e[0].isIntersecting){fn();io.disconnect()}},{threshold:th||.35});io.observe(el)};
/* d: [app, tên, số hiệu, mô tả, 'ai'|'hu', nhãn, ghi chú] */
window.LANES={
 html(id,D,foot){const cell=(d,i,ai)=>`<div class="cell">${(d[4]==='ai')===ai?`<div class="sch" data-i="${i}">${IC(d[0])}<div><b>${d[5]}</b><span>${d[6]}</span><small>${d[2]}</small></div></div>`:''}</div>`;
  return `<div class="sw pre" id="${id}"><svg class="wire"><defs><linearGradient id="swg" x1="0" x2="1"><stop offset="0" stop-color="#10CBFF"/><stop offset="1" stop-color="#001AAD"/></linearGradient></defs><path/></svg><div class="hd"><div></div>${D.map((d,i)=>`<div>0${i+1} · ${d[1].toUpperCase()}</div>`).join('')}</div>
  <div class="ln ai"><div class="who"><i style="background:linear-gradient(135deg,#10CBFF,#0b86c4)">✦</i>AI Agent</div>${D.map((d,i)=>cell(d,i,true)).join('')}</div>
  <div class="ln"><div class="who"><i style="background:var(--brand)">✓</i>Người phụ trách</div>${D.map((d,i)=>cell(d,i,false)).join('')}</div>
  <div class="ft"><span>${foot}</span><span class="mono" style="color:var(--brand)">${D.filter(d=>d[4]==='ai').length} bước AI · ${D.filter(d=>d[4]!=='ai').length} bước người duyệt</span></div></div>`},
 init(id,shot){const r=document.getElementById(id);if(!r)return;const ch=[...r.querySelectorAll('.sch')].sort((a,b)=>a.dataset.i-b.dataset.i),p=r.querySelector('.wire path');
  const draw=()=>{const R=r.getBoundingClientRect();const pts=ch.map(c=>{const b=c.getBoundingClientRect();return [b.left-R.left+b.width/2,b.top-R.top+b.height/2]});
   p.setAttribute('d',pts.map((q,i)=>i?`L${q[0]} ${pts[i-1][1]} L${q[0]} ${q[1]}`:`M${q[0]} ${q[1]}`).join(' '))};
  let k=-1,t;const step=()=>{ch.forEach(c=>c.classList.remove('cur'));k=(k+1)%ch.length;ch[k].classList.add('cur');t=setTimeout(step,1700)};
  const go=()=>{r.classList.remove('pre');ch.forEach((c,i)=>c.style.transitionDelay=i*.15+'s');setTimeout(()=>{ch.forEach(c=>c.style.transitionDelay='');step()},ch.length*150+500)};
  addEventListener('resize',draw);draw();setTimeout(draw,300);
  if(shot!=null){r.classList.remove('pre');ch[shot]&&ch[shot].classList.add('cur');return}
  once(r,go)}
};
/* e: [app, sự kiện, hệ nguồn, app đích, việc tự tạo, hệ đích] ; HC: {mã:[tên, màu chữ trên nền tối]} */
const APN={SAL:'Bán hàng',MFG:'Sản xuất',INV:'Kho hàng',PUR:'Mua hàng',CTR:'Hợp đồng',ACC:'Kế toán',LOG:'Vận chuyển',KMS:'Tri thức',CRM:'Khách hàng',SVD:'Service Desk',BI:'Báo cáo',BUD:'Ngân sách',AST:'Tài sản',HRM:'Nhân sự',PRJ:'Dự án',OFS:'Văn phòng số',PTL:'Cổng thông tin'};
const SI={bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',flow:'<circle cx="5" cy="6" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="12" cy="18" r="2"/><path d="M7 6h10M6 8l5 8M18 8l-5 8"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 20a8 8 0 0 1 16 0"/>'};
const SV=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
/* e: [app, sự kiện, hệ nguồn, app đích, việc tự tạo, hệ đích, người nhận việc, app người nhận] ; HC: {mã:[tên, màu chữ trên nền tối]} */
window.FEED={
 steps(e,HC){return [['bolt','Sự kiện',e[1],`Xảy ra trong hệ ${HC[e[2]][0]}`,e[0]],['flow','Quy tắc',e[4],'Theo quy tắc doanh nghiệp đặt ra',e[3]],['user','Người nhận việc',e[6],'Đủ chứng từ đi kèm, không nhập lại',e[7]]]},
 html(id,E,HC,side){const T=['09:12','09:30','10:05','10:41','11:20','13:02','14:15','15:40'];this.E=E;this.HC=HC;
  return `<div class="ev pre" id="${id}"><div class="side"><h3>${side.h}</h3><div class="sa">${this.steps(E[0],HC).map((s,i)=>`<div class="s"><i>${SV(SI[s[0]])}</i><div class="tx"><small>0${i+1} · ${s[1]}</small><b>${s[2]}</b><span>${s[3]}</span><em>${IC(s[4])}${APN[s[4]]||''}</em></div></div>`).join('')}</div></div>
  <div class="pnl"><div class="top"><span>AGENTFLOW · SỰ KIỆN XUYÊN HỆ</span><em>Đang chạy</em></div>${E.map((e,i)=>`<div class="row" data-k="${i}"><span class="tm">${T[i]}</span><div class="e">${IC(e[0])}<div><b>${e[1]}</b><small style="color:${HC[e[2]][1]}">HỆ ${HC[e[2]][0].toUpperCase()}</small></div></div><span class="ar">→</span><div class="e">${IC(e[3])}<div><b>${e[4]}</b><small style="color:${HC[e[5]][1]}">HỆ ${HC[e[5]][0].toUpperCase()}</small></div></div></div>`).join('')}</div></div>`},
 init(id,shot){const r=document.getElementById(id);if(!r)return;const rows=[...r.querySelectorAll('.row')],ss=[...r.querySelectorAll('.sa .s')],E=this.E,HC=this.HC,F=this;let k=-1,t=[],lp,auto=true;
  const fill=n=>{const st=F.steps(E[n],HC);ss.forEach((el,i)=>{const s=st[i],tx=el.querySelector('.tx');tx.classList.add('sw0');setTimeout(()=>{tx.querySelector('b').textContent=s[2];tx.querySelector('span').textContent=s[3];tx.querySelector('em').innerHTML=IC(s[4])+(APN[s[4]]||'');tx.classList.remove('sw0')},180)})};
  const light=(n,instant)=>{t.forEach(clearTimeout);t=[];ss.forEach(x=>x.classList.remove('on','dn'));ss.forEach((x,i)=>{const f=()=>{ss.forEach((y,j)=>{y.classList.toggle('on',j===i);y.classList.toggle('dn',j<i)})};instant?(i===ss.length-1&&f()):t.push(setTimeout(f,350+i*800))})};
  const show=(n,instant)=>{k=n;rows.forEach((x,i)=>x.classList.toggle('cur',i===n));fill(n);light(n,instant)};
  const step=()=>{if(!auto)return;show((k+1)%rows.length);lp=setTimeout(step,3400)};
  rows.forEach((x,i)=>x.onclick=()=>{auto=false;clearTimeout(lp);r.classList.add('paused');show(i)});
  if(shot!=null){r.classList.remove('pre');show(shot,true);return}
  once(r,()=>{rows.forEach((x,i)=>x.style.transitionDelay=i*.18+'s');r.classList.remove('pre');setTimeout(()=>{rows.forEach(x=>x.style.transitionDelay='');step()},rows.length*180+400)})}
};
})();
