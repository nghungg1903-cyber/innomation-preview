/* ===== Vì sao AgentFlow: 3 cột, minh họa isometric nét mảnh ===== */
(function(){
  const host=document.getElementById('whyGrid');if(!host)return;
  const C=.866,S=.5;
  const P=(cx,cy)=>(x,y,z)=>[(cx+(x-y)*C).toFixed(1),(cy+(x+y)*S-z).toFixed(1)].join(',');
  function box(p,x,y,z,dx,dy,dz,cls){
    const top=[p(x,y,z+dz),p(x+dx,y,z+dz),p(x+dx,y+dy,z+dz),p(x,y+dy,z+dz)],
      lf=[p(x,y+dy,z+dz),p(x+dx,y+dy,z+dz),p(x+dx,y+dy,z),p(x,y+dy,z)],
      rt=[p(x+dx,y,z+dz),p(x+dx,y+dy,z+dz),p(x+dx,y+dy,z),p(x+dx,y,z)];
    return '<polygon class="lf" points="'+lf.join(' ')+'"/><polygon class="rt" points="'+rt.join(' ')+'"/><polygon class="tp'+(cls?' '+cls:'')+'" points="'+top.join(' ')+'"/>'}
  /* FIG 0.1 · các tầng chung một lõi */
  function fig1(){const p=P(150,110);let s='';
    for(let i=0;i<5;i++)s+='<g class="ly" style="--i:'+i+'">'+box(p,0,0,i*22,120,120,8,i===4?'hot':'')+'</g>';
    const q=P(150,110);const [ax,ay]=q(60,60,96).split(',');
    s+='<g class="ly" style="--i:4"><image href="../img/symbol.png" width="40" height="40" x="'+(ax-20)+'" y="'+(ay-20)+'" transform="matrix(1 0 0 .58 0 '+(ay*.42).toFixed(1)+')"/></g>';
    return s}
  /* FIG 0.2 · người và Agent cùng làm */
  function fig2(){const p=P(150,64);const cubes=[[0,0,62,'',0],[74,0,46,'',1],[0,74,40,'',2],[74,74,54,'ag',3]];let s='';
    cubes.forEach(([x,y,h,c,k])=>{s+='<g class="cb'+(c?' ag':'')+'">'+box(p,x,y,0,62,62,h,c?'hot':'');
      if(c){const [mx,my]=p(x+31,y+31,h).split(',');s+='<path class="spk" d="M'+mx+' '+(my-11)+'l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/>'}
      else{const [mx,my]=p(x+31,y+31,h).split(',');s+='<circle class="hd" cx="'+mx+'" cy="'+(my-3)+'" r="5"/><path class="hd" d="M'+(mx-9)+' '+(+my+9)+'q9-10 18 0"/>'}
      s+='</g>'});return s}
  /* FIG 0.3 · triển khai theo cách của bạn */
  function fig3(){const p=P(110,70);let s='';const n=9;
    for(let i=0;i<n;i++){const h=118-i*11,x=i*15;s+='<g class="sl" style="--i:'+i+'">'+box(p,x,0,0,5,96,h,i===0?'hot':'')+'</g>'}
    return s}
  const COLS=[['FIG 0.1',fig1(),'Một lõi dùng chung','17 ứng dụng cùng dùng dữ liệu, phân quyền và workflow. Không còn nhập lại giữa các hệ thống.'],
   ['FIG 0.2',fig2(),'Người và Agent cùng làm','Agent đề xuất, kiểm tra và chuẩn bị chứng từ. Người dùng là người xác nhận.'],
   ['FIG 0.3',fig3(),'Triển khai theo cách của bạn','Cloud, On-premise hoặc Hybrid. Dữ liệu lưu tại Việt Nam, hỗ trợ model AI chạy nội bộ.']];
  host.innerHTML=COLS.map(c=>'<article class="wy"><small class="wfig">'+c[0]+'</small><svg viewBox="0 0 300 240" aria-hidden="true">'+c[1]+'</svg><h3>'+c[2]+'</h3><p>'+c[3]+'</p></article>').join('');
})();
