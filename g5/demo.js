/* Form Đặt lịch Demo / Tư vấn: 2 cột, theo bố cục form tư vấn doanh nghiệp */
(function(){
  const LOGOS=['circlek','guardian','avenue','dost-hcm','evn-genco3','mobifone','gimasys'];
  const img=new URL('../img/logos/',document.currentScript.src);
  const pvu=new URL('../chinh-sach-bao-mat/',document.currentScript.src).href;
  const opt=(ph,list)=>'<option value="" disabled selected>'+ph+'</option>'+list.map(x=>'<option>'+x+'</option>').join('');
  const sel=(n,lab,ph,list,req)=>'<label class="df"><span>'+lab+(req?' <i>*</i>':'')+'</span><select name="'+n+'">'+opt(ph,list)+'</select><em class="err" data-e="'+n+'"></em></label>';
  const inp=(n,lab,ph,type,req,ac)=>'<label class="df"><span>'+lab+(req?' <i>*</i>':'')+'</span><input name="'+n+'" type="'+(type||'text')+'" placeholder="'+ph+'"'+(ac?' autocomplete="'+ac+'"':'')+'><em class="err" data-e="'+n+'"></em></label>';
  const html=need=>'<div class="dm">'+
   '<aside class="dml"><h2>Nhận <em>tư vấn &amp; demo</em> từ chuyên gia Innomation</h2>'+
   '<p>Chúng tôi demo trên đúng quy trình của doanh nghiệp và đề xuất phương án triển khai phù hợp.</p>'+
   '<ul><li>Demo AgentFlow trên quy trình thực tế của doanh nghiệp</li><li>Tư vấn phương án Cloud, On-premise hoặc Hybrid</li><li>Giải đáp về tích hợp, bảo mật và lộ trình triển khai</li></ul>'+
   '<div class="dmc"><small>Khách hàng tiêu biểu</small><div class="dmlogo">'+LOGOS.map(l=>'<span><img src="'+img+l+'.png" alt=""></span>').join('')+'</div></div>'+'<div class="dmh"><b>Cần hỗ trợ ngay?</b><a href="tel:02873099009"><i aria-hidden="true">☎</i><span><small>Hotline</small>028 7309 9009</span></a><a href="mailto:sales@innomation.vn"><i aria-hidden="true">✉</i><span><small>Email</small>sales@innomation.vn</span></a></div></aside>'+
   '<form class="dmr" id="demoForm" novalidate><div class="dg">'+
   '<div class="full">'+inp('name','Họ và tên','Nhập tên của bạn','text',1,'name')+'</div>'+
   '<div class="full">'+sel('product','Sản phẩm bạn quan tâm','Lựa chọn sản phẩm',['AgentFlow (toàn nền tảng)','AgentCRM – Khách hàng, Bán hàng, Service Desk','AgentSupply – Mua hàng, Kho, Vận chuyển, Sản xuất','AgentFin – Kế toán, Ngân sách, Tài sản, Hợp đồng','AgentWork – Nhân sự, Dự án, Văn phòng số','AgentHub – Tri thức, Báo cáo, Cổng thông tin','Chưa xác định, cần tư vấn'],1)+'</div>'+
   inp('email','Email công việc','Nhập email của bạn','email',1,'email')+inp('phone','Số điện thoại','Nhập số điện thoại','tel',1,'tel')+
   sel('role','Vị trí công việc','Lựa chọn vị trí',['Ban lãnh đạo','Giám đốc / Trưởng phòng','Chuyên viên','Khác'],1)+inp('company','Tên công ty / Tổ chức','Nhập tên công ty','text',1,'organization')+
   sel('size','Quy mô nhân sự','Lựa chọn quy mô',['Dưới 50','50 – 200','200 – 1.000','Trên 1.000'],1)+sel('type','Loại hình','Lựa chọn loại hình',['Doanh nghiệp','Cơ quan Nhà nước','Khác'],0)+
   '<label class="df full"><span>Quy trình muốn bắt đầu</span><textarea name="need" rows="2" placeholder="Ví dụ: duyệt đề nghị mua hàng qua nhiều cấp, đối chiếu với PO">'+need+'</textarea></label>'+
   '</div><button class="button dmsub" type="submit">Đặt lịch Demo / Tư vấn</button>'+
   '<label class="dmok"><input type="checkbox" name="ok"><span>Tôi đồng ý để Innomation liên hệ tư vấn theo thông tin đã cung cấp.</span></label><em class="err ok" data-e="ok"></em><p class="dmpv">Thông tin của bạn được bảo vệ theo <a href="'+pvu+'">Chính sách bảo mật</a>.</p>'+
   '<p class="err" id="dmFail" role="alert" hidden></p></form></div>';
  const esc=t=>String(t||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const KEY='innoDemoNeed';
  const page=new URL('../demo/',document.currentScript.src).href;
  const home=new URL('../',document.currentScript.src).href;
  /* Trang chủ: mọi nút Đặt lịch chuyển sang trang /demo/, mang theo mô tả quy trình (nếu có) */
  window.openDemo=function(trigger){let need='';const ask=trigger&&trigger.closest('#ctaAsk');
    if(ask){const i=document.getElementById('ctaNeed');need=(i.value||'').trim()}
    try{need?sessionStorage.setItem(KEY,need):sessionStorage.removeItem(KEY)}catch(e){}
    location.href=page};
  /* Trang /demo/: dựng form */
  const host=document.getElementById('demoPage');if(!host)return;
  let need='';try{need=sessionStorage.getItem(KEY)||''}catch(e){}
  host.innerHTML=html(esc(need));
  const f=document.getElementById('demoForm');
  f.querySelectorAll('select').forEach(s=>s.addEventListener('change',()=>s.classList.add('has')));
  f.onsubmit=ev=>{ev.preventDefault();let bad=null;
    const set=(k,m)=>{const e=f.querySelector('[data-e="'+k+'"]');if(e)e.textContent=m;const el=f.elements[k];if(el){el.setAttribute('aria-invalid',m?'true':'false');if(m&&!bad)bad=el}};
    const v=k=>(f.elements[k].value||'').trim();
    set('name',v('name')?'':'Vui lòng nhập họ tên.');set('product',v('product')?'':'Vui lòng chọn sản phẩm.');
    set('email',/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v('email'))?'':'Email chưa hợp lệ.');set('phone',/^[0-9 +().-]{8,}$/.test(v('phone'))?'':'Số điện thoại chưa hợp lệ.');
    set('role',v('role')?'':'Vui lòng chọn vị trí.');set('company',v('company')?'':'Vui lòng nhập tên công ty.');set('size',v('size')?'':'Vui lòng chọn quy mô.');
    set('ok',f.elements.ok.checked?'':'Vui lòng đồng ý để chúng tôi liên hệ.');
    if(bad){bad.focus();return}
    const sb=f.querySelector('.dmsub'),fail=document.getElementById('dmFail'),lab=sb.textContent;sb.disabled=true;sb.textContent='Đang gửi…';fail.hidden=true;
    const data={'Họ và tên':v('name'),'Sản phẩm quan tâm':v('product'),email:v('email'),'Số điện thoại':v('phone'),'Vị trí':v('role'),'Công ty / Tổ chức':v('company'),'Quy mô':v('size'),'Loại hình':v('type'),'Quy trình muốn bắt đầu':v('need'),'Ngôn ngữ':(window.innoLang&&innoLang.lang)||'vi'};
    (window.innoSubmit?innoSubmit(data,'Đặt lịch Demo / Tư vấn – '+v('company')):Promise.reject()).then(()=>{try{sessionStorage.removeItem(KEY)}catch(e){}
      f.innerHTML='<div class="dmdone"><span>✓</span><h3>Đã nhận yêu cầu của bạn</h3><p>Đội ngũ Innomation sẽ sớm liên hệ qua email hoặc số điện thoại bạn đã cung cấp.</p><a class="button secondary" href="'+home+'">Về trang chủ</a></div>'})
    .catch(()=>{sb.disabled=false;sb.textContent=lab;fail.innerHTML='Chưa gửi được yêu cầu. Vui lòng thử lại, hoặc gọi 028 7309 9009 / email sales@innomation.vn.';fail.hidden=false})};
})();
