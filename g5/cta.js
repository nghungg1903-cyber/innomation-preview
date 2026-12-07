/* CTA cuối trang: ô mô tả quy trình, gợi ý, chuyển nội dung vào form đặt lịch */
(function(){const f=document.getElementById('ctaAsk'),inp=document.getElementById('ctaNeed');if(!f||!inp)return;
  const ex=[...document.querySelectorAll('.cta3ex button')];
  ex.forEach(b=>b.addEventListener('click',()=>{inp.value=b.dataset.q;ex.forEach(x=>x.classList.toggle('on',x===b));inp.focus()}));
  inp.addEventListener('input',()=>ex.forEach(x=>x.classList.toggle('on',x.dataset.q===inp.value)));
  f.addEventListener('submit',e=>e.preventDefault());
  /* placeholder đổi lần lượt khi ô trống */
  let k=0;setInterval(()=>{if(document.activeElement===inp||inp.value)return;k=(k+1)%ex.length;inp.placeholder=ex[k].dataset.q},3200);
})();
