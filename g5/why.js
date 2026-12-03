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
  const pt=(p,x,y,z)=>p(x,y,z).split(',').map(Number);
  const poly=(p,pts,cls)=>'<polygon class="'+cls+'" points="'+pts.map(q=>p(...q)).join(' ')+'"/>';
  const bolt=(p,x,y,z,w)=>{const [ax,ay]=pt(p,x,y,z);return '<image href="../img/symbol.png" width="'+w+'" height="'+w+'" x="'+(ax-w/2)+'" y="'+(ay-w/2)+'" transform="matrix(1 0 0 .58 0 '+(ay*.42).toFixed(1)+')"/>'};
  const motion=(d,dur,delay)=>'<circle class="wdot" r="3.2"><animateMotion dur="'+dur+'s" begin="'+(delay||0)+'s" repeatCount="indefinite" path="'+d+'"/></circle>';
  /* FIG 0.1 · tùy biến: form kéo thả field */
  function fig1(){const p=P(150,44);let s=box(p,0,0,0,150,150,10,'');
    s+=poly(p,[[0,0,10],[150,0,10],[150,22,10],[0,22,10]],'hd2');
    const rows=[36,64,92,120];
    rows.forEach((y,i)=>{ if(i===2){s+=poly(p,[[16,y,10],[134,y,10],[134,y+18,10],[16,y+18,10]],'slot')}
      else s+=box(p,16,y,10,118,18,5,'')});
    const [cx,cy]=pt(p,134,rows[2]+9,15);
    s+='<g class="drg">'+box(p,16,rows[2],10,118,18,5,'hot')+
      '<path class="cur" d="M'+cx+' '+cy+'l0 13 3.6-3.4 2.6 5.6 2.2-1-2.6-5.4 5-.4z"/></g>';
    return s}
  /* FIG 0.2 · trợ lý AI: cửa sổ chat đứng, có avatar AI */
  function fig2(){const p=P(70,150);let s='';const W=156,H=132,Y=10;
    const pl=(pts,cls)=>'<polygon class="'+cls+'" points="'+pts.map(([x,z])=>p(x,Y,z)).join(' ')+'"/>';
    const rect=(x0,z0,x1,z1,cls)=>pl([[x0,z1],[x1,z1],[x1,z0],[x0,z0]],cls);
    const circ=(cx,cz,r,cls)=>{const q=[];for(let k=0;k<16;k++){const t=k/16*Math.PI*2;q.push([cx+r*Math.cos(t),cz+r*Math.sin(t)])}return pl(q,cls)};
    const line=(x0,x1,z,cls)=>'<path class="'+(cls||'hd')+'" d="M'+p(x0,Y,z)+'L'+p(x1,Y,z)+'"/>';
    s+=box(p,0,0,0,W,Y,H,'');
    s+=rect(0,H-24,W,H,'hd2');s+=circ(14,H-12,7,'tp hot');s+=line(26,70,H-10);s+=line(26,52,H-15,'hd lt');
    /* câu hỏi người dùng (phải) */
    s+=rect(72,H-62,W-10,H-34,'bu');s+=line(80,W-18,H-44);s+=line(80,130,H-52);
    /* trả lời AI (trái, viền cyan) */
    s+=circ(16,H-78,7,'tp hot');
    const [sx,sy]=pt(p,16,Y,H-78);s+='<path class="spk sm" d="M'+sx+' '+(sy-6)+'l1.7 4.3 4.3 1.7-4.3 1.7-1.7 4.3-1.7-4.3-4.3-1.7 4.3-1.7z"/>';
    s+=rect(28,H-112,W-30,H-70,'ba');s+=line(36,W-40,H-82);s+=line(36,W-50,H-92);s+=line(36,90,H-102);
    /* đang soạn */
    s+=circ(16,H-128,7,'tp hot');s+=rect(28,H-140,70,H-120,'ba');
    [40,50,60].forEach((x,k)=>{s+='<g class="typ" style="--k:'+k+'">'+circ(x,H-130,2.6,'dt')+'</g>'});
    /* ô nhập */
    s+=rect(6,4,W-6,16,'bu');s+=line(12,70,10,'hd lt');
    /* quả cầu trợ lý bay bên cạnh */
    const [ox,oy]=pt(p,W+22,Y,H-30);
    s+='<g class="orb"><circle class="orbc" cx="'+ox+'" cy="'+oy+'" r="15"/><path class="spk" d="M'+ox+' '+(oy-9)+'l2.4 6.6 6.6 2.4-6.6 2.4-2.4 6.6-2.4-6.6-6.6-2.4 6.6-2.4z"/></g>';
    return s}
  /* FIG 0.3 · tích hợp: mảnh ghép AgentFlow cắm vào doanh nghiệp */
  function fig3(){const p=P(150,74),S=74,h=12;let s='';
    const edge=(ax,ay,bx,by)=>{/* cạnh trong có tab, lồi theo +x hoặc +y */
      const hz=ay===by,len=hz?bx-ax:by-ay,dir=Math.sign(len),m=(hz?ax+bx:ay+by)/2,q=[];
      const P2=(u,v)=>hz?[u,ay+v]:[ax+v,u];
      q.push(P2(m-dir*.07*S,0));
      for(let k=0;k<=14;k++){const t=((dir>0?-120-300*k/14:-60+300*k/14))*Math.PI/180;
        q.push(P2(m+.12*S*Math.cos(t),.18*S+.12*S*Math.sin(t)))}
      q.push(P2(m+dir*.07*S,0));return q};
    const piece=(i,j)=>{const x0=i*S,y0=j*S,x1=x0+S,y1=y0+S;let o=[[x0,y0]];
      o=o.concat(j===1?edge(x0,y0,x1,y0):[]);o.push([x1,y0]);
      o=o.concat(i===0?edge(x1,y0,x1,y1):[]);o.push([x1,y1]);
      o=o.concat(j===0?edge(x1,y1,x0,y1):[]);o.push([x0,y1]);
      o=o.concat(i===1?edge(x0,y1,x0,y0):[]);return o};
    const solid=(o,z,hot)=>{let r='';const seg=[];
      for(let k=0;k<o.length;k++){const a=o[k],b=o[(k+1)%o.length];seg.push([a,b,(a[0]+b[0]+a[1]+b[1])/2])}
      seg.sort((u,v)=>u[2]-v[2]).forEach(([a,b])=>{const dx=b[0]-a[0],dy=b[1]-a[1];if(dy-dx<=0)return;
        r+='<polygon class="'+(Math.abs(dx)>Math.abs(dy)?'lf':'rt')+' ps" points="'+[p(a[0],a[1],z+h),p(b[0],b[1],z+h),p(b[0],b[1],z),p(a[0],a[1],z)].join(' ')+'"/>'});
      return r+'<polygon class="tp'+(hot?' hot':'')+'" points="'+o.map(([x,y])=>p(x,y,z+h)).join(' ')+'"/>'};
    const lab=(i,j,t)=>{const [x,y]=pt(p,i*S+S/2,j*S+S/2,h);return '<text x="'+x+'" y="'+(y+4)+'">'+t+'</text>'};
    s+=solid(piece(0,0),0)+lab(0,0,'ERP');
    s+=solid(piece(1,0),0)+lab(1,0,'CRM');
    s+=solid(piece(0,1),0)+lab(0,1,'HRM');
    s+='<polygon class="tp" points="'+piece(0,0).map(([x,y])=>p(x,y,h)).join(' ')+'"/>'+lab(0,0,'ERP');
    s+='<polygon class="slot" points="'+piece(1,1).map(([x,y])=>p(x,y,0)).join(' ')+'"/>';
    s+='<g class="pz">'+solid(piece(1,1),0,1)+bolt(p,S*1.5,S*1.5,h,30)+'</g>';
    s+='<g class="ovl">'+[[0,1],[1,0]].map(([i,j])=>'<polygon class="tp" points="'+piece(i,j).map(([x,y])=>p(x,y,h)).join(' ')+'"/>').join('')+lab(1,0,'CRM')+lab(0,1,'HRM')+'</g>';
    return s}
  const COLS=[['FIG 0.1',fig1(),'Tùy biến theo doanh nghiệp','Kéo thả để dựng biểu mẫu, dữ liệu và quy trình. Bắt đầu từ template, chỉnh theo đúng cách doanh nghiệp vận hành.'],
   ['FIG 0.2',fig2(),'AI trong từng bước','AI Agent phân loại, tóm tắt, trích xuất và đề xuất ngay trong quy trình. Người dùng là người xác nhận cuối.'],
   ['FIG 0.3',fig3(),'Kết nối hệ thống sẵn có','Tích hợp qua API, MCP, RPA, database và SSO. Giữ nguyên hệ thống hiện tại, AgentFlow nối chúng thành một luồng.']];
  host.innerHTML=COLS.map(c=>'<article class="wy"><small class="wfig">'+c[0]+'</small><svg viewBox="0 0 300 240" aria-hidden="true">'+c[1]+'</svg><h3>'+c[2]+'</h3><p>'+c[3]+'</p></article>').join('');
})();
