/* Header + footer dùng chung cho các trang hệ (bản chạy trên preview). R = đường dẫn về gốc site, vd '../' */
function shell(o){
  o=o||{};const R=o.root||'../';
  const nav=[['Sản phẩm',R+'#ecosystem'],['Giải pháp',R+'#platform'],['Khách hàng',R+'#stories'],['Tài nguyên',R+'#blogs']];
  const h=document.createElement('header');h.className='hdr';
  h.innerHTML=`<div class="bar"><a href="${R}" aria-label="Innomation – về trang chủ"><img src="${R}img/logo.png" alt="innomation"></a><nav>${nav.map(n=>`<a href="${n[1]}" class="${n[0]===o.active?'on':''}">${n[0]}</a>`).join('')}</nav><a class="cta" href="${R}demo/">Đặt lịch Demo / Tư vấn</a></div>`;
  document.body.prepend(h);
  const f=document.createElement('footer');f.className='ftr';
  f.innerHTML=`<div class="wrap"><div class="g"><div><a href="${R}"><img src="${R}img/logo.png" style="height:24px" alt="innomation"></a><p style="margin-top:12px">The trusted partner in Automation Solution</p></div>
  <div><h6>Sản phẩm</h6><a href="${R}khach-hang/">Hệ Khách hàng</a><a href="${R}#ecosystem">Hệ Cung ứng</a><a href="${R}#ecosystem">Hệ Tài chính</a><a href="${R}#ecosystem">Hệ Vận hành</a><a href="${R}#ecosystem">Hệ Tri thức</a></div>
  <div><h6>Giải pháp</h6><a href="${R}#platform">Nền tảng AgentFlow</a><a href="${R}#ai">AI Agent</a><a href="${R}#deployment">Triển khai & bảo mật</a></div>
  <div><h6>Tài nguyên</h6><a href="${R}#stories">Câu chuyện khách hàng</a><a href="${R}#blogs">Blog</a></div>
  <div><h6>Liên hệ</h6><a href="tel:02873099009">028 7309 9009</a><a href="mailto:sales@innomation.vn">sales@innomation.vn</a><span style="display:block;padding:3px 0">36 Mạc Đĩnh Chi, Phường Tân Định, TP. Hồ Chí Minh</span></div></div>
  <div class="b"><span>© Innomation Technology Corporation</span><span><a style="display:inline" href="https://www.linkedin.com/company/innomation-technology/" target="_blank" rel="noopener">LinkedIn</a> · <a style="display:inline" href="https://www.facebook.com/profile.php?id=61578706206291" target="_blank" rel="noopener">Facebook</a> · <a style="display:inline" href="https://www.youtube.com/@InnomationTechnology" target="_blank" rel="noopener">YouTube</a></span></div></div>`;document.body.append(f);
}
const BOLT='<svg viewBox="0 0 100 200" aria-hidden="true"><path d="M62 4 L14 112 H50 L34 196 L90 78 H54 L78 4 Z" fill="#10CBFF"/></svg>';
const IC=c=>`<svg viewBox="0 0 96 96" aria-hidden="true">${(window.LOGOB&&LOGOB[c])||''}</svg>`;
/* Hero tối giản: HERO({h1,p,b2,b2href,mock,root}) */
window.HERO=o=>`<section class="hero" style="padding-bottom:0"><div class="wrap"><div class="hh2"><h1>${o.h1}</h1><div class="hr"><p>${o.p}</p><div class="bt"><a class="btn white" href="${o.root||'../'}demo/">Đặt lịch Demo / Tư vấn →</a><a class="btn line" href="${o.b2href||'#jr'}">${o.b2||'Xem hành trình'}</a></div></div></div>
 <div class="hmock" style="max-width:1080px;margin:56px auto 0">${o.mock}</div></div></section>`;
