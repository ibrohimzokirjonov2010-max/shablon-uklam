/** Styles of the "BeZone" design and of the club's panel: the site's own stylesheets, kept inside `.kl-all`.
 *  `§` = anything in the box, `¤` = the box itself, `¶x` = the box marked x, `«(width)|…»` = a width rule: measured by the window on the site itself and by the box in a preview. */
const FACES = `@font-face{font-family: 'KlOnest'; font-style: normal; font-weight: 400 700; font-display: swap; src: url(/klub/onest-cyrillic.woff2) format('woff2'); unicode-range: U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116;} @font-face{font-family: 'KlOnest'; font-style: normal; font-weight: 400 700; font-display: swap; src: url(/klub/onest-latin.woff2) format('woff2'); unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;} @font-face{font-family: 'KlFlex'; font-style: normal; font-weight: 500 900; font-stretch: 100% 151%; font-display: swap; src: url(/klub/roboto-flex-cyrillic.woff2) format('woff2'); unicode-range: U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116;} @font-face{font-family: 'KlFlex'; font-style: normal; font-weight: 500 900; font-stretch: 100% 151%; font-display: swap; src: url(/klub/roboto-flex-latin.woff2) format('woff2'); unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;} `;
const SITE = `§h2,§h3{letter-spacing:normal}§h2{font-size:1.5em;font-weight:700}§h3{font-size:1.17em;font-weight:700}§small{font-size:smaller}§svg{vertical-align:baseline}§summary{display:list-item}§input,§button,§textarea{letter-spacing:inherit}§input::placeholder,§textarea::placeholder{color:#757575;opacity:1}§th{font-weight:700}§input[type=search]::-webkit-search-cancel-button{filter:invert(1) grayscale(1)}
¤{color-scheme:dark;--bg:#07060c;--ink:#f6f3ee;--mute:#bab4c6;--line:rgba(255,255,255,.14);--or:#ff6a14;--am:#ffa51f;--sky:#4cc0ff;--navy:#1b2142;--red:#ff4a5a;--dark:#150a03; --wide:KlFlex,'Arial Black',system-ui,sans-serif;--sat:env(safe-area-inset-top,0px);--sab:env(safe-area-inset-bottom,0px);--gut:max(20px,calc(5*var(--vw)),env(safe-area-inset-left,0px));--spring:cubic-bezier(.3,1.45,.5,1);--out:cubic-bezier(.2,.8,.2,1);--dockh:calc(64px + max(14px,var(--sab)))}
§*{box-sizing:border-box;min-width:0;-webkit-tap-highlight-color:transparent}
html.kl-lock{overflow:hidden}
¤{margin:0;background:var(--bg);color:var(--ink);font:400 16px/1.5 KlOnest,system-ui,sans-serif;overflow-x:clip;min-height:calc(100*var(--vh))}
§h1,§h2,§h3,§p,§ul,§ol{margin:0;padding:0}
§ul,§ol{list-style:none}
§img,§svg{display:block;max-width:100%}
§h1,§.stop h2,§.band>h2,§.appband h2,§.gsh h2,§.sheet h2{font-family:var(--wide);font-stretch:151%;font-weight:800;line-height:1.06;letter-spacing:-.025em;text-wrap:balance}
§h1{font-size:clamp(31px,calc(4.700*var(--vw)),62px)}
§.band>h2,§.appband h2,§.gsh h2{font-size:clamp(25px,calc(3.300*var(--vw)),42px)}
§.sheet h2{font-size:24px}
§a{color:inherit;text-decoration:none}
§button,§input{font:inherit;color:inherit}
§button{background:none;border:0;padding:0;cursor:pointer;touch-action:manipulation}
§:focus-visible{outline:3px solid var(--sky);outline-offset:3px}
§.i{width:22px;height:22px;flex:none;fill:none;stroke:currentColor;stroke-width:1.900;stroke-linecap:round;stroke-linejoin:round}
§.defs{position:absolute;width:0;height:0}
§.band{padding:clamp(48px,calc(7*var(--vw)),104px) max(var(--gut),calc((calc(100*var(--vw)) - 1200px)/2))}
§.glass{position:relative;isolation:isolate;background:linear-gradient(160deg,rgba(255,255,255,.13),rgba(255,255,255,.03) 55%),rgba(14,12,24,.42);-webkit-backdrop-filter:blur(20px) saturate(1.900);backdrop-filter:blur(20px) saturate(1.900);box-shadow:inset 0 1px 1px rgba(255,255,255,.28),inset 0 -10px 18px -12px rgba(255,255,255,.22),0 12px 36px rgba(0,0,0,.38)}
§.glass::before{content:"";position:absolute;inset:0;border-radius:inherit;padding:1.200px;pointer-events:none;background:conic-gradient(from var(--la,210deg),rgba(255,255,255,.85),rgba(255,255,255,.1) 14%,rgba(255,255,255,.06) 38%,rgba(255,255,255,.6) 50%,rgba(255,255,255,.08) 64%,rgba(255,255,255,.1) 86%,rgba(255,255,255,.85));-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0)}
@media (prefers-reduced-transparency:reduce){§.glass{background:#16131f;-webkit-backdrop-filter:none;backdrop-filter:none!important}}
§.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:50px;padding:12px 22px;border-radius:25px;font-weight:600;line-height:1.2;text-align:center;transition:transform .35s var(--spring),background .2s,opacity .2s}
§.btn:active,§.round:active,§.pill:active,§#fab:active{transform:scale(.955)}
§.btn.main{background:linear-gradient(180deg,var(--o1,#ff8a2b),var(--or));color:var(--dark);box-shadow:inset 0 1px 1px rgba(255,255,255,.55),inset 0 -6px 12px -6px var(--shade,rgba(140,40,0,.55))}
§.btn.main:disabled{background:#383342;color:#aaa3b6;box-shadow:none;cursor:default}
§.btn.line{background:rgba(255,255,255,.08);box-shadow:inset 0 0 0 1px var(--line)}
§.btn.dark{background:var(--dark);color:#fff}
§.btn.red{background:var(--red);color:#23040a}
§.btn.bad{color:#ff97a0}
§.wide{width:100%}
@media(hover:hover){§.btn.main:not(:disabled):hover{background:linear-gradient(180deg,var(--o2,#ff9d48),var(--o3,#ff7a2a))}
§.btn.line:hover{background:rgba(255,255,255,.15)}}
§.round{width:46px;height:46px;border-radius:50%;display:grid;place-items:center;flex:none;transition:transform .35s var(--spring)}
§.pill{height:46px;padding:0 18px;border-radius:23px;font-weight:600;font-size:15px}
§.row{display:flex;flex-wrap:wrap;gap:12px}
§.col{display:grid;gap:12px;margin-top:20px}
§.sub{color:var(--mute);font-size:15px}
§.mid{text-align:center;margin-top:10px}
§#top{position:fixed;z-index:30;top:0;left:0;right:0;display:flex;justify-content:space-between;align-items:center;padding:calc(var(--sat) + 12px) var(--gut) 0;pointer-events:none}
§#top>*{pointer-events:auto}
§.brand img{filter:drop-shadow(0 4px 10px rgba(0,0,0,.5))}
§.tools{display:flex;gap:10px}
§.edge{position:fixed;z-index:20;top:0;left:0;right:0;height:calc(var(--sat) + 84px);pointer-events:none;opacity:0;transition:opacity .3s;background:linear-gradient(var(--bg) 15%,rgba(7,6,12,.72) 50%,transparent)}
¶.scrolled§.edge{opacity:1}
§#dock{position:fixed;z-index:30;left:50%;bottom:max(14px,var(--sab));transform:translateX(-50%);width:min(460px,calc(100*var(--vw)) - 28px);display:flex;gap:10px;transition:transform .5s var(--out)}
§.tabs{flex:1;display:flex;height:64px;padding:4px;border-radius:32px;touch-action:pan-y;user-select:none;-webkit-user-select:none}
§.tabs a{position:relative;flex:1;display:grid;place-content:center;justify-items:center;gap:2px;font-size:13px;font-weight:500;line-height:1.1;border-radius:28px;color:#e6e1ec;transition:color .2s}
§.tabs a.on{color:var(--am)}
§.tabs .i{width:24px;height:24px;transition:transform .4s var(--spring)}
§.tabs a.on .i{transform:scale(1.080)}
§.blob{position:absolute;z-index:-1;left:0;top:4px;bottom:4px;border-radius:28px;background:rgba(255,255,255,.15);box-shadow:inset 0 1px 1px rgba(255,255,255,.4),inset 0 -4px 8px -4px rgba(255,255,255,.25);transition:opacity .25s,background .2s}
§.tabs.off .blob{opacity:0}
§.tabs.hold .blob{background:rgba(255,255,255,.24)}
§#tickets-n{position:absolute;top:5px;left:calc(50% + 6px);min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:var(--or);color:var(--dark);font:700 13px/18px KlOnest,sans-serif;text-align:center}
§#tickets-n:empty{display:none}
§#fab{width:78px;height:64px;border-radius:32px;display:grid;place-content:center;justify-items:center;gap:2px;font-size:13px;font-weight:700;line-height:1.1;color:var(--dark);background:linear-gradient(170deg,var(--o1,rgba(255,164,66,.95)),var(--o4,rgba(255,98,12,.9)));transition:transform .35s var(--spring)}
§#fab .i{width:24px;height:24px}
«(max-width:899px)|§#dock.mini{transform:translateX(-50%) scale(.9)}»
§.tour{position:relative}
§.stage{position:sticky;top:0;height:calc(100*var(--vh));height:calc(100*var(--lvh));overflow:hidden;background:var(--bg) url(/klub/hero-tall.webp) center/cover}
§.stage canvas{position:absolute;inset:0;width:100%;height:100%;opacity:0;transition:opacity .6s}
§.stage.on canvas{opacity:1}
§.stage::after{content:"";position:absolute;inset:auto 0 0;height:38%;background:linear-gradient(transparent,rgba(7,6,12,.82));pointer-events:none}
§.stops{position:relative;margin-top:calc(-100*var(--vh));margin-top:calc(-100*var(--lvh))}
§.stop{min-height:calc(100*var(--vh));min-height:calc(100*var(--lvh));display:flex;flex-direction:column;justify-content:flex-end;padding:100px var(--gut) calc(var(--dockh) + 24px)}
§.stop+.stop{min-height:calc(118*var(--vh))}
§.pitch{max-width:640px}
§.pitch h1{text-shadow:0 2px 24px rgba(7,6,12,.8)}
§.pitch>p{margin:14px 0 22px;font-size:17px;max-width:46ch;text-shadow:0 1px 14px #07060c}
§.pitch .live{margin:18px 0 0;font-size:15px;color:#dcd6e4}
§.live b{font-weight:600;color:#fff}
§.live i{display:inline-block;width:9px;height:9px;border-radius:50%;background:#43e07c;margin-right:9px;animation:kl-pulse 2s infinite}
§.hint{display:none}
§.slab{border-radius:34px;padding:24px;width:min(440px,100%);display:grid;gap:14px}
§.stop h2{font-size:clamp(32px,calc(4*var(--vw)),50px)}
§.slab p{text-wrap:pretty}
§.spec{display:flex;gap:10px;font-weight:500;font-size:15px}
§.spec .i{color:var(--am)}
§.plates{display:flex;flex-wrap:wrap;gap:8px}
§.plates li{flex:1 1 auto;border-radius:12px;overflow:hidden;text-align:center;background:var(--navy);display:grid}
§.plates:has(li:nth-child(4):last-child){display:grid;grid-template-columns:1fr 1fr}
§.plates span{background:var(--or);color:var(--dark);font-size:13px;font-weight:600;padding:3px 10px;white-space:nowrap}
§.plates b{padding:6px 10px 7px;font-weight:600;font-size:16px;white-space:nowrap;font-variant-numeric:tabular-nums}
§.gstrip{padding-block:clamp(40px,calc(5*var(--vw)),72px)}
§.gsh{display:flex;justify-content:space-between;align-items:end;gap:14px 24px;flex-wrap:wrap}
§.rail{display:flex;gap:14px;overflow-x:auto;scrollbar-width:none;scroll-snap-type:x proximity;margin:24px calc(-1*var(--gut)) 0;padding:0 var(--gut) 6px;scroll-padding:var(--gut)}
§.rail::-webkit-scrollbar{display:none}
«(max-width:899px)|§.gstrip{display:flex;flex-direction:column;align-items:start}
§.gsh{display:contents}
§.gsh .btn{order:3;margin-top:18px}
§.rail{align-self:stretch}»
§.rail a{flex:none;width:clamp(148px,calc(17*var(--vw)),210px);scroll-snap-align:start;transition:transform .4s var(--spring)}
§.rail a:active{transform:scale(.96)}
@media(hover:hover){§.rail a:hover .tile img{transform:scale(1.060)}}
§.news .list{display:grid;gap:24px;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));margin-top:28px}
§.news article{border-top:3px solid var(--or);padding-top:16px;display:grid;gap:8px;align-content:start}
§.news h3{font-size:21px}
§.when{display:flex;gap:8px;color:var(--am)}
§.more{background:linear-gradient(170deg,var(--o3,#ff7d1f),var(--o4,#ff5a0a));color:var(--dark)}
§.more ul{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,270px),1fr));gap:30px 36px;margin:34px 0 38px}
§.more li{align-content:start;display:grid;grid-template-columns:44px 1fr;column-gap:16px}
§.more li .i{width:40px;height:40px;grid-row:span 2;stroke-width:1.500}
§.more h3{font-size:20px;line-height:1.25}
§.more .btn .i{width:22px;height:22px}
§.two{display:grid}
§.places .two{grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));gap:20px;margin-top:32px}
§.place{border-radius:34px;padding:28px;background:#141a3a;display:grid;gap:6px;align-content:start}
§.place+.place{background:#2a1130}
§.place .big{font:800 clamp(64px,calc(9*var(--vw)),104px)/.9 var(--wide);font-stretch:151%;letter-spacing:-.02em;display:flex;align-items:baseline;gap:12px}
§.place .big small{font:500 16px KlOnest,sans-serif;letter-spacing:0}
§.place h3{font-size:26px;margin-top:8px}
§.adr{font-size:18px}
§.place p:not(.big){color:#d9d5e6}
§.fact{display:flex;gap:10px;align-items:center}
§.fact .i{color:var(--am)}
§.place .row{margin-top:18px}
§.appband{display:grid;gap:32px;align-items:center;overflow:hidden;background:linear-gradient(180deg,var(--bg),#101736)}
§.appband p{margin:16px 0 24px;max-width:48ch;color:#d9d5e6}
§.phones{display:flex;justify-content:center;gap:18px;margin-bottom:calc(-1*clamp(48px,calc(7*var(--vw)),104px))}
§.phones img{width:min(46%,270px);height:auto;border-radius:34px 34px 0 0;border:7px solid #23202e;border-bottom:0;object-fit:cover;object-position:top;aspect-ratio:390/700;background:#111}
§.phones img+img{margin-top:44px}
§.faq>div{margin-top:24px;max-width:820px}
§.faq details{border-bottom:1px solid var(--line)}
§.faq summary{display:flex;justify-content:space-between;gap:16px;align-items:center;padding:18px 0;font-weight:600;font-size:18px;cursor:pointer;list-style:none}
§.faq summary::-webkit-details-marker{display:none}
§.faq summary .i{transition:transform .3s var(--out);color:var(--am)}
§.faq [open] summary .i{transform:rotate(45deg)}
§.faq p{padding:0 40px 20px 0;color:var(--mute);max-width:66ch}
§.foot{display:grid;justify-items:center;gap:16px;text-align:center;padding-bottom:calc(var(--dockh) + 40px);color:var(--mute)}
§.foot nav{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 22px}
§.foot nav a{padding:10px 0}
§.v-narxlar .band:first-child,§.gm,§.wz,§.tix{padding-top:calc(var(--sat) + 96px)}
§.calc{display:grid;gap:36px;background:radial-gradient(120% 90% at 85% 0,var(--glow,#3a1407),transparent 60%),var(--bg)}
§.ask{display:grid;gap:18px;align-content:start}
§.ask>p{color:var(--mute);margin-top:-6px}
§.slide{display:grid;grid-template-columns:1fr auto;gap:8px 12px}
§.slide output{font-weight:600;font-variant-numeric:tabular-nums}
§.slide input{grid-column:1/-1;appearance:none;-webkit-appearance:none;width:100%;height:44px;background:none;margin:0;cursor:pointer;touch-action:pan-y}
§.slide input::-webkit-slider-runnable-track{height:10px;border-radius:5px;background:linear-gradient(90deg,var(--or) calc(var(--v)*100%),#35303f 0)}
§.slide input::-moz-range-track{height:10px;border-radius:5px;background:linear-gradient(90deg,var(--or) calc(var(--v)*100%),#35303f 0)}
§.slide input::-webkit-slider-thumb{-webkit-appearance:none;width:42px;height:28px;margin-top:-9px;border-radius:14px;background:#fff;box-shadow:0 3px 12px rgba(0,0,0,.5),inset 0 -3px 6px rgba(0,0,0,.12)}
§.slide input::-moz-range-thumb{width:42px;height:28px;border:0;border-radius:14px;background:#fff}
§.step{display:flex;justify-content:space-between;align-items:center;gap:12px}
§.ctl{flex:none;display:flex;align-items:center;gap:6px;background:rgba(255,255,255,.08);border-radius:25px;padding:2px}
§.ctl output{min-width:34px;text-align:center;font-weight:700;font-size:19px;font-variant-numeric:tabular-nums}
§.ctl .round:disabled{opacity:.3}
§.bars{display:grid;gap:6px;align-content:start}
§.bars a{display:grid;grid-template-columns:1fr auto;gap:5px 12px;padding:10px 12px;margin:0 -12px;border-radius:18px;transition:background .2s}
§.bars .bz{font-weight:600;grid-area:1/1}
§.bz em{font-style:normal;font-weight:400;color:var(--mute);font-size:14px;margin-left:8px}
§.bars .bt{grid-area:1/2}
§.bars b{font-variant-numeric:tabular-nums}
§.bars small{grid-column:1/-1;color:var(--mute);font-size:14px}
§.bars p{color:var(--mute);font-size:15px;margin-top:6px}
§.track{grid-column:1/-1;height:20px;border-radius:7px;background:#201c2a;overflow:hidden}
§.track i{display:block;height:100%;border-radius:7px;background:#5a6bd8;transform-origin:left;transition:transform .5s var(--out)}
§.bars .best i{background:linear-gradient(90deg,var(--or),var(--am))}
§.bars .best small{color:var(--am)}
@media(hover:hover){§.bars a:hover,§.zrow:hover{background:rgba(255,255,255,.06)}}
§.board>p{color:var(--mute);margin-top:12px;max-width:60ch}
§.bn{font-size:22px;margin:34px 0 6px}
§.bn small{display:block;font-weight:400;font-size:15px;color:var(--mute)}
§.zrow{display:grid;gap:12px;padding:18px 12px;margin:0 -12px;border-bottom:1px solid var(--line);border-radius:12px;transition:background .2s}
§.zn b{font-size:20px;font-weight:600;display:block}
§.zn small{color:var(--mute);font-size:15px}
§.zrow .plates li{flex:0 1 auto}
§.gbar{display:grid;gap:14px;margin:24px 0}
§.find{display:flex;align-items:center;gap:10px;height:50px;padding:0 16px;border-radius:25px;background:rgba(255,255,255,.1)}
§.find input{flex:1;height:100%;border:0;background:none;outline:0;font-size:16px}
§.find:focus-within{box-shadow:0 0 0 2px var(--sky)}
§.chips{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin:0 calc(-1*var(--gut));padding:4px var(--gut)}
§.chips::-webkit-scrollbar{display:none}
§.chips button{flex:none;height:44px;padding:0 17px;border-radius:22px;background:rgba(255,255,255,.1);font-weight:500;font-size:15px;white-space:nowrap;transition:background .2s,color .2s,transform .35s var(--spring)}
§.chips button:active{transform:scale(.95)}
§.chips [aria-checked=true]{background:#fff;color:#141019}
§.posters{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(calc(50% - 7px),220px),1fr));gap:22px 14px}
§.poster{text-align:left;display:grid;gap:10px;align-content:start;transition:transform .45s var(--spring)}
§.poster b{display:block;font-weight:600;font-size:17px;line-height:1.25}
§.poster small{font-size:14px;color:var(--mute)}
§.poster>span:last-child{padding:0 4px}
§.poster:active{transform:scale(.965)}
§.tile{position:relative;display:grid;place-items:center;aspect-ratio:1.120;border-radius:26px;overflow:hidden;isolation:isolate;background:radial-gradient(120% 110% at 22% 0,var(--a),var(--b) 88%);box-shadow:inset 0 1px 1px rgba(255,255,255,.35),inset 0 0 0 1px rgba(255,255,255,.08)}
§.tile i{position:absolute;z-index:-1;inset:-6% -34% -34% 24%;background:var(--g);opacity:.2;transform:rotate(-10deg);-webkit-mask:var(--m) center/contain no-repeat;mask:var(--m) center/contain no-repeat;transition:transform .7s var(--out),opacity .4s}
§.tile img{width:var(--w);max-height:56%;object-fit:contain;filter:drop-shadow(0 6px 14px rgba(0,0,0,.28));transition:transform .5s var(--spring)}
§.tile[data-id=gta] i,§.tile[data-id=fc] i{inset:-10% -50% -40% 0;opacity:.1}
§.tile[data-id=tekken] i{inset:20% -120% -30% -10%;opacity:.16}
@media(hover:hover){§.poster:hover .tile img{transform:scale(1.060)}
§.poster:hover .tile i{transform:rotate(-4deg) scale(1.080);opacity:.3}}
§.legal{margin-top:34px;color:var(--mute);font-size:14px}
§.gs{display:grid;gap:18px}
§.gs .tile{aspect-ratio:auto;height:200px;--w:auto}
§.gs .tile img{max-width:62%;height:96px;width:62%}
§.gs>div:last-child{display:grid;gap:12px}
§.rec{background:rgba(255,255,255,.07);border-radius:18px;padding:14px 16px}
§.rec b{display:block;color:var(--am)}
§.seg{display:flex;padding:3px;border-radius:25px;background:rgba(255,255,255,.1)}
§.seg button{flex:1;height:44px;border-radius:22px;font-weight:600;transition:background .25s,color .2s}
§.seg [aria-checked=true]{background:#fff;color:#141019;box-shadow:0 3px 10px rgba(0,0,0,.35)}
§.picker{position:relative;display:grid;grid-template-columns:1.600fr .9fr 1fr;margin-top:12px;border-radius:28px;background:#13111c;overflow:hidden;perspective:700px}
§.pband{position:absolute;left:8px;right:8px;top:76px;height:38px;border-radius:19px;background:rgba(255,255,255,.13);box-shadow:inset 0 1px 1px rgba(255,255,255,.3);pointer-events:none}
§.wheel{height:190px;overflow-y:auto;scroll-snap-type:y mandatory;padding:76px 0;scrollbar-width:none;overscroll-behavior:contain;outline-offset:-4px;border-radius:20px}
§.wheel::-webkit-scrollbar{display:none}
§.wheel li{height:38px;line-height:38px;text-align:center;scroll-snap-align:center;font-size:18px;font-weight:500;cursor:pointer;white-space:nowrap;font-variant-numeric:tabular-nums;will-change:transform}
§.map{display:grid;gap:26px;padding:22px 14px;border-radius:30px;background:#0e0c16;transition:opacity .2s;justify-content:center}
§.map.wait{opacity:.55}
§.isl{display:grid;gap:4px}
§.r{display:grid;grid-template-columns:repeat(5,minmax(0,62px));gap:6px;justify-content:center}
§.r.flip svg{transform:scaleY(-1)}
§.isl .r+.r{border-top:3px solid #2b2739;padding-top:4px}
§.seat{position:relative;aspect-ratio:1;border-radius:15px;transition:transform .4s var(--spring),background .2s}
§.seat svg{position:absolute;inset:0;width:100%;height:100%}
§.seat .m{fill:#7f8ff0}
§.seat .c{fill:#2c3570}
§.seat span{position:absolute;inset:37% 0 0;display:grid;place-items:center;font-weight:600;font-size:14px;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
§.r.flip .seat span{inset:0 0 37%}
§.seat[aria-pressed=true]{transform:scale(1.070);background:var(--o5,rgba(255,106,20,.25))}
§.seat[aria-pressed=true] .m{fill:var(--a1,#ffd08a)}
§.seat[aria-pressed=true] .c{fill:var(--or)}
§.seat[aria-pressed=true] span{color:var(--dark);font-weight:800}
§.seat:disabled{cursor:not-allowed}
§.seat:disabled .m{fill:#2a2633}
§.seat:disabled .c{fill:#1b1823}
§.seat:disabled span{color:#857e92;text-decoration:line-through}
§.seat:active:not(:disabled){transform:scale(.93)}
§.map[data-kind=ps] .r,§.map[data-kind=kino] .r{grid-template-columns:repeat(var(--isl),minmax(0,150px));gap:14px}
§.map[data-kind=kino] .r{grid-template-columns:minmax(0,280px)}
§.map:not([data-kind=pc]) .seat{aspect-ratio:1.700;background:#2c3570}
§.map:not([data-kind=pc]) .seat span{inset:0;font-size:20px}
§.map:not([data-kind=pc]) .seat[aria-pressed=true]{background:var(--or);transform:scale(1.030)}
§.map:not([data-kind=pc]) .seat:disabled{background:#1b1823}
§.tv{justify-self:center;width:82%;text-align:center;border-radius:8px 8px 40px 40px/8px 8px 12px 12px;background:#7f8ff0;color:#0c0f24;font-size:14px;font-weight:600;padding:3px;margin-bottom:12px}
§.key{display:flex;flex-wrap:wrap;justify-content:center;gap:8px 20px;margin:14px 0 20px;font-size:14px;color:var(--mute)}
§.key span{display:flex;gap:7px;align-items:center}
§.key i{width:15px;height:15px;border-radius:5px}
§.k0{background:#4351a8}
§.k1{background:#2a2633}
§.k2{background:var(--or)}
§.team{display:flex;gap:14px;align-items:center;justify-content:space-between}
§.team[hidden]{display:none}
§.team .step{flex:1}
§.sumbar{position:fixed;z-index:31;left:50%;transform:translateX(-50%);bottom:max(14px,var(--sab));width:min(520px,calc(100*var(--vw)) - 20px);border-radius:34px;padding:8px;display:flex;align-items:center;gap:12px}
§.sumbar .round{width:50px;height:50px;background:rgba(255,255,255,.12)}
§.sumbar div{flex:1;line-height:1.25}
§.sumbar b{display:block;font-size:18px;font-variant-numeric:tabular-nums;white-space:nowrap}
§.sumbar small{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:13px;color:#ded8e8}
§.sumbar .btn{flex:none;padding:12px 18px;min-height:52px;border-radius:26px}
§.wz{padding-bottom:calc(max(14px,var(--sab)) + 110px)}
§.wh h1{font-size:clamp(28px,calc(3.800*var(--vw)),48px);outline:0;margin:4px 0 20px}
§.ws{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:26px}
§.ws a{display:block;position:relative;padding:12px 0 4px;min-height:58px;color:var(--mute)}
§.ws a::before{content:"";position:absolute;inset:0 0 auto;height:5px;border-radius:3px;background:#2b2737}
§.ws a::after{content:"";position:absolute;inset:0 0 auto;height:5px;border-radius:3px;background:linear-gradient(90deg,var(--or),var(--am));transform:scaleX(0);transform-origin:left;transition:transform .5s var(--out)}
§.ws .on a::after,§.ws .done a::after{transform:none}
§.ws b{display:flex;align-items:center;gap:4px;font-weight:600;font-size:15px}
§.ws .on b,§.ws .done b{color:var(--ink)}
§.ws .i{width:15px;height:15px;stroke-width:3;color:var(--am)}
§.ws span{display:block;font-size:13px;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-variant-numeric:tabular-nums}
§.wa .recap{display:none}
§.adr1{margin:12px 2px 18px}
§.zcs{display:grid;gap:10px}
§.zc{display:flex;justify-content:space-between;align-items:center;gap:14px;text-align:left;padding:15px 18px;border-radius:24px;background:#171421;box-shadow:inset 0 0 0 1px rgba(255,255,255,.06);transition:background .2s,color .15s,transform .35s var(--spring)}
§.zc:active{transform:scale(.975)}
§.zc b{display:block;font-weight:600;font-size:19px;line-height:1.25}
§.zc small{display:block;font-size:14px;color:var(--mute);line-height:1.4}
§.zc .fr{color:#63e595;min-height:20px}
§.zc .fr.no{color:#ff97a0}
§.zp{text-align:right;flex:none}
§.zp b{font-size:21px;font-variant-numeric:tabular-nums}
§.zc[aria-checked=true]{background:linear-gradient(170deg,var(--o1,#ff8a2b),var(--or));color:var(--dark)}
§.zc[aria-checked=true] small{color:var(--dim,#3b1802)}
§.qbox{margin-top:16px;border-radius:24px;background:#13111c;padding:16px 18px;display:grid;gap:7px}
§.qbox p{display:flex;justify-content:space-between;gap:14px;font-variant-numeric:tabular-nums;color:#d9d5e6}
§.qt{display:flex;justify-content:space-between;align-items:baseline;gap:12px}
§.qt b{font-weight:600;color:var(--ink)}
§.qt span{color:#63e595;font-size:15px;text-align:right}
§.qt span.no{color:#ff97a0}
§.sv{color:var(--am)!important}
§.deal{margin-top:6px;display:flex;justify-content:space-between;align-items:center;gap:12px;text-align:left;border-radius:18px;padding:12px 14px 12px 16px;background:var(--a3,rgba(255,165,31,.14));font-weight:500;line-height:1.3;transition:transform .35s var(--spring)}
§.deal:active{transform:scale(.97)}
§.deal b{display:flex;align-items:center;gap:6px;flex:none;color:var(--am);font-weight:600}
§.deal .i{width:18px;height:18px}
§.jt{display:grid;gap:14px;margin-bottom:16px}
§.full{border-radius:26px;background:#141a3a;padding:20px;display:grid;gap:12px;justify-items:start}
§.full[hidden]{display:none}
§.full h2{font-size:20px}
§.full .chips{max-width:100%;margin:0;padding:0;flex-wrap:wrap}
§.full .chips:empty{display:none}
«(max-width:899px)|§#w-find{display:none}»
§.hid{position:absolute;width:1px;height:1px;opacity:0;pointer-events:none}
§.chips [aria-pressed=true]{background:#fff;color:#141019}
§.wz[data-step=tasdiq] .wb{display:grid}
«(max-width:899px)|§.wz{display:flex;flex-direction:column}
§.wz[data-step=tasdiq] .recap{display:grid;margin:0 0 22px}
§.wz[data-step=tasdiq] .wa{order:1}
§.wz[data-step=tasdiq] .wb{order:2}
¶[data-view=bron]§#dock{transform:translate(-50%,160%);visibility:hidden}»
§.sheet{position:fixed;inset:auto 0 0;margin:0 auto;width:min(480px,calc(100*var(--vw)) - 16px);max-width:none;max-height:min(calc(88*var(--vh)),860px);margin-bottom:max(8px,var(--sab));border:0;padding:0;color:var(--ink);border-radius:38px;overflow:auto;overscroll-behavior:contain;background:linear-gradient(165deg,rgba(255,255,255,.1),transparent 40%),rgba(24,20,36,.88);-webkit-backdrop-filter:blur(30px) saturate(1.800);backdrop-filter:blur(30px) saturate(1.800);box-shadow:inset 0 1px 1px rgba(255,255,255,.35),inset 0 0 0 1px rgba(255,255,255,.1),0 20px 60px rgba(0,0,0,.6);animation:kl-up .45s var(--out);transition:transform .3s var(--out)}
§.sheet::backdrop{background:rgba(4,3,8,.6);animation:kl-fade .3s}
§.sheet.out{transform:translateY(110%)}
§.sheet.out::backdrop{opacity:0;transition:opacity .25s}
§.sheet .in{padding:6px 22px 24px}
§.sheet h2{padding-right:52px}
§.sheet .in>p{color:#d9d5e6;margin-top:10px}
§.grab{height:26px;display:grid;place-items:center;touch-action:none;cursor:grab}
§.grab::after{content:"";width:40px;height:5px;border-radius:3px;background:rgba(255,255,255,.35)}
§.shut{position:absolute;z-index:2;top:14px;right:14px;width:44px;height:44px;background:rgba(255,255,255,.13)}
§.sheet .btn.two{grid-template-columns:none;display:flex;justify-content:flex-start;text-align:left;padding:12px 18px;border-radius:22px}
§.btn.two small{display:block;font-weight:400;color:var(--mute);font-size:14px;margin-top:3px}
§.how{display:grid;gap:10px;margin-top:18px}
§.how li{display:flex;gap:16px;align-items:center;padding:14px 16px;border-radius:20px;background:rgba(255,255,255,.08)}
§.how .i{color:var(--am);width:26px;height:26px}
§.recap{padding:18px 20px;border-radius:26px;background:#171421;display:grid;gap:9px}
§.recap p{display:flex;justify-content:space-between;gap:16px}
§.recap p>:last-child{text-align:right;font-variant-numeric:tabular-nums}
§.recap p b{font-weight:600}
§.recap .rz{display:block}
§.recap .rz b{font-size:21px;display:block}
§.recap .rz span,§.recap p>span:first-child{color:var(--mute);text-align:left}
§.lns{border-top:1px dashed var(--line);padding-top:10px;display:grid;gap:5px;font-size:15px}
§.recap .tot{border-top:1px solid var(--line);padding-top:12px;font-size:20px}
§.in1{display:grid;gap:6px;margin-bottom:14px}
§.in1 span{font-size:15px;color:#d9d5e6}
§.in1 input{height:50px;border-radius:17px;border:1px solid rgba(255,255,255,.2);background:rgba(7,6,12,.55);padding:0 16px;font-size:17px;width:100%}
§.in1 input:focus{outline:2px solid var(--sky);outline-offset:0;border-color:transparent}
§.in1 input::placeholder{color:#938ca0}
§.sw{display:flex;justify-content:space-between;align-items:center;gap:16px;margin:4px 0 18px;cursor:pointer;position:relative}
§.sw b{font-weight:600;display:block}
§.sw small{color:var(--mute);font-size:14px}
§.sw input{position:absolute;opacity:0;right:0;width:64px;height:30px}
§.sw i{flex:none;width:64px;height:30px;border-radius:15px;background:#4a4456;position:relative;transition:background .25s}
§.sw i::after{content:"";position:absolute;top:2px;left:2px;width:38px;height:26px;border-radius:13px;background:#fff;transition:transform .35s var(--spring);box-shadow:0 2px 6px rgba(0,0,0,.35)}
§.sw input:checked+i{background:var(--or)}
§.sw input:checked+i::after{transform:translateX(22px)}
§.sw input:focus-visible+i{outline:3px solid var(--sky);outline-offset:3px}
§.sw.ad{border-radius:20px;background:var(--a3,rgba(255,165,31,.12));padding:14px 16px}
§.err{color:#ff9ea6;margin-bottom:14px;font-weight:500}
§.err .btn{margin-top:12px;color:var(--ink)}
§.tix{min-height:calc(100*var(--vh));padding-bottom:calc(var(--dockh) + 40px)}
§.tk{display:grid;gap:18px;margin-top:26px}
§.pass{border-radius:30px;background:linear-gradient(165deg,var(--o1,#ff8f2e),var(--o4,#ff5e0c) 70%);color:var(--dark);width:min(420px,100%);-webkit-mask:radial-gradient(circle 13px at 0 var(--c,calc(100% - 178px)),#0000 98%,#000) 0/51% 100% no-repeat,radial-gradient(circle 13px at 100% var(--c,calc(100% - 178px)),#0000 98%,#000) 100%/51% 100% no-repeat;mask:radial-gradient(circle 13px at 0 var(--c,calc(100% - 178px)),#0000 98%,#000) 0/51% 100% no-repeat,radial-gradient(circle 13px at 100% var(--c,calc(100% - 178px)),#0000 98%,#000) 100%/51% 100% no-repeat}
§.pass.st-ok,§.pass.st-in{background:linear-gradient(165deg,var(--a1,#ffc04d),var(--a2,#ff8a14) 75%)}
§.pass header{display:flex;gap:14px;align-items:center;padding:18px 20px 10px}
§.pass header b{font-size:21px;display:block;line-height:1.2}
§.pass header span{font-size:14px}
§.pm{display:grid;grid-template-columns:1fr 1fr;gap:14px 16px;padding:8px 22px 20px}
§.pm small{display:block;font-size:14px;color:var(--dim,#4b1f04)}
§.pm small::first-letter{text-transform:uppercase}
§.pm b{font-size:18px;line-height:1.25;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}
§.sn{grid-column:1/-1}
§.sn b{font:800 54px/1 var(--wide);font-stretch:151%;letter-spacing:-.04em}
§.sn b.many{font-size:27px}
§.tl{display:grid;grid-template-columns:repeat(4,1fr);padding:0 14px 20px;font-size:13px;line-height:1.2;text-align:center;color:var(--dim,#5a2605)}
§.tl li{position:relative;display:grid;justify-items:center;gap:6px}
§.tl li+li::before{content:"";position:absolute;top:9px;right:calc(50% + 13px);width:calc(100% - 26px);height:3px;border-radius:2px;background:rgba(70,25,0,.28)}
§.tl .done+li::before{background:var(--dark)}
§.tl i{width:21px;height:21px;border-radius:50%;box-shadow:inset 0 0 0 3px rgba(70,25,0,.38);display:grid;place-items:center}
§.tl .done i{background:var(--dark);box-shadow:none;color:var(--am)}
§.tl .i{width:13px;height:13px;stroke-width:3.500}
§.tl .on{color:var(--dark);font-weight:700}
§.tl .on i{box-shadow:inset 0 0 0 6px var(--dark);background:#fff}
§.cut{height:0;border-top:3px dotted rgba(70,25,0,.55);margin:0 22px}
§.pass footer{height:177px;display:flex;align-items:center;gap:18px;padding:0 22px}
§.qr{width:132px;height:132px;background:#fff;border-radius:16px;flex:none;fill:#0d0710}
§.pass .code{font-weight:800;font-size:19px}
§.status{display:flex;gap:7px;font-weight:600;font-size:15px;line-height:1.25;margin:7px 0}
§.status .i{width:20px;height:20px}
§.pass .sub{color:var(--dim,#4b1f04);font-size:14px;line-height:1.35}
§.fresh{animation:kl-print 1s var(--out)}
§.acts{display:flex;flex-wrap:wrap;gap:10px;align-content:start}
§.acts .btn{flex:1 1 150px;padding:12px 14px}
§.svc{flex:1 1 100%;border-radius:26px;background:#141a3a;padding:20px}
§.svc h2{font-size:20px}
§.svc p{color:#cfd3ee;font-size:15px;margin:4px 0 14px}
§.svc div{display:grid;grid-template-columns:1fr 1fr;gap:10px}
§.svc button{min-height:62px;padding:10px 14px;border-radius:18px;background:rgba(255,255,255,.1);display:flex;align-items:center;gap:10px;text-align:left;font-weight:500;font-size:15px;line-height:1.2;transition:transform .35s var(--spring),opacity .2s}
§.svc button:active{transform:scale(.95)}
§.svc button:disabled{opacity:.45}
§.svc .i{color:var(--am)}
§.pastT{font-size:20px;margin:44px 0 6px}
§.past li{display:flex;justify-content:space-between;align-items:center;gap:14px;padding:14px 0;border-bottom:1px solid var(--line)}
§.past b{display:block;font-weight:600}
§.past small{color:var(--mute);font-size:14px}
§.past .btn{flex:none;min-height:44px;padding:8px 16px;font-size:15px}
§.empty{display:grid;justify-items:start;gap:14px;padding-block:28px;grid-column:1/-1}
§.v-chiptam .empty h2{font-size:22px}
§.empty p{color:var(--mute);max-width:40ch}
§.ghost{width:100%;max-width:340px;height:150px;border-radius:28px;border:2px dashed rgba(255,255,255,.22);display:grid;place-items:center;color:var(--am)}
§.ghost .i{width:52px;height:52px;stroke-width:1.300}
§#toast{position:fixed;z-index:60;left:50%;top:calc(var(--sat) + 12px);transform:translate(-50%,-160px);max-width:calc(calc(100*var(--vw)) - 32px);width:max-content;border-radius:26px;padding:13px 20px 13px 16px;display:flex;gap:10px;align-items:center;font-weight:600;font-size:15px;line-height:1.3;background:rgba(26,22,38,.92);transition:transform .5s var(--spring),visibility .5s;visibility:hidden}
§#toast.on{transform:translate(-50%,0);visibility:visible}
§#toast .i{color:var(--am)}
@keyframes kl-up{from{transform:translateY(100%)}}
@keyframes kl-fade{from{opacity:0}}
@keyframes kl-pulse{50%{opacity:.35}}
@keyframes kl-print{0%{clip-path:inset(0 0 100% 0);transform:translateY(60px)}60%{clip-path:inset(0 0 12% 0)}100%{clip-path:inset(0);transform:none}}
@keyframes kl-fr{from{opacity:0;transform:translateX(34px)}}
@keyframes kl-fl{from{opacity:0;transform:translateX(-34px)}}
§.from-r{animation:kl-fr .34s var(--out)}
§.from-l{animation:kl-fl .34s var(--out)}
@keyframes kl-pop{from{opacity:0;transform:scale(.94) translateY(16px)}}@keyframes kl-nod{50%{transform:translateY(6px)}}«(min-width:900px)|¤{--dockh:0px;--gut:max(40px,calc((calc(100*var(--vw)) - 1200px)/2))}
§#top{padding-top:16px}
§#toast{top:96px}
§.v-narxlar .band:first-child,§.gm,§.wz,§.tix{padding-top:132px}
§.brand img{width:66px;height:67px}
§#dock{top:22px;bottom:auto;width:auto;gap:12px}
§.tabs{height:54px;padding:4px}
§.tabs a{flex:none;display:flex;align-items:center;gap:8px;padding:0 18px;font-size:16px;white-space:nowrap}
§.tabs a .i,§#fab .i{width:20px;height:20px}
§#tickets-n{position:static;flex:none}
§.more ul{grid-template-columns:repeat(3,1fr)}
§.faq{display:grid;grid-template-columns:5fr 7fr;gap:60px;align-items:start}
§.faq>div{margin-top:0}
§.stop.hero{position:relative;isolation:isolate}
§.stop.hero::before{content:"";position:absolute;inset:0 38% 0 0;height:calc(100*var(--vh));background:linear-gradient(90deg,rgba(7,6,12,.8),transparent);z-index:-1}
§.plates:has(li:nth-child(4):last-child){display:flex}
§.zrow .plates li{flex:0 1 158px}
§.zrow .plates b{font-size:19px;padding:8px}
§.r{grid-template-columns:repeat(5,minmax(0,72px))}
§.seat span{font-size:16px}
§#fab{height:54px;width:auto;padding:0 24px;display:flex;align-items:center;gap:9px;font-size:16px}
§.stage{background-image:url(/klub/hero-wide.webp)}
§.stop{padding-bottom:calc(9*var(--vh))}
§.stop+.stop{min-height:calc(120*var(--vh));justify-content:center;padding-bottom:100px}
§.stage::after{height:30%}
§.slab{padding:32px;gap:18px;width:460px}
§.pitch>p{font-size:19px}
§.hint{display:flex;align-items:center;gap:8px;position:absolute;right:var(--gut);top:calc(calc(100*var(--vh)) - calc(9*var(--vh)) - 34px);color:#dcd6e4}
§.hint .i{animation:kl-nod 1.800s infinite var(--out)}
§.appband{grid-template-columns:1fr 1fr}
§.calc{grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:80px}
§.zrow{grid-template-columns:260px 1fr;align-items:center}
§.zrow .plates{justify-content:flex-start}
§.gbar{grid-template-columns:320px 1fr;align-items:center}
§.chips{margin:0;padding:4px 0}
§.posters{grid-template-columns:repeat(4,1fr);gap:30px 20px}
§.wz{display:grid;grid-template-columns:minmax(0,1fr) 380px;gap:0 56px;align-items:start;padding-bottom:90px}
§.wh{grid-column:1/-1}
§.ws{gap:14px;margin-bottom:34px}
§.ws span{font-size:15px}
§.ws a[href]:hover b{color:var(--am)}
§.wa{position:sticky;top:104px;display:grid;gap:14px}
§.wa .recap{display:grid}
§.sumbar{position:relative;left:auto;bottom:auto;transform:none;width:100%}
§.sumbar div{display:none}
§.sumbar .btn{flex:1}
§.zcs{grid-template-columns:1fr 1fr;gap:14px}
§.zc{padding:20px 22px}
§.map{grid-template-columns:repeat(auto-fit,minmax(300px,max-content));gap:30px 44px;padding:32px}
§.team{justify-content:flex-start;gap:24px}
§.team .step{flex:none;gap:20px}
§.full .chips{margin:0}
§.sheet{inset:0;margin:auto;height:fit-content;animation-name:kl-pop}
§.sheet.out{transform:scale(.96);opacity:0;transition:.22s}
§.grab{height:18px;visibility:hidden}
§.tk{grid-template-columns:420px minmax(0,1fr);gap:36px}
§.foot{padding-bottom:60px}
»
«(min-width:900px) and (max-width:1060px)|§.tabs a .i{display:none}
§.tabs a{padding:0 14px}»
«(max-width:350px)|§.sumbar{gap:8px}
§.sumbar .round{width:44px;height:44px}
§.sumbar b{font-size:15px}
§.sumbar .btn,§.wz .sumbar .btn{padding:10px 12px;font-size:14px}
§.ws b{font-size:14px}
§.ws .i{display:none}»
«(max-width:370px)|§.plates b{font-size:15px}
§.sumbar .btn{padding:12px 14px}
§.tabs a{font-size:13px}»
@supports(animation-timeline:view()){@media(prefers-reduced-motion:no-preference){§.more li,§.place,§.faq details{animation:kl-rise linear both;animation-timeline:view();animation-range:entry 0 entry 60%}
@keyframes kl-rise{from{transform:translateY(36px)}}}}
@media(prefers-reduced-motion:reduce){§*,§::before,§::after,§::backdrop{animation:none!important;transition:none!important}}
§.tabs.glass{background-color:rgba(14,12,24,.62)}
§.sumbar.glass{background-color:rgba(18,15,30,.8)}`;
const PANEL = `¶.adm¤{--gut:clamp(16px,calc(2.400*var(--vw)),34px);--card:#14121d;--gr:#63e595}
¶.adm§h2,¶.adm§h3{font-family:KlOnest,sans-serif;font-stretch:normal;letter-spacing:-.01em}
§.login{min-height:calc(100*var(--vh));display:grid;place-content:center;justify-items:center;gap:18px;padding:20px;text-align:center;background:radial-gradient(90% 60% at 50% 0,var(--glow,#3a1407),transparent 70%)}
§.login h1{font-size:32px}
§.login form{display:grid;gap:12px;width:min(330px,calc(86*var(--vw)))}
§.login label{color:var(--mute)}
§.login input{height:60px;border-radius:20px;border:1px solid rgba(255,255,255,.2);background:rgba(7,6,12,.6);text-align:center;font-size:26px;letter-spacing:.24em;width:100%}
§.login .err{min-height:24px;margin:0}
§.ad{display:grid;min-height:calc(100*var(--vh))}
§.side{display:none}
§.mn{padding:calc(var(--sat) + 14px) var(--gut) calc(var(--dockh) + 34px);display:grid;gap:18px;align-content:start}
§.ahd{display:grid;grid-template-columns:1fr auto;gap:12px;align-items:center}
§.ahd h1{font-size:clamp(27px,calc(2.800*var(--vw)),38px)}
§#a-br{grid-column:1/-1;order:3}
§#a-br[hidden]{display:none}
§#a-br .chips{margin:0;padding:0}
§.ahd .btn{justify-self:end;grid-column:-2/-1;min-height:46px;padding:10px 18px 10px 14px;border-radius:23px}
§.chips button{height:42px;border-radius:21px;padding:0 16px}
§.abar{position:fixed;z-index:30;left:50%;bottom:max(14px,var(--sab));transform:translateX(-50%);width:min(480px,calc(100*var(--vw)) - 24px);height:66px;border-radius:33px}
§.abar em,§.side em{font-style:normal;background:var(--or);color:var(--dark);font-weight:700;font-size:13px;line-height:20px;min-width:20px;height:20px;border-radius:10px;padding:0 6px;text-align:center}
§.abar em{position:absolute;top:4px;left:calc(50% + 7px)}
§.abar em:empty,§.side em:empty{display:none}
§.lost{background:#4a1016;color:#ffd5d8;border-radius:18px;padding:12px 18px;font-weight:500}
§.lost[hidden]{display:none}
§.calls{display:grid;gap:10px}
§.calls:empty{display:none}
§.calls>div{display:flex;align-items:center;gap:10px 14px;flex-wrap:wrap;background:linear-gradient(170deg,var(--o1,#ff8a2b),var(--or));color:var(--dark);border-radius:24px;padding:12px 12px 12px 18px}
§.calls .i{width:28px;height:28px}
§.calls p{flex:1 1 200px;line-height:1.3;font-size:15px}
§.calls p b{font-size:18px;display:block}
§.calls .btn{min-height:46px}
§.dl{background:rgba(60,20,0,.16);color:var(--dark)}
§#toast .undo{font-weight:700;color:var(--am);padding:4px 4px 4px 10px;margin:-4px 0}
§#v{display:grid;gap:20px}
§#v>*{min-width:0}
§.kpi{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}
§.kpi p{background:var(--card);border-radius:22px;padding:14px 16px;display:grid;gap:2px;align-content:start}
§.kpi small{color:var(--mute);font-size:14px;line-height:1.35}
§.kpi b{font-size:clamp(20px,calc(2*var(--vw)),28px);line-height:1.25;white-space:nowrap;font-variant-numeric:tabular-nums}
§.kpi i{font-style:normal;font-weight:400;font-size:14px;color:var(--mute);margin-left:5px}
§.kpi p:last-child:nth-child(odd){grid-column:1/-1}
§.kpi .hot{background:#3a1d06}
§.kpi .hot b{color:var(--am)}
§.board{display:grid;gap:26px}
§.col1,§.look{display:grid;gap:10px;align-content:start}
§.col1 h2,§.look h2{font-size:18px;display:flex;align-items:center;gap:9px}
§.col1 h2 b,§.look h2 b{font-size:14px;line-height:24px;min-width:24px;text-align:center;border-radius:12px;padding:0 7px;background:rgba(255,255,255,.13)}
§.c-new h2 b,§.look h2 b{background:var(--or);color:var(--dark)}
§.look>div{display:grid;gap:10px;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr))}
§.none{color:var(--mute);padding:16px 18px;border-radius:20px;border:1px dashed var(--line);font-size:15px}
§.bc{background:var(--card);border-radius:24px;overflow:hidden;box-shadow:inset 0 0 0 1px rgba(255,255,255,.05)}
§.bc.s-new{background:#2b1808}
§.bc.s-in{background:#0f2219}
§.bc.s-exp{background:#2a1a26}
§.bo{display:grid;gap:7px;width:100%;text-align:left;padding:15px 16px 10px;position:relative}
§.r1,§.r2,§.r3{display:flex;justify-content:space-between;align-items:baseline;gap:10px}
§.r1>b{font-size:17px;font-variant-numeric:tabular-nums;white-space:nowrap}
§.r2>b{font-size:23px;line-height:1.15;font-variant-numeric:tabular-nums}
§.r2 small,§.r3 small{text-align:right}
§.bo small{color:var(--mute);font-size:14px;line-height:1.3}
§.r3>b{font-weight:600;font-size:16px;overflow-wrap:anywhere}
§.bo em{font-style:normal;color:#ff97a0}
§.r4{display:flex;gap:8px;font-size:15px;line-height:1.35;color:#ffd9a0}
§.r4 .i,§.r5 .i{width:18px;height:18px;margin-top:1px}
§.r5 small{display:flex;gap:6px;align-items:center;font-variant-numeric:tabular-nums}
§.pr{height:5px;border-radius:3px;background:rgba(255,255,255,.12);overflow:hidden;margin-top:3px}
§.pr i{display:block;height:100%;background:var(--gr);transform-origin:left}
§.tg{font-size:14px;font-weight:600;padding:3px 10px;border-radius:12px;background:rgba(255,255,255,.1);white-space:nowrap}
§.tg.warn{background:var(--am);color:var(--dark)}
§.tg.bad{background:var(--red);color:#23040a}
§.bc .do{display:flex;gap:8px;padding:4px 12px 12px}
§.bc .do .btn{flex:1;min-height:46px;padding:8px 10px;border-radius:23px;font-size:15px;gap:7px;white-space:nowrap}
§.ph{background:rgba(255,255,255,.1);color:var(--sky)}
§.pl{display:inline-flex;align-items:center;gap:6px;font-size:14px;font-weight:600;padding:4px 11px 4px 8px;border-radius:14px;background:rgba(255,255,255,.1);white-space:nowrap;width:max-content}
§.pl .i{width:16px;height:16px;stroke-width:2.400}
§.pl.s-new{background:#5a2f08;color:#ffc27a}
§.pl.s-ok{background:#12344d;color:#8fd8ff}
§.pl.s-in{background:#12432b;color:#8ff0b8}
§.pl.s-miss,§.pl.s-exp{background:#4a1a26;color:#ffb0b8}
§.pl.s-no,§.pl.s-done{color:#cfc9da}
§.dt{display:grid;gap:12px;padding-top:4px}
§.dc{font-weight:700;padding-right:52px}
§.dc span{display:block;font-weight:400;color:var(--mute);font-size:14px}
§.sheet .dt h2{font-size:34px;padding:0;overflow-wrap:anywhere;line-height:1.1}
§.dp{color:#d9d5e6;margin-top:-6px!important}
§.dt dl{margin:0;border-radius:22px;background:rgba(255,255,255,.07);padding:4px 16px}
§.dt dl div{display:flex;justify-content:space-between;gap:16px;padding:10px 0;border-bottom:1px solid var(--line)}
§.dt dl div:last-child{border:0}
§.dt dt{color:var(--mute)}
§.dt dd{margin:0;text-align:right;font-weight:600;font-variant-numeric:tabular-nums}
§.dt dd small{display:block;font-weight:400;color:var(--mute);font-size:14px}
§.dt dd em{font-style:normal;color:#ff97a0}
§.sheet h3{font-size:16px;margin-top:6px;display:flex;justify-content:space-between;gap:10px}
§.sheet h3 small{font-weight:400;color:var(--mute)}
§.dg{display:grid;grid-template-columns:1fr 1fr;gap:10px}
§.dg.d3{grid-template-columns:repeat(3,1fr)}
§.dg .btn{padding:10px 12px;font-size:15px}
§.ex span{line-height:1.25}
§.ex small{display:block;font-weight:400;color:var(--mute);font-size:14px}
§#nf{display:grid;gap:14px}
§#nf .in1{margin:0}
§.sheet .chips{margin:0 -22px;padding:2px 22px}
§.two2{display:grid;grid-template-columns:1fr 1fr;gap:12px}
§.two2[hidden]{display:none}
§.sg{display:grid;grid-template-columns:repeat(auto-fill,minmax(52px,1fr));gap:7px;min-height:52px}
§.sg button{height:46px;border-radius:14px;background:#2c3570;font-weight:600;font-variant-numeric:tabular-nums;transition:background .15s,transform .3s var(--spring)}
§.sg button:active{transform:scale(.93)}
§.sg [aria-pressed=true]{background:var(--or);color:var(--dark)}
§.sg :disabled{background:#1b1823;color:#7d768a;text-decoration:line-through;cursor:not-allowed}
§#n-o{position:sticky;bottom:14px;box-shadow:0 8px 30px rgba(0,0,0,.6)}
§#n-o:disabled{background:#383342;box-shadow:0 8px 30px rgba(0,0,0,.6)}
§.abar a:last-child .i{stroke-width:3.400}
§#mz{margin:14px 0}
§#mo{margin-top:16px}
§.bar{display:flex;flex-wrap:wrap;gap:12px 20px;align-items:center;justify-content:space-between}
§.bar .chips{margin:0;padding:0}
§.bar .key{margin:0;justify-content:flex-start}
§.k3{background:linear-gradient(135deg,var(--or) 50%,#ffd9a0 50%)}
§.k4{background:#222a5a;box-shadow:inset 0 0 0 2px var(--am)}
§.hz h2{font-size:19px}
§.hz h2 small{display:block;font-weight:400;color:var(--mute);font-size:15px}
§.cells{display:grid;grid-template-columns:repeat(auto-fill,minmax(82px,1fr));gap:8px;margin-top:12px}
§.cells button{height:60px;border-radius:16px;background:#222a5a;line-height:1.2;font-variant-numeric:tabular-nums;transition:transform .3s var(--spring)}
§.cells button:active{transform:scale(.94)}
§.cells b{display:block;font-size:17px}
§.cells small{font-size:13px;font-weight:500;color:#c9cff5}
§.cells .on{background:var(--or);color:var(--dark)}
§.cells .un{background:linear-gradient(135deg,var(--or) 72%,#ffd9a0 72%)}
§.cells .on small{color:var(--dim,#3b1802)}
§.cells .next{box-shadow:inset 0 0 0 2px var(--am)}
§.cells .fix{background:#2a2633}
§.cells .fix *{color:#a59eb2}
§.tw{overflow-x:auto;margin:12px calc(-1*var(--gut)) 0;padding:0 var(--gut);scrollbar-width:thin}
§.tt{position:relative;min-width:720px}
§.th,§.tr{display:grid;grid-template-columns:52px 1fr;align-items:center}
§.th div{display:grid;grid-template-columns:repeat(12,1fr);font-size:13px;color:var(--mute)}
§.th i{font-style:normal}
§.tr span{font-weight:600;font-variant-numeric:tabular-nums;font-size:15px}
§.tr div{position:relative;height:34px;border-bottom:1px solid rgba(255,255,255,.06);background:repeating-linear-gradient(90deg,rgba(255,255,255,.09) 0 1px,transparent 1px calc(100%/12))}
§.tb{position:absolute;top:3px;bottom:3px;border-radius:9px;padding:0 9px;font-size:13px;font-weight:600;text-align:left;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;background:#2c5578;color:#e2f3ff}
§.tb.s-in{background:var(--or);color:var(--dark)}
§.tb.s-new{background:#6d3a0b;color:#ffd9a0}
§.tb.s-fix{background:#322d3d;color:#b9b2c6}
§.tn{position:absolute;top:22px;bottom:0;left:calc(52px + (100% - 52px)*var(--x));width:2px;background:var(--sky);pointer-events:none}
¶.adm§.find{height:50px}
§#b-l,§#cl{display:grid;gap:14px}
§.days{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin:0 calc(-1*var(--gut));padding:0 var(--gut)}
§.days::-webkit-scrollbar{display:none}
§.days button{flex:none;width:62px;height:76px;border-radius:20px;background:var(--card);display:grid;place-content:center;justify-items:center;line-height:1.2;position:relative}
§.days small{font-size:13px;color:var(--mute)}
§.days b{font-size:21px;font-variant-numeric:tabular-nums}
§.days em{font-style:normal;font-size:13px;color:var(--am);font-weight:600;height:16px}
§.days [aria-checked=true]{background:#fff;color:#141019}
§.days [aria-checked=true] :is(small,em){color:#5b3a12}
§.bl,§.cls{display:grid;gap:8px}
§.ln1,§.cl1{width:100%;text-align:left;background:var(--card);border-radius:20px;padding:13px 16px;display:grid;grid-template-columns:1fr 1fr;gap:9px 16px;align-items:center}
§.ln1 b,§.cl1 b{display:block;font-weight:600;line-height:1.3;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
§.ln1 small,§.cl1 small{color:var(--mute);font-size:14px}
§.ln1.s-no,§.ln1.s-miss{opacity:.72}
§.ln1 .pl{justify-self:start}
§.cl1{position:relative}
§.cl1 .ph{position:absolute;top:10px;right:12px}
§.cl1>:first-child{grid-column:1/-1;padding-right:56px}
§.cl1 .bad b{color:#ff97a0}
§.pn{background:var(--card);border-radius:26px;padding:18px}
§.pn h2{font-size:18px}
§.pn>p{color:var(--mute);margin-top:6px}
§.two3{display:grid;gap:20px}
§#rp{display:grid;gap:20px}
§.ch{display:grid;grid-template-columns:auto 1fr;gap:10px;margin-top:18px}
§.gy{display:flex;flex-direction:column;justify-content:space-between;height:190px;margin:-9px 0;font-size:13px;color:var(--mute);text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}
§.gp{display:grid;grid-template-columns:repeat(var(--n),1fr);height:172px;background:linear-gradient(rgba(255,255,255,.12) 0 0) 0 0/100% 1px no-repeat,linear-gradient(rgba(255,255,255,.07) 0 0) 0 50%/100% 1px no-repeat,linear-gradient(rgba(255,255,255,.2) 0 0) 0 100%/100% 1px no-repeat}
§.gc{position:relative;height:100%;cursor:default;display:flex;align-items:flex-end;justify-content:center;padding:0 1px}
§.gc i{display:block;width:100%;max-width:24px;border-radius:4px 4px 0 0;background:var(--or)}
§.gc:hover i,§.gc:focus-visible i{background:var(--am)}
§.gc em{position:absolute;top:calc(100% + 6px);font-style:normal;font-size:13px;color:var(--mute);white-space:nowrap}
§.ch{padding-bottom:24px}
§.hb{display:grid;gap:14px;margin-top:16px}
§.hb>div{display:grid;grid-template-columns:1fr auto;gap:4px 12px;border-radius:8px}
§.hb b{font-variant-numeric:tabular-nums;font-weight:600}
§.hb i{grid-column:1/-1;height:12px;border-radius:4px;background:rgba(255,255,255,.07)}
§.hb u{display:block;height:100%;border-radius:0 4px 4px 0;background:var(--or)}
§.tip{position:fixed;z-index:50;pointer-events:none;background:#fff;color:#141019;font-size:14px;font-weight:600;line-height:1.35;border-radius:12px;padding:8px 12px;max-width:340px;opacity:0;transition:opacity .12s;box-shadow:0 8px 26px rgba(0,0,0,.5)}
§.tip.on{opacity:1}
§details.pn{padding:0}
§details.pn summary{display:flex;align-items:center;gap:14px;padding:16px 18px;cursor:pointer;list-style:none}
§details.pn summary::-webkit-details-marker{display:none}
§details.pn summary h2{flex:1}
§details.pn summary h2 small{font-weight:400;color:var(--mute);font-size:15px;margin-left:8px}
§details.pn summary>b{font-variant-numeric:tabular-nums;font-weight:600}
§details.pn summary .i{color:var(--am);transition:transform .3s var(--out)}
§details.pn[open] summary .i{transform:rotate(45deg)}
§details.pn>form,§.ov{padding:0 18px 18px}
§.ov{overflow-x:auto}
§.ov table{border-collapse:collapse;width:100%}
§.ov th,§.ov td{text-align:right;padding:9px 6px;border-bottom:1px solid var(--line);font-variant-numeric:tabular-nums;font-weight:400}
§.ov th{color:var(--mute);font-size:14px}
§.ov :is(th,td):first-child{text-align:left}
§.sz,§.sb,§.zl{display:grid;gap:16px}
§.snav{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin:0 calc(-1*var(--gut));padding:0 var(--gut)}
§.snav::-webkit-scrollbar{display:none}
§.snav a{flex:none;display:flex;align-items:center;gap:9px;height:46px;padding:0 16px;border-radius:23px;background:rgba(255,255,255,.08);font-weight:500}
§.snav .i{width:19px;height:19px}
§.snav [aria-current]{background:#fff;color:#141019}
§.pn form,§form.pn{display:grid;gap:14px}
§.pn h3{font-size:15px;color:var(--mute);font-weight:500}
§.g{display:grid;grid-template-columns:repeat(auto-fill,minmax(134px,1fr));gap:12px}
§.g2{grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr))}
§.pn label:not(.sw) span{display:block;font-size:14px;color:var(--mute);margin-bottom:5px}
§.pn input:not([role]),§.pn textarea{width:100%;height:48px;border-radius:15px;border:1px solid rgba(255,255,255,.16);background:#07060c;padding:0 14px;font-size:16px;color:inherit;font-family:inherit}
§.pn textarea{height:96px;padding:11px 14px;resize:vertical}
§.pn :is(input,textarea):focus{outline:2px solid var(--sky);border-color:transparent}
§.pn .btn{justify-self:start}
§.pn .sw{margin:0}
§.nw{display:grid;gap:14px}
¶.adm§.poster[aria-checked=false] .tile{filter:grayscale(1) brightness(.5)}
¶.adm§.poster[aria-checked=true] small{color:var(--gr)}
§.yn{display:grid;gap:2px;border-radius:26px;overflow:hidden}
§.yn>*{display:flex;align-items:center;gap:16px;padding:14px 18px;background:var(--card);min-height:60px;text-align:left;width:100%}
§.yn .i{color:var(--am);width:24px;height:24px}
§.yn b{display:block;font-weight:600}
§.yn small{color:var(--mute);font-size:14px;line-height:1.35;display:block}
«(max-width:350px)|§.kpi b{font-size:17px}
§.kpi i{font-size:13px;margin-left:3px}
§.kpi p{padding:12px}»
«(max-width:899px)|§.ahd .btn{width:46px;padding:0;border-radius:23px}
§#a-new span{display:none}
¶.adm§#toast{top:calc(var(--sat) + 12px)}»
«(min-width:700px)|§.kpi{grid-template-columns:repeat(auto-fit,minmax(180px,1fr))}
§.kpi p:last-child:nth-child(odd){grid-column:auto}
§.ln1{grid-template-columns:150px 1.300fr 1.200fr .8fr 170px}
§.cl1{grid-template-columns:1.600fr repeat(2,.8fr) 1fr 1fr auto}
§.cl1>:first-child{grid-column:auto;padding:0}
§.cl1 .ph{position:static}
§.two3{grid-template-columns:1fr 1fr}»
«(min-width:900px)|¶.adm¤{--dockh:0px}
§.ad{grid-template-columns:236px minmax(0,1fr)}
§.abar{display:none}
¶.adm§#toast{top:20px}
§.side{display:flex;flex-direction:column;gap:4px;position:sticky;top:0;height:calc(100*var(--vh));padding:20px 14px 18px;background:#0d0b14;border-right:1px solid var(--line)}
§.side img{margin:0 0 16px 8px}
§.side nav{display:grid;gap:4px;margin-bottom:auto}
§.side :is(a,button){display:flex;align-items:center;gap:12px;min-height:46px;padding:0 14px;border-radius:16px;font-weight:500;text-align:left;transition:background .15s}
§.side :is(a,button):hover{background:rgba(255,255,255,.07)}
§.side [aria-current]{background:rgba(255,255,255,.13);font-weight:600}
§.side [aria-current] .i{color:var(--am)}
§.side em{margin-left:auto}
§.side>:is(a,button){color:var(--mute);font-size:15px;min-height:42px}
§.mn{padding:24px var(--gut) 50px;gap:22px}
§.ahd{grid-template-columns:auto 1fr auto;gap:22px}
§#a-br{grid-column:auto;order:0}
§#a-br .chips{justify-content:flex-start}
§.days,§.tw,§.snav{margin-inline:0;padding-inline:0}
§.sheet .chips{flex-wrap:wrap}»
«(min-width:1180px)|§.board{grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;align-items:start}
§.sz{grid-template-columns:230px minmax(0,760px);gap:30px;align-items:start}
§.snav{display:grid;gap:4px;position:sticky;top:24px}
§.snav a{border-radius:16px;background:none}
§.snav a:hover{background:rgba(255,255,255,.07)}»`;
/** What the page needs to live inside Sayt Studio: an owner's name in place of the mark, texts edited in the studio. */
const OWN = `§§.brand .own{display:block;height:46px;width:auto;max-width:170px;object-fit:contain;border-radius:10px}
§§.wm{display:block;max-width:min(52cqw,300px);font:800 19px/1.1 var(--wide);font-stretch:151%;letter-spacing:-.02em;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;text-shadow:0 2px 12px rgba(7,6,12,.7)}
§§.foot .wm{max-width:100%;font-size:26px;text-align:center}
§§.foot .own{height:72px;width:auto;max-width:220px;object-fit:contain;border-radius:14px}
§§.pass header .own{width:54px;height:54px;object-fit:contain;border-radius:12px}
§§[hidden]{display:none!important}
§§.edit{outline:2px dashed var(--am);outline-offset:6px;border-radius:6px;cursor:text}
§§.edit:focus{outline-style:solid}
§§.more ul:has(li:nth-child(2):last-child),§§.more ul:has(li:only-child){max-width:760px}
§§.btn.dark{background:#150a03}`;
/** The preview: nothing floats over the window of Sayt Studio. */
const NEAR = `html.kl-lock{overflow:hidden}
.kl-all[data-own] .stage{background-image:url(/klub/namuna-tall.webp)}
@media (min-width:900px){.kl-all.live[data-own] .stage{background-image:url(/klub/namuna-wide.webp)}}
@container (min-width:900px){.kl-all:not(.live)[data-own] .stage{background-image:url(/klub/namuna-wide.webp)}}
html:has(.kl-all.live:not(.adm)){background:#07060c;scroll-padding:88px 0 120px}@media (min-width:900px){html:has(.kl-all.live:not(.adm)){scroll-padding:110px 0 40px}}
.kl-all{--vw:1cqw;--vh:8.6px;--lvh:8.6px;background:#07060c;text-align:left;letter-spacing:normal;-webkit-text-size-adjust:100%}
.kl-all.live{--vw:calc(1vw/var(--ui,1));--vh:calc(1svh/var(--ui,1));--lvh:calc(1lvh/var(--ui,1))}
.kl-all:not(.live){container-type:inline-size;isolation:isolate;scroll-margin-top:112px;overflow:clip}
.kl-all:not(.live) .kl-in{position:relative}
.kl-all:not(.live) .edge{display:none}
.kl-all[data-flat] .stop:not(.hero){min-height:0;padding-block:22px}
.kl-all:not(.live) #top{position:absolute}
.kl-all:not(.live) :is(#dock,.sumbar){position:sticky;bottom:14px;margin:0 auto;height:auto}
.kl-all:not(.live) #dock{left:0;transform:none;margin-top:-78px}
.kl-all:not(.live) .sumbar{left:0;transform:none}
.kl-all:not(.live)[data-view=bron] #dock{transform:none}
@container (max-width:899px){.kl-all[data-flat] #dock,.kl-all:not(.live)[data-view=bron] #dock{display:none}.kl-all:not(.live) .wz{padding-bottom:20px}}
@container (min-width:900px){.kl-all:not(.live) #dock{position:absolute;bottom:auto;left:50%;transform:translateX(-50%);margin:0}.kl-all:not(.live) .sumbar{position:relative;bottom:auto;margin:0}}
@container (max-width:365px){.kl-all:not(.live) .tabs a{font-size:12px;letter-spacing:-.02em}}
@media (max-width:365px){.kl-all.live:not(.adm) .tabs a{font-size:12px;letter-spacing:-.02em}}
@container (min-width:900px) and (max-width:1000px){.kl-all:not(.live) .tabs a{padding:0 11px;font-size:15px}.kl-all:not(.live) .tabs a .i{display:none}}`;
const fit = (css: string) => css
  .replace(/«([^|]+)\|([^»]*)»/g, (_, width: string, inner: string) => `@media ${width}{${mark(inner, ":where(.live)")}}@container ${width}{${mark(inner, ":not(:where(.live))")}}`);
