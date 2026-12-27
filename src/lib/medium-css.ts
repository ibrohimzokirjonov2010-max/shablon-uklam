/** Styles of the "Medium" design. Everything sits under .md-all, and the page measures its own box, so a preview is drawn like a real screen. */
const FACE = (family: string, file: string, range: string, weight: string) => `@font-face{font-family:'${family}';font-weight:${weight};font-display:swap;src:url(${file}) format('woff2');unicode-range:${range}}`;
const LATIN = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2212", EXT = "U+0100-02BA,U+02BD-02C5,U+1E00-1E9F,U+20A0-20AB", CYR = "U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116";
const FONTS = [["latin", LATIN], ["latin-ext", EXT], ["cyrillic", CYR]].map(([part, range]) => FACE("Tenor Sans", `/medium/tenorsans-${part}.woff2`, range, "400") + FACE("Onest", `/burger505/onest-${part}-wght-normal.woff2`, range, "100 900")).join("");

export const MEDIUM_CSS = `${FONTS}
.md-all{--tile:color-mix(in srgb,var(--ground) 94%,var(--ink));--paper:color-mix(in srgb,var(--ground) 38%,#fff);--ink2:#4d5872;--line:#0f18301f;--gold:#c2964b;--ok:#1f7a4d;--hover:#0f18300d;--stripe:#0f183017;--text:Onest,system-ui,sans-serif;--display:'Tenor Sans',Onest,serif;--ease:cubic-bezier(.2,.8,.2,1);--spring:cubic-bezier(.3,1.5,.5,1);--safe:env(safe-area-inset-bottom,0px);--safe-t:env(safe-area-inset-top,0px);--max:1360px;--pad:18px;background:var(--ground);color:var(--ink);font:400 16px/1.5 var(--text);letter-spacing:normal;text-align:left;-webkit-font-smoothing:antialiased;-webkit-text-size-adjust:100%}
.md-all .md{container-type:inline-size;position:relative;background:var(--ground);--vh:8.5px}
.md-all .md.live{--vh:calc(1svh/var(--ui,1))}
.md-all .md-in{min-height:calc(100*var(--vh))}
html:has(.md-all dialog[open]){overflow:hidden}
.md-all *,.md-all *::before,.md-all *::after{box-sizing:border-box}
.md-all :is(h1,h2,h3,p,ul,li){margin:0;padding:0;list-style:none}
.md-all :is(h1,h2){font:400 1em/1.08 var(--display);letter-spacing:-.01em;text-wrap:balance}
.md-all p{text-wrap:pretty}
.md-all img{display:block;max-width:100%}
.md-all a{color:inherit;text-decoration:none}
.md-all button{background:none;border:0;padding:0;margin:0;font:inherit;color:inherit;letter-spacing:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
.md-all :focus-visible{outline:2.5px solid var(--wine);outline-offset:3px}
.md-all .i{width:22px;height:22px;flex:none}
.md-all .num{font-variant-numeric:tabular-nums}
.md-all .stripes path{fill:none;stroke:var(--stripe);stroke-width:1.4;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.md-all .edit{outline:2px dashed #2f6bff80;outline-offset:5px;border-radius:4px;cursor:text}.md-all .edit:focus{outline-style:solid}
.md-all .glass{background:linear-gradient(180deg,#ffffffb8,#ffffff80);-webkit-backdrop-filter:blur(18px) saturate(180%);backdrop-filter:blur(18px) saturate(180%);box-shadow:inset 0 1px 0 #ffffffb8,inset 0 0 0 .75px #ffffffb8,inset 0 -8px 14px -10px #ffffffb8,0 10px 34px -8px #0f183024,0 1px 3px #0f183024}
.md-all .btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:0 26px;border-radius:999px;font-weight:600;white-space:nowrap;background:var(--navy);color:var(--on);transition:transform .35s var(--spring),background-color .2s,opacity .2s}
.md-all .btn:active{transform:scale(.96)}.md-all .btn.quiet{background:var(--hover);color:var(--ink)}.md-all .btn.wide{width:100%}.md-all .btn[disabled]{opacity:.45;pointer-events:none}
.md-all .round{width:44px;height:44px;border-radius:50%;display:inline-grid;place-items:center;flex:none;transition:transform .35s var(--spring)}.md-all .round:active{transform:scale(.9)}
.md-all .chip{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 18px;border-radius:999px;background:var(--hover);font-weight:500;white-space:nowrap;transition:background-color .2s,color .2s}
.md-all .chip[aria-pressed=true]{background:var(--navy);color:var(--on)}
.md-all .chip i{width:15px;height:15px;border-radius:50%;box-shadow:inset 0 0 0 1px #0f183033,0 0 0 1px #ffffff40}
.md-all .input{width:100%;min-height:50px;padding:12px 16px;border-radius:14px;border:1px solid var(--line);background:#ffffffb3;font:400 16px/1.4 var(--text);color:var(--ink)}
.md-all .input:focus{outline:none;border-color:var(--ink)}.md-all .input::placeholder{color:var(--ink2)}
.md-all .badge{position:absolute;top:3px;right:1px;min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:var(--wine);color:#fff;font:700 11.5px/18px var(--text);text-align:center}
.md-all .wrap{max-width:calc(var(--max) + var(--pad)*2);margin-inline:auto;padding-inline:var(--pad)}
.md-all .sec{padding-block:clamp(44px,7cqw,92px) 0}
.md-all .sec-h{display:flex;align-items:end;justify-content:space-between;gap:16px;margin-bottom:clamp(18px,2.4cqw,32px)}
.md-all .sec-h h2,.md-all .title{font-size:clamp(30px,4.6cqw,56px);overflow-wrap:anywhere}
.md-all .more{display:inline-flex;align-items:center;gap:4px;min-height:44px;font-weight:600;white-space:nowrap}.md-all .more .i{width:18px;transition:transform .2s}.md-all .more:hover .i{transform:translateX(3px)}

.md-all .top{position:sticky;z-index:20;top:0;height:0;pointer-events:none}
.md-all .top-in{display:flex;align-items:center;justify-content:space-between;gap:10px;padding-top:calc(12px + var(--safe-t))}
.md-all .top-in>*{pointer-events:auto}
.md-all .brand{display:flex;align-items:center;gap:11px;min-width:0;height:52px;padding:0 18px 0 14px;border-radius:999px}
.md-all .brand svg{width:32px;flex:none;fill:none;stroke:var(--ink);stroke-width:2.7}.md-all .brand img{width:36px;height:36px;border-radius:10px;object-fit:contain;flex:none}
.md-all .brand b{font:400 18px/1.15 var(--display);letter-spacing:.1em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.md-all .brand.own{padding-left:18px}.md-all .brand.own.pic{padding-left:9px}.md-all .brand.long b{font-size:16px;letter-spacing:.02em}
.md-all .nav{display:none}
.md-all .tools{display:flex;align-items:center;height:52px;border-radius:999px;padding:0 4px;flex:none}.md-all .tools>*{position:relative}
.md-all .only-wide{display:none}

.md-all .hero{position:relative;overflow:clip;isolation:isolate;--h:min(45*var(--vh),420px);padding-top:calc(82px + var(--safe-t))}
.md-all .hero .stripes{position:absolute;z-index:-1;inset:0;width:100%;height:100%;--stripe:#0f18301c}
.md-all .live .hero .stripes path{stroke-dasharray:4200;animation:md-draw 2.2s var(--ease)}
@keyframes md-draw{from{stroke-dashoffset:4200}}
.md-all .hero-grid{display:grid;grid-template-columns:minmax(0,1fr);grid-template-areas:'copy' 'fig' 'rec'}
.md-all .hero-copy{grid-area:copy}.md-all .fig{grid-area:fig}.md-all .receipt{grid-area:rec}
.md-all .hero h1{font-size:clamp(36px,11.4cqw,60px);line-height:1;overflow-wrap:anywhere}
.md-all .hero-copy p{display:none;color:var(--ink2);max-width:36ch}
.md-all .fig{position:relative;height:calc(var(--h) + 14px);margin-top:4px;display:grid;place-items:end center;touch-action:pan-y}
.md-all .fig-in{position:relative;--from:70px}.md-all .fig-in[data-dir='-1']{--from:-70px}.md-all .live .fig-in{animation:md-in .52s var(--ease)}
@keyframes md-in{from{transform:translateX(var(--from)) scale(.97);opacity:0}}
.md-all .fig-in img{max-height:var(--h);width:auto;height:auto;filter:drop-shadow(0 22px 22px #0f18303b);user-select:none;-webkit-user-drag:none}
.md-all .fig.cut img{-webkit-mask-image:linear-gradient(transparent,#000 9%);mask-image:linear-gradient(transparent,#000 9%);filter:none}
.md-all .fig.framed{padding-bottom:14px}.md-all .fig.framed img{height:calc(var(--h) - 14px);max-width:min(76cqw,560px);object-fit:cover;border-radius:26px;filter:none;box-shadow:0 26px 44px -18px #0f183066}
.md-all .dot{position:absolute;width:44px;height:44px;margin:-22px;display:grid;place-items:center;border-radius:50%}
.md-all .dot::before{content:'';width:14px;height:14px;border-radius:50%;background:#fff;box-shadow:0 0 0 5px #ffffff59,0 2px 8px #0f183066;transition:transform .35s var(--spring),background-color .2s}
.md-all .dot:hover::before,.md-all .dot[data-hot=true]::before{transform:scale(1.35);background:var(--wine)}.md-all .dot[data-off=true]::before{opacity:.45}
.md-all .receipt{position:relative;z-index:2;border-radius:28px;padding:16px 18px;margin-top:10px}
.md-all .receipt h2{font-size:23px}.md-all .receipt li{border-bottom:1px solid var(--line)}.md-all .receipt li:last-child{border:0}.md-all .receipt .lead{color:var(--ink2);margin:8px 0 16px}
.md-all .pick{display:flex;align-items:center;gap:12px;min-height:46px;cursor:pointer}
.md-all .pick input{appearance:none;width:24px;height:24px;margin:0;border-radius:50%;border:1.6px solid var(--ink2);flex:none;display:grid;place-items:center;transition:background-color .2s,border-color .2s}
.md-all .pick input::after{content:'';width:11px;height:6px;margin-top:-3px;border:solid var(--on);border-width:0 0 2.2px 2.2px;transform:rotate(-45deg) scale(0);transition:transform .3s var(--spring)}
.md-all .pick input:checked{background:var(--navy);border-color:var(--navy)}.md-all .pick input:checked::after{transform:rotate(-45deg) scale(1)}
.md-all .pick span{flex:1;min-width:0;line-height:1.25}.md-all .pick b{font-weight:600;white-space:nowrap}
.md-all .pick input:not(:checked)~*{color:var(--ink2)}.md-all .pick input:not(:checked)~b{text-decoration:line-through}
.md-all .sum{display:flex;align-items:baseline;justify-content:space-between;gap:12px;padding:12px 0 14px;border-top:1px solid var(--ink)}.md-all .sum strong{font:400 28px/1 var(--display);white-space:nowrap}
.md-all .looks-nav{grid-area:fig;justify-self:end;align-self:center;z-index:2;display:grid;gap:7px;margin-right:-6px}
.md-all .looks-nav button{width:44px;height:min(58px,7*var(--vh));border-radius:14px;background:#ffffff70;display:grid;place-items:end center;overflow:hidden;padding:4px 3px 0;box-shadow:inset 0 0 0 1px #ffffffa0;transition:box-shadow .2s,background-color .2s}
.md-all .looks-nav img{max-height:min(52px,6.3*var(--vh))}.md-all .looks-nav button[data-photo=true]{padding:0}.md-all .looks-nav [data-photo=true] img{width:100%;height:100%;max-height:none;object-fit:cover;border-radius:12px}
.md-all .looks-nav [aria-pressed=true]{background:#fff;box-shadow:0 0 0 2px var(--ink)}

.md-all .cats{display:grid;grid-auto-flow:column;grid-auto-columns:42%;gap:10px;overflow-x:auto;scrollbar-width:none;margin-inline:calc(var(--pad)*-1);padding-inline:var(--pad);scroll-snap-type:x proximity;scroll-padding:var(--pad)}
.md-all .cat{position:relative;scroll-snap-align:start;border-radius:18px;overflow:hidden;aspect-ratio:3/4;background:var(--tile);color:#fff;text-align:left}
.md-all .cat img{width:100%;height:100%;object-fit:cover;transition:transform .8s var(--ease)}.md-all .cat:hover img{transform:scale(1.04)}
.md-all .cat::after{content:'';position:absolute;inset:45% 0 0;background:linear-gradient(transparent,#0b1226d9)}
.md-all .cat span{position:absolute;z-index:1;left:14px;right:14px;bottom:12px;font:400 21px/1.1 var(--display)}.md-all .cat small{display:block;font:400 13.5px/1.4 var(--text);opacity:.9}

.md-all .grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:26px 10px}
.md-all .card{position:relative;display:grid;align-content:start}
.md-all .pic{position:relative;border-radius:18px;overflow:hidden;aspect-ratio:3/4;background:var(--tile)}
.md-all .pic img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.md-all .pic .alt{opacity:0;transition:opacity .35s}
.md-all .noimg{display:grid;place-items:center;width:100%;height:100%;min-height:100%;background:var(--tile);font:400 44px/1 var(--display);color:var(--ink2)}
@media (hover:hover){.md-all .card:hover .alt{opacity:1}}
.md-all .off{position:absolute;left:8px;top:8px;z-index:1;padding:4px 10px;border-radius:99px;background:var(--wine);color:#fff;font-weight:600;font-size:13.5px;line-height:1.4}
.md-all .card .fav{position:absolute;right:6px;top:6px;z-index:2}.md-all .fav[aria-pressed=true] .i{fill:var(--wine);stroke:var(--wine)}
.md-all .card .add{position:absolute;right:6px;bottom:6px;z-index:2}
.md-all .info{padding:11px 2px 0;display:grid;gap:3px}
.md-all .info h3{font-size:15.5px;font-weight:500;line-height:1.3;overflow-wrap:anywhere}.md-all .info h3 button{text-align:left}.md-all .info h3 button::after{content:'';position:absolute;inset:0;z-index:1;border-radius:18px}
.md-all .price{display:flex;flex-wrap:wrap;align-items:baseline;gap:0 9px;font-weight:600}.md-all .price s{font-weight:400;font-size:.88em;color:var(--ink2)}.md-all .price .now{color:var(--wine)}
.md-all .dots{display:flex;gap:5px;margin-top:5px}.md-all .dots i{width:13px;height:13px;border-radius:50%;box-shadow:inset 0 0 0 1px #0f183033}
.md-all .err{color:var(--wine);font-size:14px}

.md-all .trio{background:#0f1830;color:#fff;margin-top:clamp(56px,8cqw,110px);position:relative;overflow:clip;isolation:isolate}
.md-all .trio .stripes{position:absolute;inset:0;width:100%;height:100%;z-index:-1;--stripe:#ffffff14}
.md-all .trio-in{display:grid;padding-top:48px}
.md-all .trio h2{font-size:clamp(34px,5.4cqw,72px)}.md-all .trio p{color:#c3cadb;margin-top:12px;max-width:40ch}
.md-all .cost{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 16px;margin-top:22px}.md-all .cost b{font:400 clamp(36px,5cqw,58px)/1 var(--display)}.md-all .cost s{color:#a9b3c9;font-size:18px}
.md-all .trio .btn{background:#fff;color:#0f1830;margin-top:22px}
.md-all .men{display:flex;justify-content:center;align-items:end;margin-top:26px;height:min(92cqw,640px)}
.md-all .men button{height:100%;flex:0 1 40%;min-width:0;display:grid;grid-template-columns:minmax(0,1fr);place-items:end center;transition:opacity .4s,transform .6s var(--ease);transform-origin:bottom;opacity:.5;transform:scale(.86);margin-inline:-4%}
.md-all .men img{max-height:min(92cqw,640px);max-width:none;height:100%;width:auto;-webkit-mask-image:linear-gradient(transparent,#000 9%);mask-image:linear-gradient(transparent,#000 9%)}
.md-all .men [aria-pressed=true]{opacity:1;transform:none;z-index:1}

.md-all .sizes-big{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin-bottom:22px}
.md-all .sizes-big button{min-height:62px;border-radius:16px;font:400 clamp(23px,3.4cqw,42px)/1 var(--display);background:var(--hover);transition:background-color .2s,color .2s}.md-all .sizes-big [aria-pressed=true]{background:var(--navy);color:var(--on)}
.md-all .count{color:var(--ink2);margin-bottom:16px}
.md-all .rail{display:grid;grid-auto-flow:column;grid-auto-columns:46%;gap:10px;overflow-x:auto;scrollbar-width:none;margin-inline:calc(var(--pad)*-1);padding-inline:var(--pad);scroll-snap-type:x proximity;scroll-padding:var(--pad)}.md-all .rail>*{scroll-snap-align:start}

.md-all .shop{display:grid;grid-template-columns:minmax(0,1fr);gap:26px}
.md-all .shop-pic{border-radius:24px;overflow:hidden;aspect-ratio:4/4.6}.md-all .shop-pic img{width:100%;height:100%;object-fit:cover}
.md-all .facts{display:grid;margin-top:22px}.md-all .facts>*{display:flex;align-items:center;gap:16px;min-height:66px;padding-block:12px;border-bottom:1px solid var(--line)}
.md-all .facts b{display:block;font-weight:600;overflow-wrap:anywhere}.md-all .facts span{display:block;color:var(--ink2);font-size:15px}
.md-all .facts .open{display:flex;align-items:center;gap:8px;font-weight:600;color:var(--ok)}.md-all .open::before{content:'';width:9px;height:9px;border-radius:50%;background:currentColor}.md-all .facts .open.shut{color:var(--wine)}
.md-all .acts{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px}
.md-all .foot{margin-top:clamp(60px,9cqw,120px);border-top:1px solid var(--line);padding-block:30px;display:flex;flex-wrap:wrap;justify-content:space-between;gap:20px 40px;color:var(--ink2);font-size:15px}
.md-all .foot nav{display:flex;flex-wrap:wrap;gap:2px 24px}.md-all .foot :is(a,button){min-height:44px;display:inline-flex;align-items:center}.md-all .foot :is(a,button):hover{color:var(--ink)}

.md-all .page{padding-top:calc(92px + var(--safe-t))}
.md-all .bar{position:sticky;top:calc(70px + var(--safe-t));z-index:10;display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin:18px calc(var(--pad)*-1) 20px;padding:5px var(--pad)}
.md-all .bar .chip{flex:none}.md-all .bar .chip:not([aria-pressed=true]){background:#fffc;box-shadow:0 1px 4px #0f183014}
.md-all .empty{padding:60px 0;display:grid;justify-items:center;gap:14px;text-align:center}.md-all .empty>.i{width:44px;height:44px;color:var(--ink2)}.md-all .empty h2{font-size:28px}.md-all .empty p{color:var(--ink2);max-width:38ch}

.md-all .gal{position:relative}.md-all .gal-in{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none}
.md-all .gal-in>*{flex:0 0 100%;width:100%;aspect-ratio:3/4;object-fit:cover;scroll-snap-align:center;background:var(--tile)}
.md-all .gal-n{position:absolute;right:14px;bottom:44px;padding:4px 12px;border-radius:99px;font-size:14px;font-weight:600}
.md-all .pp-top{position:sticky;z-index:19;top:0;height:0;pointer-events:none}.md-all .pp-top>div{display:flex;gap:8px;padding:calc(12px + var(--safe-t)) var(--pad) 0}.md-all .pp-top .round{pointer-events:auto;position:relative;width:48px;height:48px}.md-all .pp-top .round:first-child{margin-right:auto}
.md-all .pp-info{position:relative;background:var(--ground);border-radius:28px 28px 0 0;margin-top:-28px;padding:26px var(--pad) 0}
.md-all .pp-info h1{font-size:clamp(30px,3.6cqw,48px);overflow-wrap:anywhere}.md-all .pp-info>.price{font-size:23px;margin-top:10px}.md-all .pp-info .desc{margin-top:16px;color:var(--ink2);max-width:52ch;white-space:pre-line}
.md-all .opt{margin-top:24px}.md-all .opt-h{display:flex;justify-content:space-between;gap:12px;margin-bottom:10px}.md-all .opt-h b{font-weight:600}.md-all .opt-h span{color:var(--ink2)}
.md-all .opts{display:flex;flex-wrap:wrap;gap:8px}
.md-all .sw{display:flex;flex-wrap:wrap;gap:9px}.md-all .sw button{width:62px;height:78px;border-radius:14px;overflow:hidden;background:var(--tile);transition:box-shadow .2s}.md-all .sw img{width:100%;height:100%;object-fit:cover}.md-all .sw [aria-pressed=true]{box-shadow:0 0 0 2px var(--ground),0 0 0 4px var(--ink)}
.md-all .sizes{display:grid;grid-template-columns:repeat(auto-fill,minmax(64px,1fr));gap:8px}
.md-all .sz{position:relative;min-height:52px;border-radius:14px;background:#ffffffb0;font-weight:600;box-shadow:inset 0 0 0 1px var(--line);transition:background-color .2s,color .2s;padding:0 10px}.md-all .sz small{display:block;font-weight:500;font-size:12px;line-height:1.1;color:var(--wine)}
.md-all .sz.long{grid-column:span 2}.md-all .sz[aria-pressed=true]{background:var(--navy);color:var(--on)}.md-all .sz[aria-pressed=true] small{color:inherit;opacity:.85}.md-all .sz[disabled]{color:var(--ink2);background:none;text-decoration:line-through;cursor:default}
.md-all .nudge{animation:md-nudge .4s}@keyframes md-nudge{25%{transform:translateX(-7px)}50%{transform:translateX(6px)}75%{transform:translateX(-3px)}}
.md-all .pp-acts{display:none}
.md-all .buybar{position:sticky;z-index:21;margin:26px 12px 0;bottom:calc(12px + var(--safe));border-radius:34px;padding:7px 7px 7px 22px;display:flex;align-items:center;justify-content:space-between;gap:14px}.md-all .buybar .price{flex-direction:column;line-height:1.2;font-size:17px}.md-all .buybar .btn{flex:1;max-width:240px}
.md-all .links{margin-top:24px;border-top:1px solid var(--line)}.md-all .links>*{display:flex;width:100%;text-align:left;align-items:center;gap:14px;min-height:58px;border-bottom:1px solid var(--line);font-weight:500}.md-all .links .i:last-child{margin-left:auto;width:18px;opacity:.5}

.md-all .lookgrid{display:grid;gap:14px;grid-template-columns:repeat(2,minmax(0,1fr))}
.md-all .lk{position:relative;border-radius:22px;overflow:hidden;aspect-ratio:3/4.6;background:var(--tile);color:#fff;text-align:left}.md-all .lk img{width:100%;height:100%;object-fit:cover;transition:transform .8s var(--ease)}.md-all .lk:hover img{transform:scale(1.03)}
.md-all .lk::after{content:'';position:absolute;inset:50% 0 0;background:linear-gradient(transparent,#0b1226e0)}.md-all .lk span{position:absolute;z-index:1;inset:auto 14px 14px;font:400 21px/1.12 var(--display)}.md-all .lk small{display:block;margin-top:5px;font:500 15px/1.3 var(--text)}
.md-all .lp{display:grid;grid-template-columns:minmax(0,1fr);gap:24px}.md-all .lp-pic{border-radius:24px;overflow:hidden}.md-all .lp-pic img{width:100%}
.md-all .litem{display:grid;grid-template-columns:84px minmax(0,1fr);gap:14px;padding-block:16px;border-bottom:1px solid var(--line)}.md-all .litem img,.md-all .litem .noimg{border-radius:12px;aspect-ratio:3/4;object-fit:cover;width:84px;min-height:0;height:auto}
.md-all .litem h3{font-size:16px;font-weight:600;line-height:1.3}.md-all .litem .sizes{margin-top:10px;grid-template-columns:repeat(auto-fill,minmax(46px,1fr));gap:6px}.md-all .litem .sz{min-height:44px;font-size:14px;padding:0 4px}.md-all .litem.no{opacity:.6}
.md-all .litem-h{display:flex;justify-content:space-between;gap:10px}
.md-all .switch{appearance:none;width:50px;height:30px;border-radius:99px;background:#0f183033;position:relative;margin:0;flex:none;cursor:pointer;transition:background-color .25s}.md-all .switch::before{content:'';position:absolute;inset:3px auto 3px 3px;width:28px;border-radius:99px;background:#fff;box-shadow:0 2px 6px #0f183040;transition:transform .35s var(--spring)}.md-all .switch::after{content:'';position:absolute;inset:-7px 0}.md-all .switch:checked{background:var(--navy)}.md-all .switch:checked::before{transform:translateX(16px)}

@container (max-width:859px){.md-all .bare .top{display:none}.md-all .lp.page{padding-top:0}.md-all .lp-pic{margin-inline:calc(var(--pad)*-1);border-radius:0 0 28px 28px}}
@container (max-width:359px){.md-all .looks-nav button{width:38px}.md-all .brand b{font-size:16px;letter-spacing:.05em}.md-all .sum strong{font-size:25px}}
@container (min-width:700px){.md-all .grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:34px 16px}.md-all .rail{grid-auto-columns:25%;gap:16px}.md-all .sizes-big{gap:10px}.md-all .sizes-big button{min-height:96px}.md-all .cats{grid-auto-columns:26%}}
@container (min-width:860px){
.md-all .wrap,.md-all .pp,.md-all .bar,.md-all .cats,.md-all .rail{--pad:40px}
.md-all .only-wide{display:inline-grid}
.md-all .nav{display:flex;height:52px;border-radius:999px;padding:4px}.md-all .nav button{display:grid;place-items:center;padding:0 20px;border-radius:999px;font-weight:500;transition:background-color .2s}.md-all .nav button:hover{background:var(--hover)}.md-all .nav button[aria-current]{background:var(--navy);color:var(--on)}
.md-all .hero{--h:min(80*var(--vh),780px);min-height:min(100*var(--vh),960px);padding-top:96px}
.md-all .hero-grid{grid-template:'copy fig rec' 1fr 'nav fig rec' auto/minmax(0,1fr) minmax(250px,.92fr) minmax(290px,.62fr);column-gap:12px;min-height:min(calc(100*var(--vh) - 96px),864px)}
.md-all .hero-copy{align-self:center}.md-all .hero h1{font-size:clamp(48px,6.3cqw,104px);margin-right:-40px;position:relative}.md-all .hero-copy p{display:block;font-size:18px;margin-top:24px}
.md-all .fig{height:auto;align-self:end;margin:0}.md-all .receipt{align-self:center;margin:0 0 0 -36px;padding:26px 26px 24px}.md-all .receipt h2{font-size:28px}
.md-all .fig.framed{align-self:center;padding:0}.md-all .fig.framed img{height:auto;max-height:calc(68*var(--vh));aspect-ratio:3/4;max-width:100%}
.md-all .looks-nav{grid-area:nav;justify-self:start;display:flex;gap:8px;margin:0 0 34px}.md-all .looks-nav button{width:66px;height:88px;border-radius:18px;padding:6px 4px 0}.md-all .looks-nav img{max-height:78px}.md-all .looks-nav [data-photo=true] img{border-radius:18px}
.md-all .cats{grid-auto-flow:row;grid-template-columns:repeat(var(--n,6),1fr);gap:14px;margin:0;padding:0;overflow:visible}
.md-all .trio-in{grid-template-columns:.8fr 1.2fr;align-items:end;padding-top:0}.md-all .trio-copy{align-self:center;padding-block:60px}.md-all .men{height:640px;margin-top:50px}.md-all .men img{max-height:590px}
.md-all .shop:not(.solo){grid-template-columns:1fr 1fr;gap:70px;align-items:center}.md-all .shop.solo{max-width:680px}.md-all .shop-pic{aspect-ratio:5/5.4}
.md-all .page{padding-top:120px}
.md-all .pp{display:grid;grid-template-columns:1.15fr .85fr;gap:56px;padding:110px var(--pad) 0;max-width:calc(var(--max) + var(--pad)*2);margin:auto;align-items:start}
.md-all .gal-in{display:grid;grid-template-columns:1fr 1fr;gap:12px;overflow:visible}.md-all .gal-in>*{border-radius:20px}.md-all .gal-in>:first-child:last-child,.md-all .gal-in>:first-child:nth-last-child(odd){grid-column:1/-1}.md-all :is(.gal-n,.pp-top,.buybar){display:none}
.md-all .pp-info{position:sticky;top:100px;margin:0;padding:0;background:none}.md-all .pp-acts{display:flex;gap:10px;margin-top:28px}.md-all .pp-acts .btn:first-child{flex:1}.md-all .pp-acts .round{width:52px;height:52px;background:var(--hover)}
.md-all .lookgrid{grid-template-columns:repeat(4,1fr);gap:20px}
.md-all .lp{grid-template-columns:.9fr 1fr;gap:60px;align-items:start}.md-all .lp-pic{position:sticky;top:100px}.md-all .lp-pic img{max-height:calc(82*var(--vh));object-fit:cover}
}
@container (min-width:1100px){.md-all .grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:44px 20px}}

.md-all dialog{border:0;padding:0;margin:auto auto 0;width:min(100%,560px);max-width:none;max-height:none;background:none;color:inherit;overflow:visible}
.md-all dialog::backdrop{background:#0a102273;animation:md-fade .25s}
.md-all .sheet-in{background:var(--paper);border-radius:30px 30px 0 0;padding:0 20px calc(22px + var(--safe));max-height:calc(90dvh/var(--ui,1));overflow:auto;scrollbar-width:none;overscroll-behavior:contain;animation:md-rise .42s var(--ease)}
.md-all .grab{position:sticky;top:0;z-index:3;display:grid;place-items:center;height:28px;margin:0 -20px;touch-action:none;cursor:grab;background:linear-gradient(var(--paper) 60%,transparent)}.md-all .grab i{width:38px;height:5px;border-radius:9px;background:var(--ink);opacity:.2}
.md-all .sheet-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:16px}.md-all .sheet-head h2{font-size:26px;min-width:0;overflow-wrap:anywhere}
.md-all .sheet-foot{position:sticky;bottom:calc(-22px - var(--safe));margin:22px -20px calc(-22px - var(--safe));padding:14px 20px calc(18px + var(--safe));background:linear-gradient(transparent,var(--paper) 22%);display:flex;gap:10px;z-index:2}.md-all .sheet-foot .btn:last-child{flex:1}
.md-all .fgroup{padding-block:16px;border-top:1px solid var(--line)}.md-all .fgroup>b{display:block;margin-bottom:10px;font-weight:600}
.md-all .sres{display:grid;grid-template-columns:60px minmax(0,1fr);gap:14px;align-items:center;width:100%;text-align:left;padding-block:8px;border-bottom:1px solid var(--line)}.md-all .sres img,.md-all .sres .noimg{width:60px;height:80px;min-height:0;border-radius:10px;object-fit:cover}
@media (min-width:760px){.md-all dialog{margin:auto}.md-all .sheet-in{border-radius:30px;padding:0 28px 28px;animation-name:md-pop}.md-all .sheet-foot{margin-inline:-28px;padding-inline:28px;bottom:-28px;margin-bottom:-28px}}
@keyframes md-rise{from{transform:translateY(100%)}}@keyframes md-pop{from{transform:scale(.94);opacity:0}}@keyframes md-fade{from{opacity:0}}
.md-all .toast{position:fixed;z-index:60;top:calc(14px + var(--safe-t));left:50%;translate:-50% 0;display:flex;align-items:center;gap:12px;width:max-content;max-width:calc(100vw/var(--ui,1) - 32px);min-height:50px;padding:8px 20px 8px 14px;border-radius:26px;background:#0b1020;color:#fff;font-weight:500;font-size:15px;line-height:1.35;box-shadow:0 14px 40px #0b102059;animation:md-toast .5s var(--spring)}
.md-all .toast .i{color:#7fd6a6}.md-all .toast.bad .i{color:#ff9fb0}.md-all .toast button{color:#f0cf95;font-weight:600;min-height:40px;padding:0 6px}
@keyframes md-toast{from{transform:translateY(-30px) scale(.5);opacity:0}}
.md-all .sheet-in .say{color:var(--wine);font-weight:600;margin-top:12px}

.md-all .dock{display:none}
@media (max-width:859px){.md-all .md.live.docked{padding-bottom:calc(96px + var(--safe))}
.md-all .dock{position:fixed;z-index:20;left:14px;right:14px;bottom:calc(12px + var(--safe));max-width:460px;margin:auto;display:grid;grid-auto-flow:column;grid-auto-columns:1fr;padding:5px;border-radius:99px;background:linear-gradient(180deg,#ffffffb8,#ffffff90);-webkit-backdrop-filter:blur(18px) saturate(180%);backdrop-filter:blur(18px) saturate(180%);box-shadow:0 12px 34px #0f183033,0 2px 6px #0f18301f,inset 0 1px 1px #fff,inset 0 0 0 .75px #ffffffb8;touch-action:none;user-select:none;-webkit-user-select:none;transition:transform .45s var(--ease);transform-origin:50% 100%}}
.md-all .dock.lens{backdrop-filter:url(#dn-lens) blur(5px) saturate(170%)}
.md-all .dock.compact{transform:scale(.94)}
.md-all .dock .drop{position:absolute;top:5px;bottom:5px;left:5px;width:calc((100% - 10px)/var(--n));border-radius:99px;background:#ffffffb0;box-shadow:inset 0 0 0 .75px #fff,0 2px 10px #0f183022;will-change:transform;pointer-events:none}
.md-all .dock.held .drop{background:linear-gradient(180deg,#ffffffb3,#ffffff40 38%,#ffffff40 66%,#ffffff99);box-shadow:inset 0 0 0 1px #ffffffe6,inset 5px 0 8px -5px #6f9dff80,inset -5px 0 8px -5px #ff8fa880,0 10px 24px -8px #0f183059}
.md-all .dock button{position:relative;display:grid;justify-items:center;align-content:center;gap:1px;min-height:56px;border-radius:99px;font-size:11.5px;font-weight:500;line-height:1.3;white-space:nowrap;transition:color .2s}
.md-all .dock button[aria-current]{color:var(--wine)}.md-all .dock .ic{width:23px;height:23px}.md-all .dock .badge{top:4px;right:calc(50% - 24px)}
@media (max-width:359px){.md-all .dock button{font-size:10.5px}}
@media (prefers-reduced-motion:reduce){.md-all *,.md-all *::before,.md-all *::after{animation-duration:.01ms!important;transition-duration:.01ms!important}}
@media (prefers-reduced-transparency:reduce){.md-all .glass,.md-all .dock{background:var(--paper)!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}}
`;
