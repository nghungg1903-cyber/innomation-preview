/* Thành phần "cuộn đổi mockup": bước bên trái, mockup 16:9 bên phải đổi theo bước */
(function(){
const css=`
.jr-track{position:relative}
.jr-sticky{position:sticky;top:0;height:100vh;display:flex;align-items:center;padding-top:var(--navh,73px)}
.jr-grid{display:grid;grid-template-columns:360px 1fr;gap:48px;align-items:center}
.jr-grid>div{min-width:0}
.jr-steps{position:relative;display:grid;gap:4px}
.jr-steps:before{content:"";position:absolute;left:21px;top:22px;bottom:22px;width:2px;background:#e3e8f4}
.jr-fill{position:absolute;left:21px;top:22px;width:2px;background:linear-gradient(var(--cyan),var(--brand));transition:height .5s ease}
.st{position:relative;display:grid;grid-template-columns:44px 1fr;gap:16px;padding:10px 14px 10px 0;transition:all .35s}
.st .k{width:44px;height:44px;border-radius:50%;background:#fff;border:2px solid #d6deef;display:grid;place-items:center;font:600 11.5px 'IBM Plex Mono',monospace;color:#9aa5bb;position:relative;z-index:1;transition:all .35s}
.st b{display:block;font-size:17px;color:#8a94aa;line-height:1.3;transition:color .35s;white-space:nowrap;margin-top:10px}
.st p{font-size:14px;color:var(--muted);max-height:0;overflow:hidden;opacity:0;transition:all .45s;margin:0}
.st .app{display:inline-flex;align-items:center;gap:6px;height:0;overflow:hidden;opacity:0;font-size:12.5px;font-weight:600;color:var(--brand);transition:all .45s}
.st .app svg{width:22px;height:22px}
.st.done .k{border-color:var(--cyan);color:var(--brand)}
.st.on .k{background:var(--brand);border-color:var(--brand);color:#fff;box-shadow:0 0 0 6px rgba(16,203,255,.18)}
.st.on b{color:var(--ink)}
.st.on p{max-height:80px;opacity:1;margin-top:6px}
.st.on .app{height:28px;opacity:1;margin-top:10px}
.jr-chips{display:flex;gap:6px;margin-bottom:16px}
.jr-chips span{flex:1;height:6px;border-radius:6px;background:#e3e8f4;overflow:hidden;position:relative}
.jr-chips span i{position:absolute;inset:0;background:linear-gradient(90deg,var(--cyan),var(--brand));transform:scaleX(0);transform-origin:0 50%;transition:transform .5s}
.jr-chips span.done i,.jr-chips span.on i{transform:scaleX(1)}
.jr-cap{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}
.jr-cap .mono{color:var(--brand)}.jr-cap b{font-size:14px;color:var(--ink)}
.jr-mocks{position:relative;aspect-ratio:16/9}
.jr-mocks>div{position:absolute;inset:0;opacity:0;transform:translateY(18px) scale(.985);transition:opacity .5s,transform .6s}
.jr-mocks>div.on{opacity:1;transform:none}
.jr-mocks>div.prev{opacity:0;transform:translateY(-18px) scale(.985)}
.shot .jr-sticky{position:static;height:auto;padding:24px 0 40px}`;
const st=document.createElement('style');st.textContent=css;document.head.append(st);
/* steps: [{k:'01',t:'Tiêu đề',d:'Mô tả',app:'CRM',appName:'Khách hàng',mock:'leads'}] */
window.SCROLLY={
 html(id,head,steps,shot){return `<section id="${id}" class="${shot?'shot':''}" style="padding-top:56px"><div class="jr-track" style="height:${shot?'auto':(steps.length*70+100)+'vh'}"><div class="jr-sticky"><div class="wrap">
 <div style="display:flex;justify-content:space-between;align-items:end;margin-bottom:30px"><div>${head}</div><span class="mono" style="color:var(--faint)">Cuộn để đi qua từng bước ↓</span></div>
 <div class="jr-grid"><div class="jr-steps"><span class="jr-fill"></span>${steps.map(s=>`<div class="st"><span class="k">${s.k}</span><div><b>${s.t}</b><p>${s.d}</p><span class="app">${IC(s.app)}${s.appName}</span></div></div>`).join('')}</div>
 <div><div class="jr-chips">${steps.map(()=>`<span><i></i></span>`).join('')}</div><div class="jr-cap"><span class="mono jrN"></span><b class="jrT"></b></div><div class="jr-mocks">${steps.map(s=>`<div>${M169[s.mock]()}</div>`).join('')}</div></div></div></div></div></div></section>`},
 init(id,steps,shotStep){const r=document.getElementById(id),sts=[...r.querySelectorAll('.st')],mk=[...r.querySelectorAll('.jr-mocks>div')],ch=[...r.querySelectorAll('.jr-chips span')],fill=r.querySelector('.jr-fill'),track=r.querySelector('.jr-track'),n=steps.length;let cur=-1;
  function set(i){if(i===cur)return;cur=i;[sts,ch].forEach(L=>L.forEach((s,k)=>{s.classList.toggle('on',k===i);s.classList.toggle('done',k<i)}));mk.forEach((m,k)=>{m.classList.toggle('on',k===i);m.classList.toggle('prev',k<i)});
   r.querySelector('.jrN').textContent=`Bước ${String(i+1).padStart(2,'0')} / ${String(n).padStart(2,'0')}`;r.querySelector('.jrT').textContent=`${steps[i].appName} · ${steps[i].t}`;
   requestAnimationFrame(()=>{const a=sts[0].querySelector('.k').getBoundingClientRect(),b=sts[i].querySelector('.k').getBoundingClientRect();fill.style.height=(b.top-a.top)+'px'})}
  if(shotStep!=null){set(shotStep);return}
  const on=()=>{const b=track.getBoundingClientRect(),tot=b.height-innerHeight,p=Math.min(.999,Math.max(0,-b.top/tot));set(Math.floor(p*n))};addEventListener('scroll',on,{passive:true});set(0);on()}
};
})();
