/* ===== Triển khai: ba cách triển khai hội tụ về "Dữ liệu trong tầm kiểm soát" ===== */
(function(){
  const fa=document.getElementById('depFa');if(!fa)return;
  const ln=document.getElementById('depLn'),txt=document.getElementById('depTxt');
  const REDUCE=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const T=['Khởi chạy nhanh trên cloud của Innomation, dữ liệu lưu trữ tại Việt Nam.','AgentFlow và model AI chạy trên máy chủ của doanh nghiệp. Dữ liệu không rời hạ tầng nội bộ.','Dữ liệu nhạy cảm ở lại hạ tầng nội bộ, các ứng dụng chung chạy trên cloud.'];
  const K=['Bắt đầu nhanh trên cloud','Toàn quyền dữ liệu','Kết hợp linh hoạt'];
  const CH=[['Dữ liệu tại Việt Nam','Không cần máy chủ riêng'],['Hạ tầng nội bộ','AI chạy nội bộ'],['Dữ liệu nhạy cảm ở lại','Ứng dụng chung trên cloud']];
  const kw=document.getElementById('depKw'),ch=document.getElementById('depCh');
  let cur=0;
  function draw(){const lr=ln.getBoundingClientRect();if(!lr.width)return;ln.setAttribute('viewBox','0 0 '+lr.width+' '+lr.height);
    const tx=lr.width-28,ty=lr.height/2;let s='';
    fa.querySelectorAll('.dnd').forEach((n,i)=>{const r=n.getBoundingClientRect(),y=r.top+r.height/2-lr.top,x=Math.max(0,r.right-lr.left+4);s+='<path class="'+(i===cur?'on':'')+'" d="M'+x+' '+y+'C'+(x+tx*.45)+' '+y+' '+(tx*.55)+' '+ty+' '+tx+' '+ty+'"/>'});
    s+='<circle cx="'+tx+'" cy="'+ty+'" r="12" class="halo"/><circle cx="'+tx+'" cy="'+ty+'" r="6" class="pt"/>';ln.innerHTML=s}
  function sel(i){cur=i;fa.querySelectorAll('li').forEach((l,j)=>{l.classList.toggle('on',j===i);l.setAttribute('aria-pressed',j===i)});txt.textContent=T[i];kw.textContent=K[i];ch.innerHTML=CH[i].map(c=>'<span>'+c+'</span>').join('');kw.classList.remove('sw');void kw.offsetWidth;kw.classList.add('sw');draw()}
  fa.querySelectorAll('li').forEach(l=>{const i=+l.dataset.i;l.addEventListener('mouseenter',()=>sel(i));l.addEventListener('click',()=>sel(i));l.addEventListener('focus',()=>sel(i));l.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();sel(i)}})});
  new ResizeObserver(draw).observe(fa);sel(0);
  const th=[...document.querySelectorAll('#depThen span')];let k=0;
  if(REDUCE)th.forEach(s=>s.classList.add('on'));else setInterval(()=>{th.forEach((s,j)=>s.classList.toggle('on',j===k));k=(k+1)%th.length},1400);
})();
