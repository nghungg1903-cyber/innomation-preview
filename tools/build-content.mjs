#!/usr/bin/env node
/* Sinh nội dung từ Sanity cho web tĩnh innomation.vn (đọc công khai, không cần token):
   - blog/<slug>/index.html      chi tiết bài Insight (slug VI và slug EN)
   - tuyen-dung/<slug>/index.html chi tiết tin tuyển dụng, kèm form ứng tuyển
   - blog/tac-gia/<slug>/ và blog/author/<slug>/  trang tác giả (hồ sơ ở tools/authors.json)
   - g5/insight.json, g5/blogs.json, g5/jobs.json  dữ liệu cho trang Blog, trang chủ, trang Tuyển dụng
   - sitemap.xml, llms.txt
   Cách chạy: node tools/build-content.mjs [thư mục web]   (mặc định: thư mục cha của tools/)
   Chỉ ghi file khi nội dung đổi; xóa trang của bài / tin đã gỡ (theo .content-manifest.json). */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const SITE = path.resolve(process.argv[2] || path.join(path.dirname(fileURLToPath(import.meta.url)), '..'));
const ORIGIN = 'https://innomation.vn';
const PROJECT = 'vns1pmqd', DATASET = 'production';
const API = `https://${PROJECT}.api.sanity.io/v2026-03-01/data/query/${DATASET}`;
const APPLY_TO = 'hung.nguyen@innomation.vn', APPLY_CC = 'trangntt@terabox.vn';

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const validSlug = s => !!s && /^[a-z0-9]+(?:-[a-z0-9]+)*$/i.test(s);
const clip = (s, n) => { s = String(s || '').replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…' : s; };
const vnDate = d => d ? new Date(d).toLocaleDateString('vi-VN', {day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'Asia/Ho_Chi_Minh'}) : '';
const iso = d => d ? new Date(d).toISOString().slice(0, 10) : '';
const fold = t => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
const slugify = t => fold(t).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60) || 'muc';

async function query(q) {
  const r = await fetch(API + '?query=' + encodeURIComponent(q));
  if (!r.ok) throw new Error(`Sanity trả về ${r.status}`);
  return (await r.json()).result;
}

/* Ảnh Sanity: image-<id>-<WxH>-<ext> → URL CDN */
function img(image, w) {
  const ref = image?.asset?._ref;
  const m = ref && ref.match(/^image-([a-f0-9]+)-(\d+x\d+)-(\w+)$/);
  if (!m) return '';
  return `https://cdn.sanity.io/images/${PROJECT}/${DATASET}/${m[1]}-${m[2]}.${m[3]}` + (w ? `?w=${w}&auto=format` : '');
}

