/* Trang ứng dụng AgentFlow: 12 khối dùng chung, nội dung lấy từ APPDATA[code]. Class prefix: ap- */
(function(){
const css=`
.ap-hero{position:relative;color:#fff;padding:136px 0 0;background:radial-gradient(60% 34% at 50% 82%,rgba(120,160,255,.95),rgba(120,160,255,0) 70%),radial-gradient(80% 50% at 12% 8%,rgba(0,40,200,.55),rgba(0,40,200,0) 70%),linear-gradient(#00104F 0%,#001A9C 36%,#1F48E6 62%,#9DB8FF 84%,#fff 100%);text-align:left}
.ap-hero:after{content:"";position:absolute;left:0;right:0;bottom:0;height:220px;background:linear-gradient(rgba(255,255,255,0),#fff 92%);pointer-events:none}
.ap-hero>.wrap{position:relative;z-index:1}
.ap-top{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap}
.ap-crumb{display:flex;gap:8px;align-items:center;font:500 11.5px 'IBM Plex Mono',monospace;letter-spacing:.08em;text-transform:uppercase;color:rgba(255,255,255,.7)}
.ap-crumb a{color:rgba(255,255,255,.85)}.ap-crumb a:hover{color:#fff}.ap-crumb b{color:#fff;font-weight:600}
.ap-lk{display:inline-flex;align-items:center;gap:10px;height:40px;padding:0 16px 0 5px;border-radius:99px;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.24)}
.ap-lk svg{width:30px;height:30px;background:#fff;border-radius:50%;padding:2px}
.ap-lk small{font:600 10.5px 'IBM Plex Mono',monospace;letter-spacing:.1em;color:#9fd9ff}
.ap-lk b{font-size:14px;color:#fff}
.ap-row{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:56px;align-items:end;margin-top:34px}
.ap-hero h1{color:#fff;font-size:clamp(34px,4.2vw,58px);line-height:1.08;letter-spacing:-.04em;font-weight:300;margin:0;text-wrap:balance}
.ap-hero h1 em{font-style:normal;font-weight:600;background:linear-gradient(90deg,#fff 0%,#8feaff 55%,#10CBFF 100%);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.ap-hero p.ap-ld{color:rgba(255,255,255,.88);font-size:16px;line-height:1.7;margin:0;text-wrap:pretty}
.ap-bt{display:flex;gap:10px;margin-top:22px;flex-wrap:wrap}
.ap-hm{max-width:1080px;margin:52px auto 0}
.ap-sec h2{text-wrap:balance}.ap-sec .lede{text-wrap:pretty}
.ap-def{font-size:18px;color:var(--muted);margin:14px 0 0;line-height:1.6;text-wrap:pretty}
.ap-ps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin-top:40px;border-top:1px solid #eef1f9}
.ap-ps>div{padding:28px 32px 6px 0}.ap-ps>div+div{padding-left:32px;border-left:1px solid #eef1f9}
.ap-ps .fig{font:500 11px 'IBM Plex Mono',monospace;letter-spacing:.08em;color:#9aa5bb;text-transform:uppercase}
.ap-ps .il{height:150px;display:grid;place-items:center;margin:14px 0 18px;border-radius:16px;background:radial-gradient(circle at 50% 40%,#eef4ff,#f7f9ff 70%)}
.ap-ps b{display:block;font-size:18px;color:var(--ink);letter-spacing:-.01em;text-wrap:balance}
.ap-ps p{font-size:14.5px;color:var(--muted);margin:8px 0 0;line-height:1.6;text-wrap:pretty}
.ap-i1{width:230px;display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.ap-i1 div{background:#fff;border:1px solid #dfe6f6;border-radius:8px;padding:6px;display:grid;gap:4px}
.ap-i1 i{display:block;height:6px;border-radius:3px;background:#dfe6f6}.ap-i1 i.c{background:#10CBFF;width:60%}.ap-i1 i.b{width:80%}
.ap-i2{display:flex;padding-left:10px}.ap-i2 span{width:44px;height:44px;border-radius:50%;border:3px solid #fff;display:grid;place-items:center;color:#fff;font-weight:700;font-size:12.5px;margin-left:-10px;box-shadow:0 6px 14px -8px rgba(0,26,173,.6)}
.ap-i3{display:flex;align-items:center;gap:14px}.ap-i3 .x{width:72px;height:86px;border-radius:8px;background:#fff;border:1px solid #dfe6f6;position:relative;display:grid;gap:5px;padding:10px;align-content:start}.ap-i3 .x i{height:5px;border-radius:3px;background:#e3e8f4}.ap-i3 .x:after{content:"";position:absolute;left:-6px;right:-6px;top:50%;height:2px;background:#e2557a;transform:rotate(-18deg)}
.ap-i3 .ar{color:#10CBFF;font-size:22px}.ap-i3 svg{width:64px;height:64px}
.ap-pb{margin-top:30px;border-top:1px solid var(--line)}
.ap-pb .r{display:grid;grid-template-columns:56px 190px minmax(0,.9fr) 36px minmax(0,1.25fr);gap:20px;align-items:center;padding:22px 0;border-bottom:1px solid var(--line)}
.ap-pb .n{font:600 32px Inter;letter-spacing:-.04em;color:#d3dbee}
.ap-pb .t{font-size:17px;font-weight:700;color:var(--ink);text-wrap:balance}
.ap-pb .old{font-size:15px;color:#8a94aa;text-wrap:pretty}
.ap-pb .ar{color:var(--cyan);font-size:20px;text-align:center}
.ap-pb .new{display:flex;align-items:center;gap:12px;padding:12px 16px;border-radius:14px;background:#fff;border:1px solid var(--line);box-shadow:0 10px 24px -18px rgba(0,26,173,.5)}
.ap-pb .new svg{width:32px;height:32px;flex:none}.ap-pb .new span{font-size:14.5px;font-weight:600;color:var(--ink);line-height:1.45;text-wrap:pretty}
.ap-ft{padding:72px 0 40px;background:var(--soft,#f7f9ff)}
.ap-fth{display:flex;justify-content:space-between;align-items:end;gap:20px}.ap-fth .mono{color:var(--faint)}
.ap-ftt{position:relative;margin-top:28px}
.ap-fts{position:sticky;top:0}
.ap-ftp{display:flex;gap:6px;padding:6px;border-radius:16px;background:#fff;border:1px solid var(--line);scrollbar-width:none;overflow-x:auto}
.ap-ftp::-webkit-scrollbar{display:none}
.ap-ftp button{flex:1 1 auto;padding:10px 12px;border-radius:11px;position:relative;overflow:hidden;border:0;background:none;text-align:left;cursor:pointer;font:inherit}
.ap-ftp small{display:block;font:600 10.5px 'IBM Plex Mono',monospace;color:#9aa5bb}.ap-ftp b{display:block;font-size:13.5px;line-height:1.3;color:#5e6c84;margin-top:2px;text-wrap:balance}
.ap-ftp button:hover b{color:var(--ink)}
.ap-ftp .on{background:var(--brand)}.ap-ftp .on small{color:#8feaff}.ap-ftp .on b,.ap-ftp .on:hover b{color:#fff}.ap-ftp .done b{color:var(--ink)}
.ap-ftp button:after{content:"";position:absolute;left:0;bottom:0;height:3px;width:0;background:#10CBFF;transition:width .3s}.ap-ftp .done:after{width:100%}.ap-ftp .on:after{width:var(--p,100%)}
.ap-ftm{position:relative;margin:18px auto 0;max-width:100%}
.ap-ftk{position:relative;aspect-ratio:16/9}
.ap-ftk>div{position:absolute;inset:0;opacity:0;transform:translateY(18px) scale(.985);transition:opacity .5s,transform .6s;pointer-events:none}
.ap-ftk>div.on{opacity:1;transform:none;pointer-events:auto}.ap-ftk>div.prev{transform:translateY(-18px) scale(.985)}
.ap-ftc{position:absolute;left:24px;bottom:24px;width:360px;max-width:calc(100% - 48px);padding:18px 20px;border-radius:16px;background:rgba(255,255,255,.96);border:1px solid #dfe6f6;box-shadow:0 24px 50px -24px rgba(0,26,173,.55);z-index:2}
.ap-ftc small{display:flex;align-items:center;gap:6px;font:600 10.5px 'IBM Plex Mono',monospace;color:var(--brand);letter-spacing:.08em;text-transform:uppercase}.ap-ftc small svg{width:18px;height:18px}
.ap-ftc b{display:block;font-size:17px;margin-top:6px;color:var(--ink);text-wrap:balance}.ap-ftc p{font-size:14px;color:var(--muted);margin:6px 0 0;line-height:1.5;text-wrap:pretty}
.ap-ftr{display:none;margin:14px auto 0;height:36px;padding:0 16px;border-radius:99px;border:1px solid var(--line);background:#fff;font:600 13px Inter;color:var(--brand);cursor:pointer}
.ap-ft.nopin .ap-ftr.show{display:block}
.ap-ch{display:grid;grid-template-columns:320px minmax(0,1fr);gap:20px;margin-top:32px;align-items:start}
.ap-cha{display:grid;gap:10px}
.ap-cha button{display:flex;gap:12px;padding:14px 16px;border-radius:14px;background:#fff;border:1px solid var(--line);text-align:left;cursor:pointer;font:inherit;transition:border-color .2s,box-shadow .2s}
.ap-cha button:hover{border-color:#b9c8f5}
.ap-cha i{width:34px;height:34px;border-radius:10px;background:#eef2ff;color:var(--brand);display:grid;place-items:center;font-style:normal;flex:none}
.ap-cha b{font-size:14.5px;color:var(--ink);display:block;line-height:1.35}.ap-cha small{font-size:12.5px;color:var(--muted)}
.ap-cha .on{border-color:var(--brand);box-shadow:0 12px 28px -18px rgba(0,26,173,.7)}.ap-cha .on i{background:linear-gradient(135deg,#001AAD,#2563EB);color:#fff}
.ap-chs{font:600 10.5px 'IBM Plex Mono',monospace;letter-spacing:.08em;color:var(--faint);margin:20px 0 8px;text-transform:uppercase}
.ap-chq{display:flex;flex-wrap:wrap;gap:6px}.ap-chq button{font:inherit;font-size:12.5px;padding:7px 12px;border-radius:99px;background:#fff;border:1px solid #d6e0ff;color:#2b3a8f;cursor:pointer;text-align:left}.ap-chq button:hover{background:#eef2ff}
.ap-chw{border-radius:18px;background:#fff;border:1px solid #dbe3f2;box-shadow:0 30px 70px -36px rgba(0,26,173,.5);display:flex;flex-direction:column;height:520px;overflow:hidden}
.ap-chw .hd{display:flex;align-items:center;gap:10px;padding:14px 18px;border-bottom:1px solid #edf0f6}.ap-chw .hd i{width:30px;height:30px;border-radius:9px;background:linear-gradient(135deg,#001AAD,#2563EB);color:#fff;display:grid;place-items:center;font-style:normal;flex:none}
.ap-chw .hd b{font-size:14.5px;color:var(--ink)}.ap-chw .hd small{margin-left:auto;font:600 10.5px 'IBM Plex Mono',monospace;color:#087b60;background:#e7f8ef;padding:3px 8px;border-radius:6px;white-space:nowrap}
.ap-chb{flex:1;padding:18px;display:flex;flex-direction:column;gap:14px;background:#fbfcff;overflow-y:auto}
.ap-chb .u{align-self:flex-end;max-width:70%;background:var(--brand);color:#fff;padding:10px 14px;border-radius:14px 14px 3px 14px;font-size:14px;line-height:1.5;overflow-wrap:anywhere}
.ap-chb .a{max-width:88%;background:#fff;border:1px solid #e3e8f4;border-radius:14px 14px 14px 3px;padding:14px 16px;font-size:14px;color:#2b3246;line-height:1.55;animation:apIn .35s ease}
.ap-chb .a table{width:100%;border-collapse:collapse;font-size:12.5px;margin-top:10px}.ap-chb .a td,.ap-chb .a th{padding:7px 8px;border-bottom:1px solid #f0f2f8;text-align:left;vertical-align:top}.ap-chb .a th{font-size:10.5px;color:#8a94aa;text-transform:uppercase;font-weight:600}
.ap-chb .sc{font:600 11px 'IBM Plex Mono',monospace;padding:2px 6px;border-radius:5px;background:#e7f8ef;color:#087b60;white-space:nowrap}
.ap-chb .hu{margin-top:10px;font-size:12.5px;color:#9e680b;background:#fff8eb;border:1px solid #f6e2b8;border-radius:8px;padding:7px 10px}
.ap-chb .ac{display:flex;gap:8px;margin-top:12px;flex-wrap:wrap}.ap-chb .ac button,.ap-chb .ac a{height:32px;padding:0 14px;border-radius:8px;border:1px solid #dfe5ef;background:#fff;display:inline-flex;align-items:center;font:600 12.5px Inter;color:var(--ink);cursor:pointer}.ap-chb .ac .p{background:var(--brand);color:#fff;border-color:var(--brand)}
.ap-chb .ac button:disabled{opacity:.5;cursor:default}
.ap-chb .ok{align-self:center;font:600 11px 'IBM Plex Mono',monospace;color:#087b60;background:#e7f8ef;padding:5px 10px;border-radius:99px;animation:apIn .35s ease}
.ap-chb .ty{display:flex;gap:4px;padding:14px 16px;background:#fff;border:1px solid #e3e8f4;border-radius:14px 14px 14px 3px;align-self:flex-start}.ap-chb .ty i{width:6px;height:6px;border-radius:50%;background:#9aa5bb;animation:apDot 1s infinite}.ap-chb .ty i:nth-child(2){animation-delay:.15s}.ap-chb .ty i:nth-child(3){animation-delay:.3s}
@keyframes apIn{from{opacity:0;transform:translateY(6px)}}@keyframes apDot{50%{opacity:.25}}
.ap-chi{display:flex;gap:10px;padding:12px 14px;border-top:1px solid #edf0f6}.ap-chi input{flex:1;min-width:0;height:42px;border-radius:10px;border:1px solid #dbe3f2;padding:0 14px;font:14px Inter;color:var(--ink);outline:none}.ap-chi input:focus{border-color:#7f97f0}
.ap-chi button{width:42px;height:42px;border-radius:10px;background:var(--brand);color:#fff;border:0;display:grid;place-items:center;cursor:pointer;flex:none}
.ap-rt{display:flex;gap:8px;flex-wrap:wrap;margin-top:30px}
.ap-rt button{display:flex;align-items:center;gap:8px;height:46px;padding:0 18px 0 7px;border-radius:99px;border:1px solid var(--line);background:#fff;font:600 14.5px Inter;color:#374151;cursor:pointer}
.ap-rt button i{width:32px;height:32px;border-radius:50%;background:var(--lav);color:var(--brand);display:grid;place-items:center;font-style:normal;font-size:11.5px;font-weight:700}
.ap-rt button.on{background:var(--brand);border-color:var(--brand);color:#fff;box-shadow:0 8px 18px -8px rgba(0,26,173,.7)}
.ap-rt button.on i{background:#fff}
.ap-rp{display:none;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:40px;align-items:center;margin-top:28px}
.ap-rp.on{display:grid}
.ap-rp h3{font-size:24px;letter-spacing:-.03em;line-height:1.25;text-wrap:balance}
.ap-day{margin-top:18px;display:grid;gap:0;border-left:2px solid #dfe6f6;padding-left:0}
.ap-day div{position:relative;display:grid;grid-template-columns:62px 1fr;gap:12px;padding:10px 0 10px 18px}
.ap-day div:before{content:"";position:absolute;left:-6px;top:15px;width:10px;height:10px;border-radius:50%;background:#fff;border:2px solid var(--cyan)}
.ap-day b{font:600 12px 'IBM Plex Mono',monospace;color:var(--brand);padding-top:2px}
.ap-day span{font-size:14.5px;color:#374151;line-height:1.5;text-wrap:pretty}
.ap-eco{display:grid;grid-template-columns:minmax(0,1fr) 250px minmax(0,1fr);gap:44px;align-items:center;margin-top:36px;position:relative}
.ap-eco .col{display:grid;gap:12px;position:relative}
.ap-eco .col small.h{font:600 10.5px 'IBM Plex Mono',monospace;letter-spacing:.1em;text-transform:uppercase;color:var(--faint)}
.ap-ev{display:grid;grid-template-columns:38px 1fr;gap:12px;align-items:center;padding:13px 15px;border-radius:14px;background:#fff;border:1px solid var(--line);position:relative;transition:border-color .2s,transform .2s}
.ap-ev:hover{border-color:#b9c8f5;transform:translateY(-1px)}
.ap-ev svg{width:38px;height:38px}
.ap-ev em{font-style:normal;display:block;font:600 10px 'IBM Plex Mono',monospace;letter-spacing:.06em;text-transform:uppercase}
.ap-ev span{display:block;font-size:14px;color:var(--ink);font-weight:600;line-height:1.4;margin-top:2px;text-wrap:pretty}
.ap-ev:after{content:"";position:absolute;top:50%;width:44px;height:2px;background:repeating-linear-gradient(90deg,var(--cyan) 0 6px,transparent 6px 10px)}
.ap-eco .in .ap-ev:after{right:-45px}.ap-eco .out .ap-ev:after{left:-45px}
.ap-core{border-radius:22px;padding:28px 22px;text-align:center;color:#fff;background:linear-gradient(150deg,#00104F,#001AAD 55%,#1f48e6);box-shadow:0 30px 60px -30px rgba(0,26,173,.7);position:relative;z-index:1}
.ap-core svg{width:70px;height:70px;background:#fff;border-radius:18px;padding:4px}
.ap-core b{display:block;font-size:20px;margin-top:12px}
.ap-core small{display:block;font:600 10.5px 'IBM Plex Mono',monospace;letter-spacing:.1em;color:#8feaff;margin-top:4px}
.ap-core p{font-size:13px;color:#cdd9ff;margin:12px 0 0;line-height:1.5}
.ap-bn{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin-top:32px}
.ap-bn .card{padding:24px;display:flex;flex-direction:column;gap:10px}
.ap-bn .k{font:600 12px 'IBM Plex Mono',monospace;color:var(--cyan)}
.ap-bn b{font-size:18px;color:var(--ink);line-height:1.3;letter-spacing:-.01em;text-wrap:balance}
.ap-bn p{margin:0;font-size:14px;color:var(--muted);line-height:1.55;text-wrap:pretty}
.ap-bn .m{margin-top:auto;padding-top:12px;border-top:1px dashed var(--line);display:flex;gap:8px;align-items:center;font-size:12.5px;color:var(--brand);font-weight:600}
.ap-bn .m svg{width:22px;height:22px;flex:none}
.ap-rel{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:14px;margin-top:30px}
.ap-rel a{display:flex;flex-direction:column;gap:10px;padding:20px;border-radius:var(--r-card);background:#fff;border:1px solid var(--line);transition:border-color .2s,transform .2s}
.ap-rel a:hover{border-color:#b9c8f5;transform:translateY(-2px)}
.ap-rel svg{width:42px;height:42px}
.ap-rel b{font-size:16px;color:var(--ink)}.ap-rel small{font-size:13px;color:var(--muted);line-height:1.45}
.ap-rel em{font-style:normal;font:600 10px 'IBM Plex Mono',monospace;letter-spacing:.08em;text-transform:uppercase}
.ap-faq{max-width:820px;margin:30px auto 0;display:grid;gap:10px;text-align:left}
.ap-faq details{background:#fff;border:1px solid var(--line2,#e3e8f4);border-radius:9px}
.ap-faq summary{list-style:none;cursor:pointer;padding:15px 18px;font-weight:600;font-size:14.5px;color:var(--ink);display:flex;justify-content:space-between;gap:16px}
.ap-faq summary::-webkit-details-marker{display:none}
.ap-faq summary:after{content:"+";color:var(--brand);font-weight:700;transition:transform .2s}
.ap-faq details[open] summary:after{transform:rotate(45deg)}
.ap-faq details p{padding:0 18px 16px;margin:0;font-size:14.5px;color:var(--muted)}
.ctabox .ct a{color:inherit}
@media(min-width:1081px){.ap-sec h2,.ap-ft h2{font-size:clamp(30px,2.9vw,40px);white-space:nowrap}.ap-sec .lede{max-width:none}}
@media(max-width:1080px){
 .ap-pb .r{grid-template-columns:44px minmax(0,1fr);gap:8px 16px}.ap-pb .old{grid-column:2}.ap-pb .ar{display:none}.ap-pb .new{grid-column:2}
 .ap-bn{grid-template-columns:1fr 1fr}.ap-rel{grid-template-columns:repeat(3,minmax(0,1fr))}
 .ap-rp{grid-template-columns:1fr;gap:24px}
 .ap-eco{grid-template-columns:1fr;gap:18px;max-width:560px;margin-left:auto;margin-right:auto}.ap-ev:after{display:none}
 .ap-core{display:flex;align-items:center;gap:16px;text-align:left;padding:18px}.ap-core svg{width:56px;height:56px;flex:none}.ap-core b{margin-top:0}.ap-core p{margin-top:4px}
 .ap-row{grid-template-columns:1fr;gap:20px}
 .ap-ps{grid-template-columns:1fr}.ap-ps>div,.ap-ps>div+div{padding:24px 0;border-left:0;border-bottom:1px solid #eef1f9}.ap-ps .il{height:120px}
 .ap-ftp button{flex:none;width:auto}
 .ap-ch{grid-template-columns:minmax(0,1fr)}.ap-ch>div{min-width:0}.ap-cha{grid-template-columns:repeat(3,minmax(220px,1fr));overflow-x:auto;scrollbar-width:none}
 .ftr .g{grid-template-columns:1fr 1fr}
}
@media(max-width:720px){
 .wrap{width:calc(100% - 32px)}h2{font-size:30px}.sec{padding:60px 0}
 .ap-hero{padding-top:104px}.ap-hero p.ap-ld{font-size:15.5px}.ap-hm{margin-top:36px}
 .ap-bn{grid-template-columns:1fr}.ap-rel{grid-template-columns:1fr 1fr}
 .ap-rt{flex-wrap:nowrap;overflow-x:auto;margin-left:-16px;margin-right:-16px;padding:0 16px 4px;scrollbar-width:none}.ap-rt button{flex:none}
 .ap-pb .n{font-size:24px}
 .ap-fth .mono{display:none}.ap-ftc{position:static;width:auto;max-width:none;margin-top:12px;box-shadow:none}
 .ap-chw{height:500px}.ap-chb .a{max-width:100%}.ap-chb .a table{font-size:12px}
 .ctabox{padding:56px 20px 40px}.ctabox h2{font-size:32px}.ctabox .ct{flex-direction:column;gap:6px}
 .ftr .g{grid-template-columns:1fr}.ftr .b{flex-direction:column;gap:8px}
 .jr-sticky>.wrap>div:first-child>span.mono{display:none}
}`;
const st=document.createElement('style');st.textContent=css;document.head.append(st);

const S=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const DOM={KH:['Khách hàng','#1f5bff','khach-hang/'],CU:['Cung ứng','#0e9f8a','cung-ung/'],TC:['Tài chính','#7a4ff0','tai-chinh/'],VH:['Vận hành','#e2557a','van-hanh/'],TT:['Tri thức','#0b86c4','tri-thuc/']};
/* code: [tên, mô tả ngắn, hệ, slug trang app (rỗng = chưa có trang)] */
const APPS={CRM:['Khách hàng','Hành trình & cơ hội','KH','crm'],SAL:['Bán hàng','Báo giá, đơn bán','KH','ban-hang'],SVD:['Service Desk','Yêu cầu & SLA','KH','service-desk'],
PUR:['Mua hàng','Đề nghị & đơn mua','CU','mua-hang'],INV:['Kho hàng','Tồn kho, nhập xuất','CU','kho-hang'],LOG:['Vận chuyển','Điều phối giao nhận','CU','van-chuyen'],MFG:['Sản xuất','Lệnh sản xuất, QC','CU','san-xuat'],
ACC:['Kế toán','Sổ cái, công nợ','TC','ke-toan'],BUD:['Ngân sách','Lập & kiểm soát chi','TC','ngan-sach'],AST:['Tài sản','Cấp phát, bảo trì','TC','tai-san'],CTR:['Hợp đồng','Soạn thảo, ký, theo dõi','TC','hop-dong'],
HRM:['Nhân sự','Hồ sơ, chấm công, lương','VH','nhan-su'],PRJ:['Dự án','Công việc & nguồn lực','VH','du-an'],OFF:['Văn phòng số','Tờ trình, phê duyệt','VH','van-phong-so'],
KMS:['Tri thức','Quy trình, tài liệu','TT','tri-thuc'],BI:['Báo cáo','Dashboard điều hành','TT','bao-cao'],PTL:['Cổng thông tin','Tự phục vụ','TT','cong-thong-tin']};
window.APPMETA={DOM,APPS};
const href=(c,R)=>{const a=APPS[c];return a[3]?`${R}ung-dung/${a[3]}/`:`${R}${DOM[a[2]][2]}`};

/* Tính năng 5B: tab bước + mockup lớn, ghim giữa màn hình (bỏ ghim nếu màn hình không đủ cao → tự chạy + Xem lại) */
function FT(root,steps,shotStep){
 const r=root.querySelector('#jr'),tr=r.querySelector('.ap-ftt'),st=r.querySelector('.ap-fts'),tabs=[...r.querySelectorAll('.ap-ftp button')],mk=[...r.querySelectorAll('.ap-ftk>div')],m=r.querySelector('.ap-ftm'),cc=r.querySelector('.ap-ftc'),rb=r.querySelector('.ap-ftr'),n=steps.length;
 let cur=-1,pin=false,top=0,timer=null;
 const set=(i,p)=>{tabs.forEach((t,k)=>{t.classList.toggle('on',k===i);t.classList.toggle('done',k<i);t.setAttribute('aria-selected',k===i)});tabs[i].style.setProperty('--p',(p==null?100:Math.round(p*100))+'%');
  if(i===cur)return;cur=i;mk.forEach((x,k)=>{x.classList.toggle('on',k===i);x.classList.toggle('prev',k<i)});const s=steps[i];
  cc.querySelector('small').innerHTML=`${IC(s.app)}Bước ${s.k} / ${String(n).padStart(2,'0')} · ${s.appName}`;cc.querySelector('b').textContent=s.t;cc.querySelector('p').textContent=s.d;
  const bar=tabs[0].parentNode,t=tabs[i];if(bar.scrollWidth>bar.clientWidth)bar.scrollTo({left:t.offsetLeft-(bar.clientWidth-t.offsetWidth)/2,behavior:'smooth'})};
 const navH=()=>{const h=document.querySelector('.header');return h?Math.max(0,h.getBoundingClientRect().bottom):72};
 function layout(){
  const H=innerHeight,nh=navH(),wrapW=st.querySelector('.wrap').clientWidth,tabH=tabs[0].parentNode.offsetHeight;
  const avail=H-nh-tabH-18-48,w=Math.min(wrapW,Math.max(0,avail)*16/9);
  pin=shotStep==null&&innerWidth>1080&&w>=Math.min(wrapW,760);
  m.style.width=(pin?w:wrapW)+'px';r.classList.toggle('nopin',!pin);
  if(pin){const bh=st.offsetHeight;top=nh+(H-nh-bh)/2;st.style.position='sticky';st.style.top=top+'px';tr.style.height=(bh+n*Math.round(H*.55))+'px'}
  else{st.style.position='static';tr.style.height='auto'}
  M169.fit();on()}
 function on(){if(!pin)return;const b=tr.getBoundingClientRect(),dist=tr.offsetHeight-st.offsetHeight,p=Math.min(.9999,Math.max(0,(top-b.top)/dist)),f=p*n,i=Math.floor(f);set(i,f-i)}
 function play(){clearInterval(timer);rb.classList.remove('show');let i=0;set(0);timer=setInterval(()=>{i++;if(i>=n){clearInterval(timer);rb.classList.add('show');return}set(i)},3600)}
 tabs.forEach((t,i)=>t.onclick=()=>{if(pin){const dist=tr.offsetHeight-st.offsetHeight;scrollTo({top:scrollY+tr.getBoundingClientRect().top-top+dist*(i+.05)/n,behavior:'smooth'})}else{clearInterval(timer);rb.classList.add('show');set(i)}});
 rb.onclick=play;
 set(shotStep||0);if(shotStep!=null){r.classList.add('nopin');M169.fit();return}
 let seen=false;new IntersectionObserver(e=>{if(e[0].isIntersecting&&!pin&&!seen){seen=true;play()}},{threshold:.35}).observe(m);
 addEventListener('scroll',on,{passive:true});addEventListener('resize',layout);requestAnimationFrame(layout);setTimeout(layout,600)}
/* AI Agent 6A: chọn agent / câu hỏi gợi ý → hội thoại minh họa; câu tự nhập → trả lời mời đặt lịch demo */
function CHAT(root,CH,R){
 const w=root.querySelector('.ap-chw');if(!w||!CH.length)return;const bd=w.querySelector('.ap-chb'),nm=w.querySelector('.nm'),ags=[...root.querySelectorAll('.ap-cha button')],f=w.querySelector('form'),inp=f.querySelector('input');let tk=0;
 const esc=t=>t.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
 const add=(cls,html)=>{const e=document.createElement('div');e.className=cls;e.innerHTML=html;bd.append(e);bd.scrollTop=bd.scrollHeight;return e};
 const ans=a=>`${a[3]}<table><tr>${a[4].map(h=>`<th>${h}</th>`).join('')}</tr>${a[5].map(r=>`<tr><td><b>${r[0]}</b></td><td><span class="sc">${r[1]}</span></td><td>${r[2]}</td></tr>`).join('')}</table><div class="hu">${a[6]}</div><div class="ac"><button type="button" class="p">${a[7]}</button><button type="button">${a[8]}</button></div>`;
 const reply=(html,inst)=>{const t=++tk;if(inst){add('a',html);return}const ty=add('ty','<i></i><i></i><i></i>');setTimeout(()=>{ty.remove();if(t===tk)add('a',html)},750)};
 function pick(i,inst){ags.forEach((b,k)=>b.classList.toggle('on',k===i));nm.textContent='Agent '+CH[i][0].charAt(0).toLowerCase()+CH[i][0].slice(1);bd.innerHTML='';add('u',esc(CH[i][2]));reply(ans(CH[i]),inst)}
 ags.forEach((b,i)=>b.onclick=()=>pick(i));root.querySelectorAll('.ap-chq button').forEach(b=>b.onclick=()=>pick(+b.dataset.i));
 bd.addEventListener('click',e=>{const b=e.target.closest('.ac button');if(!b)return;b.parentNode.querySelectorAll('button').forEach(x=>x.disabled=true);add('ok',`✓ Đã ghi nhận “${esc(b.textContent)}” · lưu vào nhật ký`)});
 f.onsubmit=e=>{e.preventDefault();const q=inp.value.trim();if(!q)return;inp.value='';add('u',esc(q));reply(`Đây là bản minh họa nên agent chỉ trả lời các câu hỏi gợi ý. Trên hệ thống thật, agent đọc dữ liệu của doanh nghiệp theo đúng quyền của người hỏi.<div class="ac"><a class="p" href="${R}demo/">Đặt lịch Demo / Tư vấn</a></div>`)};
 pick(0,true)}

window.APP={render(code,o){
 o=o||{};const R=o.root||'../../',d=APPDATA[code],m=APPS[code],dm=DOM[m[2]];
 const Q=new URLSearchParams(location.search),shot=Q.has('shot')||Q.has('step'),step=Q.has('step')?+Q.get('step')-1:0;
 const sec=(cls,eb,h,lede,body)=>`<section class="sec ap-sec ${cls||''}"><div class="wrap">${eb?`<div class="eyebrow">${eb}</div>`:''}${h?`<h2>${h}</h2>`:''}${lede?`<p class="lede" style="margin-left:0">${lede}</p>`:''}${body}</div></section>`;
 const hero=`<section class="ap-hero"><div class="wrap"><div class="ap-top"><div class="ap-crumb"><a href="${R}">Trang chủ</a><span>/</span><a href="${R}${dm[2]}">Hệ ${dm[0]}</a><span>/</span><b>${m[0]}</b></div>
  <span class="ap-lk">${IC(code)}<span><small>AGENTFLOW · ${code}</small> <b>${m[0]}</b></span></span></div>
  <div class="ap-row"><h1>${d.h1}</h1><div><p class="ap-ld">${d.lead}</p>
  <div class="ap-bt"><a class="btn white" href="${R}demo/">Đặt lịch Demo / Tư vấn →</a><a class="btn line" href="#jr">Xem tính năng</a></div></div></div>
  <div class="ap-hm">${M169[d.mock]()}</div></div></section>`;
 const PAL=['#1f5bff','#0e9f8a','#7a4ff0','#e2557a','#0b86c4','#d98a00'];
 const IL=[`<div class="ap-i1"><div><i class="b" style="background:${dm[1]}"></i><i></i><i></i></div><div><i class="c"></i><i></i></div><div><i class="b" style="background:${dm[1]}"></i><i></i><i class="c"></i><i></i></div></div>`,
  `<div class="ap-i2">${d.roles.slice(0,5).map((r,i)=>`<span style="background:${PAL[i]}">${r[1]}</span>`).join('')}</div>`,
  `<div class="ap-i3"><div class="x"><i></i><i></i><i></i><i></i></div><span class="ar">→</span>${IC(code)}</div>`];
 const PT=d.posT||['Làm gì','Cho ai','Thay cho'];
 const pos=`<p class="ap-def">${d.def||d.lead}</p><div class="ap-ps">${['Làm gì','Cho ai','Thay cho'].map((k,i)=>`<div><span class="fig">FIG 0.${i+1} · ${k}</span><div class="il" aria-hidden="true">${IL[i]}</div><b>${PT[i]}</b><p>${d.pos[i]}</p></div>`).join('')}</div>`;
 const pains=`<div class="ap-pb">${d.pains.map((x,i)=>`<div class="r"><span class="n">0${i+1}</span><span class="t">${x[0]}</span><span class="old">${x[1]}</span><span class="ar">→</span><div class="new">${IC(x[3]||code)}<span>${x[2]}</span></div></div>`).join('')}</div>`;
 const steps=d.steps.map((s,i)=>({k:String(i+1).padStart(2,'0'),t:s[0],d:s[1],mock:s[2],app:s[3]||code,appName:APPS[s[3]||code][0]}));
 const N=steps.length,P2=i=>String(i).padStart(2,'0');
 const ft=`<section id="jr" class="ap-ft"><div class="wrap ap-fth"><div><div class="eyebrow">Tính năng</div><h2>${d.stepsH}</h2></div><span class="mono">Cuộn để đi qua từng bước ↓</span></div>
  <div class="ap-ftt"><div class="ap-fts"><div class="wrap"><div class="ap-ftp" role="tablist">${steps.map((s,i)=>`<button type="button" role="tab" data-i="${i}"><small>BƯỚC ${s.k}</small><b>${s.t}</b></button>`).join('')}</div>
  <div class="ap-ftm"><div class="ap-ftk">${steps.map(s=>`<div>${M169[s.mock]()}</div>`).join('')}</div><div class="ap-ftc"><small></small><b></b><p></p></div></div><button type="button" class="ap-ftr">↻ Xem lại</button></div></div></div></section>`;
 const CH=d.chat||[];
 const agents=`<div class="ap-ch"><div><div class="ap-cha">${CH.map((a,i)=>`<button type="button" data-i="${i}"><i>✦</i><span><b>${a[0]}</b><small>${a[1]}</small></span></button>`).join('')}</div><div class="ap-chs">Gợi ý câu hỏi</div><div class="ap-chq">${CH.map((a,i)=>`<button type="button" data-i="${i}">${a[2]}</button>`).join('')}</div></div>
  <div class="ap-chw"><div class="hd"><i>✦</i><b class="nm"></b><small>Dữ liệu minh họa</small></div><div class="ap-chb" aria-live="polite"></div><form class="ap-chi"><input type="text" aria-label="Câu hỏi cho agent" placeholder="Hỏi agent về ${m[0].toLowerCase()}…"><button type="submit" aria-label="Gửi">➤</button></form></div></div>`;
 const roles=`<div class="ap-rt" role="tablist">${d.roles.map((r,i)=>`<button type="button" role="tab" class="${i?'':'on'}" data-i="${i}"><i>${r[1]}</i>${r[0]}</button>`).join('')}</div>${d.roles.map((r,i)=>`<div class="ap-rp ${i?'':'on'}" role="tabpanel"><div><span class="mono" style="color:var(--faint)">Một ngày của ${r[0].toLowerCase()}</span><h3>${r[2]}</h3><div class="ap-day">${r[3].map(j=>`<div><b>${j[0]}</b><span>${j[1]}</span></div>`).join('')}</div></div><div data-mk="${r[4]}"></div></div>`).join('')}`;
 const ev=(x,dir)=>{const a=APPS[x[0]],c=DOM[a[2]];return `<a class="ap-ev" href="${href(x[0],R)}">${IC(x[0])}<div><em style="color:${c[1]}">${dir==='in'?'Từ':'Sang'} ${a[0]}</em><span>${x[1]}</span></div></a>`};
 const eco=`<div class="ap-eco"><div class="col in"><small class="h">Nhận từ ứng dụng khác</small>${d.ins.map(x=>ev(x,'in')).join('')}</div><div class="ap-core">${IC(code)}<div><b>${m[0]}</b><small>LÕI DỮ LIỆU AGENTFLOW</small><p>Dùng chung bản ghi với 16 ứng dụng còn lại, không đồng bộ, không nhập lại.</p></div></div><div class="col out"><small class="h">Tự tạo bước tiếp theo ở</small>${d.outs.map(x=>ev(x,'out')).join('')}</div></div>`;
 const bens=`<div class="ap-bn">${d.bens.map((b,i)=>`<div class="card"><span class="k">0${i+1}</span><b>${b[0]}</b><p>${b[1]}</p><div class="m">${IC('BI')}<span>Theo dõi: ${b[2]}</span></div></div>`).join('')}</div>`;
 const rel=`<div class="ap-rel">${d.related.map(c=>{const a=APPS[c],dd=DOM[a[2]];return `<a href="${href(c,R)}">${IC(c)}<em style="color:${dd[1]}">Hệ ${dd[0]}</em><b>${a[0]}</b><small>${a[1]}</small></a>`}).join('')}</div>`;
 const FAQ=d.faq.concat([[`Có dùng riêng ${m[0]} trước rồi mở rộng sau được không?`,`Có. Doanh nghiệp có thể bắt đầu với ${m[0]}, sau đó thêm các ứng dụng khác khi sẵn sàng. Dữ liệu đã có được dùng tiếp, không phải nhập lại.`],['Dữ liệu được lưu ở đâu, có triển khai trên hạ tầng riêng được không?','Dữ liệu lưu trữ tại Việt Nam. Doanh nghiệp chọn Cloud, On-premise trên hạ tầng của mình hoặc Hybrid. AgentFlow hỗ trợ model AI chạy nội bộ để dữ liệu không ra ngoài.'],['Có tùy biến biểu mẫu, trạng thái, cấp duyệt riêng không?','Có. Biểu mẫu, trường dữ liệu, trạng thái, cấp duyệt và SLA được cấu hình bằng công cụ thiết kế no-code/low-code của AgentFlow, theo quy định riêng của doanh nghiệp.']]);
 const faq=`<div class="ap-faq">${FAQ.map(q=>`<details><summary>${q[0]}</summary><p>${q[1]}</p></details>`).join('')}</div>`;
 const cta=`<section class="sec" style="padding-bottom:0"><div class="wrap"><div class="ctabox"><svg class="bolt" style="left:50%;top:-60px;height:170px;transform:translateX(-50%)" viewBox="0 0 100 200"><path d="M62 4 L14 112 H50 L34 196 L90 78 H54 L78 4 Z" fill="#10CBFF"/></svg><div class="eyebrow">Let's build your connected enterprise</div><h2>${d.cta}</h2><p class="lede">Bắt đầu từ ${m[0]}, mở rộng sang các ứng dụng khác khi sẵn sàng.</p><div style="display:flex;justify-content:center;gap:12px;margin-top:28px"><a class="btn" href="${R}demo/">Đặt lịch Demo / Tư vấn →</a></div><div class="ct"><span>Điện thoại <a href="tel:02873099009"><b>028 7309 9009</b></a></span><span>Email <a href="mailto:sales@innomation.vn"><b>sales@innomation.vn</b></a></span></div></div></div></section>`;
 setTimeout(()=>INTEG.init(document));
 const integ=INTEG.html('C',{sys:m[0],h:'Kết nối hệ thống doanh nghiệp đang dùng',p:`Không cần thay phần mềm hiện có. ${m[0]} đọc và ghi dữ liệu qua các kết nối chuẩn, triển khai Cloud, On-premise hoặc Hybrid.`,own:d.own,std:['Database','RPA','SSO','REST API','MCP']});
 document.getElementById('root').innerHTML=hero
  +sec('',`${m[0]}${m[0]===code?'':' ('+code+')'} là gì`,d.posH,'',pos)
  +sec('soft','Bài toán',d.painH,'',pains)
  +ft
  +sec('soft','AI Agent trong '+m[0],'Hỏi agent như hỏi <em>một đồng nghiệp</em>','Chọn một agent hoặc câu hỏi gợi ý. Agent đọc dữ liệu, đề xuất, người duyệt bước quan trọng.',agents)
  +sec('','Theo vai trò',d.rolesH,'',roles)
  +sec('soft','Kết nối hệ sinh thái',d.ecoH,`Mỗi sự kiện trong ${m[0]} tự tạo bước tiếp theo ở ứng dụng liên quan. Bấm vào từng ô để xem ứng dụng đó.`,eco)
  +sec('','Lợi ích cho doanh nghiệp',d.benH,'',bens)
  +`<section class="sec soft"><div class="wrap">${integ}</div></section>`
  +sec('','Ứng dụng liên quan','Đi cùng nhau, <em>mạnh hơn</em>','',rel)
  +`<section class="sec soft"><div class="wrap center"><div class="eyebrow">FAQ</div><h2>Câu hỏi thường gặp</h2>${faq}</div></section>`+cta;
 const root=document.getElementById('root');
 root.querySelectorAll('[data-mk]').forEach(x=>x.innerHTML=M169[x.dataset.mk]());
 const bs=[...root.querySelectorAll('.ap-rt button')],ps=[...root.querySelectorAll('.ap-rp')];
 bs.forEach((b,i)=>b.onclick=()=>{bs.forEach((x,k)=>{x.classList.toggle('on',k===i);x.setAttribute('aria-selected',k===i)});ps.forEach((p,k)=>p.classList.toggle('on',k===i));M169.fit()});
 FT(root,steps,shot?step:null);CHAT(root,CH,R);
 shell({active:'Sản phẩm',root:R});
 M169.fit();
}};
})();
