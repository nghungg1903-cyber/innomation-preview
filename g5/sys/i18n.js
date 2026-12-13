/* Song ngữ VI / EN. Nội dung gốc viết tiếng Việt; bản EN dịch tại trình duyệt bằng từ điển g5/i18n/en.json
   (khóa = câu tiếng Việt, số thay bằng #, phần chèn động thay bằng {}). Chọn ngôn ngữ: ?lang=en|vi, lưu localStorage. */
(function(){
  var K='inno-lang',d=document.documentElement,me=document.currentScript,base=me.src.replace(/sys\/i18n\.js.*$/,'');
  var q=(location.search.match(/[?&]lang=(en|vi)/)||[])[1];
  try{if(q)localStorage.setItem(K,q)}catch(e){}
  var lang=q||(function(){try{return localStorage.getItem(K)}catch(e){}})()||'vi';
  d.setAttribute('lang',lang);
  window.innoLang={lang:lang,set:function(l){try{localStorage.setItem(K,l)}catch(e){}var u=new URL(location.href);u.searchParams.delete('lang');location.replace(u.href)}};
  function mount(){document.querySelectorAll('.navright').forEach(function(n){if(n.querySelector('.lng'))return;
    var w=document.createElement('div');w.className='lng';w.setAttribute('role','group');w.setAttribute('aria-label','Ngôn ngữ / Language');
    w.innerHTML='<button type="button" data-l="vi" aria-pressed="'+(lang==='vi')+'">VI</button><button type="button" data-l="en" aria-pressed="'+(lang==='en')+'">EN</button>';
    w.onclick=function(e){var b=e.target.closest('button');if(b&&b.dataset.l!==lang)innoLang.set(b.dataset.l)};
    n.insertBefore(w,n.firstChild)})}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
  if(lang!=='en')return;

  d.classList.add('i18n-wait');setTimeout(function(){d.classList.remove('i18n-wait')},2500);
  var D=null,T=[],NUM=/\d+(?:[.,]\d+)*/g,VN=/[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđĐÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚĂĨŨƠƯẠ-ỹ]/;
  function en(n){return n.replace(/[.,]/g,function(c){return c==='.'?',':'.'})} /* 1.200 → 1,200 · 42,6 → 42.6 */
  function look(t){
    if(!t)return null;
    var v=D[t];if(typeof v==='string')return v;
    if(!VN.test(t)){
      if(/^app\.agentflow\.vn\//.test(t)&&SL)return t.split('/').map(function(x,i){return i&&SL[x]||x}).join('/');
      for(var k=0;k<T.length;k++)if(T[k].nd){var r=T[k].re.exec(t);if(r){var j=1;return T[k].v.replace(/\{\}/g,function(){var g=r[j++]||'';return look(g)||g})}}
      var m0=t.match(/^([\s,.;:·—–+→←✦•(-]*)(.*?)([\s,.;:·—–+→←)!?…-]*)$/);if(m0&&(m0[1]||m0[3])&&typeof D[m0[2]]==='string')return m0[1]+D[m0[2]]+m0[3];
      var q=t.split(/( · | — | – |; |: | \+ | \/ | → )/);if(q.length>1){var hit=0,o2=q.map(function(x,i){if(i%2)return x;var y=D[x];if(typeof y==='string'){hit=1;return y}return x});if(hit)return o2.join('')}
      return null}
    v=L[t.toLowerCase()];if(v!=null)return t.charAt(0)===t.charAt(0).toLowerCase()?v.charAt(0).toLowerCase()+v.slice(1):v;
    var m=t.match(/^([\s,.;:·—–+→←✦•(-]*)(.*?)([\s,.;:·—–+→←)!?…-]*)$/);
    if(m&&(m[1]||m[3])){v=look(m[2]);if(v!=null)return m[1]+v+m[3]}
    var nums=t.match(NUM);
    if(nums){v=D[t.replace(NUM,'#')];if(v!=null){var i=0;return v.replace(/#/g,function(){return i<nums.length?en(nums[i++]):'#'})}}
    for(var k=0;k<T.length;k++){var r=T[k].re.exec(t);if(r){var j=1,bad=0,o=T[k].v.replace(/\{\}/g,function(){var g=r[j++]||'';var x=look(g);if(x==null&&/^\d+(?:[.,]\d+)+$/.test(g))x=en(g);if(x==null&&VN.test(g)&&g.length>28)bad=1;return x!=null?x:g});if(!bad)return o}}
    if(t===t.toUpperCase()&&t!==t.toLowerCase()){v=L[t.toLowerCase()];if(v==null&&!up){up=1;v=look(cap(t.toLowerCase()));up=0}if(v!=null)return v.toUpperCase()}
    if(!seg){var ps=t.split(/( · | — | – |; |: | \+ | \/ | → )/);if(ps.length>1){seg=1;var any=0,out=ps.map(function(x,i){if(i%2)return x;var y=look(x);if(y!=null){any=1;return y}return x});seg=0;if(any)return out.join('')}}
    return null}
  var up=0,seg=0,L={},SL=null;function cap(x){return x.charAt(0).toUpperCase()+x.slice(1)}
  var done=new WeakMap();
  function tx(n){var s=n.nodeValue;if(done.get(n)===s)return;if(n.parentElement&&n.parentElement.closest('[data-noi18n]'))return;var t=s.replace(/\s+/g,' ').trim(),cx=n.parentElement&&n.parentElement.closest('[data-i18n-ctx]'),v=cx&&typeof D[t+'@'+cx.getAttribute('data-i18n-ctx')]==='string'?D[t+'@'+cx.getAttribute('data-i18n-ctx')]:look(t);
    if(v!=null){if(VN.test(v)){var v2=look(v);if(v2!=null)v=v2}v=v.replace(/(\d),(\d{1,2})(?![\d,])/g,'$1.$2');var a=s.match(/^\s*/)[0],b=s.match(/\s*$/)[0];n.nodeValue=a+v+b}done.set(n,n.nodeValue)}
  var AT=['placeholder','title','aria-label','alt'];
  function walk(root){if(root.nodeType===3){tx(root);return}if(root.nodeType!==1)return;
    var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(x){var p=x.parentNode;return p&&(p.nodeName==='SCRIPT'||p.nodeName==='STYLE')?2:1}}),x;
    while(x=w.nextNode())tx(x);
    var els=[root].concat([].slice.call(root.querySelectorAll('[placeholder],[title],[aria-label],[alt]')));
    els.forEach(function(e){AT.forEach(function(a){var s=e.getAttribute&&e.getAttribute(a);if(s){var v=look(s.trim());if(v!=null)e.setAttribute(a,v)}})})}
  function run(){walk(document.head.querySelector('title')||document.head);walk(document.body);
    var md=document.querySelector('meta[name=description]');if(md){var v=look(md.content);if(v)md.content=v}
    d.classList.remove('i18n-wait');
    new MutationObserver(function(ms){ms.forEach(function(m){if(m.type==='characterData')tx(m.target);else if(m.type==='attributes'){var s=m.target.getAttribute(m.attributeName);if(s&&VN.test(s)){var v=look(s.trim());if(v!=null&&v!==s)m.target.setAttribute(m.attributeName,v)}}else m.addedNodes.forEach(walk)})}).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:AT})}
  var x=new XMLHttpRequest();x.open('GET',base+'i18n/en.json');x.onload=function(){try{D=JSON.parse(x.responseText)}catch(e){D={}}SL=D.__slug||null;delete D.__slug;
    Object.keys(D).forEach(function(k){if(k.indexOf('@')>0&&!/\s/.test(k.slice(k.lastIndexOf('@'))))return;L[k.toLowerCase()]=D[k];if(k.indexOf('{}')>-1)T.push({k:k,nd:!VN.test(k),re:new RegExp('^'+k.replace(/[.*+?^$()|[\]\\]/g,'\\$&').replace(/#/g,'\\d+(?:[.,]\\d+)*').replace(/\{\}/g,'(.+?)')+'$'),v:D[k]})});T.sort(function(a,b){return b.k.length-a.k.length});
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run()};
  x.onerror=function(){d.classList.remove('i18n-wait')};x.send();
})();