/* Link cũ trong bài (innomation.vn/insight/...) trỏ về trang mới */
function fixHref(h) {
  const m = String(h).match(/^(?:https?:\/\/(?:www\.)?innomation\.vn)?\/(?:en\/)?insight\/([^/?#]+)\/?$/);
  if (m) return `/blog/${m[1]}/`;
  return h;
}

/* Portable Text → HTML (block thường, h2–h4, quote, danh sách, đậm/nghiêng/code, link, ảnh) */
function spans(b) {
  const defs = Object.fromEntries((b.markDefs || []).map(d => [d._key, d]));
  return (b.children || []).map(c => {
    let t = esc(c.text || '').replace(/\n/g, '<br>');
    for (const m of c.marks || []) {
      if (m === 'strong') t = `<strong>${t}</strong>`;
      else if (m === 'em') t = `<em>${t}</em>`;
      else if (m === 'code') t = `<code>${t}</code>`;
      else if (m === 'underline') t = `<u>${t}</u>`;
      else if (defs[m]?._type === 'link' && defs[m].href) {
        const h = fixHref(defs[m].href), ext = /^https?:\/\//.test(h);
        t = `<a href="${esc(h)}"${ext ? ' target="_blank" rel="noopener"' : ''}>${t}</a>`;
      }
    }
    return t;
  }).join('');
}
function portable(blocks, toc) {
  let out = '', list = null;
  const used = new Set();
  const close = () => { if (list) { out += `</${list}>`; list = null; } };
  for (const b of blocks || []) {
    if (b._type === 'block' && b.listItem) {
      const t = b.listItem === 'number' ? 'ol' : 'ul';
      if (list !== t) { close(); out += `<${t}>`; list = t; }
      out += `<li>${spans(b)}</li>`;
      continue;
    }
    close();
    if (b._type === 'image') {
      const u = img(b, 1400);
      if (u) out += `<figure><img src="${u}" alt="${esc(b.alt || '')}" loading="lazy">${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ''}</figure>`;
      continue;
    }
    if (b._type !== 'block') continue;
    const s = spans(b);
    if (!s.replace(/<[^>]+>/g, '').trim()) continue;
    const style = b.style || 'normal';
    if (style === 'h1' || style === 'h2') {
      const text = (b.children || []).map(c => c.text).join('');
      let id = slugify(text), n = 2;
      while (used.has(id)) id = slugify(text) + '-' + n++;
      used.add(id);
      if (toc) toc.push([id, text]);
      out += `<h2 id="${id}">${s}</h2>`;
    } else if (style === 'h3' || style === 'h4') out += `<${style}>${s}</${style}>`;
    else if (style === 'blockquote') out += `<blockquote>${s}</blockquote>`;
    else out += `<p>${s}</p>`;
  }
  close();
  return out;
}
const hasText = blocks => (blocks || []).some(b => (b.children || []).some(c => (c.text || '').trim()));

/* Khung trang dùng chung (trang con 2 cấp: ../../) */
const BOLT = '<svg class="bolt-o" viewBox="0 0 100 200" aria-hidden="true"><path d="M62 4 L14 112 H50 L34 196 L90 78 H54 L78 4 Z"/></svg>';
function head({lang, title, desc, url, alt, image, type = 'website', jsonld, force, R = '../../'}) {
  return `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">${(alt || []).map(([l, u]) => `<link rel="alternate" hreflang="${l}" href="${u}">`).join('')}
<meta property="og:type" content="${type}"><meta property="og:site_name" content="Innomation"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}">${image ? `<meta property="og:image" content="${esc(image)}"><meta name="twitter:card" content="summary_large_image">` : ''}
<meta name="theme-color" content="#001AAD"><link rel="icon" type="image/png" sizes="32x32" href="${R}img/favicon-32.png"><link rel="icon" type="image/png" sizes="64x64" href="${R}img/favicon-64.png"><link rel="apple-touch-icon" href="${R}img/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=IBM+Plex+Mono:wght@500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${R}g5/sys/base.css"><link rel="stylesheet" href="${R}g5/sys/nav.css"><link rel="stylesheet" href="${R}g5/sys/dark.css"><link rel="stylesheet" href="${R}g5/sys/pages.css"><link rel="stylesheet" href="${R}g5/sys/content.css">
${force ? `<script>(function(){if(!/[?&]lang=/.test(location.search))try{localStorage.setItem('inno-lang','${force.lang}')}catch(e){}window.__alt=${JSON.stringify(force.alt)}})()</script>` : ''}<script src="${R}g5/sys/theme.js"></script><script src="${R}g5/sys/site.js"></script><script src="${R}g5/sys/i18n.js"></script>
${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld).replace(/</g, '\\u003c')}</script>` : ''}
</head><body>
<script src="${R}g5/sys/logob.js"></script><script src="${R}g5/nav.js"></script><script src="${R}g5/sys/shell.js"></script>`;
}
const CTA = `<section class="sec" style="padding-bottom:0"><div class="wrap"><div class="ctabox"><svg class="bolt" viewBox="0 0 100 200" aria-hidden="true"><path d="M62 4 L14 112 H50 L34 196 L90 78 H54 L78 4 Z" fill="#10CBFF"/></svg><div class="eyebrow">Let's build your connected enterprise</div><h2>Muốn xem AgentFlow chạy <em>trên quy trình của bạn?</em></h2><p class="lede">Mô tả bài toán, chúng tôi chuẩn bị bản demo trên đúng nghiệp vụ của doanh nghiệp.</p><div class="row"><a class="btn" href="../../demo/">Đặt lịch Demo / Tư vấn →</a></div><div class="ct"><span>Điện thoại <a href="tel:02873099009"><b>028 7309 9009</b></a></span><span>Email <a href="mailto:sales@innomation.vn"><b>sales@innomation.vn</b></a></span></div></div></div></section>`;
/* Đổi ngôn ngữ trên trang có slug riêng cho từng thứ tiếng: chuyển sang trang của thứ tiếng kia */
const LANG_SWITCH = `if(window.__alt&&window.innoLang){innoLang.set=function(l){try{localStorage.setItem('inno-lang',l)}catch(e){}location.href=__alt[l]||location.pathname}}`;
const TOC_JS = `(function(){const L=[...document.querySelectorAll('.toc .box a[href^="#"]')];if(!L.length)return;const H=L.map(a=>document.getElementById(a.getAttribute('href').slice(1))).filter(Boolean);
const on=()=>{let k=0;H.forEach((h,i)=>{if(h.getBoundingClientRect().top<140)k=i});L.forEach((a,i)=>a.classList.toggle('on',i===k))};addEventListener('scroll',on,{passive:true});on();
document.querySelectorAll('.toc details a').forEach(a=>a.addEventListener('click',()=>a.closest('details').open=false))})();`;

const CAT = {news: 'Tin tức', resources: 'Kiến thức', story: 'Câu chuyện khách hàng'};
const ICON = {
  fb: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 8h3V4h-3c-2.8 0-4 1.7-4 4v2H7v4h3v8h4v-8h3l1-4h-4V8.5c0-.3.2-.5.5-.5z"/></svg>',
  in: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.5 8.5h-3V20h3zM5 3.5A1.75 1.75 0 1 0 5 7a1.75 1.75 0 0 0 0-3.5zM20.5 13.3c0-3-1.6-4.9-4.3-4.9-1.4 0-2.4.8-2.8 1.5V8.5h-3V20h3v-6c0-1.4.6-2.6 2-2.6s1.9 1.1 1.9 2.7V20h3.2z"/></svg>',
  link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1"/></svg>',
};

/* ---------- Tác giả ----------
   Hồ sơ nằm trong tools/authors.json (khóa = slug của tên tác giả trên Sanity).
   Mục để trống thì không hiện. education / certificates cùng dạng; skills: {"vi": [], "en": []}. "… Team" không có trang riêng.
   education, certificates: [{"name": "", "issuer": "", "year": "", "url": ""}]
   photo: đường dẫn trong web, ví dụ "img/tac-gia/hung-nguyen.jpg" */
const AUTHORS = JSON.parse(fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), 'authors.json'), 'utf8'));
const isPerson = n => !!n && !/\bteam$/i.test(n.trim());
const initials = n => n.trim().split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase();
const authorPath = (name, lang) => `blog/${lang === 'en' ? 'author' : 'tac-gia'}/${slugify(name)}/`;

