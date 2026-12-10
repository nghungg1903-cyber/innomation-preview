/* Sáng / Tối: chạy trong <head> để không nháy màu. Lưu lựa chọn ở localStorage, mặc định theo máy. */
(function(){
  var K='inno-theme',d=document.documentElement;
  function pref(){try{var v=localStorage.getItem(K);if(v==='dark'||v==='light')return v}catch(e){}return matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}
  function set(t,save){d.setAttribute('data-theme',t);if(save)try{localStorage.setItem(K,t)}catch(e){}
    document.querySelectorAll('.thm').forEach(function(b){b.setAttribute('aria-pressed',t==='dark');b.setAttribute('aria-label',t==='dark'?'Chuyển sang giao diện sáng':'Chuyển sang giao diện tối');b.title=b.getAttribute('aria-label')})}
  set(pref());
  var SUN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6"/></svg>',
      MOON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 14.2A8.5 8.5 0 1 1 9.8 3.5a6.8 6.8 0 0 0 10.7 10.7z"/></svg>';
  function mount(){document.querySelectorAll('.navright').forEach(function(n){if(n.querySelector('.thm'))return;
    var b=document.createElement('button');b.type='button';b.className='thm';b.innerHTML='<span class="i-sun">'+SUN+'</span><span class="i-moon">'+MOON+'</span>';
    b.onclick=function(){set(d.getAttribute('data-theme')==='dark'?'light':'dark',true)};n.insertBefore(b,n.firstChild)});
    set(d.getAttribute('data-theme'))}
  /* Khối minh họa có nền trắng cứng (mockup, sơ đồ tương tác) được giữ sáng như ảnh giao diện:
     đánh dấu .lt-is để trả biến màu về bản sáng cho cả khối. */
  var busy=0;
  function island(){if(d.getAttribute('data-theme')!=='dark'||!document.body)return;
    var all=document.body.getElementsByTagName('*');
    for(var i=0;i<all.length;i++){var el=all[i];if(el.classList.contains('lt-is')||el.closest('.lt-is,.header,.nav-dlg'))continue;
      var lim=0,cs=getComputedStyle(el),m=cs.backgroundColor.match(/[\d.]+/g);
      if(cs.webkitBackgroundClip==='text'||cs.backgroundClip==='text'||cs.display==='inline')continue;
      if(m&&m.length>3&&+m[3]<.6&&cs.backgroundImage.indexOf('gradient(')>-1){var g=cs.backgroundImage.match(/rgba?\(([^)]*)\)/);if(g&&!/radial/.test(cs.backgroundImage.slice(0,8))){m=g[1].split(/,\s*/);lim=195}}
      if(!m)continue;
      var a=m.length>3?+m[3]:1;var t=lim||232;if(a>.6&&el.offsetWidth<d.clientWidth-8&&+m[0]>t&&+m[1]>t&&+m[2]>t)el.classList.add('lt-is')}}
  function sched(){if(busy)return;busy=1;setTimeout(function(){busy=0;island()},250)}
  var set0=set;set=function(t,save){set0(t,save);if(t==='dark')sched()};
  function watch(){island();new MutationObserver(sched).observe(document.body,{childList:true,subtree:true})}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',watch);else watch();
  addEventListener('load',sched);
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
  window.innoTheme={set:set,mount:mount};
})();
