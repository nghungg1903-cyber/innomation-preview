/* Implementation journey: đường nét đứt chạy theo đỉnh các bậc */
(function(){const st=document.getElementById('ijStage'),sv=document.getElementById('ijTrack');if(!st||!sv)return;
  function draw(){const r=st.getBoundingClientRect();if(!r.width)return;
    const pts=[...st.querySelectorAll('.ijcard')].map(c=>{const b=c.getBoundingClientRect();return [Math.round(b.left-r.left+b.width/2),Math.round(b.top-r.top-22)]});
    sv.setAttribute('viewBox','0 0 '+r.width+' '+r.height);
    sv.innerHTML='<path d="M'+pts.map(p=>p.join(' ')).join(' L')+'"/>'+pts.map((p,i)=>'<circle style="--i:'+i+'" class="'+(i<3?'f':'')+'" cx="'+p[0]+'" cy="'+p[1]+'" r="6"/>').join('')}
  draw();addEventListener('resize',draw);document.fonts&&document.fonts.ready.then(draw);
  new ResizeObserver(draw).observe(st);
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){st.classList.add('in');io.disconnect()}}),{threshold:.35});io.observe(st);
})();