function authorPage(name, lang, posts) {
  const a = AUTHORS[slugify(name)] || {}, en = lang === 'en', R = '../../../';
  const t = (vi, e) => en ? e : vi;
  const L = k => (en ? a[k + 'En'] : a[k + 'Vi']) || a[k + 'Vi'] || a[k + 'En'] || '';
  const who = a.name || name, slug = slugify(name);
  const url = `${ORIGIN}/${authorPath(name, lang)}`;
  const vi = `${ORIGIN}/${authorPath(name, 'vi')}`, enUrl = `${ORIGIN}/${authorPath(name, 'en')}`;
  const role = L('role'), bio = L('bio');
  const photo = a.photo ? (/^https?:/.test(a.photo) ? a.photo : R + a.photo) : '';
  const certs = (a.certificates || []).filter(c => c.name), edu = (a.education || []).filter(c => c.name);
  const skills = a.skills?.[lang]?.length ? a.skills[lang] : a.skills?.vi || [];
  const creds = list => `<ul>${list.map(c => `<li>${c.url ? `<a href="${esc(c.url)}" target="_blank" rel="noopener"><b>${esc(c.name)}</b></a>` : `<b>${esc(c.name)}</b>`}<span>${esc([c.issuer, c.year].filter(Boolean).join(' · '))}</span></li>`).join('')}</ul>`;
  const tags = list => `<div class="au-tags">${list.map(x => `<span>${esc(x)}</span>`).join('')}</div>`;
  const side = [[t('Chuyên môn', 'Expertise'), (a.topics || []).length ? tags(a.topics) : ''], [t('Học vấn', 'Education'), edu.length ? creds(edu) : ''], [t('Chứng chỉ', 'Certifications'), certs.length ? creds(certs) : ''], [t('Kỹ năng', 'Skills'), skills.length ? tags(skills) : '']].filter(x => x[1]);
  const desc = clip(bio || t(`Các bài viết của ${who} trên blog Innomation.`, `Articles by ${who} on the Innomation blog.`), 160);
  const jsonld = {'@context': 'https://schema.org', '@type': 'ProfilePage', url, inLanguage: lang, mainEntity: {'@type': 'Person', name: who, jobTitle: role || undefined, description: bio || undefined, image: a.photo ? (/^https?:/.test(a.photo) ? a.photo : `${ORIGIN}/${a.photo}`) : undefined, sameAs: a.linkedin ? [a.linkedin] : undefined, worksFor: {'@type': 'Organization', name: 'Innomation Technology Corporation', url: ORIGIN}, hasCredential: certs.length + edu.length ? [...edu, ...certs].map(c => ({'@type': 'EducationalOccupationalCredential', name: c.name, recognizedBy: c.issuer ? {'@type': 'Organization', name: c.issuer} : undefined})) : undefined}};
  const card = (p, i) => {
    const s = en && p.slugEn && validSlug(p.slugEn) ? p.slugEn : p.slugVi;
    const im = img(en ? p.coverEn : p.coverVi, 720);
    const h = (en ? p.titleEn : p.titleVi) || p.titleVi || p.titleEn, x = (en ? p.excerptEn : p.excerptVi) || p.excerptVi || '';
    return `<a class="art" href="${R}blog/${s}/"${i >= 9 ? ' hidden' : ''}><div class="im">${im ? `<img src="${im}&h=405&fit=crop" alt="" loading="lazy">` : ''}</div><div><span class="badge${p.category === 'news' ? ' news' : ''}">${p.category === 'news' ? t('Tin tức', 'News') : p.category === 'story' ? t('Câu chuyện khách hàng', 'Customer story') : t('Kiến thức', 'Resources')}</span><h3 data-noi18n>${esc(h)}</h3><p data-noi18n>${esc(x)}</p>${p.readingTime ? `<div class="meta" data-noi18n>${Number(p.readingTime)} ${t('phút đọc', 'min read')}</div>` : ''}</div></a>`;
  };
  return head({lang, R, title: `${who}${role ? ' – ' + role : ''} | Innomation`, desc, url, alt: [['vi', vi], ['en', enUrl], ['x-default', vi]], jsonld, type: 'profile', force: {lang, alt: {vi: `../../tac-gia/${slug}/`, en: `../../author/${slug}/`}}}) + `
<main id="root">
<section class="lgh au-hero">${BOLT}<div class="wrap" data-noi18n>
<div class="crumbs"><a href="${R}">${t('Trang chủ', 'Home')}</a><span>/</span><a href="${R}blog/">Blog</a><span>/</span><b>${t('Tác giả', 'Author')}</b></div>
<div class="au-head">
${photo ? `<img class="au-ph" src="${esc(photo)}" alt="${esc(who)}">` : `<span class="au-ph" aria-hidden="true">${esc(initials(who))}</span>`}
<div><h1>${esc(who)}</h1>
<p class="au-role">${role ? esc(role) + ' · ' : ''}Innomation</p>
${bio ? `<p class="au-bio">${esc(bio)}</p>` : ''}</div>
${a.linkedin ? `<a class="au-in" href="${esc(a.linkedin)}" target="_blank" rel="noopener me">${ICON.in}LinkedIn</a>` : ''}
</div></div></section>
<div class="wrap au-cols" data-noi18n>
<aside>${side.map(([h, body]) => `<section><h2>${h}</h2>${body}</section>`).join('')}</aside>
<section><h2 class="au-h">${t('Bài viết của', 'Articles by')} ${esc(who)}</h2><div class="rel">${posts.map(card).join('')}</div>${posts.length > 9 ? `<button type="button" class="au-load">${t('Xem thêm bài viết', 'Load more articles')}</button>` : ''}</section>
</div>
${CTA.replaceAll('../../', R)}
</main>
<script>
const more=document.querySelector('.au-load');more&&more.addEventListener('click',()=>{[...document.querySelectorAll('.rel .art[hidden]')].slice(0,9).forEach(c=>c.hidden=false);if(!document.querySelector('.rel .art[hidden]'))more.remove()});
shell({active:'Tài nguyên',root:'${R}'});
${LANG_SWITCH}
</script>
</body></html>
`;
}

