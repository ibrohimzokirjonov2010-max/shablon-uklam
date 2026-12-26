/** Look of the "Alibi" design: the stylesheet of the Alibi Store site. The page is measured by its container, so previews work too; the liquid menu and the filter sheet lie over the window itself. */
export const ALIBI_CSS = `
@font-face{font-family:Jost;src:url(/alibi/jost-latin-wght-normal.woff2) format('woff2');font-weight:100 900;font-display:swap}
@font-face{font-family:Jost;src:url(/alibi/jost-latin-ext-wght-normal.woff2) format('woff2');font-weight:100 900;font-display:swap;unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+1E00-1E9F}
@font-face{font-family:Jost;src:url(/alibi/jost-cyrillic-wght-normal.woff2) format('woff2');font-weight:100 900;font-display:swap;unicode-range:U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116}
@font-face{font-family:'Golos Text';src:url(/beauty24/golos-latin.woff2) format('woff2');font-weight:400 600;font-display:swap}
@font-face{font-family:'Golos Text';src:url(/beauty24/golos-latin-ext.woff2) format('woff2');font-weight:400 600;font-display:swap;unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+1E00-1E9F}
@font-face{font-family:'Golos Text';src:url(/beauty24/golos-cyrillic.woff2) format('woff2');font-weight:400 600;font-display:swap;unicode-range:U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116}
.al-all{--deep:color-mix(in srgb,var(--floor) 93%,var(--ink));--line:color-mix(in srgb,var(--floor) 84%,var(--ink));--mid:#5c5c63;--white:#fff;--red:#c62a17;--ok:#0b7a4b;--d:Jost,'Century Gothic',sans-serif;--b:'Golos Text',system-ui,sans-serif;--r:14px;--pad:clamp(16px,3.4cqw,48px);--bar:0px}
.al-all *{box-sizing:border-box}
.al-all h1,.al-all h2,.al-all h3,.al-all p,.al-all ul,.al-all ol{margin:0;padding:0}
.al-all ul,.al-all ol{list-style:none}
.al-all a{color:inherit;text-decoration:none}
.al-all img{display:block;max-width:100%;height:auto}
.al-all button,.al-all input,.al-all select,.al-all textarea{font:inherit;color:inherit}
.al-all button{cursor:pointer;background:none;border:0;padding:0;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
.al-all button:disabled{cursor:default;opacity:.45}
.al-all :focus-visible{outline:2px solid var(--ink);outline-offset:3px}
.al-all h1,.al-all h2,.al-all .logo,.al-all .sizes,.al-all .price b,.al-all .found strong{font-family:var(--d)}
.al-all h1{font-size:clamp(34px,5cqw,64px);line-height:1;font-weight:700;letter-spacing:-.02em;text-wrap:balance}
.al-all h2{font-size:clamp(27px,3.4cqw,46px);line-height:1.06;font-weight:600;letter-spacing:-.015em;text-wrap:balance}
.al-all .wrap{width:100%;max-width:1440px;margin:0 auto;padding-inline:var(--pad)}
.al-all .muted{color:var(--mid);font-size:14px}
.al-all .lead{font-size:18px;color:var(--mid);max-width:44ch;margin-top:14px}
.al-all .err{color:var(--red);font-size:14px}
.al-all .okk{color:var(--ok);font-size:14px}
.al-all .row{display:flex;gap:10px;flex-wrap:wrap}
.al-all .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.al-all .link{text-decoration:underline;text-underline-offset:3px;font-size:14px;padding:6px 0}
.al-all .btn svg,.al-all .link svg,.al-all .seg svg,.al-all .chip svg,.al-all .footLinks svg{flex:none}
.al-all .link:has(svg),.al-all .footLinks :is(a,button),.al-all .seg button{display:inline-flex;align-items:center;justify-content:center;gap:7px}
.al-all .chip:has(svg){gap:7px}
.al-all .btn{gap:9px;display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:0 24px;border-radius:99px;background:var(--ink);color:#fff;font-weight:500;text-align:center;transition:transform .15s,background .2s}
.al-all .btn:active{transform:scale(.97)}
.al-all .btn.line{background:none;box-shadow:inset 0 0 0 1.5px var(--ink);color:var(--ink)}
.al-all .btn.ghost{background:none;box-shadow:inset 0 0 0 1.5px currentColor;color:inherit}
.al-all .btn.inv{background:#fff;color:var(--ink)}
.al-all .btn.wide{width:100%}
@media (hover:hover){.al-all .btn:not(.line,.ghost,.inv):hover{background:color-mix(in srgb,var(--ink) 84%,#fff)}
.al-all .link:hover{text-decoration-thickness:2px}
}
.al-all .top{position:sticky;top:0;z-index:30;display:flex;align-items:center;gap:36px;height:calc(60px + env(safe-area-inset-top));padding:env(safe-area-inset-top) var(--pad) 0;background:color-mix(in srgb,var(--floor) 82%,transparent);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px)}
.al-all .logo{font-weight:700;font-size:19px;letter-spacing:.045em;white-space:nowrap}
.al-all .deskNav{display:flex;gap:28px}
.al-all .deskNav a{padding:8px 0;border-bottom:2px solid transparent}
.al-all .deskNav a[data-on=true]{border-color:var(--ink)}
.al-all .topR{margin-left:auto;display:flex;align-items:center;gap:22px}
.al-all .deskCart{display:flex;gap:8px;align-items:center}
.al-all .tabs .ic b{background:var(--red);color:#fff;border-radius:9px;min-width:18px;height:18px;padding:0 5px;font:600 11px/18px var(--b);text-align:center}
.al-all .deskCart b{background:var(--red);color:#fff;border-radius:9px;min-width:18px;height:18px;padding:0 5px;font:600 11px/18px var(--b);text-align:center}
.al-all .tabs{display:none}
.al-all .hero{height:calc(420vh/var(--ui,1));margin-top:-60px;position:relative}
.al-all .stage{position:sticky;top:0;height:calc(100svh/var(--ui,1));overflow:hidden}
.al-all .hero h1{position:absolute;inset:0 var(--pad);padding-top:92px;text-align:center;font-size:min(9.7cqw,calc(21vh/var(--ui,1)));line-height:.9;letter-spacing:-.045em;transition:opacity .45s,transform .7s cubic-bezier(.2,.7,.2,1)}
.al-all .hero h1[data-on=false]{opacity:0;transform:translateY(-calc(7vh/var(--ui,1)))}
.al-all .heroGl{position:absolute;inset:0;pointer-events:none}
.al-all .heroGl canvas{opacity:0;transition:opacity .2s}
.al-all .heroGl[data-ok=true] canvas{opacity:1}
.al-all .poster{position:absolute;inset:0;margin:auto;width:min(86cqw,760px)}
.al-all .heroTag{position:absolute;left:var(--pad);right:var(--pad);bottom:calc(26px + var(--bar));display:flex;justify-content:space-between;align-items:end;transition:opacity .3s}
.al-all .heroTag[data-on=false]{opacity:0;pointer-events:none}
.al-all .heroTag a b,.al-all .heroTag a span{display:block}
.al-all .heroTag b{font-weight:600}
.al-all .cue{color:var(--mid)}
.al-all .say{position:absolute;top:50%;width:min(400px,34cqw);transform:translateY(-38%);opacity:0;pointer-events:none;transition:opacity .4s,transform .7s cubic-bezier(.2,.7,.2,1)}
.al-all .say.l{left:var(--pad)}
.al-all .say.r{right:var(--pad)}
.al-all .say[data-on=true]{opacity:1;transform:translateY(-50%);pointer-events:auto}
.al-all .say p{margin:16px 0 24px;color:var(--mid);font-size:18px}
.al-all .say h2{font-size:clamp(34px,4.3cqw,66px);line-height:.98;font-weight:700}
.al-all .heroFlat{min-height:calc(70vh/var(--ui,1));display:grid;place-content:center;justify-items:center;gap:30px;text-align:center;padding:var(--pad)}
.al-all .heroFlat h1{font-size:clamp(48px,11cqw,170px)}
.al-all .sec{padding-block:clamp(56px,8cqw,120px)}
.al-all .secH{display:flex;justify-content:space-between;align-items:baseline;gap:20px;margin-bottom:28px}
.al-all .secH a{text-decoration:underline;text-underline-offset:4px;white-space:nowrap}
.al-all .grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:44px 20px}
.al-all .g3{grid-template-columns:repeat(3,minmax(0,1fr))}
.al-all .card{position:relative;min-width:0}
.al-all .shot{position:relative;aspect-ratio:4/5;overflow:hidden;border-radius:14px}
.al-all .shot img[src^="/alibi/3d"]{object-fit:contain}
.al-all .card h3 small{color:var(--mid);font-weight:400}
.al-all .shot img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:opacity .35s}
.al-all .shot .alt{opacity:0}
.al-all .card h3{font:500 16px/1.3 var(--b);margin-top:10px}
.al-all .price b{font-weight:600;font-size:18px}
.al-all .price{line-height:1.35}
.al-all .price s{white-space:nowrap;color:var(--mid);font-size:14px}
.al-all .sale{color:var(--red)}
.al-all .szs{font-variant-numeric:tabular-nums;word-spacing:3px}
@media (hover:hover){.al-all .card a:hover .alt{opacity:1}
}
.al-all .noimg{position:absolute;inset:0;display:grid;place-items:center;font:600 24px var(--d);color:var(--mid);background:var(--deep)}
.al-all .dots{position:absolute;top:6px;right:0;display:flex;flex-direction:column}
.al-all .dots button{width:36px;height:32px;background-clip:content-box!important;padding:7px 9px;border-radius:50%;position:relative}
.al-all .dots button::after{content:'';position:absolute;inset:4px 6px;border-radius:50%;border:1.5px solid transparent}
.al-all .dots [aria-pressed=true]::after{border-color:var(--ink)}
.al-all .brands{border-block:1px solid var(--line);padding:clamp(28px,4cqw,56px) 0}
.al-all .brands .wrap{display:flex;flex-wrap:wrap;gap:4px clamp(20px,3cqw,44px)}
.al-all .brands a{font:600 clamp(28px,4.6cqw,66px)/1.12 var(--d);letter-spacing:-.02em}
.al-all .brands sup{font:400 14px var(--b);color:var(--mid);margin-left:4px;vertical-align:super}
@media (hover:hover){.al-all .brands .wrap:hover a:not(:hover){color:#a2a2a9}
.al-all .brands a{transition:color .2s}
}
.al-all .two{display:grid;grid-template-columns:1fr 1fr;gap:clamp(28px,6cqw,100px);align-items:start}
.al-all .finder{display:grid;gap:8px}
.al-all .finder label{display:grid;grid-template-columns:1fr auto;align-items:baseline;gap:6px}
.al-all .finder output{font:600 24px var(--d)}
.al-all .finder input{grid-column:1/-1;width:100%;appearance:none;-webkit-appearance:none;height:44px;background:linear-gradient(var(--ink),var(--ink)) 0/var(--p) 3px no-repeat,linear-gradient(var(--line),var(--line)) 0/100% 3px no-repeat;background-position:0 50%;margin:0}
.al-all .finder input::-webkit-slider-thumb{-webkit-appearance:none;width:32px;height:32px;border-radius:50%;background:var(--ink);border:5px solid var(--floor);box-shadow:0 0 0 1.5px var(--ink)}
.al-all .finder input::-moz-range-thumb{width:22px;height:22px;border-radius:50%;background:var(--ink);border:5px solid var(--floor);box-shadow:0 0 0 1.5px var(--ink)}
.al-all .ruler{display:flex;justify-content:space-between;padding:0 15px;height:14px}
.al-all .ruler i{width:1px;height:7px;background:var(--mid)}
.al-all .ruler i[data-l=true]{height:14px}
.al-all .found{display:flex;align-items:center;gap:18px;flex-wrap:wrap;margin-top:10px}
.al-all .found strong{font-size:clamp(60px,7cqw,104px);line-height:1;letter-spacing:-.04em;min-width:1.2em}
.al-all .found .btn{margin-left:auto}
.al-all .finder{scroll-margin-top:76px}
.al-all .store{background:var(--ink);color:#fff;padding:clamp(56px,8cqw,110px) 0}
.al-all .store .addr{font:500 clamp(20px,2.2cqw,30px)/1.3 var(--d);margin:18px 0 4px}
.al-all .store .row{margin-top:28px}
.al-all .store li,.al-all .terms li{padding:16px 0;border-top:1px solid #3a3a40}
.al-all .store li:last-child{border-bottom:1px solid #3a3a40}
.al-all .foot{background:var(--ink);color:#fff;display:grid;grid-template-columns:2fr 1fr 1fr;gap:24px;padding:32px var(--pad) calc(28px + var(--bar));border-top:1px solid #2b2b30}
.al-all .foot small{grid-column:1/-1;color:#96969e}
.al-all .foot p{color:#b9b9c0;margin-top:6px}
.al-all .footLinks{display:grid;align-content:start;justify-items:start}
.al-all .footLinks a{padding:7px 0}
.al-all .chip{min-height:40px;padding:0 15px;border-radius:99px;box-shadow:inset 0 0 0 1px var(--line);font-size:15px;white-space:nowrap}
.al-all .chip[aria-pressed=true]{background:var(--ink);color:#fff;box-shadow:none}
.al-all .sizes{display:grid;grid-template-columns:repeat(5,1fr);gap:6px}
.al-all .sizes button{height:58px;font-size:22px;font-weight:600;background:#f4f4f6;border-radius:10px;position:relative}
.al-all .sizes.sm{grid-template-columns:repeat(4,1fr)}
.al-all .sizes.sm button{height:44px;font-size:18px}
.al-all .sizes [aria-pressed=true]{background:var(--ink);color:#fff}
.al-all .sizes [data-out=true]{color:#8d8d95;background:linear-gradient(to top right,transparent 49.4%,#b9b9c0 49.4% 50.6%,transparent 50.6%)}
.al-all .sizes [data-out=true][aria-pressed=true]{color:var(--ink);background:none;box-shadow:inset 0 0 0 2px var(--ink)}
.al-all .cat{padding-block:34px 90px;min-height:calc(80vh/var(--ui,1))}
.al-all .catTop{display:flex;align-items:center;gap:20px;margin-bottom:26px}
.al-all .catTop input[type=search]{margin-left:auto;width:min(340px,100%)}
.al-all .catBody{display:grid;grid-template-columns:250px 1fr;gap:44px}
.al-all .filters{position:sticky;top:84px;align-self:start;display:grid;gap:22px}
.al-all .filters fieldset{border:0;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:6px}
.al-all .filters .sizes,.al-all .filters select{width:100%}
.al-all .filters legend{font-weight:500;padding:0 0 8px}
.al-all .cnt{margin-bottom:12px}
.al-all .scrim{display:none}
.al-all .onlyM{display:none}
.al-all input:not([type=range],[type=checkbox],[type=file]),.al-all select,.al-all textarea{width:100%;min-height:50px;border:1px solid var(--line);border-radius:12px;background:#fff;padding:12px 15px;font-size:16px}
.al-all textarea{resize:vertical}
.al-all select{appearance:none;background:#fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none' stroke='%23111' stroke-width='1.6'%3E%3Cpath d='m1 1 5 5 5-5'/%3E%3C/svg%3E") no-repeat right 16px center;padding-right:38px}
.al-all input:focus,.al-all select:focus,.al-all textarea:focus{outline:2px solid var(--ink);outline-offset:-1px}
.al-all ::placeholder{color:#77777f}
.al-all .void{min-height:calc(56vh/var(--ui,1));display:grid;place-content:center;justify-items:center;gap:16px;text-align:center;padding-block:50px}
.al-all .pp{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(340px,1fr);gap:20px clamp(28px,5cqw,80px);padding-block:14px 90px}
.al-all .gal{min-width:0}
.al-all .view{position:relative}
.al-all .reel{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none}
.al-all .reel::-webkit-scrollbar{display:none}
.al-all .reel>*{flex:0 0 100%;scroll-snap-align:start;aspect-ratio:4/5;object-fit:cover;max-height:calc(80vh/var(--ui,1));position:relative}
.al-all .reel img[src^="/alibi/3d"]{object-fit:contain}
.al-all .view:has(img[src^="/shop"]){border-radius:18px;overflow:hidden}
.al-all .gl3{aspect-ratio:1;max-height:calc(78vh/var(--ui,1));width:100%;cursor:grab;position:relative;touch-action:none}
.al-all .gl3:active{cursor:grabbing}
.al-all .hint{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);color:var(--mid);font-size:14px;pointer-events:none;white-space:nowrap}
.al-all .seg{position:absolute;top:10px;left:10px;display:flex;background:#fff;border-radius:99px;padding:3px;z-index:3}
.al-all .seg button{min-width:62px;height:40px;border-radius:99px;padding:0 16px;font-weight:500}
.al-all .seg [aria-pressed=true]{background:var(--ink);color:#fff}
.al-all .thumbs{display:flex;gap:8px;margin-top:10px;overflow-x:auto}
.al-all .thumbs button{border-bottom:2px solid transparent;flex:none}
.al-all .thumbs [aria-pressed=true]{border-color:var(--ink)}
.al-all .thumbs img{width:78px;height:78px;object-fit:cover}
.al-all .label{align-self:start;position:sticky;top:78px;padding-top:14px}
.al-all .lb{font-weight:500;color:var(--mid)}
.al-all .label h1{font-size:clamp(38px,4.4cqw,68px);margin:2px 0 14px}
.al-all .price.big b{font-size:28px}
.al-all .field{margin-top:24px}
.al-all .cap{display:flex;gap:10px;align-items:center;min-height:32px;margin-bottom:6px;color:var(--mid)}
.al-all .cap b{color:var(--ink);font-weight:500}
.al-all .cap .link{margin-left:auto;color:var(--ink)}
.al-all .swatches{display:flex;gap:8px}
.al-all .swatches button{width:76px;height:76px;border-radius:12px;overflow:hidden;box-shadow:inset 0 0 0 1px var(--line);padding:3px}
.al-all .swatches img{border-radius:9px;width:100%;height:100%;object-fit:cover}
.al-all .swatches i{display:block;height:100%;border-radius:9px}
.al-all .swatches [aria-pressed=true]{box-shadow:inset 0 0 0 2px var(--ink)}
.al-all .low{color:var(--red);margin-top:8px;font-size:15px}
.al-all .field .finder{padding:4px 0 18px}
.al-all .buy{display:grid;gap:10px;margin-top:22px}
.al-all .buy p{min-height:21px}
.al-all .wait{display:grid;gap:10px;margin-top:22px}
.al-all .desc{max-width:52ch;margin-top:18px}
.al-all .terms{margin-top:22px;font-size:15px}
.al-all .terms li{border-color:var(--line);padding:12px 0}
.al-all .more{grid-column:1/-1;padding-top:80px}
.al-all .more h2{margin-bottom:24px}
.al-all .try{display:grid;grid-template-columns:1fr 380px;height:calc(calc(100svh/var(--ui,1)) - 60px);min-height:520px}
.al-all .tryGl{position:relative;min-width:0;cursor:grab;touch-action:none}
.al-all .tryGl{overflow:hidden;touch-action:pan-y!important;user-select:none}
.al-all .tryGl .seg{position:static}
.al-all .tryTop{position:absolute;z-index:3;top:10px;left:var(--pad);right:var(--pad);display:flex;justify-content:space-between;gap:8px}
.al-all .tryGl .sides{position:absolute;top:auto;bottom:14px;left:50%;transform:translateX(-50%)}
.al-all .person{position:absolute;inset:0;overflow:hidden;pointer-events:none}
.al-all .person img{position:absolute;left:0;top:0;max-width:none;transform-origin:0 0;will-change:transform}
.al-all .tryGl>div:has(>div>canvas){position:absolute!important;inset:0}
.al-all .tryBar{padding:24px var(--pad) 24px 0;display:flex;flex-direction:column;min-height:0}
.al-all .tryNow b{font:600 30px/1.05 var(--d);display:block}
.al-all .tryNow span{color:var(--mid);display:block;margin:6px 0 16px}
.al-all .tryBar .cap{margin-top:26px}
.al-all .rail{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;overflow:auto;flex:1;align-content:start;grid-auto-rows:max-content}
.al-all .rail button{border-radius:12px;overflow:hidden;padding:2px}
.al-all .rail img{border-radius:10px;width:100%;aspect-ratio:1;object-fit:cover}
.al-all .rail [aria-pressed=true]{box-shadow:inset 0 0 0 2px var(--ink)}
@container (min-width:821px) and (max-width:1000px){.al-all .sec>.grid .card:nth-child(n+7){display:none}}
@container (max-width:1000px){.al-all .grid,.al-all .g3{grid-template-columns:repeat(3,minmax(0,1fr))}
.al-all .catBody{grid-template-columns:200px 1fr;gap:28px}
}
@media (max-width:820px){.al-all .tabs{display:grid;grid-template-columns:repeat(4,1fr);position:fixed;z-index:40;left:14px;right:14px;bottom:max(12px,env(safe-area-inset-bottom));max-width:440px;margin:auto;height:64px;padding:6px;border-radius:32px;user-select:none;-webkit-user-select:none;touch-action:none;background:linear-gradient(#ffffff8c,#ffffff52);backdrop-filter:blur(18px) saturate(1.8);-webkit-backdrop-filter:blur(18px) saturate(1.8);box-shadow:0 10px 34px #0003,inset 0 1px 1px #fff,inset 0 -1px 1px #ffffffa0,inset 0 0 0 .5px #ffffffb0}
.al-all .tabs.refract{backdrop-filter:url(#al-glass) saturate(1.7);background:linear-gradient(#ffffff80,#ffffff4d)}
.al-all .tabs>svg{position:absolute}
.al-all .lens{position:absolute;top:6px;left:6px;width:calc((100% - 12px)/4);height:52px;border-radius:26px;background:linear-gradient(160deg,#ffffffd9,#ffffff66 55%,#ffffffb8);box-shadow:0 3px 12px #0000001f,inset 0 1px 1px #fff,inset 1px -1px 2px #ffffff,inset 0 0 0 .5px #0000000f;will-change:transform}
.al-all .tabs button{position:relative;display:grid;place-items:center;align-content:center;gap:1px;font-size:11px;font-weight:500;color:#45454c;-webkit-tap-highlight-color:transparent;-webkit-touch-callout:none;border-radius:26px}
.al-all .tabs button[data-on=true]{color:#000}
.al-all .tabs .ic{position:relative;transition:transform .3s cubic-bezier(.3,1.6,.5,1)}
.al-all .tabs button[data-on=true] .ic{transform:scale(1.06)}
.al-all .tabs .ic svg{display:block}
.al-all .tabs .ic b{position:absolute;top:-5px;right:-11px}
.al-all .filters{position:fixed;inset:auto 0 0;top:auto;z-index:60;background:var(--floor);border-radius:24px 24px 0 0;padding:24px var(--pad) calc(20px + env(safe-area-inset-bottom));max-height:calc(88svh/var(--ui,1));overflow:auto;transform:translateY(105%);visibility:hidden;transition:transform .35s cubic-bezier(.2,.8,.2,1),visibility .35s}
.al-all .filters[data-open=true]{transform:none;visibility:visible}
.al-all .filters .row .btn{flex:1}
.al-all .scrim[data-open=true]{display:block;position:fixed;inset:0;background:#0006;z-index:55}
}
@container (max-width:820px){.al-all .live{--bar:calc(84px + env(safe-area-inset-bottom))}
.al-all .deskNav,.al-all .deskCart{display:none}
.al-all .top{height:calc(52px + env(safe-area-inset-top))}
.al-all .grid,.al-all .g3{grid-template-columns:repeat(2,minmax(0,1fr));gap:32px 10px}
.al-all .card h3{font-size:15px}
.al-all .szs{font-size:13px;word-spacing:1px}
.al-all .two,.al-all .pp,.al-all .foot{grid-template-columns:minmax(0,1fr)}
.al-all .hero{margin-top:-52px}
.al-all .hero h1{font-size:min(15.2cqw,calc(13vh/var(--ui,1)));padding-top:calc(88px + env(safe-area-inset-top))}
.al-all .say,.al-all .say.r{left:var(--pad);right:var(--pad);width:auto;top:auto;bottom:calc(var(--bar) + 14px);transform:translateY(30px)}
.al-all .say[data-on=true]{transform:none}
.al-all .say h2{font-size:38px}
.al-all .say p{margin:10px 0 16px;font-size:16px}
.al-all .say .btn{width:100%}
.al-all .catTop{flex-wrap:wrap;gap:12px}
.al-all .catTop h1{flex:1}
.al-all .catTop input[type=search]{order:3;margin:0;width:100%}
.al-all .catBody{display:block}
.al-all .onlyM{display:inline-flex;align-items:center;justify-content:center}
.al-all .pp{padding-inline:0;padding-bottom:40px}
.al-all .label,.al-all .thumbs,.al-all .more{padding-inline:var(--pad)}
.al-all .label{position:static;padding-top:0}
.al-all .reel>*,.al-all .gl3{max-height:none}
.al-all .gal .seg{left:var(--pad)}
.al-all .tryGl .seg button{min-width:0;padding:0 13px;height:38px;font-size:15px}
.al-all .sizes button{height:54px}
.al-all .label:has(.finder) .buy{position:static!important}
.al-all .buy{position:sticky;bottom:calc(var(--bar) + 2px);z-index:5;grid-template-columns:1.5fr 1fr}
.al-all .buy .btn{padding:0 12px}
.al-all .buy .wide:nth-last-child(2){grid-column:1/-1}
.al-all .buy .line{background:var(--floor)}
.al-all .buy .line svg{display:none}
.al-all .buy p{grid-column:1/-1;min-height:0}
.al-all .buy p:empty{display:none}
.al-all .buy p:not(:empty){order:-1;background:var(--floor);border-radius:10px;padding:6px 12px}
.al-all .gl3{touch-action:pan-y}
.al-all .try{display:flex;flex-direction:column;height:calc(calc(100svh/var(--ui,1)) - 52px - env(safe-area-inset-top));padding-bottom:var(--bar);min-height:480px}
.al-all .tryGl{flex:1;min-height:0}
.al-all .tryBar{padding:6px 0 4px;flex:none}
.al-all .tryNow{display:flex;justify-content:space-between;align-items:center;gap:12px;padding-inline:var(--pad)}
.al-all .tryNow b{font-size:19px}
.al-all .tryNow span{margin:2px 0 0;font-size:14px}
.al-all .tryNow .btn{white-space:nowrap;padding-inline:18px;flex:none}
.al-all .pp{display:block}.al-all .gal{margin:6px 0 18px}.al-all .pp .label{display:contents}.al-all .pp .label>*{margin-left:var(--pad);margin-right:var(--pad)}
.al-all .tryBar .cap{display:none}
.al-all .rail{display:flex;overflow-x:auto;padding:10px var(--pad) 4px;scrollbar-width:none}
.al-all .rail button{flex:0 0 76px}
.al-all .found strong{font-size:72px}
.al-all .foot{gap:12px}
}
@media (prefers-reduced-motion:reduce){.al-all *{transition-duration:.01ms!important;animation-duration:.01ms!important;scroll-behavior:auto!important}
}
.al-all{background:var(--floor)}
.al-all .al{container-type:inline-size;position:relative;background:var(--floor);color:var(--ink);font:400 16px/1.5 var(--b);letter-spacing:normal;text-align:left;-webkit-font-smoothing:antialiased;-webkit-text-size-adjust:100%}
.al-all .tabs,.al-all>.filters{font:400 16px/1.5 var(--b);letter-spacing:normal;color:var(--ink)}
.al-all .al-in{min-height:calc(100vh/var(--ui,1));display:flex;flex-direction:column}.al-all .al-in>main{flex:1}
.al-all .al:not(.live) .al-in{min-height:0}
.al-all .btn:not(.line,.ghost,.inv),.al-all .chip[aria-pressed=true],.al-all .sizes [aria-pressed=true],.al-all .seg [aria-pressed=true]{color:var(--on)}
.al-all button{text-align:inherit}.al-all .btn,.al-all .sizes button,.al-all .chip{text-align:center}
.al-all .logo{display:flex;align-items:center;gap:10px;max-width:60cqw;overflow:hidden;text-overflow:ellipsis}.al-all .logo img{width:36px;height:36px;border-radius:10px;object-fit:cover;flex:none}
.al-all .card>button,.al-all .swatches button{display:block;width:100%;text-align:left}.al-all .swatches{flex-wrap:wrap}.al-all .swatches button{width:76px}
.al-all .card>button:hover .alt{opacity:1}
.al-all .deskNav button{padding:8px 0;border-bottom:2px solid transparent}.al-all .deskNav button[data-on=true]{border-color:var(--ink)}
.al-all .icon{display:grid;place-items:center;width:44px;height:44px}
.al-all .brands button{font:600 clamp(28px,4.6cqw,66px)/1.12 var(--d);letter-spacing:-.02em}
.al-all .secH button{text-decoration:underline;text-underline-offset:4px;white-space:nowrap}
.al-all .heroTag button b,.al-all .heroTag button span{display:block}
.al-all .hero.calm{height:auto;margin-top:0}.al-all .hero.calm .stage{position:relative;height:clamp(440px,62cqw,760px)}.al-all .hero.calm h1{padding-top:26px;font-size:min(9.7cqw,130px)}
.al-all .heroGl canvas{transition:opacity .3s}.al-all .heroGl[data-ok=true] .poster{display:none}
.al-all .poster{width:min(80cqw,680px);max-height:88%;object-fit:contain}.al-all .poster.fit{inset:auto 0 0;margin:auto;height:62%;max-height:560px}
.al-all .poster.own{inset:auto 0 0;margin:auto;width:min(86cqw,900px);height:62%;max-height:none;object-fit:cover;border-radius:18px 18px 0 0}
.al-all .finder label{color:inherit}.al-all .edit{outline:0;border-radius:6px}.al-all .edit:hover,.al-all .edit:focus{box-shadow:0 0 0 2px var(--ink)}
.al-all .gl3>div{position:absolute;inset:0}
.al-all .tryGl>.scene{position:absolute;inset:0}
.al-all .tryGl .tryTop,.al-all .tryGl .sides{z-index:4}
.al-all .al:not(.live) .try{height:640px}
.al-all .colors{display:flex;flex-wrap:wrap;gap:6px}
.al-all .backto{display:inline-flex;align-items:center;gap:7px;padding:10px 0;grid-column:1/-1}
.al-all .cap .link{display:inline-flex;align-items:center;gap:7px}
.al-all .foot a:hover{text-decoration:underline}
.al-all>.filters{display:none}
@container (max-width:820px){.al-all .al .filters,.al-all .al .scrim{display:none}.al-all .hero.calm .stage{height:520px}.al-all .hero.calm h1{font-size:15cqw;padding-top:20px}.al-all .backto{padding-inline:var(--pad)}.al-all .al:not(.live) .try{height:620px}.al-all .deskNav,.al-all .deskCart{display:none}}
body:has(.al-all .live) .ss-toasts{bottom:auto;top:calc(8px + env(safe-area-inset-top,0px))}
@container (min-width:480px) and (max-width:820px){.al-all .hero h1,.al-all .hero.calm h1{font-size:9.7cqw}}
@media (max-width:820px){.al-all>.filters{display:grid}}
@media (max-width:359px){.al-all .tabs button{font-size:10px}}
`;
