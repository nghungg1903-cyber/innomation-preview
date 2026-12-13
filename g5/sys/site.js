/* Dùng chung mọi trang: Google Analytics 4, sự kiện chuyển đổi, nút gọi điện / Messenger nổi.
   Sự kiện GA4 (giữ như web cũ):
   - generate_lead  khi form gửi tới FormSubmit thành công (form_name = trang)
   - job_apply      khi quay lại trang tin tuyển dụng với ?applied=1 (1 lần mỗi trang)
   - contact_click  khi bấm link điện thoại, email, Messenger, mạng xã hội (method = kênh) */
(function(){
  var GA='G-BWWY8WS136';
  var local=/^(localhost|127\.|\[::1\])/.test(location.hostname)||/\.(localhost|test)$/.test(location.hostname);
  window.dataLayer=window.dataLayer||[];
  window.gtag=function(){dataLayer.push(arguments)};
  if(!local){var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+GA;document.head.appendChild(s)}
  gtag('js',new Date());gtag('config',GA);
  var send=function(n,p){try{gtag('event',n,p)}catch(e){}};
  var page=function(){return location.pathname.replace(/^\/+|\/+$/g,'')||'home'};
  window.innoTrack=send;

  /* Gửi form qua FormSubmit (AJAX, không kèm file). Trả về Promise, lỗi khi FormSubmit từ chối */
  window.innoSubmit=function(fields,subject){var fd=new FormData();
    Object.keys(fields).forEach(function(k){if(fields[k]!=null&&fields[k]!=='')fd.append(k,fields[k])});
    fd.append('_subject',subject);fd.append('_template','table');fd.append('_captcha','false');if(fields.email)fd.append('_replyto',fields.email);fd.append('Trang gửi',location.href);
    return fetch('https://formsubmit.co/ajax/hung.nguyen@innomation.vn',{method:'POST',headers:{Accept:'application/json'},body:fd})
      .then(function(r){if(!r.ok)throw new Error('http '+r.status);return r.json()}).then(function(j){if(j&&String(j.success)==='false')throw new Error(j.message||'rejected');return j})};

  /* generate_lead: các form gọi fetch tới formsubmit.co/ajax/ */
  if(window.fetch){var of=window.fetch;window.fetch=function(){var a=arguments,u=String(a[0]&&a[0].url||a[0]);
    return of.apply(this,a).then(function(r){if(u.indexOf('formsubmit.co/ajax/')>-1&&r.ok)send('generate_lead',{form_name:page(),page_path:location.pathname});return r})}}

  /* job_apply */
  if(/[?&]applied=1/.test(location.search)){var k='job_apply:'+location.pathname,seen=false;try{seen=!!sessionStorage.getItem(k);sessionStorage.setItem(k,'1')}catch(e){}
    if(!seen)send('job_apply',{form_name:'career',page_path:location.pathname})}

  /* contact_click */
  function channel(h){if(/^tel:/.test(h))return'phone';if(/^mailto:/.test(h))return'email';if(/^https?:\/\/(m\.me|(www\.)?messenger\.com)\//.test(h))return'messenger';
    if(/^https?:\/\/(www\.)?facebook\.com\//.test(h))return'facebook';if(/^https?:\/\/(www\.)?linkedin\.com\//.test(h))return'linkedin';if(/^https?:\/\/(www\.)?youtube\.com\//.test(h))return'youtube'}
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var m=channel(a.getAttribute('href')||'');
    if(m)send('contact_click',{method:m,link_url:a.href,page_path:location.pathname})},true);

  /* Nút nổi: gọi 028 7309 9009 và nhắn Messenger */
  function fab(){if(document.querySelector('.fab'))return;
    var st=document.createElement('style');st.textContent=
      '.fab{position:fixed;right:20px;bottom:20px;z-index:60;display:flex;flex-direction:column;gap:10px}'+
      '.fab a{width:52px;height:52px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;box-shadow:0 8px 24px rgba(0,26,173,.28);transition:transform .2s}'+
      '.fab a:hover{transform:translateY(-2px)}.fab a:focus-visible{outline:3px solid #10CBFF;outline-offset:2px}'+
      '.fab .call{background:#001AAD}.fab .msg{background:linear-gradient(135deg,#0A7CFF,#A033FF)}.fab svg{width:24px;height:24px}'+
      '@media(max-width:720px){.fab{right:14px;bottom:14px;gap:8px}.fab a{width:46px;height:46px}.fab svg{width:21px;height:21px}}'+
      '@media print{.fab{display:none}}';
    document.head.appendChild(st);
    var d=document.createElement('div');d.className='fab';
    d.innerHTML='<a class="msg" href="https://m.me/61578706206291" target="_blank" rel="noopener" aria-label="Nhắn tin qua Messenger" title="Nhắn tin qua Messenger"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5C6.6 2.5 2.5 6.5 2.5 11.6c0 2.9 1.4 5.4 3.6 7.1v3.4l3.3-1.8c.8.2 1.7.4 2.6.4 5.4 0 9.5-4 9.5-9.1S17.4 2.5 12 2.5zm1 12.2-2.4-2.6-4.7 2.6 5.2-5.5 2.5 2.6 4.6-2.6z"/></svg></a>'+
      '<a class="call" href="tel:02873099009" aria-label="Gọi 028 7309 9009" title="Gọi 028 7309 9009"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg></a>';
    document.body.appendChild(d)}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fab);else fab();
})();