/* ---------- Bài viết ---------- */
function articlePage(p, lang, all) {
  const distinct = p.slugEn && p.slugEn !== p.slugVi && validSlug(p.slugEn);
  const langs = distinct ? [lang] : (p.titleEn && hasText(p.contentEn) ? ['vi', 'en'] : ['vi']);
  const slug = lang === 'en' && distinct ? p.slugEn : p.slugVi;
  const url = `${ORIGIN}/blog/${slug}/`;
  const T = l => (l === 'en' ? p.titleEn : p.titleVi) || p.titleVi || p.titleEn;
  const X = l => (l === 'en' ? p.excerptEn : p.excerptVi) || p.excerptVi || p.excerptEn || '';
  const C = l => (l === 'en' && hasText(p.contentEn)) ? p.contentEn : p.contentVi;
  const cover = l => img(l === 'en' ? p.coverEn : p.coverVi, 1600);
  const wrapL = (l, html, tag = 'div') => langs.length > 1 ? `<${tag} data-l="${l}">${html}</${tag}>` : html;
  const tocs = {}, bodies = {};
  for (const l of langs) { tocs[l] = []; bodies[l] = portable(C(l), tocs[l]); }
  const L0 = langs[0];
  const seoTitle = (lang === 'en' ? p.seoTitleEn : p.seoTitleVi) || T(L0);
  const desc = clip((lang === 'en' ? p.seoDescriptionEn : p.seoDescriptionVi) || X(L0), 160);
  const alt = distinct ? [['vi', `${ORIGIN}/blog/${p.slugVi}/`], ['en', `${ORIGIN}/blog/${p.slugEn}/`], ['x-default', `${ORIGIN}/blog/${p.slugVi}/`]] : null;
  const force = distinct ? {lang, alt: {vi: `../${p.slugVi}/`, en: `../${p.slugEn}/`}} : null;
  const jsonld = {'@context': 'https://schema.org', '@type': 'BlogPosting', headline: T(L0), description: desc, image: cover(L0) || undefined, datePublished: p.publishedAt || undefined, dateModified: p._updatedAt || undefined, inLanguage: lang, author: isPerson(p.author) ? {'@type': 'Person', name: p.author, url: `${ORIGIN}/${authorPath(p.author, lang)}`} : {'@type': 'Organization', name: p.author || 'Innomation'}, publisher: {'@type': 'Organization', name: 'Innomation Technology Corporation', url: ORIGIN}, mainEntityOfPage: url};
  const tocHtml = l => tocs[l].map(([id, t], i) => `<a href="#${id}"><i>${String(i + 1).padStart(2, '0')}</i><span>${esc(t)}</span></a>`).join('');
  const rel = all.filter(x => x._id !== p._id && x.category === p.category).concat(all.filter(x => x._id !== p._id && x.category !== p.category)).slice(0, 3);
  const relCard = x => {
    const xs = lang === 'en' && x.slugEn && validSlug(x.slugEn) ? x.slugEn : x.slugVi;
    const t = lang === 'en' ? (x.titleEn || x.titleVi) : (x.titleVi || x.titleEn), e = lang === 'en' ? (x.excerptEn || x.excerptVi) : (x.excerptVi || x.excerptEn);
    const im = img(lang === 'en' ? x.coverEn : x.coverVi, 720);
    return `<a class="art" href="../${xs}/"><div class="im">${im ? `<img src="${im}&h=405&fit=crop" alt="" loading="lazy">` : ''}</div><div><span class="badge${x.category === 'news' ? ' news' : ''}">${CAT[x.category] || 'Insight'}</span><h3 data-noi18n>${esc(t)}</h3><p data-noi18n>${esc(e)}</p></div></a>`;
  };
  const share = encodeURIComponent(url);
  return head({lang, title: `${seoTitle} | Innomation`, desc, url, alt, image: cover(L0), type: 'article', jsonld, force}) + `
<main id="root">
<section class="lgh">${BOLT}<div class="wrap"><div class="crumbs"><a href="../../">Trang chủ</a><span>/</span><a href="../">Blog</a><span>/</span><b>Bài viết</b></div>
<span class="badge${p.category === 'news' ? ' news' : ''}">${CAT[p.category] || 'Insight'}</span>
<h1 data-noi18n>${langs.map(l => wrapL(l, esc(T(l)), 'span')).join('')}</h1>
${X(L0) ? `<p class="lede" data-noi18n>${langs.map(l => wrapL(l, esc(X(l)), 'span')).join('')}</p>` : ''}
<div class="meta">${p.publishedAt ? `<div>Ngày đăng<b>${vnDate(p.publishedAt)}</b></div>` : ''}${p.readingTime ? `<div>Thời gian đọc<b>${Number(p.readingTime)} phút</b></div>` : ''}<div>Tác giả<b data-noi18n>${isPerson(p.author) ? langs.map(l => wrapL(l, `<a class="au-by" href="../../${authorPath(p.author, l)}">${esc(p.author)}</a>`, 'span')).join('') : esc(p.author || 'Innomation Team')}</b></div></div>
</div></section>
<div class="wrap lgb">
<aside class="toc">${langs.map(l => wrapL(l, tocs[l].length ? `<div class="box"><span class="mono">Nội dung bài viết</span><nav data-noi18n>${tocHtml(l)}</nav></div><details><summary>Nội dung bài viết</summary><nav data-noi18n>${tocHtml(l)}</nav></details>` : '')).join('')}<a class="back" href="../">Tất cả bài viết <span>→</span></a></aside>
<article class="post">
${langs.map(l => wrapL(l, `${cover(l) ? `<div class="cover"><img src="${cover(l)}" alt="${esc(T(l))}"></div>` : ''}<div data-noi18n>${bodies[l]}</div>`)).join('')}
<div class="share"><span>Chia sẻ bài viết</span><a href="https://www.facebook.com/sharer/sharer.php?u=${share}" target="_blank" rel="noopener" aria-label="Facebook">${ICON.fb}</a><a href="https://www.linkedin.com/sharing/share-offsite/?url=${share}" target="_blank" rel="noopener" aria-label="LinkedIn">${ICON.in}</a><a href="${url}" data-copy aria-label="Sao chép liên kết">${ICON.link}</a></div>
</article></div>
${rel.length ? `<section class="sec" style="padding-bottom:0"><div class="wrap"><div class="sh"><div><div class="eyebrow">Đọc tiếp</div><h2>Bài viết <em>liên quan</em></h2></div><a class="link" href="../">Tất cả bài viết →</a></div><div class="rel">${rel.map(relCard).join('')}</div></div></section>` : ''}
${CTA}
</main>
<script>
${TOC_JS}
document.querySelectorAll('[data-copy]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();navigator.clipboard&&navigator.clipboard.writeText(a.href).then(()=>{a.style.color='#127a45'})}));
shell({active:'Tài nguyên',root:'../../'});
${LANG_SWITCH}
</script>
</body></html>
`;
}