const mark = (css: string, when = "") => css.replace(/¶([^§¤]+)§/g, `.kl-all$1${when} :where(.kl-in) `).replace(/¶([^¤]+)¤/g, `.kl-all$1${when}>:where(.kl-in)`).replaceAll("¤", `.kl-all${when}>:where(.kl-in)`).replaceAll("§", `.kl-all${when} :where(.kl-in) `);
const both = (css: string) => mark(fit(css));
export const KLUB_CSS = `${FACES}${both(SITE)}${both(OWN)}${NEAR}`;
/** The panel inside the cabinet: its menu, its screens and its lower bar are three boxes beside Sayt Studio's own pages. */
const CABINET = `.klub-ui .kl-all{min-height:0!important}.klub-ui .kl-all .kl-in{min-height:0}.klub-ui .klub-side .side{position:sticky}
.klub-ui .klub-side .kl-in{height:100%;background:#0d0b14}
@media (min-width:900px){.klub-ui .klub-side{width:236px;flex:none}}
.klub-ui .side .own{height:64px;width:auto;max-width:180px;object-fit:contain;border-radius:12px;margin:0 0 16px 8px}.klub-ui .side .wm{display:block;font:800 21px/1.12 var(--wide);font-stretch:151%;letter-spacing:-.02em;margin:4px 8px 20px;overflow-wrap:anywhere}
.klub-ui .snav a[aria-current],.klub-ui .snav a[aria-current]:hover{background:#fff}.klub-ui:has(.klub-page) .tabs.glass{background-color:rgba(14,12,24,.9)}.klub-ui .side .i{flex:none}.klub-ui #a-br[data-one]{display:none}.klub-ui .pn .btn.bad{justify-self:start}.klub-ui .pn .sw{padding:6px 0}.klub-ui .pn h2+p{margin-top:4px}.klub-ui .g2[hidden]{display:none}.klub-ui .yn a{color:inherit}
@media (max-width:899px){.klub-ui .side{display:none}.klub-ui .ahd{padding-top:0}}`;
export const KLUB_PANEL_CSS = `${FACES}${both(SITE)}${both(PANEL)}${both(OWN)}${NEAR}${CABINET}`;
