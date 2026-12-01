/* ===== Customer stories: thẻ gradient + tab logo tự chạy. Điền nội dung thật vào CASES khi được khách hàng xác nhận. ===== */
(function(){
  const PEND='Đang cập nhật';
  const CASES=[
   {name:'Circle K',logo:'circlek.png',quote:'',sector:'',problem:'',solution:'',result:''},
   {name:'Guardian',logo:'guardian.png',quote:'',sector:'',problem:'',solution:'',result:''},
   {name:'Avenue',logo:'avenue.png',quote:'',sector:'',problem:'',solution:'',result:''},
   {name:'Sở Khoa học và Công nghệ TP.HCM',logo:'dost-hcm.png',quote:'',sector:'Cơ quan nhà nước',problem:'',solution:'',result:''},
   {name:'EVN Genco3',logo:'evn-genco3.png',quote:'',sector:'Dự án tiêu biểu',problem:'',solution:'',result:''}];
  const root=$('csRoot');if(!root)return;
  const REDUCE=matchMedia('(prefers-reduced-motion: reduce)').matches;let i=0,t=null,paused=false;
  const L=c=>'../img/logos/'+c.logo;
  root.innerHTML='<i class="st" style="left:9%;top:7%"></i><i class="st" style="left:36%;top:13%"></i><i class="st" style="left:74%;top:6%"></i><i class="st" style="left:93%;top:15%"></i><div class="csm"><div class="csl"><span class="cslg"><img id="csLogo" alt=""></span><blockquote id="csQ"></blockquote><div class="csw"><b id="csN"></b><span id="csS"></span></div><a class="csr" href="#" id="csR">Xem case study →</a></div><div class="csv"><div class="csd"><div class="tb"><s></s><s></s><s></s><span>Case study · giao diện minh họa</span></div><div id="csF"></div></div></div></div><div class="cst" id="csT" role="tablist" aria-label="Chọn khách hàng"></div><svg class="cswv" viewBox="0 0 1200 70" preserveAspectRatio="none" aria-hidden="true"><path d="M0 40C200 10 420 8 640 30S1000 52 1200 24V70H0Z" fill="#10CBFF" opacity=".22"/><path d="M0 56C260 40 520 46 760 52S1040 46 1200 50V70H0Z" fill="#000f6b"/></svg>';
  const tabs=$('csT');
  tabs.innerHTML=CASES.map((c,j)=>'<button type="button" role="tab" data-i="'+j+'" aria-label="'+c.name+'"><img src="'+L(c)+'" alt=""></button>').join('');
  function show(n){i=n;const c=CASES[n];
    $('csLogo').src=L(c);
    $('csQ').textContent=c.quote?'“'+c.quote+'”':'Câu chuyện triển khai cùng '+c.name+' sẽ được cập nhật sau khi khách hàng xác nhận nội dung.';
    $('csN').textContent=c.name;$('csS').textContent=c.sector||'Khách hàng của Innomation';
    $('csF').innerHTML=[['Bài toán',c.problem],['Giải pháp',c.solution],['Kết quả',c.result]].map((r,k)=>'<div class="csf" style="animation-delay:'+k*90+'ms"><b>'+r[0]+'</b><span class="'+(r[1]?'':'pend')+'">'+(r[1]||PEND)+'</span></div>').join('');
    tabs.querySelectorAll('button').forEach((b,j)=>{b.classList.toggle('on',j===n);b.setAttribute('aria-selected',j===n)});
    root.classList.remove('run');void root.offsetWidth;if(!REDUCE)root.classList.add('run');
    clearTimeout(t);if(!REDUCE&&!paused)t=setTimeout(()=>show((i+1)%CASES.length),7000)}
  tabs.addEventListener('click',e=>{const b=e.target.closest('button');if(b)show(+b.dataset.i)});
  root.addEventListener('mouseenter',()=>{paused=true;clearTimeout(t);root.classList.add('hold')});
  root.addEventListener('mouseleave',()=>{paused=false;root.classList.remove('hold');show(i)});
  root.addEventListener('focusin',()=>{paused=true;clearTimeout(t)});root.addEventListener('focusout',()=>{paused=false;show(i)});
  show(0);
})();
