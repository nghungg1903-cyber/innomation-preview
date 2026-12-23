/* Blog: 3 bài Insight mới nhất (blogs.json do tools/build-content.mjs sinh từ Sanity) */
(function(){const host=document.getElementById('blogGrid');if(!host)return;
  const base=new URL('.',document.currentScript.src);
  const LAB={news:'Tin tức',resources:'Kiến thức',story:'Câu chuyện khách hàng'};
  const esc=t=>String(t||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  fetch(new URL('blogs.json',base)).then(r=>r.json()).then(list=>{
    host.innerHTML=list.map(p=>{const EN=window.innoLang&&innoLang.lang==='en',href=new URL('../blog/'+encodeURIComponent(EN&&p.slugEn?p.slugEn:p.slug)+'/',base).href;
      const cover=EN&&p.imgEn?p.imgEn:p.img,img=cover?cover+'?w=720&h=405&fit=crop&auto=format':'';
      return '<a class="blgc" href="'+href+'"><div class="blgi">'+(img?'<img src="'+img+'" alt="" loading="lazy">':'')+'</div>'+
        '<div class="blgb"><small>'+esc(LAB[p.category]||'Insight')+'</small><h3>'+esc(EN?(p.titleEn||p.titleVi):(p.titleVi||p.titleEn))+'</h3><p>'+esc(EN?(p.excerptEn||p.excerptVi):(p.excerptVi||p.excerptEn))+'</p><span class="blgl">Đọc bài viết →</span></div></a>'}).join('')
  }).catch(()=>{host.closest('section').hidden=true});
})();
