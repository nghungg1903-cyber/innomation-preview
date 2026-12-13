/* Thanh điều hướng toàn site: mega-menu Sản phẩm (5 hệ vận hành), dropdown Giải pháp / Tài nguyên, menu mobile */
/* 5 phân hệ AgentFlow: tên và logo đã duyệt (12/2026) */
window.SUITES=[
 {n:'AgentCRM',k:'CRM',vi:'Khách hàng',url:'khach-hang/',c:['#1A2BD0','#0A137A'],a:'#06BFE4',g:'<circle cx="34" cy="36" r="11" fill="#fff"/><path d="M15 76V66Q15 51 34 51T53 66V76Z" fill="#fff"/><rect x="57" y="58" width="9" height="18" rx="3" fill="ACC"/><rect x="70" y="48" width="9" height="28" rx="3" fill="ACC"/>'},
 {n:'AgentSupply',k:'Supply',vi:'Cung ứng',url:'cung-ung/',c:['#0B9473','#04503F'],a:'#27C98C',g:'<path d="M40 22L64 34L40 46L16 34Z" fill="#fff"/><path d="M16 38L37 49V76L16 65Z" fill="#fff" opacity=".82"/><path d="M43 49L64 38V65L43 76Z" fill="ACC"/>'},
 {n:'AgentFin',k:'Fin',vi:'Tài chính',url:'tai-chinh/',c:['#6A45D6','#33197F'],a:'#AE8CFC',g:'<rect x="15" y="22" width="40" height="54" rx="8" fill="#fff"/><rect x="23" y="31" width="24" height="9" rx="3" fill="BG"/><rect x="23" y="46" width="9" height="8" rx="2.5" fill="BG"/><rect x="38" y="46" width="9" height="8" rx="2.5" fill="BG"/><rect x="23" y="59" width="9" height="8" rx="2.5" fill="BG"/><circle cx="65" cy="65" r="14" fill="ACC"/><circle cx="65" cy="65" r="7.5" fill="none" stroke="#fff" stroke-width="3.5"/>'},
 {n:'AgentWork',k:'Work',vi:'Vận hành',url:'van-hanh/',c:['#E06A3A','#A53A15'],a:'#FFB26A',g:'<path d="M31 35V28Q31 22 37 22H47Q53 22 53 28V35" fill="none" stroke="#fff" stroke-width="6"/><rect x="14" y="34" width="56" height="40" rx="9" fill="#fff"/><rect x="14" y="48" width="56" height="5" fill="BG" opacity=".35"/><circle cx="67" cy="68" r="14" fill="ACC"/><path d="M60.5 68.5L65 73L73.5 64" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'},
 {n:'AgentHub',k:'Hub',vi:'Tri thức',url:'tri-thuc/',c:['#0B86C2','#04476A'],a:'#59D0F0',g:'<path d="M42 50L20 28M42 50L20 74M42 50L64 70M42 50L66 40" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/><circle cx="20" cy="28" r="8" fill="#fff"/><circle cx="20" cy="74" r="8" fill="#fff"/><circle cx="66" cy="40" r="7" fill="#fff" opacity=".85"/><circle cx="66" cy="71" r="10" fill="ACC"/><circle cx="42" cy="50" r="14" fill="#fff"/><circle cx="42" cy="50" r="6" fill="ACC"/>'}];
