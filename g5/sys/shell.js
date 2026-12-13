/* Header + footer dùng chung cho các trang hệ (bản chạy trên preview). R = đường dẫn về gốc site, vd '../' */
function shell(o){
  o=o||{};const R=o.root||'../';
  const h=document.createElement('header');h.className='header';
  h.innerHTML=`<div class="wrap nav"><a aria-label="Innomation – về trang chủ" class="brand" href="${R}"><img class="lg-c" src="${R}img/logo.png" alt="innomation"><img class="lg-w" src="${R}img/logo-white.png" alt="" aria-hidden="true"></a><nav class="navlinks" aria-label="Điều hướng chính"><button class="nvb" type="button" aria-expanded="false" aria-controls="mm-sp">Sản phẩm<i aria-hidden="true"></i></button><div class="nv"><button class="nvb" type="button" aria-expanded="false" aria-controls="mm-gp">Giải pháp<i aria-hidden="true"></i></button><div class="dd" id="mm-gp" hidden></div></div><a href="${R}#cta">Bảng giá</a><div class="nv"><button class="nvb" type="button" aria-expanded="false" aria-controls="mm-tn">Tài nguyên<i aria-hidden="true"></i></button><div class="dd" id="mm-tn" hidden></div></div><div class="nv"><button class="nvb" type="button" aria-expanded="false" aria-controls="mm-ct">Công ty<i aria-hidden="true"></i></button><div class="dd" id="mm-ct" hidden></div></div></nav><div class="navright"><button class="button secondary small mobile" type="button" data-navmenu>Menu</button><a class="button small" href="${R}demo/">Đặt lịch Demo / Tư vấn</a></div></div><div class="mega" id="mm-sp" hidden></div>`;
  document.body.prepend(h);
  if(window.navInit)navInit(R);
  const sc=()=>h.classList.toggle('scrolled',document.documentElement.scrollTop>8||h.classList.contains('mopen'));addEventListener('scroll',sc,{passive:true});sc();
  /* Menu mobile: ngăn kéo bên phải, dùng nội dung navMobileHTML của nav.js */
  const dl=document.createElement('div');dl.className='nav-dlg';dl.hidden=true;dl.setAttribute('role','dialog');dl.setAttribute('aria-label','Menu');
  dl.innerHTML=`<div class="nd-p"><div class="nd-h"><span>Menu</span><button class="nd-x" type="button" aria-label="Đóng">×</button></div>${window.navMobileHTML?navMobileHTML():''}</div>`;
  document.body.append(dl);
  const shut=()=>{dl.hidden=true;document.documentElement.style.overflow=''};
  h.querySelector('[data-navmenu]').onclick=()=>{dl.hidden=false;document.documentElement.style.overflow='hidden'};
  dl.addEventListener('click',e=>{if(e.target===dl||e.target.closest('.nd-x,[data-close-link]'))shut()});
  addEventListener('keydown',e=>{if(e.key==='Escape'&&!dl.hidden)shut()});
  /* Footer chung (nav.js → siteFooter) + CSS khung site */
  if(!document.querySelector('link[href$="sys/chrome.css"]')){const l=document.createElement('link');l.rel='stylesheet';l.href=R+'g5/sys/chrome.css';document.head.append(l)}
  if(window.siteFooter)document.body.append(siteFooter(R));
}
const BOLT='<svg viewBox="0 0 100 200" aria-hidden="true"><path d="M62 4 L14 112 H50 L34 196 L90 78 H54 L78 4 Z" fill="#10CBFF"/></svg>';
const IC=c=>`<svg viewBox="0 0 96 96" aria-hidden="true">${(window.LOGOB&&LOGOB[c])||''}</svg>`;
/* Hero tối giản: HERO({h1,p,b2,b2href,mock,root}) */
window.HERO=o=>`<section class="hero" style="padding-bottom:0"><div class="wrap"><div class="hh2"><h1>${o.h1}</h1><div class="hr"><p>${o.p}</p><div class="bt"><a class="btn white" href="${o.root||'../'}demo/">Đặt lịch Demo / Tư vấn →</a><a class="btn line" href="${o.b2href||'#jr'}">${o.b2||'Xem hành trình'}</a></div></div></div>
 <div class="hmock" style="max-width:1080px;margin:56px auto 0">${o.mock}</div></div></section>`;
