/* Thanh điều hướng toàn site: mega-menu Sản phẩm (5 hệ vận hành), dropdown Giải pháp / Tài nguyên, menu mobile */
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
    ['#platform','Nền tảng AgentFlow','Một lõi cho dữ liệu, quy trình, AI','<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'],
    ['#ai','AI Agent','Phân loại, tóm tắt, đề xuất','<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>'],
    ['#workflows','Quy trình mẫu','Phê duyệt, mua hàng, onboarding','<circle cx="5" cy="6" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="12" cy="18" r="2"/><path d="M7 6h10M6 8l5 8M18 8l-5 8"/>'],
    ['#deployment','Triển khai & bảo mật','Cloud · On-premise · Hybrid','<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>'],
    ['#implementation','Lộ trình triển khai','Bắt đầu nhỏ, mở rộng dần','<path d="M4 19h4v-5h4v-4h4V6h4"/>']];
  const RES=[
    ['#blogs','Blog & Insight','Góc nhìn về vận hành & AI','<path d="M5 4h11l3 3v13H5z"/><path d="M9 10h6M9 14h6"/>'],
    ['cau-chuyen-khach-hang/','Câu chuyện khách hàng','Doanh nghiệp đang dùng AgentFlow','<path d="M4 5h16v11H9l-5 4z"/>'],
    ['#faq','Câu hỏi thường gặp','Giải đáp nhanh về AgentFlow','<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5v.7M12 17h.01"/>'],
    ['mailto:sales@innomation.vn','Liên hệ','sales@innomation.vn · 028 7309 9009','<path d="M4 6h16v12H4z"/><path d="M4 7l8 6 8-6"/>']];
  const AU={CRM:'ung-dung/crm/',SAL:'ung-dung/ban-hang/',SVD:'ung-dung/service-desk/',PUR:'ung-dung/mua-hang/',INV:'ung-dung/kho-hang/',LOG:'ung-dung/van-chuyen/',MFG:'ung-dung/san-xuat/',ACC:'ung-dung/ke-toan/',BUD:'ung-dung/ngan-sach/',AST:'ung-dung/tai-san/',CTR:'ung-dung/hop-dong/',HRM:'ung-dung/nhan-su/',PRJ:'ung-dung/du-an/',OFF:'ung-dung/van-phong-so/',KMS:'ung-dung/tri-thuc/',BI:'ung-dung/bao-cao/',PTL:'ung-dung/cong-thong-tin/'};
  const ic=c=>`<svg viewBox="0 0 96 96" aria-hidden="true">${(typeof LOGOB!=='undefined'&&LOGOB[c])||''}</svg>`;
  const item=([h,t,d,p])=>`<a class="dd-it" href="${u(h)}"><i>${SVG(p)}</i><span><b>${t}</b><small>${d}</small></span></a>`;

  const mega=document.getElementById('mm-sp');
  if(!mega||mega.dataset.ok)return;mega.dataset.ok=1;
  {
    mega.innerHTML=`<div class="mega-in"><div class="mg-cols">${G.map(g=>`<div class="mg-col">${g[4]?`<a class="mg-t mg-tl" href="${u(g[4])}" style="color:${g[1]}">${g[0]} <span aria-hidden="true">→</span></a>`:`<div class="mg-t" style="color:${g[1]}">${g[0]}</div>`}<p class="mg-s">${g[2]}</p>${g[3].map(a=>`<a class="mg-it" href="${u(AU[a[0]]||g[4]||'#ecosystem')}">${ic(a[0])}<span><b>${a[1]}</b><small>${a[2]}</small></span></a>`).join('')}</div>`).join('')}</div>
    <div class="mg-cards"><a class="mg-card hl" href="${u('#platform')}"><i class="mc-ic">${SVG('<path d="M14.7 6.3a4 4 0 0 0 5 5L12 19l-4 1 1-4 7.7-7.7z"/><path d="M4 4l5 5"/>')}</i><span><b>Tùy biến ứng dụng theo nhu cầu</b><small>Thiết kế thêm ứng dụng, biểu mẫu và quy trình riêng cho doanh nghiệp</small></span><em>Tìm hiểu →</em></a>
    <a class="mg-card" href="${u('#ecosystem')}"><i class="mc-ic">${SVG('<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>')}</i><span><b>Tất cả ứng dụng AgentFlow</b><small>17 ứng dụng, chung một lõi dữ liệu</small></span><em>Xem →</em></a></div></div>`;
  }
  const gp=document.getElementById('mm-gp');if(gp)gp.innerHTML=SOL.map(item).join('');
  const tn=document.getElementById('mm-tn');if(tn)tn.innerHTML=RES.map(item).join('');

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
      ${G.map(g=>`<div class="mn-g">${g[4]?`<a class="mn-gt" href="${u(g[4])}" data-close-link style="color:${g[1]}">${g[0]} →<small>${g[2]}</small></a>`:`<div class="mn-gt" style="color:${g[1]}">${g[0]}<small>${g[2]}</small></div>`}<div class="mn-apps">${g[3].map(a=>`<a href="${u(AU[a[0]]||g[4]||'#ecosystem')}" data-close-link>${ic(a[0])}${a[1]}</a>`).join('')}</div></div>`).join('')}
      <a class="mn-card" href="${u('#platform')}" data-close-link><b>Tùy biến ứng dụng theo nhu cầu</b> →</a>
      <div class="mn-h">Giải pháp</div><div class="mn-links">${SOL.map(lk).join('')}</div>
      <div class="mn-h">Khám phá</div><div class="mn-links">${lk(['#cta','Bảng giá'])}${lk(['cau-chuyen-khach-hang/','Khách hàng'])}${RES.map(lk).join('')}</div>
      ${R?`<a class="button" href="${R}demo/" style="width:100%;margin-top:18px">Đặt lịch Demo / Tư vấn</a>`:`<button class="button" data-dialog="demo" style="width:100%;margin-top:18px">Đặt lịch Demo / Tư vấn</button>`}
    </div>`};
};
if(document.getElementById('mm-sp'))navInit('');