/* ---------- Tin tuyển dụng ---------- */
const DEPT = {Business: 'Kinh doanh', Sales: 'Kinh doanh', Engineering: 'Kỹ thuật', Technology: 'Công nghệ', Marketing: 'Marketing', Operations: 'Vận hành', 'Customer Success': 'Customer Success', HR: 'Nhân sự'};
const TYPE = {'Full-time': 'Toàn thời gian', 'Part-time': 'Bán thời gian', Internship: 'Thực tập', Contract: 'Hợp đồng'};
const HEAR = ['LinkedIn', 'Website', 'Fanpage Innomation', 'Job Fair', 'Bản tin email hàng tháng', 'Bạn bè giới thiệu', 'Người quen làm tại Innomation giới thiệu', 'Cộng đồng (Community)', 'Trang tuyển dụng (TopCV, ITviec, VietnamWorks…)', 'Khác'];
function jobPage(j) {
  const url = `${ORIGIN}/tuyen-dung/${j.slug}/`;
  const T = l => (l === 'en' ? j.titleEn : j.titleVi) || j.titleVi || j.titleEn;
  const both = !!(j.titleEn || hasText(j.requirementsEn) || j.summaryEn);
  const langs = both ? ['vi', 'en'] : ['vi'];
  const wrapL = (l, html, tag = 'div') => langs.length > 1 ? `<${tag} data-l="${l}">${html}</${tag}>` : html;
  const S = l => (l === 'en' ? j.summaryEn : j.summaryVi) || j.summaryVi || '';
  const P = (l, k) => (l === 'en' && hasText(j[k + 'En'])) ? j[k + 'En'] : j[k + 'Vi'];
  const SEC = {vi: ['Về vị trí', 'Trách nhiệm', 'Yêu cầu', 'Quyền lợi'], en: ['About the role', 'Responsibilities', 'Requirements', 'Benefits']};
  const body = l => [
    S(l) ? `<div class="sec-h">${SEC[l][0]}</div><p>${esc(S(l)).replace(/\n+/g, '</p><p>')}</p>` : '',
    hasText(P(l, 'responsibilities')) ? `<div class="sec-h">${SEC[l][1]}</div>${portable(P(l, 'responsibilities'))}` : '',
    hasText(P(l, 'requirements')) ? `<div class="sec-h">${SEC[l][2]}</div>${portable(P(l, 'requirements'))}` : '',
    hasText(P(l, 'benefits')) ? `<div class="sec-h">${SEC[l][3]}</div>${portable(P(l, 'benefits'))}` : '',
  ].join('');
  const dept = DEPT[j.department] || j.department || '', type = TYPE[j.employmentType] || j.employmentType || 'Toàn thời gian';
  const desc = clip(S('vi') || `Innomation tuyển dụng vị trí ${T('vi')}.`, 160);
  const jsonld = {'@context': 'https://schema.org', '@type': 'JobPosting', title: T('vi'), description: desc, datePosted: iso(j.publishedAt) || undefined, employmentType: ({'Full-time': 'FULL_TIME', 'Part-time': 'PART_TIME', Internship: 'INTERN', Contract: 'CONTRACTOR'})[j.employmentType] || undefined, hiringOrganization: {'@type': 'Organization', name: 'Innomation Technology Corporation', sameAs: ORIGIN}, jobLocation: {'@type': 'Place', address: {'@type': 'PostalAddress', addressLocality: 'TP. Hồ Chí Minh', addressCountry: 'VN'}}};
  return head({lang: 'vi', title: `${T('vi')} – Tuyển dụng | Innomation`, desc, url, jsonld}) + `
<main id="root">
<section class="lgh">${BOLT}<div class="wrap"><div class="crumbs"><a href="../../">Trang chủ</a><span>/</span><a href="../">Tuyển dụng</a><span>/</span><b>Vị trí</b></div>
<span class="badge">Đang tuyển</span>
<h1 data-noi18n>${langs.map(l => wrapL(l, esc(T(l)), 'span')).join('')}</h1>
<div class="meta">${dept ? `<div>Phòng ban<b>${esc(dept)}</b></div>` : ''}<div>Hình thức<b>${esc(type)}</b></div><div>Địa điểm<b data-noi18n>${esc(j.location || 'TP. Hồ Chí Minh')}</b></div>${j.publishedAt ? `<div>Ngày đăng<b>${vnDate(j.publishedAt)}</b></div>` : ''}</div>
</div></section>
<div class="wrap lgb job">
<article class="post">${langs.map(l => wrapL(l, `<div data-noi18n>${body(l)}</div>`)).join('')}</article>
<aside class="apply" id="ung-tuyen">
<form id="applyForm" action="https://formsubmit.co/${APPLY_TO}" method="POST" enctype="multipart/form-data" novalidate>
<h2>Ứng tuyển vị trí này</h2><p>Gửi CV và thông tin liên hệ. Bộ phận tuyển dụng sẽ liên hệ qua email nếu hồ sơ phù hợp.</p>
<input type="hidden" name="_subject" value="Ứng tuyển: ${esc(T('vi'))}"><input type="hidden" name="_template" value="table"><input type="hidden" name="_captcha" value="false"><input type="hidden" name="_cc" value="${APPLY_CC}"><input type="hidden" name="_next" value="${url}?applied=1"><input type="text" name="_honey" style="display:none" tabindex="-1" autocomplete="off"><input type="hidden" name="position" value="${esc(T('vi'))}">
<label>Họ và tên<input type="text" name="fullName" autocomplete="name" required><span class="err" data-e="fullName"></span></label>
<label>Email<input type="email" name="email" autocomplete="email" required><span class="err" data-e="email"></span></label>
<label>Số điện thoại<input type="tel" name="phone" autocomplete="tel" required><span class="err" data-e="phone"></span></label>
<label>LinkedIn / Portfolio <small>(không bắt buộc)</small><input type="url" name="portfolio" placeholder="https://"></label>
<label>Bạn biết đến vị trí này qua<select name="hearAbout" required><option value="">Chọn một kênh</option>${HEAR.map(h => `<option>${esc(h)}</option>`).join('')}</select><span class="err" data-e="hearAbout"></span></label>
<div><label class="file" id="cvBox"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M12 18v-6M9 15l3-3 3 3"/></svg><span id="cvName"><b>Chọn file CV</b> · PDF, tối đa 5MB</span><input type="file" name="cv" accept=".pdf,application/pdf" required></label><span class="err" data-e="cv"></span></div>
<label class="ok"><input type="checkbox" name="consent" value="Đồng ý"><span>Tôi đồng ý để Innomation xử lý thông tin ứng tuyển theo <a href="../../chinh-sach-bao-mat/">Chính sách bảo mật</a>.</span></label><span class="err" data-e="consent"></span>
<button class="btn" type="submit">Gửi hồ sơ ứng tuyển →</button>
</form>
<a class="link" href="../#vi-tri" style="display:block;text-align:center;margin-top:16px;font-size:14px">Xem tất cả vị trí đang tuyển →</a>
</aside></div>
</main>
<script>
(function(){const f=document.getElementById('applyForm');if(!f)return;
 if(new URLSearchParams(location.search).get('applied')==='1'){f.outerHTML='<div class="done" role="status"><span>✓</span><h2>Đã nhận hồ sơ của bạn</h2><p>Cảm ơn bạn đã ứng tuyển. Bộ phận tuyển dụng sẽ xem hồ sơ và liên hệ qua email bạn cung cấp.</p></div>';document.getElementById('ung-tuyen').scrollIntoView({block:'center'});return}
 const cv=f.elements.cv,box=document.getElementById('cvBox'),nm=document.getElementById('cvName');
 cv.addEventListener('change',()=>{const x=cv.files[0];if(x){nm.textContent=x.name;box.classList.add('has')}});
 f.addEventListener('submit',e=>{let bad=null;const set=(k,m)=>{const el=f.querySelector('[data-e="'+k+'"]');if(el)el.textContent=m;const i=f.elements[k];if(i&&i.setAttribute)i.setAttribute('aria-invalid',m?'true':'false');if(m&&!bad)bad=i};
  const v=k=>(f.elements[k].value||'').trim();
  set('fullName',v('fullName')?'':'Vui lòng nhập họ tên.');
  set('email',/^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(v('email'))?'':'Email chưa hợp lệ.');
  set('phone',/^[0-9 +().-]{8,}$/.test(v('phone'))?'':'Số điện thoại chưa hợp lệ.');
  set('hearAbout',v('hearAbout')?'':'Vui lòng chọn một kênh.');
  const x=cv.files[0];set('cv',!x?'Vui lòng đính kèm CV.':(x.type!=='application/pdf'&&!/\\.pdf$/i.test(x.name))?'Chỉ nhận file PDF.':x.size>5*1024*1024?'File vượt quá 5MB.':'');
  set('consent',f.elements.consent.checked?'':'Vui lòng đồng ý để chúng tôi xử lý hồ sơ.');
  if(bad){e.preventDefault();bad.focus&&bad.focus();return}
  const b=f.querySelector('button[type=submit]');b.disabled=true;b.textContent='Đang gửi…'});
})();
shell({active:'Công ty',root:'../../'});
</script>
</body></html>
`;
}

