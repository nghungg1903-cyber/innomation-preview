/* ===== Customer stories: thẻ gradient + tab logo tự chạy.
   Cấu trúc case study: khách hàng (tổng quan) · thách thức · giải pháp · kết quả (chỉ số) · trích dẫn.
   Điền nội dung thật vào CASES khi khách hàng xác nhận; trường để trống sẽ hiện "Đang cập nhật". ===== */
(function(){
  const CASES=[
   {name:'JW Marriott Saigon',logo:'',sector:'Khách sạn · Dịch vụ lưu trú',title:'JW Marriott Saigon phủ sóng 100% Wi‑Fi 6, giảm 50% thời gian quản trị IT',
    quote:'Phần lớn sự cố mạng nay được phát hiện và xử lý ngay trên dashboard, không cần kỹ thuật viên đi kiểm tra từng tầng.',para:1,who:'Theo Giám đốc IT, JW Marriott Hotel & Suites Saigon',
    place:'Quận 1, TP. Hồ Chí Minh',scale:'565 căn · 760 access point · 90+ switch',product:'Hạ tầng mạng Wi‑Fi 6, quản trị tập trung trên cloud',by:'TeraBox Technology (công ty mẹ của Innomation)',
    challenge:['Chuẩn hóa toàn bộ khuôn viên theo tiêu chuẩn IT toàn cầu của Marriott trong thời gian bàn giao gấp','Wi‑Fi ổn định 24/7 cho hàng nghìn người dùng, giám sát tập trung, tuân thủ Nghị định 13 về dữ liệu cá nhân'],
    metrics:[['100%','Khuôn viên phủ sóng Wi‑Fi 6'],['−50%','Thời gian quản trị IT']],img:'../img/cases/jw-marriott.jpg',url:'https://www.terabox.vn/insight/customer-success/a-five-star-network-upgrade-for-jw-marriott'},
   {name:'Circle K',logo:'circlek.png',sector:'Bán lẻ · Chuỗi cửa hàng tiện lợi',title:'',quote:'',who:'',scale:'',product:'',challenge:[],metrics:[]},
   {name:'Guardian',logo:'guardian.png',sector:'Bán lẻ · Sức khỏe và làm đẹp',title:'',quote:'',who:'',scale:'',product:'',challenge:[],metrics:[]},
   {name:'Avenue',logo:'avenue.png',sector:'',title:'',quote:'',who:'',scale:'',product:'',challenge:[],metrics:[]},
   {name:'Sở Khoa học và Công nghệ TP.HCM',logo:'dost-hcm.png',sector:'Cơ quan nhà nước',title:'',quote:'',who:'',scale:'',product:'',challenge:[],metrics:[]},
   {name:'EVN Genco3',logo:'evn-genco3.png',sector:'Năng lượng · Dự án tiêu biểu',title:'',quote:'',who:'',scale:'',product:'',challenge:[],metrics:[]}];
  const root=$('csRoot');if(!root)return;
  const REDUCE=matchMedia('(prefers-reduced-motion: reduce)').matches;let i=0,t=null,paused=false;
  const L=c=>'../img/logos/'+c.logo,LG=c=>c.logo?'<img src="'+L(c)+'" alt="'+c.name+'">':'<span class="cswm">'+c.name.replace(' Saigon','')+'</span>',P='Đang cập nhật',v=x=>x?x:'<em class="pend">'+P+'</em>';
  root.innerHTML='<i class="st" style="left:9%;top:7%"></i><i class="st" style="left:36%;top:13%"></i><i class="st" style="left:74%;top:6%"></i><i class="st" style="left:93%;top:15%"></i>'
   +'<div class="csm"><div class="csl"><span class="cslg" id="csLogo"></span><div class="cstag" id="csTag"></div><h3 class="csh" id="csH"></h3><blockquote id="csQ"></blockquote><a class="csr" href="#" id="csR">Đọc case study →</a></div>'
   +'<div class="csv"><div class="csd csimg" id="csD"></div></div></div>'
   +'<div class="cst" id="csT" role="tablist" aria-label="Chọn khách hàng"></div>'
   +'<svg class="cswv" viewBox="0 0 1200 70" preserveAspectRatio="none" aria-hidden="true"><path d="M0 40C200 10 420 8 640 30S1000 52 1200 24V70H0Z" fill="#10CBFF" opacity=".16"/><path d="M0 56C260 40 520 46 760 52S1040 46 1200 50V70H0Z" fill="#fff" opacity=".07"/></svg>';
  const tabs=$('csT');
  tabs.innerHTML=CASES.map((c,j)=>'<button type="button" role="tab" data-i="'+j+'" aria-label="'+c.name+'">'+LG(c)+'</button>').join('');
  function show(n){i=n;const c=CASES[n];
    $('csLogo').innerHTML=LG(c);$('csR').href=c.url||'#';$('csR').target=c.url?'_blank':'';$('csR').rel='noopener';
    $('csTag').textContent='Customer story'+(c.sector?' · '+c.sector:'');
    $('csH').textContent=c.title||'Câu chuyện triển khai cùng '+c.name+' đang được hoàn thiện.';
    $('csQ').innerHTML=c.quote?(c.para?c.quote:'“'+c.quote+'”')+'<cite>'+c.who+'</cite>':'<span class="pend">Trích dẫn từ khách hàng sẽ được cập nhật sau khi xác nhận nội dung.</span>';
    const ch=c.challenge.length?c.challenge.map(x=>'<li>'+x+'</li>').join(''):'<li><em class="pend">'+P+'</em></li>';
    const mt=(c.metrics.length?c.metrics:[['—','Chỉ số kết quả'],['—','Chỉ số kết quả']]).map(m=>'<div class="csk"><b>'+m[0]+'</b><span>'+m[1]+'</span></div>').join('');
    $('csD').innerHTML=c.img?'<img src="'+c.img+'" alt="'+c.name+'" loading="lazy">':'<div class="csph">'+LG(c)+'<small>Ảnh dự án đang cập nhật</small></div>';
    $('csD').classList.remove('in');void $('csD').offsetWidth;$('csD').classList.add('in');
    tabs.querySelectorAll('button').forEach((b,j)=>{b.classList.toggle('on',j===n);b.setAttribute('aria-selected',j===n)});
    root.classList.remove('run');void root.offsetWidth;if(!REDUCE)root.classList.add('run');
    clearTimeout(t);if(!REDUCE&&!paused)t=setTimeout(()=>show((i+1)%CASES.length),7000)}
  tabs.addEventListener('click',e=>{const b=e.target.closest('button');if(b)show(+b.dataset.i)});
  root.addEventListener('mouseenter',()=>{paused=true;clearTimeout(t);root.classList.add('hold')});
  root.addEventListener('mouseleave',()=>{paused=false;root.classList.remove('hold');show(i)});
  root.addEventListener('focusin',()=>{paused=true;clearTimeout(t)});root.addEventListener('focusout',()=>{paused=false;show(i)});
  show(0);
})();