window.suiteMark=(function(){let n=0;return (i,cls)=>{const s=SUITES[i],id='sgr'+(n++);return `<svg class="${cls||'smk'}" viewBox="0 0 96 96" width="32" height="32" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${s.c[0]}"/><stop offset="1" stop-color="${s.c[1]}"/></linearGradient></defs><rect width="96" height="96" rx="23" fill="url(#${id})"/>${s.g.replace(/ACC/g,s.a).replace(/BG/g,s.c[1])}<path d="M80.5 7 L71 27 H78 L74.5 43 L86 21 H79 L84 7 Z" fill="#10CBFF"/></svg>`}})();
window.navInit=function(R){
  R=R||'';const u=h=>/^(mailto:|tel:|https?:)/.test(h)?h:R+h;
  const G=[
    ['Khách hàng','#1f5bff','Bán hàng & CSKH',[['CRM','Khách hàng','Hành trình & cơ hội'],['SAL','Bán hàng','Báo giá, đơn bán'],['SVD','Service Desk','Yêu cầu & SLA']],'khach-hang/'],
    ['Cung ứng','#0e9f8a','Mua hàng, kho & sản xuất',[['PUR','Mua hàng','Đề nghị & đơn mua'],['INV','Kho hàng','Tồn kho, nhập xuất'],['LOG','Vận chuyển','Điều phối giao nhận'],['MFG','Sản xuất','Lệnh sản xuất, QC']],'cung-ung/'],
    ['Tài chính','#7a4ff0','Kế toán & kiểm soát chi',[['ACC','Kế toán','Sổ cái, công nợ'],['BUD','Ngân sách','Lập & kiểm soát chi'],['AST','Tài sản','Cấp phát, bảo trì'],['CTR','Hợp đồng','Soạn thảo, ký, theo dõi']],'tai-chinh/'],
    ['Vận hành','#e2557a','Nhân sự & công việc',[['HRM','Nhân sự','Hồ sơ, chấm công, lương'],['PRJ','Dự án','Công việc & nguồn lực'],['OFF','Văn phòng số','Tờ trình, phê duyệt']],'van-hanh/'],
    ['Tri thức','#0b86c4','Tài liệu & báo cáo',[['KMS','Tri thức','Quy trình, tài liệu'],['BI','Báo cáo','Dashboard điều hành'],['PTL','Cổng thông tin','Tự phục vụ']],'tri-thuc/']];
  const SVG=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  const SOL=[
    ['giai-phap/','Tổng quan giải pháp','AgentFlow theo ngành và theo bài toán','<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'],
    ['giai-phap/#nganh','Theo ngành','Bán lẻ, năng lượng, Nhà nước…','<path d="M3 21h18M5 21V8l7-5 7 5v13"/><path d="M9 21v-6h6v6"/>'],
    ['giai-phap/#bai-toan','Theo bài toán','Phê duyệt, mua hàng, hợp đồng…','<circle cx="5" cy="6" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="12" cy="18" r="2"/><path d="M7 6h10M6 8l5 8M18 8l-5 8"/>'],
    ['giai-phap/#trien-khai','Triển khai & bảo mật','Cloud · On-premise · Hybrid','<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>'],
    ['giai-phap/#lo-trinh','Lộ trình triển khai','Bắt đầu nhỏ, mở rộng dần','<path d="M4 19h4v-5h4v-4h4V6h4"/>']];
  /* Dropdown Giải pháp trên desktop: 2 cột Theo ngành / Theo bài toán */
  const SIND=[['ban-le','Bán lẻ & chuỗi cửa hàng'],['nang-luong','Năng lượng & sản xuất'],['nha-nuoc','Cơ quan Nhà nước'],['vien-thong','Viễn thông & dịch vụ CNTT'],['logistics','Phân phối & logistics'],['tap-doan','Tập đoàn đa ngành']];
  const SUC=[['phe-duyet','Phê duyệt nhiều cấp'],['mua-hang','Mua hàng đến thanh toán'],['doi-chieu','Đối chiếu hóa đơn'],['onboarding','Onboarding nhân sự'],['sla','Tiếp nhận yêu cầu có SLA'],['hop-dong','Hợp đồng'],['tri-thuc','Hỏi đáp tài liệu nội bộ'],['bao-cao','Báo cáo điều hành']];
  const RES=[
    ['tai-nguyen/','Trung tâm tài nguyên','Bài viết, tài liệu, thuật ngữ','<path d="M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5M9 7h6"/>'],
    ['blog/','Blog & Insight','Góc nhìn về vận hành & AI','<path d="M5 4h11l3 3v13H5z"/><path d="M9 10h6M9 14h6"/>'],
    ['cau-chuyen-khach-hang/','Câu chuyện khách hàng','Doanh nghiệp đang dùng AgentFlow','<path d="M4 5h16v11H9l-5 4z"/>'],
    ['tai-nguyen/#tai-lieu','Tài liệu tải về','Brochure, whitepaper, hồ sơ năng lực','<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M12 11v6M9 14l3 3 3-3"/>'],
    ['#faq','Câu hỏi thường gặp','Giải đáp nhanh về AgentFlow','<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5v.7M12 17h.01"/>']];
  const CO=[
    ['ve-innomation/','Về Innomation','Tầm nhìn, hành trình và cam kết dữ liệu','<path d="M12 3l1.9 5.8H20l-4.9 3.6 1.9 5.8L12 14.6l-5 3.6 1.9-5.8L4 8.8h6.1z"/>'],
    ['cau-chuyen-khach-hang/','Khách hàng','Câu chuyện doanh nghiệp dùng AgentFlow','<path d="M16 19v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1"/><circle cx="9.5" cy="7" r="3.5"/><path d="M21 19v-1a4 4 0 0 0-3-3.9M16 3.1a3.5 3.5 0 0 1 0 6.8"/>'],
    ['tuyen-dung/','Tuyển dụng','Các vị trí đang mở tại Innomation','<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>'],
    ['ve-innomation/#thong-tin','Liên hệ','028 7309 9009 · sales@innomation.vn','<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>']];
  const AU={CRM:'ung-dung/crm/',SAL:'ung-dung/ban-hang/',SVD:'ung-dung/service-desk/',PUR:'ung-dung/mua-hang/',INV:'ung-dung/kho-hang/',LOG:'ung-dung/van-chuyen/',MFG:'ung-dung/san-xuat/',ACC:'ung-dung/ke-toan/',BUD:'ung-dung/ngan-sach/',AST:'ung-dung/tai-san/',CTR:'ung-dung/hop-dong/',HRM:'ung-dung/nhan-su/',PRJ:'ung-dung/du-an/',OFF:'ung-dung/van-phong-so/',KMS:'ung-dung/tri-thuc/',BI:'ung-dung/bao-cao/',PTL:'ung-dung/cong-thong-tin/'};
  const ic=c=>`<svg viewBox="0 0 96 96" aria-hidden="true">${(typeof LOGOB!=='undefined'&&LOGOB[c])||''}</svg>`;
  const item=([h,t,d,p])=>`<a class="dd-it" href="${u(h)}"><i>${SVG(p)}</i><span><b>${t}</b><small>${d}</small></span></a>`;

  const mega=document.getElementById('mm-sp');
  if(!mega||mega.dataset.ok)return;mega.dataset.ok=1;
  {
    mega.innerHTML=`<div class="mega-in"><div class="mg-cols">${G.map((g,gi)=>`<div class="mg-col">${g[4]?`<a class="mg-t mg-tl sx" href="${u(g[4])}">${suiteMark(gi)}<span class="sn">${SUITES[gi].n}<small>${g[0]}</small></span></a>`:`<div class="mg-t" style="color:${g[1]}">${g[0]}</div>`}${g[3].map(a=>`<a class="mg-it" href="${u(AU[a[0]]||g[4]||'#ecosystem')}">${ic(a[0])}<span><b>${a[1]}</b><small>${a[2]}</small></span></a>`).join('')}</div>`).join('')}</div>
    <div class="mg-cards"><a class="mg-card hl" href="${u('#platform')}"><i class="mc-ic">${SVG('<path d="M14.7 6.3a4 4 0 0 0 5 5L12 19l-4 1 1-4 7.7-7.7z"/><path d="M4 4l5 5"/>')}</i><span><b>Tùy biến ứng dụng theo nhu cầu</b><small>Thiết kế thêm ứng dụng, biểu mẫu và quy trình riêng cho doanh nghiệp</small></span><em>Tìm hiểu →</em></a>
    <a class="mg-card" href="${u('#ecosystem')}"><i class="mc-ic">${SVG('<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>')}</i><span><b>Tất cả ứng dụng AgentFlow</b><small>17 ứng dụng, chung một lõi dữ liệu</small></span><em>Xem →</em></a></div></div>`;
  }
  const gp=document.getElementById('mm-gp');if(gp){gp.classList.add('dd2');gp.innerHTML=`<div class="d2c"><a class="d2h" href="${u('giai-phap/#nganh')}">Theo ngành →</a>${SIND.map(x=>`<a href="${u('giai-phap/#'+x[0])}">${x[1]}</a>`).join('')}</div><div class="d2c"><a class="d2h" href="${u('giai-phap/#bai-toan')}">Theo bài toán →</a>${SUC.map(x=>`<a href="${u('giai-phap/#'+x[0])}">${x[1]}</a>`).join('')}</div><div class="d2f"><a href="${u('giai-phap/#trien-khai')}"><i>${SVG(SOL[3][3])}</i>Triển khai &amp; bảo mật</a><a href="${u('giai-phap/')}"><b>Tổng quan giải pháp →</b></a></div>`}
  const tn=document.getElementById('mm-tn');if(tn)tn.innerHTML=RES.map(item).join('');
  const ct=document.getElementById('mm-ct');if(ct)ct.innerHTML=CO.map(item).join('');

  /* Mở / đóng */
  const hdr=document.querySelector('.header');
  const btns=[...document.querySelectorAll('.nvb')];
  const desk=matchMedia('(min-width:901px) and (hover:hover)');
  let cur=null,tm=0;
  function panel(b){return document.getElementById(b.getAttribute('aria-controls'))}
  function open(b){if(cur===b)return;close();cur=b;b.setAttribute('aria-expanded','true');panel(b).hidden=false;hdr.classList.add('mopen','scrolled')}
  function close(){if(!cur)return;cur.setAttribute('aria-expanded','false');panel(cur).hidden=true;cur=null;hdr.classList.remove('mopen');hdr.classList.toggle('scrolled',document.documentElement.scrollTop>8)}
  window.navClose=close;
  btns.forEach(b=>{
    const p=panel(b);
    b.addEventListener('click',e=>{e.stopPropagation();cur===b?close():open(b)});
    b.addEventListener('mouseenter',()=>{if(!desk.matches)return;clearTimeout(tm);tm=setTimeout(()=>open(b),cur?0:90)});
    b.addEventListener('mouseleave',()=>{if(!desk.matches)return;clearTimeout(tm);tm=setTimeout(close,180)});
    p.addEventListener('mouseenter',()=>{if(desk.matches)clearTimeout(tm)});
    p.addEventListener('mouseleave',()=>{if(!desk.matches)return;clearTimeout(tm);tm=setTimeout(close,180)});
    p.addEventListener('click',e=>{if(e.target.closest('a'))close()});
  });
  document.addEventListener('click',e=>{if(cur&&!e.target.closest('.mega,.dd,.nvb'))close()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&cur){const b=cur;close();b.focus()}});
  addEventListener('scroll',()=>{if(cur)hdr.classList.add('scrolled')},{passive:true});

  /* Menu mobile: dùng chung dialog */
  window.navMobileHTML=function(){
    const lk=([h,t])=>`<a href="${u(h)}" data-close-link>${t}</a>`;
    return `<div class="mnav">
      <div class="mn-h">Sản phẩm · 5 hệ vận hành</div>
      ${G.map((g,gi)=>`<div class="mn-g">${g[4]?`<a class="mn-gt sx" href="${u(g[4])}" data-close-link>${suiteMark(gi)}<span class="sn">${SUITES[gi].n}<small>${g[0]}</small></span></a>`:`<div class="mn-gt" style="color:${g[1]}">${g[0]}<small>${g[2]}</small></div>`}<div class="mn-apps">${g[3].map(a=>`<a href="${u(AU[a[0]]||g[4]||'#ecosystem')}" data-close-link>${ic(a[0])}${a[1]}</a>`).join('')}</div></div>`).join('')}
      <a class="mn-card" href="${u('#platform')}" data-close-link><b>Tùy biến ứng dụng theo nhu cầu</b> →</a>
      <div class="mn-h">Giải pháp</div><div class="mn-links">${SOL.map(lk).join('')}</div>
      <div class="mn-h">Tài nguyên</div><div class="mn-links">${RES.map(lk).join('')}</div>
      <div class="mn-h">Khám phá</div><div class="mn-links">${lk(['#cta','Bảng giá'])}</div>
      <div class="mn-h">Công ty</div><div class="mn-links">${CO.map(lk).join('')}</div>
      ${R?`<a class="button" href="${R}demo/" style="width:100%;margin-top:18px">Đặt lịch Demo / Tư vấn</a>`:`<button class="button" data-dialog="demo" style="width:100%;margin-top:18px">Đặt lịch Demo / Tư vấn</button>`}
    </div>`};
};
if(document.getElementById('mm-sp'))navInit('');

