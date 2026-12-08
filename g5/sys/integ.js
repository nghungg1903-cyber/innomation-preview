/* Khối "Integration + Deployment" dùng chung cho các trang hệ – 3 phương án.
   INTEG.html(v, cfg)  v = 'A' | 'B' | 'C'
   cfg = {sys:'Hệ Vận hành', h:'Chạy cùng hệ thống đang dùng', p:'…', own:['Máy chấm công',…], std:['Database','RPA','SSO','REST API','MCP']}
   INTEG.init(root) cho phương án C (tab triển khai tự chuyển) */
(function(){
const css=`
.ig{--ig-c:#10CBFF}
.ig-k{font:600 11px 'IBM Plex Mono',monospace;letter-spacing:.08em;text-transform:uppercase;color:var(--brand)}
.ig-ic{width:34px;height:34px;border-radius:10px;display:grid;place-items:center;flex:none;background:#eef3ff;color:var(--brand)}
.ig-ic svg{width:18px;height:18px}

/* ---- A · Sơ đồ luồng ---- */
.igA{border-radius:28px;background:#fff;border:1px solid var(--line);box-shadow:0 30px 60px -40px rgba(0,26,173,.45);overflow:hidden}
.igA-hd{display:grid;grid-template-columns:1fr 1fr;gap:40px;padding:40px 44px 8px}
.igA-hd h3{font-size:28px;letter-spacing:-.03em;line-height:1.2;color:var(--ink);margin-top:8px}
.igA-hd p{font-size:15px;color:var(--muted);margin:0;align-self:end}
.igA-fl{display:grid;grid-template-columns:1fr 70px 1.05fr 70px 1fr;align-items:center;padding:30px 44px 36px}
.igA-col>small{display:block;margin-bottom:12px;color:var(--faint)}
.igA-own{display:grid;gap:8px}
.igA-own>div{display:flex;align-items:center;gap:10px;padding:9px 12px;border-radius:12px;border:1px solid var(--line);background:#fafbfe;font-size:13.5px;font-weight:600;color:var(--ink)}
.igA-own .ig-ic{width:30px;height:30px;border-radius:9px;background:#fff;border:1px solid var(--line);color:#5e6c84}
.igA-ar{position:relative;height:2px;background:repeating-linear-gradient(90deg,var(--ig-c) 0 6px,transparent 6px 11px);margin:0 6px}
.igA-ar:after{content:"";position:absolute;right:-2px;top:-5px;border:6px solid transparent;border-left-color:var(--ig-c);border-right:0}
.igA-hub{position:relative;border-radius:22px;padding:24px 22px;background:linear-gradient(150deg,#001AAD,#1f48e6);color:#fff;text-align:center;box-shadow:0 26px 50px -26px rgba(0,26,173,.8)}
.igA-hub .igA-bolt{width:46px;height:46px;margin:0 auto;border-radius:14px;background:rgba(255,255,255,.12);display:grid;place-items:center}
.igA-hub .igA-bolt svg{width:22px;height:30px}
.igA-hub b{display:block;font-size:19px;margin-top:12px;letter-spacing:-.02em}
.igA-hub span{display:block;font-size:13px;color:#cdd9ff;margin-top:2px}
.igA-hub .std{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin-top:16px;padding-top:14px;border-top:1px solid rgba(255,255,255,.16)}
.igA-hub .std i{font-style:normal;height:26px;padding:0 10px;border-radius:99px;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.22);display:inline-flex;align-items:center;font-size:12px;font-weight:600}
.igA-hub .std small{flex-basis:100%;font:600 10px 'IBM Plex Mono',monospace;letter-spacing:.08em;color:#8feaff;margin-bottom:2px}
.igA-dep{display:grid;gap:10px}
.igA-dep>div{display:grid;grid-template-columns:34px 1fr;gap:12px;align-items:center;padding:12px 14px;border-radius:14px;border:1px solid var(--line);background:#fff}
.igA-dep b{display:block;font-size:14.5px;color:var(--ink)}.igA-dep span{display:block;font-size:12.5px;color:var(--muted)}
.igA-ft{display:flex;flex-wrap:wrap;align-items:center;gap:12px 28px;padding:18px 44px;background:#f4f7ff;border-top:1px solid var(--line);font-size:14px;color:var(--ink);font-weight:600}
.igA-ft span{display:flex;align-items:center;gap:8px}
.igA-ft em{width:20px;height:20px;border-radius:6px;background:var(--ig-c);display:grid;place-items:center;font-style:normal;color:#00163D;font-size:12px}
.igA-ft small{margin-left:auto;font-weight:500;color:var(--muted);font-size:13px}

/* ---- B · Hai thẻ + bảng so sánh ---- */
.igB{display:grid;grid-template-columns:1fr 1.25fr;gap:20px}
.igB>div{border-radius:24px;background:#fff;border:1px solid var(--line);padding:34px 34px 30px;box-shadow:0 24px 50px -40px rgba(0,26,173,.5)}
.igB h3{font-size:24px;letter-spacing:-.03em;line-height:1.25;color:var(--ink);margin:8px 0 6px}
.igB p{font-size:14.5px;color:var(--muted);margin:0}
.igB-g small{display:block;margin:22px 0 10px;color:var(--faint)}
.igB-t{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.igB-t>div{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:12px;background:#f7f9ff;border:1px solid #e6ecfb;font-size:13.5px;font-weight:600;color:var(--ink)}
.igB-s{display:flex;flex-wrap:wrap;gap:6px}
.igB-s span{height:30px;padding:0 12px;border-radius:99px;border:1px solid var(--line);display:inline-flex;align-items:center;font:600 12px 'IBM Plex Mono',monospace;color:#374151}
.igB-tb{margin-top:22px;border:1px solid var(--line);border-radius:16px;overflow:hidden}
.igB-tb .r{display:grid;grid-template-columns:120px repeat(3,1fr)}
.igB-tb .r>*{padding:12px 14px;font-size:13px;line-height:1.4;border-top:1px solid var(--line)}
.igB-tb .r>*+*{border-left:1px solid var(--line)}
.igB-tb .r:first-child>*{border-top:0;background:#f4f7ff}
.igB-tb .r:first-child b{display:flex;align-items:center;gap:8px;font-size:14.5px;color:var(--ink)}
.igB-tb .r:first-child .ig-ic{width:28px;height:28px;border-radius:8px}
.igB-tb .r>span:first-child{font:600 10.5px 'IBM Plex Mono',monospace;letter-spacing:.06em;text-transform:uppercase;color:var(--faint);display:flex;align-items:center}
.igB-tb .r>span{color:#374151}
.igB-ok{display:flex;flex-wrap:wrap;gap:8px 20px;margin-top:16px;font-size:13.5px;font-weight:600;color:var(--ink)}
.igB-ok span{display:flex;align-items:center;gap:8px}
.igB-ok em{width:20px;height:20px;border-radius:6px;background:var(--ig-c);display:grid;place-items:center;font-style:normal;color:#00163D;font-size:12px}

/* ---- C · Bản đồ dữ liệu (tối) ---- */
.igC{border-radius:28px;background:linear-gradient(135deg,#00104F,#001AAD 60%,#1f48e6);color:#fff;padding:46px 48px;display:grid;grid-template-columns:1.15fr .85fr;gap:48px;align-items:start}
.igC .ig-k{color:#8feaff}
.igC h3{font-size:28px;letter-spacing:-.03em;line-height:1.2;margin:8px 0 6px;color:#fff}
.igC p{font-size:14.5px;color:#cdd9ff;margin:0}
.igC-tb{display:inline-flex;gap:4px;padding:4px;border-radius:99px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.18);margin-top:22px}
.igC-tb button{all:unset;cursor:pointer;height:36px;padding:0 16px;border-radius:99px;font-size:13.5px;font-weight:600;color:#cdd9ff;transition:all .3s}
.igC-tb button.on{background:#fff;color:var(--brand)}
.igC-map{position:relative;display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:18px}
.igC-z{position:relative;border-radius:18px;border:1.5px dashed rgba(255,255,255,.3);padding:14px;min-height:232px;transition:all .4s}
.igC-z>small{display:flex;align-items:center;gap:8px;font:600 10.5px 'IBM Plex Mono',monospace;letter-spacing:.08em;color:#8feaff;text-transform:uppercase}
.igC-z>small svg{width:16px;height:16px}
.igC-z.act{border-style:solid;border-color:rgba(143,234,255,.7);background:rgba(255,255,255,.06)}
.igC-z.off{opacity:.45}
.igC-it{position:absolute;left:14px;right:14px;height:40px;border-radius:12px;background:#fff;color:var(--ink);display:flex;align-items:center;gap:10px;padding:0 12px;font-size:13px;font-weight:600;box-shadow:0 12px 24px -16px rgba(0,0,0,.6);transition:transform .6s cubic-bezier(.6,.1,.2,1)}
.igC-it .ig-ic{width:26px;height:26px;border-radius:8px}
.igC-it .ig-ic svg{width:15px;height:15px}
.igC-note{margin-top:14px;font-size:13px;color:#cdd9ff;min-height:20px}
.igC-ok{display:grid;gap:8px;margin-top:16px}
.igC-ok span{display:flex;align-items:center;gap:10px;font-size:14px;font-weight:600}
.igC-ok em{width:20px;height:20px;border-radius:6px;background:var(--ig-c);display:grid;place-items:center;font-style:normal;color:#00163D;font-size:12px}
.igC-r{border-radius:22px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.16);padding:26px}
.igC-r h4{font-size:20px;letter-spacing:-.02em;margin:8px 0 6px;color:#fff}
.igC-g{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:18px}
.igC-g>div{display:flex;align-items:center;gap:10px;padding:9px 10px;border-radius:12px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14);font-size:13px;font-weight:600}
.igC-g .ig-ic{width:28px;height:28px;border-radius:8px;background:rgba(255,255,255,.14);color:#fff}
.igC-s{display:flex;flex-wrap:wrap;gap:6px;margin-top:14px;padding-top:14px;border-top:1px solid rgba(255,255,255,.14)}
.igC-s span{height:28px;padding:0 11px;border-radius:99px;border:1px solid rgba(255,255,255,.24);display:inline-flex;align-items:center;font:600 11.5px 'IBM Plex Mono',monospace;color:#e4ecff}

@media(max-width:1080px){.igA-hd{grid-template-columns:1fr;gap:10px;padding:30px 26px 4px}.igA-fl{grid-template-columns:1fr;gap:14px;padding:24px 26px}.igA-ar{width:2px;height:26px;margin:0 auto;background:repeating-linear-gradient(180deg,var(--ig-c) 0 6px,transparent 6px 11px)}.igA-ar:after{right:auto;left:-5px;top:auto;bottom:-2px;border:6px solid transparent;border-top-color:var(--ig-c);border-bottom:0}.igA-ft{padding:16px 26px}.igA-ft small{margin-left:0}
 .igB{grid-template-columns:1fr}.igC{grid-template-columns:1fr;padding:32px 26px;gap:28px}}
@media(max-width:720px){.igB>div{padding:24px 18px}.igB-t{grid-template-columns:1fr}.igB-tb{overflow-x:auto}.igB-tb .r{min-width:520px}.igC-map{grid-template-columns:1fr}.igC-z{min-height:232px}.igC-g{grid-template-columns:1fr}}
`;
const st=document.createElement('style');st.textContent=css;document.head.append(st);
const SV=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const P={cloud:'<path d="M7 18a5 5 0 0 1-.6-10A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9z"/>',server:'<rect x="4" y="3" width="16" height="7" rx="2"/><rect x="4" y="14" width="16" height="7" rx="2"/><path d="M8 6.5h.01M8 17.5h.01"/>',hybrid:'<path d="M6 14a4 4 0 0 1 .5-8A5 5 0 0 1 16 7"/><rect x="11" y="12" width="10" height="9" rx="2"/><path d="M14 16.5h.01"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',app:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18"/>',grid:'<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',pen:'<path d="M4 20l4-1L19 8l-3-3L5 16z"/><path d="M14 7l3 3"/>',db:'<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"/>',bot:'<rect x="5" y="8" width="14" height="11" rx="3"/><path d="M12 4v4M9 13h.01M15 13h.01"/>',key:'<circle cx="8" cy="14" r="4"/><path d="M11 11l9-9M16 6l3 3"/>',code:'<path d="M8 8l-4 4 4 4M16 8l4 4-4 4"/>',plug:'<path d="M9 3v5M15 3v5M7 8h10v3a5 5 0 0 1-10 0z"/><path d="M12 16v5"/>',receipt:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',bank:'<path d="M3 9l9-5 9 5H3zM5 20h14M7 10v7M12 10v7M17 10v7"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',calc:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01"/>',doc:'<path d="M6 3h9l4 4v14H6z"/><path d="M9 12h6M9 16h4"/>',folder:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',ai:'<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'};
const KW=[[/chấm công/i,'clock'],[/kế toán/i,'calc'],[/nhân sự|phần mềm/i,'app'],[/erp/i,'grid'],[/email|thư/i,'mail'],[/chữ ký|ký số/i,'pen'],[/hóa đơn/i,'receipt'],[/ngân hàng|sao kê/i,'bank'],[/website|form/i,'globe'],[/sharepoint|drive|thư mục/i,'folder'],[/ocr/i,'doc'],[/database/i,'db'],[/rpa/i,'bot'],[/sso/i,'key'],[/api/i,'code'],[/mcp/i,'plug']];
const ico=t=>SV(P[(KW.find(k=>k[0].test(t))||[0,'plug'])[1]]);
const IC=(t,k)=>`<span class="ig-ic">${k?SV(P[k]):ico(t)}</span>`;
const DEP=[['cloud','Cloud','Triển khai nhanh, không cần máy chủ'],['server','On-premise','Trên hạ tầng của doanh nghiệp'],['hybrid','Hybrid','Kết hợp theo từng loại dữ liệu']];
const OK=['Dữ liệu lưu trữ tại Việt Nam','Hỗ trợ model AI chạy nội bộ, dữ liệu không ra ngoài'];
const BOLT='<svg viewBox="0 0 100 200"><path d="M62 4 L14 112 H50 L34 196 L90 78 H54 L78 4 Z" fill="#10CBFF"/></svg>';

window.INTEG={
 html(v,c){return this[v](c)},
 /* A · Sơ đồ luồng: hệ thống đang dùng → AgentFlow → nơi chạy */
 A(c){return `<div class="ig igA"><div class="igA-hd"><div><div class="ig-k">Integration & deployment</div><h3>${c.h},<br>trên hạ tầng bạn chọn</h3></div><p>${c.p}</p></div>
  <div class="igA-fl"><div class="igA-col"><small class="ig-k">Hệ thống đang dùng</small><div class="igA-own">${c.own.map(x=>`<div>${IC(x)}${x}</div>`).join('')}</div></div>
  <div class="igA-ar"></div>
  <div class="igA-hub"><div class="igA-bolt">${BOLT}</div><b>${c.sys}</b><span>trên nền tảng AgentFlow</span><div class="std"><small>Kết nối qua</small>${c.std.map(x=>`<i>${x}</i>`).join('')}</div></div>
  <div class="igA-ar"></div>
  <div class="igA-col"><small class="ig-k">Chạy ở đâu</small><div class="igA-dep">${DEP.map(d=>`<div>${IC('',d[0])}<div><b>${d[1]}</b><span>${d[2]}</span></div></div>`).join('')}</div></div></div>
  <div class="igA-ft">${OK.map(x=>`<span><em>✓</em>${x}</span>`).join('')}<small>Phù hợp doanh nghiệp lớn và cơ quan nhà nước</small></div></div>`},
 /* B · Hai thẻ sáng: kết nối theo nhóm + bảng so sánh hình thức triển khai */
 B(c){const R=[['Hạ tầng','Không cần hạ tầng riêng','Máy chủ của doanh nghiệp','Kết hợp cả hai'],['Dữ liệu','Lưu trữ tại Việt Nam','Nằm trong hạ tầng doanh nghiệp','Chia theo loại dữ liệu'],['Phù hợp khi','Cần đưa vào dùng nhanh','Yêu cầu bảo mật cao, cơ quan nhà nước','Có dữ liệu nhạy cảm cần tách riêng']];
  return `<div class="ig igB"><div class="igB-g"><div class="ig-k">Integration</div><h3>${c.h}</h3><p>${c.p}</p>
   <small class="ig-k">Hệ thống đang dùng</small><div class="igB-t">${c.own.map(x=>`<div>${IC(x)}${x}</div>`).join('')}</div>
   <small class="ig-k">Chuẩn kết nối</small><div class="igB-s">${c.std.map(x=>`<span>${x}</span>`).join('')}</div></div>
  <div><div class="ig-k">Deployment & data</div><h3>Triển khai theo yêu cầu bảo mật</h3><p>Phù hợp doanh nghiệp lớn và cơ quan nhà nước.</p>
   <div class="igB-tb"><div class="r"><span></span>${DEP.map(d=>`<b>${IC('',d[0])}${d[1]}</b>`).join('')}</div>${R.map(r=>`<div class="r"><span>${r[0]}</span>${r.slice(1).map(x=>`<span>${x}</span>`).join('')}</div>`).join('')}</div>
   <div class="igB-ok">${OK.map(x=>`<span><em>✓</em>${x}</span>`).join('')}</div></div></div>`},
 /* C · Bản đồ dữ liệu: chọn hình thức triển khai, thấy ứng dụng / dữ liệu / model AI nằm ở đâu */
 C(c){return `<div class="ig igC" data-igc><div><div class="ig-k">Deployment & data</div><h3>Dữ liệu nằm ở đâu<br>là do doanh nghiệp quyết định</h3><p>Chọn hình thức triển khai để xem ứng dụng, dữ liệu và model AI chạy ở đâu.</p>
   <div class="igC-tb">${DEP.map((d,i)=>`<button type="button" data-i="${i}">${d[1]}</button>`).join('')}</div>
   <div class="igC-map"><div class="igC-z" data-z="0"><small>${SV(P.cloud)}Cloud tại Việt Nam</small></div><div class="igC-z" data-z="1"><small>${SV(P.server)}Hạ tầng doanh nghiệp</small></div>
    ${[['app',c.sys],['db','Dữ liệu nghiệp vụ'],['lock','Dữ liệu nhạy cảm'],['ai','Model AI']].map(x=>`<div class="igC-it">${IC('',x[0])}${x[1]}</div>`).join('')}</div>
   <div class="igC-note"></div><div class="igC-ok">${OK.map(x=>`<span><em>✓</em>${x}</span>`).join('')}</div></div>
  <div class="igC-r"><div class="ig-k">Integration</div><h4>${c.h}</h4><p>${c.p}</p><div class="igC-g">${c.own.map(x=>`<div>${IC(x)}${x}</div>`).join('')}</div><div class="igC-s">${c.std.map(x=>`<span>${x}</span>`).join('')}</div></div></div>`},
 init(root,shot){(root||document).querySelectorAll('[data-igc]').forEach(r=>{const map=r.querySelector('.igC-map'),zs=[...r.querySelectorAll('.igC-z')],its=[...r.querySelectorAll('.igC-it')],bt=[...r.querySelectorAll('.igC-tb button')],note=r.querySelector('.igC-note');let cur=0,auto=true,tm;
  /* vị trí: [vùng, hàng] cho 4 mục theo từng hình thức */
  const L=[[[0,0],[0,1],[0,2],[0,3]],[[1,0],[1,1],[1,2],[1,3]],[[0,0],[0,1],[1,0],[1,1]]],N=['Ứng dụng, dữ liệu và model AI chạy trên cloud đặt tại Việt Nam.','Toàn bộ nằm trong hạ tầng của doanh nghiệp, model AI chạy nội bộ.','Phần thường dùng chạy trên cloud; dữ liệu nhạy cảm và model AI ở lại hạ tầng doanh nghiệp.'];
  const put=i=>{cur=i;bt.forEach((b,j)=>b.classList.toggle('on',j===i));const M=map.getBoundingClientRect();
   zs.forEach((z,j)=>{const used=L[i].some(p=>p[0]===j);z.classList.toggle('act',used);z.classList.toggle('off',!used)});
   its.forEach((it,k)=>{const [zi,row]=L[i][k],Z=zs[zi].getBoundingClientRect();it.style.left=(Z.left-M.left+14)+'px';it.style.width=(Z.width-28)+'px';it.style.right='auto';it.style.top='0';it.style.transform=`translateY(${Z.top-M.top+38+row*46}px)`});note.textContent=N[i]};
  bt.forEach((b,i)=>b.onclick=()=>{auto=false;clearInterval(tm);put(i)});addEventListener('resize',()=>put(cur));
  put(shot!=null?+shot:0);if(shot!=null)return;
  tm=setInterval(()=>{if(auto)put((cur+1)%3)},3200)})}
};
})();
/* ---- D · Theo khối "Triển khai" trang chủ: 3 hình thức → đường cong → giải thích; dưới là hệ thống đang dùng ---- */
(function(){
const css=`
.igD{background:#fff;border-radius:28px;border:1px solid var(--line);padding:48px 52px 40px;box-shadow:0 30px 60px -44px rgba(0,26,173,.45)}
.igD-hd{display:grid;grid-template-columns:1.1fr .9fr;gap:40px;align-items:end}
.igD-hd h3{font-size:clamp(28px,3vw,40px);letter-spacing:-.035em;line-height:1.08;color:#0b1020;margin:8px 0 0}
.igD-hd p{font-size:16px;color:#3b4660;margin:0;text-wrap:balance}
.igD-fa{display:grid;grid-template-columns:420px 1fr;align-items:center;margin-top:36px;position:relative}
.igD-fa ol{list-style:none;margin:0;padding:0}
.igD-fa li{display:flex;align-items:center;gap:16px;padding:18px 0;border-top:1px solid #e3e8f4;cursor:pointer;outline:none}
.igD-fa li:first-child{border-top:0}
.igD-fa li .t{flex:1}
.igD-fa li b{display:block;font-size:24px;letter-spacing:-.02em;color:#171C2B;transition:color .3s}
.igD-fa li small{font-size:14px;color:#5b6478}
.igD-nd{width:46px;height:46px;border-radius:50%;background:#eef2ff;color:#001AAD;display:grid;place-items:center;box-shadow:0 0 0 6px #f6f8ff;transition:.3s;flex:none}
.igD-nd svg{width:22px;height:22px}
.igD-fa li.on b{color:#001AAD}
.igD-fa li.on .igD-nd{background:#001AAD;color:#fff;box-shadow:0 0 0 6px #dfe6ff}
.igD-fa li:focus-visible .igD-nd{outline:3px solid #10CBFF;outline-offset:3px}
.igD-ln{position:absolute;left:398px;top:0;height:100%;width:calc(100% - 398px - 330px);overflow:visible;pointer-events:none}
.igD-ln path{fill:none;stroke:#b9c7ff;stroke-width:1.6;transition:stroke .3s,stroke-width .3s}
.igD-ln path.on{stroke:#2347e0;stroke-width:2.4}
.igD-ln .pt{fill:#2347e0}.igD-ln .halo{fill:#2347e0;opacity:.15}
.igD-out{justify-self:end;width:330px}
.igD-out b{display:block;text-wrap:balance;font-size:36px;line-height:1.08;letter-spacing:-.035em;color:#2347e0}
.igD-out b.sw{animation:igDk .35s ease}
@keyframes igDk{from{opacity:0;transform:translateY(6px)}}
.igD-out p{text-wrap:pretty;margin:12px 0 0;color:#5b6478;font-size:15px;min-height:46px}
.igD-ch{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
.igD-ch span{font-size:12.5px;font-weight:600;color:#001AAD;background:#eef2ff;border-radius:99px;padding:5px 12px}
.igD-in{margin-top:44px;padding-top:24px;border-top:1px solid #e3e8f4;display:grid;grid-template-columns:1fr auto;gap:10px 40px;align-items:end}
.igD-in small{grid-column:1/-1;color:#5b6478;font-size:14px}
.igD-own{display:flex;flex-wrap:wrap;gap:4px 30px}
.igD-own span{font-size:26px;letter-spacing:-.02em;color:#b7bfd0;transition:color .4s}
.igD-own span.on{color:#2347e0}
.igD-std{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end;padding-bottom:4px}
.igD-std i{font:600 11.5px 'IBM Plex Mono',monospace;font-style:normal;height:28px;padding:0 11px;border-radius:99px;border:1px solid var(--line);display:inline-flex;align-items:center;color:#374151}
@media(max-width:1080px){.igD{padding:32px 24px}.igD-hd{grid-template-columns:1fr;gap:12px}.igD-fa{grid-template-columns:1fr}.igD-ln{display:none}.igD-out{justify-self:start;width:auto;margin-top:20px}.igD-in{grid-template-columns:1fr}.igD-std{justify-content:flex-start}.igD-own span{font-size:20px}}
`;
const st=document.createElement('style');st.textContent=css;document.head.append(st);
const SV=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const I=['<path d="M7 18h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.4 1.6A3.3 3.3 0 0 0 7 18z"/>','<rect x="4" y="4" width="16" height="7" rx="2"/><rect x="4" y="13" width="16" height="7" rx="2"/><path d="M8 7.5h.01M8 16.5h.01"/>','<rect x="4" y="15" width="7" height="5" rx="1.5"/><path d="M13 13h5a3 3 0 0 0 .3-6 4.5 4.5 0 0 0-8.6 1"/><path d="M11 17.5h3a3 3 0 0 0 3-3V13"/>'];
const D=[['Cloud','Khởi chạy nhanh, dữ liệu lưu tại Việt Nam.'],['On-premise','Cài trên hạ tầng của doanh nghiệp.'],['Hybrid','Dữ liệu nhạy cảm ở lại, phần còn lại trên cloud.']];
INTEG.D=function(c){const s=c.sys;
 const T=[`${s} chạy trên cloud của Innomation, dữ liệu lưu trữ tại Việt Nam.`,`${s} và model AI chạy trên máy chủ của doanh nghiệp. Dữ liệu không rời hạ tầng nội bộ.`,`Dữ liệu nhạy cảm ở lại hạ tầng nội bộ, phần còn lại chạy trên cloud.`];
 const K=['Bắt đầu nhanh trên cloud','Toàn quyền dữ liệu','Kết hợp linh hoạt'];
 const CH=[['Dữ liệu tại Việt Nam','Không cần máy chủ riêng'],['Hạ tầng nội bộ','AI chạy nội bộ'],['Dữ liệu nhạy cảm ở lại','Ứng dụng chung trên cloud']];
 return `<div class="ig igD" data-igd='${JSON.stringify({T,K,CH}).replace(/'/g,"&#39;")}'><div class="igD-hd"><div><div class="ig-k">Deployment & integration</div><h3>Triển khai theo cách của bạn.</h3></div><p>Chạy ${s} trên hạ tầng phù hợp với quy định và mức độ nhạy cảm dữ liệu, kết nối với hệ thống doanh nghiệp đang dùng.</p></div>
 <div class="igD-fa"><ol>${D.map((d,i)=>`<li data-i="${i}" tabindex="0" role="button"><div class="t"><b>${d[0]}</b><small>${d[1]}</small></div><span class="igD-nd" aria-hidden="true">${SV(I[i])}</span></li>`).join('')}</ol><svg class="igD-ln" preserveAspectRatio="none" aria-hidden="true"></svg><div class="igD-out" aria-live="polite"><b></b><p></p><div class="igD-ch"></div></div></div>
 <div class="igD-in"><small>${c.h}, kết nối qua chuẩn mở</small><div class="igD-own">${c.own.map(x=>`<span>${x}</span>`).join('')}</div><div class="igD-std">${c.std.map(x=>`<i>${x}</i>`).join('')}</div></div></div>`};
function initD(root){(root||document).querySelectorAll('[data-igd]').forEach(r=>{const M=JSON.parse(r.dataset.igd),fa=r.querySelector('.igD-fa'),ln=r.querySelector('.igD-ln'),kw=r.querySelector('.igD-out b'),tx=r.querySelector('.igD-out p'),ch=r.querySelector('.igD-ch'),li=[...fa.querySelectorAll('li')];let cur=0;
 const draw=()=>{const lr=ln.getBoundingClientRect();if(!lr.width)return;ln.setAttribute('viewBox',`0 0 ${lr.width} ${lr.height}`);const X=lr.width-28,Y=lr.height/2;let s='';
  fa.querySelectorAll('.igD-nd').forEach((n,i)=>{const b=n.getBoundingClientRect(),y=b.top+b.height/2-lr.top,x=Math.max(0,b.right-lr.left+4);s+=`<path class="${i===cur?'on':''}" d="M${x} ${y}C${x+X*.45} ${y} ${X*.55} ${Y} ${X} ${Y}"/>`});
  ln.innerHTML=s+`<circle cx="${X}" cy="${Y}" r="12" class="halo"/><circle cx="${X}" cy="${Y}" r="6" class="pt"/>`};
 const sel=i=>{cur=i;li.forEach((l,j)=>{l.classList.toggle('on',j===i);l.setAttribute('aria-pressed',j===i)});kw.textContent=M.K[i];tx.textContent=M.T[i];ch.innerHTML=M.CH[i].map(x=>`<span>${x}</span>`).join('');kw.classList.remove('sw');void kw.offsetWidth;kw.classList.add('sw');draw()};
 li.forEach(l=>{const i=+l.dataset.i;['mouseenter','click','focus'].forEach(e=>l.addEventListener(e,()=>sel(i)));l.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();sel(i)}})});
 new ResizeObserver(draw).observe(fa);sel(0);
 const ow=[...r.querySelectorAll('.igD-own span')];let k=0;if(matchMedia('(prefers-reduced-motion: reduce)').matches)ow.forEach(s=>s.classList.add('on'));else{const step=()=>{ow.forEach((s,j)=>s.classList.toggle('on',j===k));k=(k+1)%ow.length};step();setInterval(step,1400)}})}
const _i=INTEG.init;INTEG.init=function(r,s){_i.call(this,r,s);initD(r)};
})();