/* ---------- sitemap.xml, llms.txt ---------- */
function staticPages() {
  const out = [];
  const walk = d => {
    for (const e of fs.readdirSync(path.join(SITE, d), {withFileTypes: true})) {
      if (!e.isDirectory() || e.name.startsWith('.') || ['g5', 'img', 'tools', 'node_modules', 'infra'].includes(e.name)) continue;
      const rel = d ? `${d}/${e.name}` : e.name;
      if (fs.existsSync(path.join(SITE, rel, 'index.html'))) out.push(rel + '/');
      if (!['blog', 'tuyen-dung'].includes(rel)) walk(rel);
    }
  };
  walk('');
  return ['', ...out.sort()];
}
function sitemap(posts, jobs, authors) {
  const u = (loc, lastmod, pr, alts) => `<url><loc>${loc}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}${alts ? alts.map(([l, h]) => `<xhtml:link rel="alternate" hreflang="${l}" href="${h}"/>`).join('') : ''}<priority>${pr}</priority></url>`;
  const rows = staticPages().map(p => u(`${ORIGIN}/${p}`, '', p === '' ? '1.0' : p.split('/').length > 2 ? '0.6' : '0.8'));
  for (const p of posts) {
    const vi = `${ORIGIN}/blog/${p.slugVi}/`, en = p.slugEn && p.slugEn !== p.slugVi && validSlug(p.slugEn) ? `${ORIGIN}/blog/${p.slugEn}/` : null;
    const alts = en ? [['vi', vi], ['en', en], ['x-default', vi]] : null, d = iso(p._updatedAt || p.publishedAt);
    rows.push(u(vi, d, '0.6', alts));
    if (en) rows.push(u(en, d, '0.6', alts));
  }
  for (const n of authors) {
    const vi = `${ORIGIN}/${authorPath(n, 'vi')}`, en = `${ORIGIN}/${authorPath(n, 'en')}`, alts = [['vi', vi], ['en', en], ['x-default', vi]];
    rows.push(u(vi, '', '0.5', alts), u(en, '', '0.5', alts));
  }
  for (const j of jobs) rows.push(u(`${ORIGIN}/tuyen-dung/${j.slug}/`, iso(j.publishedAt), '0.5'));
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${rows.join('\n')}\n</urlset>\n`;
}
function llms(posts, jobs) {
  return [
    '# Innomation', '',
    '> Innomation Technology Corporation (Công ty Cổ phần Công nghệ Innomation) – "The trusted partner in Automation Solution". AgentFlow là nền tảng AI vận hành doanh nghiệp: 17 ứng dụng chia thành 5 phân hệ, triển khai Cloud, On-premise hoặc Hybrid, dữ liệu lưu tại Việt Nam. Liên hệ: 028 7309 9009 · sales@innomation.vn · 36 Mạc Đĩnh Chi, Phường Tân Định, TP. Hồ Chí Minh.', '',
    '## Sản phẩm (AgentFlow)', '',
    `- [AgentCRM](${ORIGIN}/khach-hang/): Khách hàng (CRM), Bán hàng, Service Desk`,
    `- [AgentSupply](${ORIGIN}/cung-ung/): Mua hàng, Kho hàng, Vận chuyển, Sản xuất`,
    `- [AgentFin](${ORIGIN}/tai-chinh/): Kế toán, Ngân sách, Tài sản, Hợp đồng`,
    `- [AgentWork](${ORIGIN}/van-hanh/): Nhân sự, Dự án, Văn phòng số`,
    `- [AgentHub](${ORIGIN}/tri-thuc/): Tri thức, Báo cáo, Cổng thông tin`,
    `- [Giải pháp theo ngành và bài toán](${ORIGIN}/giai-phap/)`, '',
    '## Công ty', '',
    `- [Về Innomation](${ORIGIN}/ve-innomation/): tầm nhìn, hành trình, cam kết dữ liệu`,
    `- [Khách hàng](${ORIGIN}/cau-chuyen-khach-hang/): câu chuyện doanh nghiệp dùng AgentFlow`,
    `- [Tuyển dụng](${ORIGIN}/tuyen-dung/)${jobs.length ? ': ' + jobs.map(j => j.titleVi || j.titleEn).join(', ') : ''}`,
    `- [Đặt lịch Demo / Tư vấn](${ORIGIN}/demo/)`,
    `- [Chính sách bảo mật](${ORIGIN}/chinh-sach-bao-mat/) · [Điều khoản sử dụng](${ORIGIN}/dieu-khoan-su-dung/)`, '',
    '## Blog & Insight', '',
    `- [Tất cả bài viết](${ORIGIN}/blog/)`,
    ...posts.slice(0, 20).map(p => `- [${p.titleVi || p.titleEn}](${ORIGIN}/blog/${p.slugVi}/)${p.excerptVi ? ': ' + clip(p.excerptVi, 220) : ''}`), '',
  ].join('\n');
}

/* ---------- Ghi file ---------- */
let wrote = 0;
function put(rel, content) {
  const f = path.join(SITE, rel);
  if (fs.existsSync(f) && fs.readFileSync(f, 'utf8') === content) return;
  fs.mkdirSync(path.dirname(f), {recursive: true});
  fs.writeFileSync(f + '.tmp', content);
  fs.renameSync(f + '.tmp', f);
  wrote++;
}

const [posts0, jobs0] = await Promise.all([
  query(`*[_type=="insight" && !(_id in path("drafts.**")) && defined(coalesce(slugVi.current,slug.current))]|order(coalesce(publishedAt,_createdAt) desc){_id,_updatedAt,titleVi,titleEn,excerptVi,excerptEn,seoTitleVi,seoTitleEn,seoDescriptionVi,seoDescriptionEn,author,category,readingTime,publishedAt,"slugVi":coalesce(slugVi.current,slug.current),"slugEn":slugEn.current,"coverVi":coalesce(coverImageVi,coverImage,coverImageEn),"coverEn":coalesce(coverImageEn,coverImage,coverImageVi),contentVi,contentEn}`),
  query(`*[_type=="careerJob" && !(_id in path("drafts.**")) && active!=false && defined(slug.current)]|order(publishedAt desc,_createdAt desc){_id,titleVi,titleEn,summaryVi,summaryEn,department,employmentType,location,publishedAt,"slug":slug.current,responsibilitiesVi,responsibilitiesEn,requirementsVi,requirementsEn,benefitsVi,benefitsEn}`),
]);
const posts = posts0.filter(p => validSlug(p.slugVi) && (p.titleVi || p.titleEn));
const jobs = jobs0.filter(j => validSlug(j.slug) && (j.titleVi || j.titleEn));
if (!posts.length) throw new Error('Không có bài viết nào từ Sanity, dừng để không xóa nhầm trang');

const pages = [];
for (const p of posts) {
  pages.push(`blog/${p.slugVi}`);
  put(`blog/${p.slugVi}/index.html`, articlePage(p, 'vi', posts));
  if (p.slugEn && p.slugEn !== p.slugVi && validSlug(p.slugEn)) {
    pages.push(`blog/${p.slugEn}`);
    put(`blog/${p.slugEn}/index.html`, articlePage(p, 'en', posts));
  }
}
const authors = [...new Map(posts.filter(p => isPerson(p.author)).map(p => [slugify(p.author), p.author])).values()];
for (const n of authors) for (const l of ['vi', 'en']) {
  const rel = authorPath(n, l).slice(0, -1);
  pages.push(rel);
  put(`${rel}/index.html`, authorPage(n, l, posts.filter(p => isPerson(p.author) && slugify(p.author) === slugify(n))));
}
for (const j of jobs) { pages.push(`tuyen-dung/${j.slug}`); put(`tuyen-dung/${j.slug}/index.html`, jobPage(j)); }

const list = posts.map(p => ({category: p.category, titleVi: p.titleVi, titleEn: p.titleEn, excerptVi: p.excerptVi, excerptEn: p.excerptEn, img: img(p.coverVi), imgEn: img(p.coverEn), publishedAt: p.publishedAt, slug: p.slugVi, slugEn: p.slugEn && p.slugEn !== p.slugVi && validSlug(p.slugEn) ? p.slugEn : null}));
put('g5/insight.json', JSON.stringify(list, null, 1) + '\n');
put('g5/blogs.json', JSON.stringify(list.slice(0, 3), null, 1) + '\n');
put('g5/jobs.json', JSON.stringify(jobs.map(j => ({slug: j.slug, titleVi: j.titleVi, titleEn: j.titleEn, dept: DEPT[j.department] || j.department || '', type: TYPE[j.employmentType] || j.employmentType || 'Toàn thời gian', location: j.location || 'TP. Hồ Chí Minh', summaryVi: clip(j.summaryVi, 170), summaryEn: clip(j.summaryEn || j.summaryVi, 170)})), null, 1) + '\n');
put('sitemap.xml', sitemap(posts, jobs, authors));
put('llms.txt', llms(posts, jobs));

/* Gỡ trang của bài / tin không còn trên Sanity */
const MAN = path.join(SITE, '.content-manifest.json');
const old = fs.existsSync(MAN) ? JSON.parse(fs.readFileSync(MAN, 'utf8')) : [];
let removed = 0;
for (const d of old) if (!pages.includes(d) && /^(blog|tuyen-dung|blog\/tac-gia|blog\/author)\/[a-z0-9-]+$/i.test(d)) { fs.rmSync(path.join(SITE, d), {recursive: true, force: true}); removed++; }
put('.content-manifest.json', JSON.stringify(pages.sort(), null, 1) + '\n');
console.log(`${new Date().toISOString()} build-content: ${posts.length} bài, ${jobs.length} tin tuyển dụng, ${wrote} file cập nhật, ${removed} trang gỡ`);