/* Footer toàn site. R = đường dẫn về gốc ('' ở trang chủ, '../' ở trang con). o.note: dòng ghi chú bản dựng thử */
window.siteFooter=function(R,o){
  R=R||'';o=o||{};const u=h=>/^(mailto:|tel:|https?:)/.test(h)?h:R+h;
  const I=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  const F=p=>`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${p}</svg>`;
  const col=(t,L)=>`<div><h6>${t}</h6>${L.map(([h,x])=>`<a href="${u(h)}"${/^https?:/.test(h)?' target="_blank" rel="noopener"':''}>${x}</a>`).join('')}</div>`;
  const f=document.createElement('footer');f.className='sft';
  f.innerHTML=`<svg class="sft-bolt" viewBox="0 0 100 200" aria-hidden="true"><path d="M62 4 L14 112 H50 L34 196 L90 78 H54 L78 4 Z"/></svg><div class="wrap">
  <div class="sft-top"><div class="sft-brand"><a href="${R||'./'}" aria-label="Innomation – về trang chủ"><img src="${R}img/logo-white.png" alt="innomation"></a>
   <p class="sl">The trusted partner in Automation Solution</p>
   <p class="ds">AgentFlow giúp doanh nghiệp thiết kế, điều phối và tự động hóa quy trình nghiệp vụ, kết nối con người, dữ liệu, hệ thống và AI.</p>
   <div class="sft-soc"><a href="https://www.linkedin.com/company/innomation-technology/" target="_blank" rel="noopener" aria-label="LinkedIn">${F('<path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.05c.53-1 1.83-2 3.77-2 4.03 0 4.78 2.6 4.78 6V21h-4v-5.1c0-1.22-.02-2.8-1.7-2.8-1.72 0-1.98 1.33-1.98 2.7V21h-4z"/>')}</a><a href="https://www.facebook.com/profile.php?id=61578706206291" target="_blank" rel="noopener" aria-label="Facebook">${F('<path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.86.25-1.45 1.5-1.45h1.55V4.5c-.27-.04-1.2-.12-2.27-.12-2.25 0-3.78 1.37-3.78 3.9v2.22H8v3h2.5V21z"/>')}</a><a href="https://www.youtube.com/@InnomationTechnology" target="_blank" rel="noopener" aria-label="YouTube">${F('<path d="M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.3 5 12 5 12 5s-6.3 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2C2 8.75 2 12 2 12s0 3.25.4 4.8a2.5 2.5 0 0 0 1.76 1.77C5.7 19 12 19 12 19s6.3 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77C22 15.25 22 12 22 12s0-3.25-.4-4.8zM10 15V9l5.2 3z"/>')}</a></div></div>
   <div class="sft-cols">
    ${col('Sản phẩm',[['khach-hang/','AgentCRM'],['cung-ung/','AgentSupply'],['tai-chinh/','AgentFin'],['van-hanh/','AgentWork'],['tri-thuc/','AgentHub'],['#ecosystem','Tất cả ứng dụng']])}
    ${col('Giải pháp',[['giai-phap/#nganh','Theo ngành'],['giai-phap/#bai-toan','Theo bài toán'],['giai-phap/#trien-khai','Triển khai & bảo mật'],['giai-phap/#lo-trinh','Lộ trình triển khai'],['#cta','Bảng giá']])}
    ${col('Tài nguyên',[['blog/','Blog & Insight'],['cau-chuyen-khach-hang/','Câu chuyện khách hàng'],['tai-nguyen/#tai-lieu','Tài liệu tải về'],['tai-nguyen/#thuat-ngu','Thuật ngữ'],['#faq','Câu hỏi thường gặp']])}
    ${col('Công ty',[['ve-innomation/','Về Innomation'],['tuyen-dung/','Tuyển dụng'],['ve-innomation/#thong-tin','Thông tin doanh nghiệp'],['demo/','Liên hệ tư vấn']])}
    <div class="ct"><h6>Liên hệ</h6><a href="tel:02873099009">${I('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>')}028 7309 9009</a><a href="mailto:sales@innomation.vn">${I('<path d="M4 6h16v12H4z"/><path d="M4 7l8 6 8-6"/>')}sales@innomation.vn</a><a href="mailto:info@innomation.vn">${I('<path d="M4 6h16v12H4z"/><path d="M4 7l8 6 8-6"/>')}info@innomation.vn</a><span>${I('<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>')}36 Mạc Đĩnh Chi, Phường Tân Định, TP. Hồ Chí Minh</span></div>
   </div></div>
  <div class="sft-trust"><span>${I('<path d="M7 18h10a4 4 0 0 0 .6-8A6 6 0 0 0 6 9.5 4.3 4.3 0 0 0 7 18z"/>')}Cloud · On-premise · Hybrid</span><span>${I('<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>')}Dữ liệu lưu trữ tại Việt Nam</span><span>${I('<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/>')}Hỗ trợ model AI chạy nội bộ</span><a class="go" href="${R}demo/">Đặt lịch Demo / Tư vấn →</a></div>
  <div class="sft-bot"><span>© 2026 Innomation Technology Corporation. Công ty Cổ phần Công nghệ Innomation.</span><span class="lg"><a href="${u('chinh-sach-bao-mat/')}">Chính sách bảo mật</a><a href="${u('dieu-khoan-su-dung/')}">Điều khoản sử dụng</a></span>${o.note?`<span class="nt">${o.note}</span>`:''}</div></div>`;
  return f};
