/* Section "Bài toán" tương tác: chọn câu hỏi theo vai trò, bật Trước đây / Với hệ, tự chạy */
(function(){
const css=`
.pi{display:grid;grid-template-columns:380px 1fr;gap:40px;margin-top:34px;align-items:center}
.pi>div{min-width:0}
.pi-q{display:grid;gap:10px}
.pi-q button{all:unset;cursor:pointer;display:block;position:relative;overflow:hidden;padding:18px 20px;border-radius:16px;background:#fff;border:1px solid var(--line);transition:all .3s}
.pi-q button:hover{border-color:#c9d6ff}
.pi-q .who{display:flex;align-items:center;gap:9px;font-size:12.5px;font-weight:600;color:var(--muted)}
.pi-q .who i{width:28px;height:28px;border-radius:50%;background:var(--lav);color:var(--brand);display:grid;place-items:center;font-style:normal;font-size:11px;font-weight:700}
.pi-q q{display:block;margin-top:8px;font-size:16px;line-height:1.4;font-weight:600;color:#5e6c84;quotes:"“" "”";text-wrap:balance;transition:color .3s}
.pi-q button.on{border-color:var(--brand);box-shadow:0 16px 34px -20px rgba(0,26,173,.55)}
.pi-q button.on q{color:var(--ink)}
.pi-q button.on .who i{background:var(--brand);color:#fff}
.pi-q .bar{position:absolute;left:0;bottom:0;height:3px;width:0;background:linear-gradient(90deg,var(--cyan),var(--brand))}
.pi-q button.on .bar{animation:pibar var(--dur,9s) linear forwards}
.pi.paused .pi-q button.on .bar{animation:none;width:100%}
@keyframes pibar{to{width:100%}}
.pi-st{position:relative}
.pi-tg{display:inline-flex;padding:5px;border-radius:99px;background:#fff;border:1px solid var(--line);margin-bottom:16px;position:relative}
.pi-tg button{all:unset;cursor:pointer;position:relative;z-index:1;height:38px;padding:0 18px;display:flex;align-items:center;gap:7px;font-size:13.5px;font-weight:600;color:#5e6c84;border-radius:99px;transition:color .3s}
.pi-tg .kn{position:absolute;top:5px;bottom:5px;left:5px;border-radius:99px;background:#c0304a;transition:all .45s cubic-bezier(.6,.1,.2,1)}
.pi-tg.af .kn{background:var(--brand)}
.pi-tg button.on{color:#fff}
.pi-cap{float:right;margin-top:12px;font:600 11px 'IBM Plex Mono',monospace;letter-spacing:.06em;color:var(--faint)}
.pi-box{position:relative;aspect-ratio:16/9;border-radius:20px;clear:both}
.pi-v{position:absolute;inset:0;transition:opacity .55s,transform .6s}
.pi-v.off{opacity:0;pointer-events:none;transform:scale(.97)}
.pi-bf{border-radius:20px;background:repeating-linear-gradient(45deg,#f6f2f1,#f6f2f1 12px,#f3eeec 12px,#f3eeec 24px);border:1px dashed #e8cfc8;overflow:hidden}
.pi-bf .lb{position:absolute;left:18px;top:16px;font:600 10.5px 'IBM Plex Mono',monospace;letter-spacing:.08em;color:#b4533a}
.fr{position:absolute;background:#fff;border-radius:12px;box-shadow:0 18px 40px -18px rgba(60,20,10,.35);border:1px solid #eee3df;font-size:12px;color:#2b3246;transition:transform .7s cubic-bezier(.3,1.4,.5,1),opacity .5s}
.pi-v.off .fr{transform:translateY(24px) rotate(0)!important;opacity:0}
.fr .h{display:flex;align-items:center;gap:7px;padding:8px 11px;border-bottom:1px solid #f1e8e5;font-weight:700;font-size:11.5px}
.fr .h em{font-style:normal;width:18px;height:18px;border-radius:5px;display:grid;place-items:center;color:#fff;font-size:9.5px}
.fr table{border-collapse:collapse;width:100%;font-size:11px}
.fr td{padding:5px 10px;border-bottom:1px solid #f5efed;white-space:nowrap}
.fr td.x{background:#ffecef;color:#c0304a;font-weight:700}
.fr .m{padding:8px 11px;display:grid;gap:6px}
.fr .bb{background:#f1f3f7;border-radius:10px 10px 10px 2px;padding:7px 10px;max-width:240px}
.fr .bb.me{background:#e8f0ff;justify-self:end;border-radius:10px 10px 2px 10px}
.fr .bb small{display:block;font-size:9.5px;color:#8a94aa;margin-bottom:2px}
.fr .ml{padding:6px 11px;border-bottom:1px solid #f5efed;display:flex;justify-content:space-between;gap:12px}
.fr .ml b{font-weight:600}.fr .ml span{color:#8a94aa}
.fr.nt{background:#fff6c9;border-color:#f3e39a;padding:12px 14px;font-weight:600;font-family:'IBM Plex Mono',monospace;font-size:11.5px;color:#6b5a12}
.qm{position:absolute;width:30px;height:30px;border-radius:50%;background:#c0304a;color:#fff;display:grid;place-items:center;font-weight:800;font-size:15px;box-shadow:0 0 0 6px rgba(192,48,74,.15);animation:qp 1.6s ease-in-out infinite}
@keyframes qp{50%{box-shadow:0 0 0 12px rgba(192,48,74,0)}}
.pi-af .ans{position:absolute;right:-18px;bottom:-22px;max-width:330px;display:flex;gap:10px;align-items:flex-start;padding:14px 16px;border-radius:14px;background:#fff;border:1px solid #d6e0ff;box-shadow:0 24px 50px -24px rgba(0,26,173,.6);transition:all .6s .25s}
.pi-v.off .ans{opacity:0;transform:translateY(12px)}
@media(max-width:600px){.pi-af .ans{right:-4px}}
.pi-af .ans svg{width:30px;height:30px;flex:none}
.pi-af .ans small{display:block;font:600 10px 'IBM Plex Mono',monospace;letter-spacing:.08em;color:var(--brand);text-transform:uppercase}
.pi-af .ans span{display:block;font-size:13.5px;font-weight:600;color:var(--ink);margin-top:3px;line-height:1.4}
`;
const st=document.createElement('style');st.textContent=css;document.head.append(st);
const sheet=(t,rows,bad=[])=>`<div class="h"><em style="background:#1d7a45">X</em>${t}</div><table>${rows.map((r,i)=>`<tr>${r.map((c,j)=>`<td class="${bad.some(b=>b[0]===i&&b[1]===j)?'x':''}">${c}</td>`).join('')}</tr>`).join('')}</table>`;
const chat=(t,ms)=>`<div class="h"><em style="background:#1f5bff">✉</em>${t}</div><div class="m">${ms.map(m=>`<div class="bb ${m[2]?'me':''}"><small>${m[0]}</small>${m[1]}</div>`).join('')}</div>`;
const mail=(t,ls)=>`<div class="h"><em style="background:#d98a00">@</em>${t}</div>${ls.map(l=>`<div class="ml"><b>${l[0]}</b><span>${l[1]}</span></div>`).join('')}`;
window.PAINS_H={sheet,chat,mail};
/* mỗi câu hỏi: vai trò, câu hỏi, mảnh rời rạc, mockup, ứng dụng, câu trả lời */
const D=[
 {i:'GĐ',r:'Giám đốc kinh doanh',q:'Tháng này còn bao nhiêu báo giá đang chờ tôi duyệt?',mock:'quote',app:'SAL',a:'Danh sách chờ duyệt kèm mức chiết khấu, duyệt ngay trên điện thoại.',
  fr:[[4,14,-4,280,chat('Tin nhắn · Nhóm kinh doanh',[['Quốc Bảo','Anh duyệt giúp em CK 8% cho Minh An nhé'],['Thu Lan','BG-2614 em gửi qua mail rồi ạ'],['Bạn','Gửi lại file mới nhất giúp anh',1]])],[47,8,3,300,mail('Hộp thư · 23 chưa đọc',[['RE: RE: Báo giá BG-2611','08:12'],['FW: Chiết khấu Thiên Phúc','Hôm qua'],['RE: Duyệt giá dự án kho','Thứ Hai'],['Báo giá v3 (final) (2).xlsx','Thứ Hai']])],[30,54,-2,330,sheet('Theo dõi báo giá T12.xlsx',[['Số BG','Khách','Trạng thái'],['BG-2611','Minh An','Chờ duyệt?'],['BG-2614','Thiên Phúc','?'],['BG-2620','Phú Gia','Đã gửi?']],[[1,2],[2,2],[3,2]])]],qm:[[44,12],[86,48]]},
 {i:'KT',r:'Kế toán công nợ',q:'Khách này đã thanh toán đợt 1 chưa, ai đang phụ trách?',mock:'record',app:'CRM',a:'Hồ sơ khách hàng có đủ đơn bán, hóa đơn, công nợ và người phụ trách.',
  fr:[[4,10,-3,320,sheet('Cong_no_KH_T12.xlsx',[['Khách','Đợt 1','Còn lại'],['Minh An','302 tr','302 tr'],['Phú Gia','—','410 tr']],[[1,2]])],[52,6,4,300,sheet('DS_khach_hang_sales.xlsx',[['Khách','Phụ trách','Giá trị'],['Minh An','Thu Lan','580 tr'],['Minh An (CN2)','Quốc Bảo','604 tr']],[[1,2],[2,1]])],[22,56,-1,320,chat('Tin nhắn · Kế toán – Kinh doanh',[['Bạn','Minh An đợt 1 chuyển khoản chưa em?',1],['Thu Lan','Khách này giờ anh Bảo phụ trách ạ'],['Quốc Bảo','Để em hỏi lại khách']])]],qm:[[47,9],[90,40]]},
 {i:'CS',r:'Chăm sóc khách hàng',q:'Khách gọi phản ánh, họ đã mua gì và từng gặp lỗi gì?',mock:'ticket',app:'SVD',a:'Lịch sử mua hàng và ticket hiện ngay khi tiếp nhận yêu cầu.',
  fr:[[6,12,-3,280,'<div class="h"><em style="background:#e2557a">☎</em>Ghi chú cuộc gọi · 09:02</div><div class="m"><div>Chị Hà – Minh An: không đăng nhập được cổng</div><div style="color:#8a94aa">Hợp đồng? Gói hỗ trợ? Từng lỗi chưa?</div></div>'],[50,8,3,310,sheet('Log_ho_tro_2026.xlsx',[['Ngày','Khách','Nội dung'],['12/10','Minh An','Lỗi xuất HĐ'],['03/11','Minh An ?','Đổi địa chỉ']],[[2,1]])],[26,58,-2,300,mail('Hộp thư hỗ trợ',[['Không đăng nhập được','Chị Hà'],['RE: Hướng dẫn phân quyền','Chưa trả lời'],['Hỏi về hóa đơn tháng 11','2 ngày']])]],qm:[[40,14],[84,56]]},
 {i:'TN',r:'Trưởng nhóm kinh doanh',q:'Lead nào chưa ai nhận, cơ hội nào đứng yên quá lâu?',mock:'leads',app:'CRM',a:'AI phân loại lead, cảnh báo cơ hội không có hoạt động sau 7 ngày.',
  fr:[[5,16,-2,330,sheet('Lead_website_T12.xlsx',[['Liên hệ','Công ty','Phụ trách'],['Võ Thanh Tâm','Gia Phú',''],['Bùi Quốc Huy','Hòa Bình',''],['Hồ Ngọc Anh','Trường Sơn','?']],[[1,2],[2,2],[3,2]])],[54,10,4,280,mail('Form website · 14 mới',[['Yêu cầu tư vấn CRM','Chưa ai mở'],['Đăng ký demo','Chưa ai mở'],['Hỏi báo giá kho','3 ngày']])],[28,66,-3,0,'Hòa Phát Đạt – gọi lại chưa??<br>Gỗ An Cường – ai theo?']],qm:[[47,14],[92,60]]}];
window.PAINS={
 html(cfg){cfg=cfg||{};const DD=cfg.D||D,SY=cfg.sys||'Hệ Khách hàng';this.N=DD.length;return `<div class="pi" id="pi"><div class="pi-q">${DD.map((d,k)=>`<button data-k="${k}"><span class="who"><i>${d.i}</i>${d.r} hỏi</span><q>${d.q}</q><span class="bar"></span></button>`).join('')}</div>
 <div class="pi-st"><div class="pi-tg"><span class="kn"></span><button data-m="0">✕ Trước đây</button><button data-m="1">✓ Với ${SY.replace('Hệ','hệ')}</button></div><span class="pi-cap">Bấm câu hỏi hoặc chuyển chế độ</span>
 <div class="pi-box">${DD.map((d,k)=>`<div class="pi-v pi-bf off" data-k="${k}" data-m="0"><span class="lb">${d.lb||'Thông tin nằm ở 3 nơi khác nhau'}</span>${d.fr.map(f=>`<div class="fr ${typeof f[4]==='string'&&!f[4].startsWith('<')?'nt':''}" style="left:${f[0]}%;top:${f[1]}%;width:${f[3]?f[3]+'px':'auto'};transform:rotate(${f[2]}deg)">${f[4]}</div>`).join('')}${d.qm.map(m=>`<span class="qm" style="left:${m[0]}%;top:${m[1]}%">?</span>`).join('')}</div>
  <div class="pi-v pi-af off" data-k="${k}" data-m="1">${M169[d.mock]()}<div class="ans">${IC(d.app)}<div><small>${SY} trả lời</small><span>${d.a}</span></div></div></div>`).join('')}</div></div></div>`},
 init(shotState){const r=document.getElementById('pi');if(!r)return;const qs=[...r.querySelectorAll('.pi-q button')],vs=[...r.querySelectorAll('.pi-v')],tg=r.querySelector('.pi-tg'),tb=[...tg.querySelectorAll('button')],kn=tg.querySelector('.kn');let k=0,m=0,t=null,auto=true;
  const BF=3200,AF=5800;r.style.setProperty('--dur',(BF+AF)+'ms');
  function show(nk,nm){const ch=nk!==k;k=nk;m=nm;qs.forEach((b,i)=>{b.classList.toggle('on',i===k);if(ch&&i===k){const bar=b.querySelector('.bar');bar.style.animation='none';bar.offsetWidth;bar.style.animation=''}});
   vs.forEach(v=>v.classList.toggle('off',!(+v.dataset.k===k&&+v.dataset.m===m)));tb.forEach((b,i)=>b.classList.toggle('on',i===m));tg.classList.toggle('af',m===1);
   const b=tb[m];kn.style.left=b.offsetLeft+'px';kn.style.width=b.offsetWidth+'px';M169.fit()}
  function loop(){clearTimeout(t);if(!auto)return;t=setTimeout(()=>{if(m===0)show(k,1);else show((k+1)%(PAINS.N||D.length),0);loop()},m===0?BF:AF)}
  qs.forEach((b,i)=>b.onclick=()=>{auto=false;r.classList.add('paused');show(i,0);clearTimeout(t);setTimeout(()=>{if(k===i&&m===0)show(i,1)},1400)});
  tb.forEach((b,i)=>b.onclick=()=>{auto=false;r.classList.add('paused');clearTimeout(t);show(k,i)});
  if(shotState!=null){r.classList.add('paused');show(shotState>>1,shotState&1);return}
  show(0,0);const io=new IntersectionObserver(e=>{if(e[0].isIntersecting){loop();io.disconnect()}},{threshold:.4});io.observe(r)}
};
})();
