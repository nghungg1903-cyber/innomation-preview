/* Hệ Tri thức – section "Bài toán", chuyển trạng thái theo cuộn (không có nút chuyển).
   ASK  (A) Một câu hỏi, ba câu trả lời
   NUM  (B) Một con số, ba phiên bản
   LEAVE(C) Người cũ nghỉ việc, kinh nghiệm đi đâu
   FIND (D) Đi tìm một tài liệu nội bộ
   X.init(shot): shot = số bước đã xong (9 = xong hết), null = theo cuộn */
(function(){
const css=`
.tq-run{margin-top:34px;position:relative}
.tq-top{display:flex;justify-content:space-between;align-items:center;gap:16px;margin-bottom:16px}
.tq-cap{font:600 11px 'IBM Plex Mono',monospace;letter-spacing:.08em;color:#c0304a;text-transform:uppercase;transition:color .4s}
.tq-run.af .tq-cap{color:var(--brand)}
.tq-ct{display:flex;align-items:center;gap:10px;height:40px;padding:0 16px;border-radius:99px;background:#fff;border:1px solid var(--line);font-size:13px;color:var(--muted);white-space:nowrap}
.tq-ct b{font:700 13px 'IBM Plex Mono',monospace;color:#c0304a;transition:color .4s}
.tq-ct .bar{width:84px;height:6px;border-radius:99px;background:#eef1f7;overflow:hidden}
.tq-ct .bar i{display:block;height:100%;width:0;border-radius:99px;background:linear-gradient(90deg,#10CBFF,#001AAD);transition:width .45s cubic-bezier(.5,0,.3,1)}
.tq-run.af .tq-ct b{color:var(--brand)}
.tq-card{position:relative;border-radius:24px;background:#fff;border:1px solid var(--line);box-shadow:0 30px 60px -40px rgba(0,26,173,.5)}
.tq-re{all:unset;display:block;width:max-content;margin:14px auto 0;padding:6px 14px;border-radius:99px;cursor:pointer;font:600 10.5px 'IBM Plex Mono',monospace;letter-spacing:.08em;color:var(--brand);text-transform:uppercase;opacity:0;pointer-events:none;transition:opacity .4s}
.tq-re:hover{background:#eef3ff}
.tq-run.af .tq-re{opacity:1;pointer-events:auto}
.pinm .tq-re{display:none}
.tq-run.pinm{margin-top:24px}.pinm .tq-top{margin-bottom:12px}
.tq-ft{display:flex;align-items:center;gap:12px;padding:13px 16px;border-radius:14px;background:#fff5f6;border:1px solid #f3d5da;font-size:14px;font-weight:600;color:#8c1f33;transition:all .4s}
.tq-ft svg{width:30px;height:30px;flex:none}
.tq-run.af .tq-ft{background:#eef3ff;border-color:#d6e0ff;color:var(--brand)}
.tq-mono{font:600 10px 'IBM Plex Mono',monospace;letter-spacing:.06em;text-transform:uppercase}
.tq-pill{display:inline-flex;align-items:center;height:22px;padding:0 9px;border-radius:99px;font:600 10px 'IBM Plex Mono',monospace;letter-spacing:.04em;white-space:nowrap;transition:all .35s}
.tq-pill.r{background:#ffe8ec;color:#c0304a}.tq-pill.g{background:#e7f8ef;color:#087b60}.tq-pill.b{background:#eef3ff;color:var(--brand)}.tq-pill.n{background:#eef1f7;color:#5e6c84}

/* ---- A · ASK ---- */
.ask .tq-card{display:grid;grid-template-columns:1.05fr .95fr;gap:0;overflow:hidden}
.ask-chat{padding:20px 24px;border-right:1px solid var(--line);display:flex;flex-direction:column;gap:9px;background:#fbfcff}
.ask-hd{display:flex;align-items:center;gap:10px;padding-bottom:10px;border-bottom:1px solid var(--line)}
.ask-hd i{width:34px;height:34px;border-radius:10px;background:#eef1f7;display:grid;place-items:center;font-style:normal;font-size:16px}
.ask-hd b{font-size:14.5px;color:var(--ink)}.ask-hd small{display:block;font-size:12px;color:var(--muted)}
.ask-m{display:grid;grid-template-columns:30px 1fr;gap:10px;align-items:start;transition:opacity .4s}
.ask-m .av{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-size:11px;font-weight:700;color:#fff}
.ask-m .bb{padding:9px 12px;border-radius:4px 14px 14px 14px;background:#fff;border:1px solid var(--line);font-size:13.5px;line-height:1.45;color:var(--ink)}
.ask-m .bb small{display:block;font-size:11px;color:var(--faint);margin-bottom:2px}
.ask-m .bb .tq-pill{margin-left:6px;vertical-align:1px}
.ask-m.q .bb{background:#eef3ff;border-color:#d6e0ff}
.ask-m .x{display:none}
.ask-m.off .bb{background:#fafbfe}.ask-m.off .t,.ask-m.off small,.ask-m.off .av{opacity:.5}.ask-m.off .t{text-decoration:line-through;text-decoration-color:rgba(192,48,74,.6)}
.ask-m.off .x{display:inline-flex}
.ask-ai{display:grid;grid-template-columns:30px 1fr;gap:10px;opacity:0;transform:translateY(10px);transition:all .5s cubic-bezier(.5,0,.3,1)}
.ask-ai .av{width:30px;height:30px;border-radius:9px;background:linear-gradient(135deg,#10CBFF,#001AAD);display:grid;place-items:center;color:#fff;font-size:14px}
.ask-ai .bb{padding:11px 13px;border-radius:4px 14px 14px 14px;background:#fff;border:1px solid #bfe9fb;box-shadow:0 16px 30px -22px rgba(0,26,173,.6);font-size:13.5px;line-height:1.5;color:var(--ink)}
.ask-ai .bb b{color:var(--brand)}
.ask-ai .src{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.ask-run.s4 .ask-ai{opacity:1;transform:none}
.ask-kb{padding:20px 24px;display:flex;flex-direction:column;gap:10px}
.ask-kb>small{color:var(--faint)}
.ask-v{display:grid;grid-template-columns:40px 1fr auto;gap:12px;align-items:center;padding:13px 14px;border-radius:14px;border:1px solid var(--line);background:#fff;transition:all .45s cubic-bezier(.5,0,.3,1);opacity:.35;filter:grayscale(1)}
.ask-v .ic{width:40px;height:40px;border-radius:10px;background:#eef1f7;display:grid;place-items:center;color:#8a94aa}
.ask-v .ic svg{width:20px;height:20px}
.ask-v b{display:block;font-size:13.5px;color:var(--ink)}.ask-v span{display:block;font-size:12px;color:var(--muted);margin-top:2px}
.ask-run.s1 .ask-v{opacity:1;filter:none}
.ask-run.s2 .ask-v.old{opacity:.5;background:#fafbfe}
.ask-run.s2 .ask-v.old b{text-decoration:line-through;text-decoration-color:rgba(192,48,74,.6)}
.ask-run.s3 .ask-v.cur{border-color:#10CBFF;box-shadow:0 0 0 4px rgba(16,203,255,.14),0 20px 36px -26px rgba(0,26,173,.6)}
.ask-run.s3 .ask-v.cur .ic{background:var(--brand);color:#fff}
.ask-v .tq-pill{display:none}
.ask-run.s1 .ask-v .f{display:inline-flex}
.ask-run.s2 .ask-v.old .f,.ask-run.s3 .ask-v.cur .f{display:none}
.ask-run.s2 .ask-v.old .e,.ask-run.s3 .ask-v.cur .e{display:inline-flex}
.ask-cl{padding:12px 14px;border-radius:12px;background:#f4fbff;border:1px dashed #bfe9fb;font-size:13px;line-height:1.5;color:#2b3246;opacity:0;transition:opacity .45s}
.ask-cl mark{background:#dff6ff;padding:0 3px;border-radius:3px}
.ask-run.s3 .ask-cl{opacity:1}
.ask .tq-ft{margin:0 24px 20px;grid-column:1/-1}

/* ---- B · NUM ---- */
.num .tq-card{padding:28px 30px;display:grid;gap:22px}
.num-g{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;position:relative}
.num-c{position:relative;padding:20px;border-radius:18px;border:1px solid var(--line);background:#fafbfe;display:flex;flex-direction:column;gap:6px;transition:all .5s cubic-bezier(.5,0,.3,1)}
.num-c .hd{display:flex;align-items:center;gap:10px}.num-c .hd svg{width:34px;height:34px}
.num-c .hd b{font-size:14px;color:var(--ink)}.num-c .hd small{display:block;font-size:11.5px;color:var(--muted)}
.num-c .v{position:relative;height:50px;margin-top:8px}
.num-c .v em{position:absolute;left:0;top:0;font-style:normal;font-size:40px;font-weight:800;letter-spacing:-.04em;line-height:1.2;transition:opacity .4s,transform .4s}
.num-c .v .o{color:#c0304a}.num-c .v .n{color:var(--brand);opacity:0;transform:translateY(10px)}
.num-c .why{font-size:13px;color:var(--muted);min-height:38px;line-height:1.45}
.num-c .adj{display:flex;align-items:center;gap:8px;padding:9px 11px;border-radius:12px;background:#fff;border:1px dashed var(--line);font-size:12.5px;color:#5e6c84;line-height:1.4;transition:all .4s}
.num-c .adj i{font-style:normal;font-weight:700;color:#c0304a;white-space:nowrap}
.num-c.dn{background:#fff;border-color:#d6e0ff}
.num-c.dn .v .o{opacity:0;transform:translateY(-10px)}.num-c.dn .v .n{opacity:1;transform:none}
.num-c.dn .adj{border-style:solid;border-color:#d6e0ff;background:#f4f7ff;color:var(--ink)}
.num-c.dn .adj i{color:var(--brand)}
.num-one{display:grid;grid-template-columns:auto 1fr auto;gap:22px;align-items:center;padding:18px 22px;border-radius:18px;background:#f4f6fb;border:1px dashed #d3dbee;color:#a3adc2;transition:all .5s}
.num-one .big{font-size:40px;font-weight:800;letter-spacing:-.04em;line-height:1}
.num-one small{display:block;font:600 10px 'IBM Plex Mono',monospace;letter-spacing:.08em;opacity:.75;margin-bottom:6px}
.num-one .path{display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:12.5px}
.num-one .path span{padding:5px 10px;border-radius:99px;background:rgba(255,255,255,.14);border:1px solid currentColor;opacity:.8}
.num-one .path i{font-style:normal;opacity:.6}
.num-one .tq-pill{background:#e6eaf2;color:#a3adc2}.num-run.af .num-one .tq-pill{background:#10CBFF;color:#00163D}
.num-run.af .num-one{background:linear-gradient(120deg,#001AAD,#2563EB);border:1px solid transparent;color:#fff;box-shadow:0 24px 40px -24px rgba(0,26,173,.7)}

/* ---- C · LEAVE ---- */
.lv .tq-card{display:grid;grid-template-columns:250px 1fr 1fr;gap:0;overflow:hidden}
.lv-p{padding:24px;border-right:1px solid var(--line);display:flex;flex-direction:column;gap:10px;background:linear-gradient(170deg,#fff5f6,#fff);transition:background .5s}
.lv-run.af .lv-p{background:linear-gradient(170deg,#eef3ff,#fff)}
.lv-p .av{width:58px;height:58px;border-radius:18px;background:#fff;border:1px solid var(--line);display:grid;place-items:center;font-size:20px;font-weight:800;color:var(--brand);box-shadow:0 10px 24px -16px rgba(0,26,173,.6)}
.lv-p small{color:var(--faint)}.lv-p h3{font-size:19px;letter-spacing:-.02em;color:var(--ink)}
.lv-p p{font-size:13px;color:var(--muted);margin:0}
.lv-p .day{margin-top:auto;padding:12px 14px;border-radius:14px;background:#fff;border:1px solid var(--line)}
.lv-p .day b{display:block;font-size:26px;letter-spacing:-.03em;color:var(--ink);line-height:1.1}
.lv-p .day span{font-size:12px;color:var(--muted)}
.lv-col{padding:22px 22px;display:flex;flex-direction:column;gap:10px}
.lv-col+.lv-col{border-left:1px dashed var(--line);background:#fbfcff}
.lv-col>small{color:var(--faint);margin-bottom:2px}
.lv-i{display:grid;grid-template-columns:34px 1fr auto;gap:10px;align-items:center;padding:10px 12px;border-radius:12px;border:1px solid var(--line);background:#fff;transition:all .45s cubic-bezier(.5,0,.3,1)}
.lv-i .ic{width:34px;height:34px;border-radius:10px;background:#fff0f2;color:#c0304a;display:grid;place-items:center}
.lv-i .ic svg{width:18px;height:18px}
.lv-i b{display:block;font-size:13px;color:var(--ink);line-height:1.3}.lv-i span{display:block;font-size:11.5px;color:var(--muted);margin-top:1px}
.lv-i:nth-child(odd){transform:rotate(-1.2deg)}.lv-i:nth-child(even){transform:rotate(1deg) translateX(6px)}
.lv-i.mv{transform:none;opacity:.35;background:#fafbfe}
.lv-i.mv .tq-pill{background:#eef1f7;color:#8a94aa}
.lv-s{display:grid;grid-template-columns:34px 1fr auto;gap:10px;align-items:center;padding:10px 12px;border-radius:12px;border:1px dashed #d3dbee;min-height:58px;transition:all .45s cubic-bezier(.5,0,.3,1)}
.lv-s .ic{width:34px;height:34px;border-radius:10px;background:#eef1f7;color:#b6bfd3;display:grid;place-items:center;transition:all .4s}
.lv-s .ic svg{width:18px;height:18px}
.lv-s .tx{opacity:0;transform:translateX(-8px);transition:all .45s}
.lv-s b{display:block;font-size:13px;color:var(--ink);line-height:1.3}.lv-s span{display:block;font-size:11.5px;color:var(--muted);margin-top:1px}
.lv-s .tq-pill{opacity:0;transition:opacity .4s}
.lv-s.in{border-style:solid;border-color:#d6e0ff;background:#fff;box-shadow:0 14px 26px -22px rgba(0,26,173,.6)}
.lv-s.in .ic{background:var(--brand);color:#fff}.lv-s.in .tx{opacity:1;transform:none}.lv-s.in .tq-pill{opacity:1}
.lv-s.now{border-color:#10CBFF;box-shadow:0 0 0 4px rgba(16,203,255,.14)}
.lv .tq-ft{margin:0 22px 22px;grid-column:1/-1}

/* ---- D · FIND ---- */
.fd .tq-card{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);overflow:hidden}.fd-l,.fd-r,.fd-i>div,.fd-f>div,.fd-a>div{min-width:0}
.fd-l{padding:22px 24px;border-right:1px solid var(--line);background:#fbfcff;display:flex;flex-direction:column;gap:10px}
.fd-who{display:flex;align-items:center;gap:12px;padding-bottom:12px;border-bottom:1px solid var(--line)}
.fd-who .av{width:36px;height:36px;border-radius:50%;background:#0e9f8a;color:#fff;display:grid;place-items:center;font-size:12px;font-weight:700;flex:none}
.fd-who b{display:block;font-size:14px;color:var(--ink)}.fd-who small{display:block;font-size:12px;color:var(--muted)}
.fd-clk{margin-left:auto;display:flex;flex-direction:column;align-items:flex-end;gap:2px;flex:none}
.fd-clk em{font-style:normal;font:700 15px 'IBM Plex Mono',monospace;color:#c0304a;transition:color .4s}
.fd-clk span{font:600 9.5px 'IBM Plex Mono',monospace;letter-spacing:.06em;color:var(--faint);text-transform:uppercase}
.fd-need{padding:10px 12px;border-radius:12px;background:#eef3ff;border:1px solid #d6e0ff;font-size:13.5px;color:var(--ink);line-height:1.45}
.fd-need small{display:block;color:var(--brand);margin-bottom:2px}
.fd-tr{display:flex;flex-direction:column;gap:8px;position:relative}
.fd-i{display:grid;grid-template-columns:40px 34px 1fr auto;gap:10px;align-items:center;padding:9px 12px;border-radius:12px;border:1px dashed #d3dbee;background:#fff;opacity:.3;transition:all .45s cubic-bezier(.5,0,.3,1)}
.fd-i .tm{font:600 11px 'IBM Plex Mono',monospace;color:var(--faint)}
.fd-i .ic{width:34px;height:34px;border-radius:10px;background:#eef1f7;color:#8a94aa;display:grid;place-items:center;transition:all .4s}
.fd-i .ic svg{width:18px;height:18px}
.fd-i b{display:block;font-size:13px;color:var(--ink);line-height:1.3}.fd-i span.d{display:block;font-size:11.5px;color:var(--muted);margin-top:1px}
.fd-i .tq-pill{opacity:0;transition:opacity .4s}
.fd-i.on{opacity:1;border-style:solid;border-color:#f3d5da}
.fd-i.on .ic{background:#fff0f2;color:#c0304a}.fd-i.on .tq-pill{opacity:1}
.fd-i.now{box-shadow:0 0 0 4px rgba(192,48,74,.08)}
.fd-run.af .fd-i{opacity:.45;border-color:var(--line);box-shadow:none}
.fd-run.af .fd-i .ic{background:#eef1f7;color:#8a94aa}
.fd-run.af .fd-clk em{color:var(--faint);text-decoration:line-through}
.fd-r{padding:22px 24px;display:flex;flex-direction:column;gap:12px}
.fd-r>small{color:var(--faint)}
.fd-emp{flex:1;min-height:200px;border-radius:16px;border:1.5px dashed #d3dbee;display:grid;place-items:center;text-align:center;color:#a3adc2;font-size:13px;padding:20px}
.fd-emp svg{width:30px;height:30px;margin:0 auto 8px;display:block}
.fd-run.q1 .fd-emp{display:none}
.fd-u,.fd-nl,.fd-a,.fd-f{display:none}
.fd-run.q1 .fd-u,.fd-run.q1 .fd-nl{display:flex;animation:fdIn .45s cubic-bezier(.5,0,.3,1)}
.fd-run.af .fd-a{display:grid;animation:fdIn .5s cubic-bezier(.5,0,.3,1)}
.fd-run.af .fd-f{display:grid;animation:fdIn .5s .12s both cubic-bezier(.5,0,.3,1)}
@keyframes fdIn{from{opacity:0;transform:translateY(10px)}}
.fd-u{justify-content:flex-end}
.fd-u .bb{max-width:88%;padding:10px 13px;border-radius:14px 4px 14px 14px;background:var(--brand);color:#fff;font-size:13.5px;line-height:1.45}
.fd-u .bb small{display:block;font-size:11px;color:#bcd0ff;margin-bottom:2px}
.fd-nl{flex-wrap:wrap;align-items:center;gap:6px;font-size:12px;color:var(--muted)}
.fd-nl>span:first-child{font:600 10px 'IBM Plex Mono',monospace;letter-spacing:.06em;text-transform:uppercase;color:var(--faint);margin-right:2px}
.fd-a{grid-template-columns:30px 1fr;gap:10px;padding:12px 14px;border-radius:4px 14px 14px 14px;background:#fff;border:1px solid #bfe9fb;box-shadow:0 16px 30px -22px rgba(0,26,173,.6);font-size:13.5px;line-height:1.5;color:var(--ink)}
.fd-a .av{width:30px;height:30px;border-radius:9px;background:linear-gradient(135deg,#10CBFF,#001AAD);display:grid;place-items:center;color:#fff;font-size:14px}
.fd-a b{color:var(--brand)}.fd-a>div>div,.fd-u .bb{text-wrap:pretty}
.fd-a a{color:var(--brand);font-weight:700;text-decoration:underline;text-decoration-color:#10CBFF;text-underline-offset:3px}
.fd-a .src{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.fd-f{grid-template-columns:42px 1fr auto;gap:12px;align-items:center;margin-left:40px;padding:11px 12px;border-radius:14px;border:1px solid #d6e0ff;background:#f7f9ff}
.fd-f .ic{width:42px;height:42px;border-radius:11px;background:#2563EB;color:#fff;display:grid;place-items:center;font:700 9.5px 'IBM Plex Mono',monospace;letter-spacing:.04em}
.fd-f b{display:block;font-size:13px;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.fd-f span{display:block;font-size:11.5px;color:var(--muted)}
.fd-f a{display:inline-flex;align-items:center;gap:6px;height:34px;padding:0 14px;border-radius:99px;background:var(--brand);color:#fff;font-size:12.5px;font-weight:700;text-decoration:none;white-space:nowrap}
.fd-f a:hover{background:#2563EB}
.fd .tq-ft{margin:0 24px 20px;grid-column:1/-1}

@media(max-width:1080px){.fd .tq-card{grid-template-columns:minmax(0,1fr)}.fd-l{border-right:0;border-bottom:1px solid var(--line)}.fd-emp{min-height:120px}.fd-f{margin-left:0}
 .tq-top{flex-direction:column;align-items:flex-start}
 .ask .tq-card{grid-template-columns:1fr}.ask-chat{border-right:0;border-bottom:1px solid var(--line)}
 .num-g{grid-template-columns:1fr}.num-one{grid-template-columns:1fr;gap:10px}
 .lv .tq-card{grid-template-columns:1fr}.lv-p{border-right:0;border-bottom:1px solid var(--line)}.lv-col+.lv-col{border-left:0;border-top:1px dashed var(--line)}}
@media(max-width:720px){.ask-chat,.ask-kb{padding:18px}.ask .tq-ft{margin:0 18px 18px}.num .tq-card{padding:18px}.num-c .v em{font-size:34px}.num-one .big{font-size:34px}.lv .tq-ft{margin:0 18px 18px}.fd-l,.fd-r{padding:18px}.fd .tq-ft{margin:0 18px 18px}.fd-f{grid-template-columns:42px 1fr}.fd-f a{grid-column:1/-1;justify-content:center}.fd-i{grid-template-columns:34px 1fr}.fd-i .tm{display:none}.fd-i .tq-pill{grid-column:2;justify-self:start}.fd-clk span{display:none}}
`;
const st=document.createElement('style');st.textContent=css;document.head.append(st);
const SV=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const ICN={doc:'<path d="M6 3h9l4 4v14H6z"/><path d="M9 12h6M9 16h4"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',chat:'<path d="M4 5h16v11H9l-5 4z"/>',disk:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 15h.01M11 15h6"/>',book:'<path d="M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4z"/><path d="M20 4h-4a3 3 0 0 0-3 3"/>',head:'<circle cx="12" cy="8" r="4"/><path d="M4 20a8 8 0 0 1 16 0"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',phone:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>'};
const TOP=(cap,n,lb)=>`<div class="tq-top"><span class="tq-cap">${cap}</span><div class="tq-ct"><span class="bar"><i></i></span><b>0/${n}</b><span>${lb}</span></div></div>`;
/* Chạy tự động khi khung hiện ra trên màn hình, đi lần lượt N bước; có nút xem lại */
/* Ghim cả section (tiêu đề + khung) ở giữa màn hình; cuộn một đoạn ngắn để đi hết N bước.
   Màn hình nhỏ hoặc thấp: không ghim, tự chạy khi khung hiện ra. */
function CPIN(r,N,go,play){const sec=r.closest('section'),wrap=r.closest('.wrap'),card=r.querySelector('.vp-card,.tq-card'),sp=document.createElement('div'),RUN=N*95+160;sec.append(sp);let pinned=false;
 const lay=()=>{wrap.style.position='';wrap.style.top='';r.classList.add('pinm');const h=wrap.offsetHeight,v=innerHeight,hd=document.querySelector('.header'),nh=hd?Math.max(0,hd.getBoundingClientRect().bottom):73;pinned=innerWidth>1080&&h+32<=v-nh;r.classList.toggle('pinm',pinned);if(pinned){wrap.style.position='sticky';wrap.style.top=(nh+(v-nh-h)/2)+'px'}sp.style.height=pinned?RUN+'px':'0'};
 const tick=()=>{if(!pinned)return;const T=parseFloat(wrap.style.top),pt=parseFloat(getComputedStyle(sec).paddingTop),p=Math.max(0,Math.min(1,(T-(sec.getBoundingClientRect().top+pt))/RUN));go(Math.min(N,Math.floor(p*(N+1.4))))};
 addEventListener('scroll',tick,{passive:true});addEventListener('resize',()=>{lay();tick()});lay();tick();
 const io=new IntersectionObserver(e=>{if(e[0].isIntersecting&&!pinned){io.disconnect();setTimeout(play,350)}},{rootMargin:'0px 0px -30% 0px',threshold:.2});io.observe(card)}
function SCRUB(r,N,set,shot,ms){const ctb=r.querySelector('.tq-ct b'),bar=r.querySelector('.tq-ct .bar i'),re=r.querySelector('.tq-re');let cur=-1,tm;
 const go=k=>{if(k===cur)return;cur=k;r.classList.toggle('af',k>=N);ctb.textContent=k+'/'+N;bar.style.width=k/N*100+'%';set(k)};
 if(shot!=null){go(Math.min(+shot,N));return}
 const play=()=>{let k=0;cur=-1;go(0);clearInterval(tm);tm=setInterval(()=>{go(++k);if(k>=N)clearInterval(tm)},ms||800)};
 re.onclick=play;go(0);CPIN(r,N,go,play)}

/* ===== A · ASK ===== */
window.ASK={
 html(c){this.c=c;return `<div class="tq-run ask-run" id="tq"><div class="tq ask">${TOP(c.capB,4,c.ctLb)}
 <div class="tq-card"><div class="ask-chat"><div class="ask-hd"><i>💬</i><div><b>${c.grp}</b><small>${c.grpS}</small></div></div>
  <div class="ask-m q"><span class="av" style="background:#e2557a">${c.q[0]}</span><div class="bb"><small>${c.q[1]}</small>${c.q[2]}</div></div>
  ${c.rep.map((m,i)=>`<div class="ask-m" data-i="${i}"><span class="av" style="background:${m[3]}">${m[0]}</span><div class="bb"><small>${m[1]}</small><span class="t">${m[2]}</span><span class="tq-pill r x">${m[4]}</span></div></div>`).join('')}
  <div class="ask-ai"><span class="av">✦</span><div class="bb"><small class="tq-mono" style="color:var(--brand)">AI Agent · trả lời</small><div>${c.ans}</div><div class="src"><span class="tq-pill b">${c.src}</span><span class="tq-pill g">${c.ver}</span></div></div></div></div>
 <div class="ask-kb"><small class="tq-mono">${c.kbLb}</small>${c.vers.map(v=>`<div class="ask-v ${v[3]?'cur':'old'}"><span class="ic">${SV(ICN.doc)}</span><div><b>${v[0]}</b><span>${v[1]}</span></div><div><span class="tq-pill n f">Tìm thấy</span><span class="tq-pill ${v[3]?'g':'r'} e">${v[2]}</span></div></div>`).join('')}
  <div class="ask-cl">${c.clause}</div></div>
 <div class="tq-ft">${IC('KMS')}<span>${c.ftB}</span></div></div><button class="tq-re" type="button">↻ Xem lại</button></div></div>`},
 init(shot){const r=document.getElementById('tq');if(!r||!r.classList.contains('ask-run'))return;const c=this.c,ms=[...r.querySelectorAll('.ask-m[data-i]')],ft=r.querySelector('.tq-ft span'),cap=r.querySelector('.tq-cap');
  SCRUB(r,4,k=>{for(let i=1;i<=4;i++)r.classList.toggle('s'+i,k>=i);ms.forEach(m=>m.classList.toggle('off',k>=2&&c.rep[+m.dataset.i][5]));ft.textContent=k>=4?c.ftA:c.ftB;cap.textContent=k>=4?c.capA:c.capB},shot,1000)}
};

/* ===== B · NUM ===== */
window.NUM={
 html(c){this.c=c;const N=c.src.length;return `<div class="tq-run num-run" id="tq"><div class="tq num">${TOP(c.capB,N,c.ctLb)}
 <div class="tq-card"><div class="num-g">${c.src.map(s=>`<div class="num-c"><div class="hd">${IC(s[0])}<div><b>${s[1]}</b><small>${s[2]}</small></div></div><div class="v"><em class="o">${s[3]}</em><em class="n">${c.one}</em></div><div class="why">${s[4]}</div><div class="adj"><i>${s[5]}</i><span>${s[6]}</span></div></div>`).join('')}</div>
 <div class="num-one"><div><small>${c.oneLb}</small><div class="big">${c.one}</div></div><div class="path">${c.path.map((p,i)=>(i?'<i>›</i>':'')+`<span>${p}</span>`).join('')}</div><span class="tq-pill">${c.oneTag}</span></div>
 <div class="tq-ft">${IC('BI')}<span>${c.ftB}</span></div></div><button class="tq-re" type="button">↻ Xem lại</button></div></div>`},
 init(shot){const r=document.getElementById('tq');if(!r||!r.classList.contains('num-run'))return;const c=this.c,N=c.src.length,cs=[...r.querySelectorAll('.num-c')],ft=r.querySelector('.tq-ft span'),cap=r.querySelector('.tq-cap');
  const big=r.querySelector('.num-one .big');SCRUB(r,N,k=>{cs.forEach((x,i)=>x.classList.toggle('dn',i<k));big.textContent=k>=N?c.one:'?';ft.textContent=k>=N?c.ftA:c.ftB;cap.textContent=k>=N?c.capA:c.capB},shot,1100)}
};

/* ===== C · LEAVE ===== */
window.LEAVE={
 html(c){this.c=c;const N=c.items.length;return `<div class="tq-run lv-run" id="tq"><div class="tq lv">${TOP(c.capB,N,c.ctLb)}
 <div class="tq-card"><div class="lv-p"><div class="av">${c.ini}</div><small class="tq-mono">${c.k}</small><h3>${c.role}</h3><p>${c.sub}</p><div class="day"><b>${c.day}</b><span>${c.dayLb}</span></div></div>
 <div class="lv-col"><small class="tq-mono">${c.colB}</small>${c.items.map(x=>`<div class="lv-i"><span class="ic">${SV(ICN[x[0]])}</span><div><b>${x[1]}</b><span>${x[2]}</span></div><span class="tq-pill r">${x[3]}</span></div>`).join('')}</div>
 <div class="lv-col"><small class="tq-mono">${c.colA}</small>${c.items.map(x=>`<div class="lv-s"><span class="ic">${SV(ICN.book)}</span><div class="tx"><b>${x[4]}</b><span>${x[5]}</span></div><span class="tq-pill ${x[7]||'g'}">${x[6]}</span></div>`).join('')}</div>
 <div class="tq-ft">${IC('KMS')}<span>${c.ftB}</span></div></div><button class="tq-re" type="button">↻ Xem lại</button></div></div>`},
 init(shot){const r=document.getElementById('tq');if(!r||!r.classList.contains('lv-run'))return;const c=this.c,N=c.items.length,is=[...r.querySelectorAll('.lv-i')],ss=[...r.querySelectorAll('.lv-s')],ft=r.querySelector('.tq-ft span'),cap=r.querySelector('.tq-cap');
  SCRUB(r,N,k=>{is.forEach((x,i)=>{x.classList.toggle('mv',i<k);x.querySelector('.tq-pill').textContent=i<k?'Đã chuyển':c.items[i][3]});ss.forEach((x,i)=>{x.classList.toggle('in',i<k);x.classList.toggle('now',i===k-1&&k<N)});ft.textContent=k>=N?c.ftA:c.ftB;cap.textContent=k>=N?c.capA:c.capB},shot,700)}
};
/* ===== D · FIND ===== */
window.FIND={
 html(c){this.c=c;const N=c.trail.length+2;return `<div class="tq-run fd-run" id="tq"><div class="tq fd">${TOP(c.capB,N,c.ctLb)}
 <div class="tq-card"><div class="fd-l"><div class="fd-who"><span class="av">${c.who[0]}</span><div><b>${c.who[1]}</b><small>${c.who[2]}</small></div><div class="fd-clk"><em>0 phút</em><span>Đã tìm</span></div></div>
  <div class="fd-need"><small class="tq-mono">Cần tìm</small>${c.need}</div>
  <div class="fd-tr">${c.trail.map(x=>`<div class="fd-i"><span class="tm">${x[4]}</span><span class="ic">${SV(ICN[x[0]])}</span><div><b>${x[1]}</b><span class="d">${x[2]}</span></div><span class="tq-pill r">${x[3]}</span></div>`).join('')}</div></div>
 <div class="fd-r"><small class="tq-mono">${c.kbLb}</small>
  <div class="fd-emp"><div>${SV(ICN.book)}${c.emp}</div></div>
  <div class="fd-u"><div class="bb"><small>${c.who[1]} · hỏi kho tri thức</small>${c.q}</div></div>
  <div class="fd-nl"><span>AI hiểu là</span>${c.nl.map(x=>`<span class="tq-pill n">${x}</span>`).join('')}</div>
  <div class="fd-a"><span class="av">✦</span><div><small class="tq-mono" style="color:var(--brand)">AI Agent · trả lời</small><div>${c.ans}</div><div class="src">${c.tags.map(t=>`<span class="tq-pill ${t[1]}">${t[0]}</span>`).join('')}</div></div></div>
  <div class="fd-f"><span class="ic">DOCX</span><div><b>${c.file[0]}</b><span>${c.file[1]}</span></div><a href="${c.file[3]||'#'}" onclick="return false">${c.file[2]} ↗</a></div></div>
 <div class="tq-ft">${IC('KMS')}<span>${c.ftB}</span></div></div><button class="tq-re" type="button">↻ Xem lại</button></div></div>`},
 init(shot){const r=document.getElementById('tq');if(!r||!r.classList.contains('fd-run'))return;const c=this.c,T=c.trail.length,N=T+2,is=[...r.querySelectorAll('.fd-i')],ck=r.querySelector('.fd-clk em'),ft=r.querySelector('.tq-ft span'),cap=r.querySelector('.tq-cap');
  SCRUB(r,N,k=>{is.forEach((x,i)=>{x.classList.toggle('on',i<k);x.classList.toggle('now',i===k-1&&k<=T)});ck.textContent=k?c.trail[Math.min(k,T)-1][5]:'0 phút';r.classList.toggle('q1',k>T);ft.textContent=k>=N?c.ftA:c.ftB;cap.textContent=k>=N?c.capA:c.capB},shot,900)}
};
})();
