/** Look of the "Oyna" design: the stylesheet of the Beauty Studio 24 site. The page is measured by its container, so previews work too; the menu and the booking window lie over the window itself. */
export const BEAUTY_CSS = `
@font-face {font-family: 'Golos Text';font-style: normal;font-weight: 400 600;font-display: swap;src: url(/beauty24/golos-cyrillic.woff2) format('woff2');unicode-range: U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116;}
@font-face {font-family: 'Golos Text';font-style: normal;font-weight: 400 600;font-display: swap;src: url(/beauty24/golos-latin-ext.woff2) format('woff2');unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF;}
@font-face {font-family: 'Golos Text';font-style: normal;font-weight: 400 600;font-display: swap;src: url(/beauty24/golos-latin.woff2) format('woff2');unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;}
@font-face {font-family: 'Prata';font-style: normal;font-weight: 400;font-display: swap;src: url(/beauty24/prata-cyrillic.woff2) format('woff2');unicode-range: U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116;}
@font-face {font-family: 'Prata';font-style: normal;font-weight: 400;font-display: swap;src: url(/beauty24/prata-latin.woff2) format('woff2');unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;}
.bs-all{--deep:color-mix(in srgb,var(--green) 57%,#000);--pale:color-mix(in srgb,var(--blush) 52%,#fff);--brass:#d2b67e;--light:#e3f1ff;--soft:color-mix(in srgb,var(--green) 82%,#fff);--line:color-mix(in srgb,var(--green) 17%,transparent);--serif:Prata,Georgia,serif;--sans:"Golos Text",system-ui,sans-serif;--spring:cubic-bezier(.3,1.35,.5,1);--ease:cubic-bezier(.32,.72,0,1);--pad:20px}
.bs-all *{box-sizing:border-box;margin:0}
.bs-all img{display:block;width:100%;height:auto}
.bs-all a{color:inherit}
.bs-all button,.bs-all input{font:inherit;color:inherit}
.bs-all button{cursor:pointer;border:0;background:none;touch-action:manipulation}
.bs-all a,.bs-all button{-webkit-tap-highlight-color:transparent}
.bs-all :focus-visible{outline:2px solid var(--green);outline-offset:3px}
.bs-all svg{fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;width:24px;height:24px}
.bs-all h1,.bs-all h2,.bs-all h3{font-family:var(--serif);font-weight:400;text-wrap:balance;line-height:1.12}
.bs-all h2{font-size:clamp(34px,5cqw,56px);margin-bottom:28px}
.bs-all .wrap{padding-inline:max(var(--pad),calc((100cqw - 1160px)/2))}
.bs-all section{padding-block:72px 0}
.bs-all .btn{display:block;width:100%;min-height:54px;padding:15px 28px;border-radius:30px;background:var(--green);color:var(--pale);text-align:center;text-decoration:none;font-weight:500;line-height:24px;transition:transform .35s var(--spring)}
.bs-all .fab:active{transform:scale(.96)}
.bs-all .btn:active{transform:scale(.96)}
.bs-all .quiet{background:color-mix(in srgb,var(--green) 9%,transparent);color:var(--green)}
.bs-all .glass{background:linear-gradient(#ffffffc7,#ffffffa3);-webkit-backdrop-filter:blur(22px) saturate(1.9);backdrop-filter:blur(22px) saturate(1.9);box-shadow:inset 0 1px 0 #ffffffd9,inset 0 0 0 .5px #ffffff99,inset 0 -1px 1px #ffffff66,0 10px 34px color-mix(in srgb,var(--deep) 20%,transparent),0 1px 3px color-mix(in srgb,var(--deep) 12%,transparent)}
.bs-all .top{position:absolute;inset:0 0 auto;z-index:5;display:flex;justify-content:space-between;align-items:center;padding:calc(14px + env(safe-area-inset-top)) max(var(--pad),calc((100cqw - 1160px)/2)) 0}
.bs-all .mark{width:58px}
.bs-all .lang{width:46px;height:46px;border-radius:50%;font-size:15px;font-weight:500}
.bs-all .hero{padding:calc(84px + env(safe-area-inset-top)) var(--pad) 0;display:grid;gap:30px}
.bs-all h1{font-size:clamp(44px,13cqw,60px);line-height:1.04;letter-spacing:-.01em}
.bs-all .hero-text p{margin:16px 0 22px;max-width:32ch}
.bs-all .mirror{position:relative;border-radius:999px 999px 0 0;padding:9px 9px 0;background:#fff;animation:bs-lit 1.6s .25s both}
.bs-all .mirror img{aspect-ratio:4/5;object-fit:cover;object-position:50% 60%}
@keyframes bs-lit{0%{background:#d9cbbf;box-shadow:0 0 0 #fff0}
35%{background:#fff;box-shadow:0 0 30px 6px #fffc}
45%{background:#e4d8ce;box-shadow:0 0 0 #fff0}
100%{background:#fff;box-shadow:0 0 46px 12px #ffffffd9,0 0 6px 1px var(--light)}
}
.bs-all .facts{list-style:none;padding:0;display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.bs-all .facts b{display:block;font:400 27px/1.2 var(--serif)}
.bs-all .facts span{display:block;font-size:14px;line-height:1.35;color:var(--soft);margin-top:4px}
.bs-all .services button{display:grid;grid-template-columns:76px 1fr 22px;gap:18px;align-items:center;width:100%;text-align:left;padding:14px 0;border-bottom:1px solid var(--line)}
.bs-all .services img{height:96px;object-fit:cover;object-position:50% 40%;border-radius:40px 40px 0 0}
.bs-all .services strong{display:block;font:400 25px/1.2 var(--serif)}
.bs-all .services span{display:block;font-size:15px;line-height:1.4;color:var(--soft);margin-top:3px}
.bs-all .services em{display:block;font-style:normal;font-weight:500;margin-top:4px}
.bs-all .services svg{width:20px;opacity:.55}
.bs-all .note{margin-top:20px;font-size:15px;color:var(--soft)}
.bs-all .note a,.bs-all .more{color:var(--green);font-weight:500;text-underline-offset:4px}
.bs-all .rail{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;scroll-padding-inline:max(var(--pad),calc((100cqw - 1160px)/2));padding-inline:max(var(--pad),calc((100cqw - 1160px)/2))}
.bs-all .rail::-webkit-scrollbar{display:none}
.bs-all .rail figure{flex:0 0 min(78cqw,360px);scroll-snap-align:start}
.bs-all .rail img{aspect-ratio:3/4;object-fit:cover;border-radius:28px}
.bs-all .rail figcaption{margin-top:12px;font-weight:500}
.bs-all .seg{display:flex;background:color-mix(in srgb,var(--green) 9%,transparent);border-radius:24px;padding:3px;margin-bottom:18px;max-width:460px}
.bs-all .seg button{flex:1;min-height:44px;border-radius:22px;font-size:15px;font-weight:500;padding:0 6px;transition:background .25s}
.bs-all .seg [aria-pressed=true]{background:var(--pale);box-shadow:0 2px 8px color-mix(in srgb,var(--deep) 14%,transparent)}
.bs-all .works{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:18px}
.bs-all .works img{aspect-ratio:3/4;object-fit:cover;object-position:50% 35%;border-radius:22px}
.bs-all .reviews{background:var(--deep);color:var(--blush);margin-top:80px;padding-block:72px}
.bs-all .reviews .more{color:var(--brass);display:inline-block;padding-block:10px}
.bs-all .quotes{display:grid;gap:36px;margin-bottom:28px}
.bs-all blockquote{font:400 23px/1.42 var(--serif)}
.bs-all figcaption{margin-top:12px}
.bs-all .quotes figcaption{color:var(--brass);font-size:15px}
.bs-all .reviews :focus-visible{outline-color:var(--brass)}
.bs-all .contact{display:grid;gap:32px}
.bs-all .contact img{border-radius:28px;aspect-ratio:1;object-fit:cover;object-position:50% 25%}
.bs-all .contact h2{margin-bottom:16px}
.bs-all .status{font-weight:500;display:flex;align-items:center;gap:9px;margin-bottom:8px}
.bs-all .status::before{content:"";width:9px;height:9px;border-radius:50%;background:#a5552f}
.bs-all .status.on::before{background:#3d8a5c}
.bs-all address{font-style:normal}
.bs-all .metro{color:var(--soft);font-size:15px}
.bs-all .list{margin-top:20px;background:var(--pale);border-radius:26px;padding:0 20px}
.bs-all .list a{display:flex;justify-content:space-between;align-items:center;gap:12px;min-height:58px;text-decoration:none;font-weight:500}
.bs-all .list a+a{border-top:1px solid var(--line)}
.bs-all .list small{font-size:15px;font-weight:400;color:var(--soft)}
.bs-all .dock{position:fixed;z-index:20;inset:auto 0 calc(12px + env(safe-area-inset-bottom));display:flex;gap:9px;justify-content:center;padding-inline:14px;pointer-events:none}
.bs-all .dock>*{pointer-events:auto}
.bs-all .tabs{position:relative;display:flex;flex:1;max-width:400px;height:66px;padding:5px;border-radius:33px;touch-action:none;user-select:none;-webkit-user-select:none;transition:height .45s var(--ease)}
.bs-all .tabs a{position:relative;flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;text-decoration:none;font-size:11px;line-height:14px;font-weight:500;border-radius:28px;-webkit-user-drag:none}
.bs-all .tabs span,.bs-all .fab span{transition:opacity .25s,max-height .4s var(--ease);max-height:14px;overflow:hidden}
.bs-all .lens{position:absolute;top:5px;bottom:5px;left:0;width:var(--w,80px);transform:translateX(var(--x,5px));border-radius:28px;background:color-mix(in srgb,var(--green) 12%,transparent);box-shadow:inset 0 1px 1px #ffffffb3,inset 0 0 0 .5px #ffffff80;transition:transform .5s var(--spring),scale .3s var(--spring)}
.bs-all .drag .lens{scale:1.07 1.12;transition-duration:.12s,.3s}
.bs-all .fab{width:74px;height:66px;border-radius:33px;background:var(--green);color:var(--pale);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:11px;line-height:14px;font-weight:500;padding:0;box-shadow:inset 0 0 0 1px #ffffff38,0 10px 30px color-mix(in srgb,var(--deep) 35%,transparent);transition:height .45s var(--ease),transform .35s var(--spring)}
.bs-all .dock.mini .tabs,.bs-all .dock.mini .fab{height:52px}
.bs-all .dock.mini .tabs span,.bs-all .dock.mini .fab span{opacity:0;max-height:0}
.bs-all .sheet{border:0;padding:0;margin:auto auto var(--kb,0px);width:100%;max-width:560px;max-height:calc(94dvh/var(--ui,1) - var(--kb,0px));background:var(--pale);color:var(--green);border-radius:38px 38px 0 0;overflow:hidden;transform:translateY(100%);transition:transform .55s var(--ease)}
.bs-all .sheet[open]{display:flex;flex-direction:column}
.bs-all .sheet.in{transform:translateY(var(--y,0))}
.bs-all .sheet.hold{transition:none}
.bs-all .sheet::backdrop{background:color-mix(in srgb,var(--deep) 45%,transparent);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);opacity:0;transition:opacity .45s}
.bs-all .sheet.in::backdrop{opacity:1}
.bs-all .grab{position:relative;flex:none;padding:22px 16px 8px;display:flex;gap:18px;justify-content:space-between;align-items:center;touch-action:none;cursor:grab}
.bs-all .grab i{position:absolute;top:8px;left:50%;width:38px;height:5px;margin-left:-19px;border-radius:3px;background:color-mix(in srgb,var(--green) 27%,transparent)}
.bs-all .round{flex:none;width:44px;height:44px;border-radius:50%;background:color-mix(in srgb,var(--green) 8%,transparent);display:grid;place-items:center;padding:0;transition:transform .35s var(--spring),opacity .25s}
.bs-all .round svg{width:20px}
.bs-all .round:active{transform:scale(.9)}
.bs-all .back:disabled{opacity:0;pointer-events:none}
.bs-all .bar{display:flex;gap:6px;width:120px}
.bs-all .bar b{flex:1;height:4px;border-radius:2px;background:color-mix(in srgb,var(--green) 14%,transparent);overflow:hidden}
.bs-all .bar b::after{content:"";display:block;height:100%;border-radius:2px;background:var(--green);transform:scaleX(0);transform-origin:0 0;transition:transform .5s var(--ease)}
.bs-all .bar b.on::after{transform:none}
.bs-all .view{flex:0 1 auto;min-height:0;overflow:hidden auto;overscroll-behavior:contain;padding:10px 20px 6px}
.bs-all .view h2{font-size:33px;margin-bottom:20px;outline:0}
.bs-all .pick{position:relative;display:block}
.bs-all .pick input{position:absolute;inset:0;width:100%;height:100%;opacity:0;margin:0;cursor:pointer;z-index:1}
.bs-all .pick>span{display:block;transition:background .25s,color .25s,transform .4s var(--spring),box-shadow .3s}
.bs-all .pick:active>span{transform:scale(.95)}
.bs-all .pick :focus-visible+span{outline:2px solid var(--green);outline-offset:3px}
.bs-all .cards{display:grid;grid-template-columns:1fr 1fr;gap:20px 12px;padding:6px 6px 14px}
.bs-all .cards .pick>span{text-align:center}
.bs-all .cards .arch{display:block;padding:5px 5px 0;border-radius:999px 999px 0 0;background:#fff;transition:box-shadow .45s}
.bs-all .cards img{height:clamp(120px,19dvh,176px);object-fit:cover;object-position:50% 35%;border-radius:999px 999px 0 0}
.bs-all .cards :checked+span .arch{box-shadow:0 0 0 2px var(--green),0 0 30px 6px #fff}
.bs-all .cards strong{display:block;font:400 22px/1.2 var(--serif);margin-top:10px}
.bs-all .cards small{display:block;font-size:14px;line-height:20px;color:var(--soft)}
.bs-all .month{font-weight:500;margin-bottom:10px}
.bs-all .cal{background:#fff;border-radius:26px;padding:16px 12px 12px;margin-bottom:20px}
.bs-all .month{padding-left:8px}
.bs-all .week,.bs-all .grid{display:grid;grid-template-columns:repeat(7,1fr);text-align:center}
.bs-all .week{font-size:13px;color:var(--soft);margin-bottom:4px}
.bs-all .grid .pick>span{height:44px;line-height:44px;max-width:44px;margin:auto;border-radius:50%;font-variant-numeric:tabular-nums}
.bs-all .grid .today>span{box-shadow:inset 0 0 0 1.5px var(--brass)}
.bs-all .label,.bs-all .field span{font-weight:500;font-size:15px;margin-bottom:10px}
.bs-all .times{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding-bottom:10px}
.bs-all .times .pick>span{text-align:center;padding:11px 8px;border-radius:24px;background:#fff;line-height:24px;font-variant-numeric:tabular-nums}
.bs-all .grid :checked+span,.bs-all .times :checked+span{background:var(--green);color:var(--pale)}
.bs-all .pick :disabled{cursor:default}
.bs-all .pick :disabled+span{opacity:.32}
.bs-all .field{display:block;margin-bottom:18px}
.bs-all .field span{display:block}
.bs-all .field input{width:100%;height:58px;border:1.5px solid transparent;border-radius:20px;background:#fff;padding:0 20px;font-size:18px;transition:border-color .2s}
.bs-all .field input:focus{outline:0;border-color:var(--green)}
.bs-all .field ::placeholder{color:#6d7a73}
.bs-all .err{color:#9b3b1c;font-size:15px;font-weight:500}
.bs-all .err:not(:empty){padding-bottom:10px}
.bs-all .ticket{width:min(250px,70%);margin:14px auto 24px;padding:7px 7px 0;border-radius:999px 999px 0 0;background:#fff;box-shadow:0 0 40px 10px #fff,0 0 6px 1px var(--light)}
.bs-all .ticket>div{border-radius:inherit;background:var(--deep);color:var(--blush);text-align:center;padding:42px 18px 26px}
.bs-all .tick{width:54px;height:54px;stroke:var(--brass);stroke-width:2.500;stroke-dasharray:1;margin:0 auto 10px;display:block}
.bs-all .ticket strong{display:block;font:400 30px/1.2 var(--serif);margin-bottom:8px}
.bs-all .ticket p{font-size:16px;line-height:1.45;overflow-wrap:anywhere}
.bs-all .t-who{color:var(--brass)}
.bs-all .hint{text-align:center;font-size:15px;color:var(--soft);max-width:34ch;margin:0 auto 10px}
.bs-all .foot{flex:none;padding:12px 20px calc(18px + env(safe-area-inset-bottom));border-top:1px solid var(--line)}
.bs-all .foot .btn{width:100%}
.bs-all .sum{font-size:15px;text-align:center;margin-bottom:10px}
.bs-all .sum:empty{display:none}
.bs-all .pair{display:flex;justify-content:center;gap:24px;margin-top:6px}
.bs-all .pair>*{min-height:44px;padding:10px 0;font-size:15px;line-height:24px;font-weight:500;text-decoration:underline;text-underline-offset:4px}
.bs-all .pane{border-radius:inherit;overflow:hidden}
.bs-all .pane img{border-radius:0;will-change:transform}
.bs-all h1 .w{display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.2em;margin-bottom:-.2em}
.bs-all h1 .w>span{display:inline-block;animation:bs-rise .95s var(--ease) both;animation-delay:calc(var(--i)*90ms + 80ms)}
@keyframes bs-rise{from{transform:translateY(125%)}
}
.bs-all .hero-text p,.bs-all .hero-text .btn,.bs-all .facts{animation:bs-up .8s .45s var(--ease) both}
.bs-all .hero-text .btn{animation-delay:.55s}
.bs-all .facts{animation-delay:.7s}
@keyframes bs-up{from{opacity:0;transform:translateY(22px)}
}
.bs-all .pane{animation:bs-open 1.3s .1s var(--ease) both}
@keyframes bs-open{from{clip-path:inset(100% 0 0)}
to{clip-path:inset(0)}
}
.bs-all .services button{transition:transform .35s var(--spring)}
.bs-all .services button:active{transform:scale(.975)}
.bs-all .works a{display:block;border-radius:22px;overflow:hidden;transition:transform .4s var(--spring)}
.bs-all .works a:active{transform:scale(.96)}
.bs-all .tour.walk{height:calc(var(--len,400)*1lvh/var(--ui,1));padding:0;margin-top:72px}
.bs-all .walk .stage{position:sticky;top:0;height:calc(100lvh/var(--ui,1));overflow:hidden}
.bs-all .walk h2{position:absolute;z-index:2;top:9%;left:0;right:0;text-align:center;pointer-events:none}
.bs-all .walk .rail{position:absolute;inset:0;display:block;padding:0;overflow:hidden}
.bs-all .walk figure{position:absolute;inset:0;opacity:0;will-change:opacity}
.bs-all .walk figure:first-child{opacity:1}
.bs-all .walk figure::after{content:"";position:absolute;inset:55% 0 0;background:linear-gradient(color-mix(in srgb,var(--deep) 0%,transparent),color-mix(in srgb,var(--deep) 85%,transparent))}
.bs-all .walk .rail img{width:100%;height:100%;aspect-ratio:auto;border-radius:0;will-change:transform}
.bs-all .walk figcaption{position:absolute;z-index:1;left:20px;right:20px;bottom:calc((100lvh - 100svh)/var(--ui,1) + 108px + env(safe-area-inset-bottom));margin:0;color:var(--pale);font:400 34px/1.15 var(--serif)}
.bs-all [hidden]{display:none!important}
@media (max-width:350px) {.bs-all .tabs a{font-size:10px}
.bs-all .fab{width:64px}
.bs-all .dock{padding-inline:8px}
}
@media (min-width:860px) {.bs-all .dock{inset:18px 0 auto}
.bs-all .tabs,.bs-all .dock.mini .tabs{flex:0 0 440px;height:52px}
.bs-all .tabs svg,.bs-all .fab svg{display:none}
.bs-all .tabs a,.bs-all .fab{font-size:15px;line-height:20px}
.bs-all .tabs span,.bs-all .fab span,.bs-all .dock.mini .tabs span,.bs-all .dock.mini .fab span{opacity:1;max-height:20px}
.bs-all .fab,.bs-all .dock.mini .fab{width:112px;height:52px}
.bs-all .sheet{margin:auto;border-radius:36px;max-height:calc(92dvh/var(--ui,1));transform:translateY(40px);opacity:0;transition:transform .4s var(--ease),opacity .3s}
.bs-all .sheet.in{opacity:1}
.bs-all .grab i{display:none}
}
@container (min-width:860px) {.bs-all section{padding-top:120px}
.bs-all .hero{grid-template-columns:1.1fr .9fr;column-gap:72px;padding:130px max(var(--pad),calc((100cqw - 1160px)/2)) 0;align-items:end}
.bs-all h1{font-size:clamp(64px,7.200cqw,104px)}
.bs-all .hero-text{align-self:center}
.bs-all .hero-text p{font-size:20px;margin:26px 0 32px}
.bs-all .btn{width:auto;display:inline-block;min-width:200px}
.bs-all .mirror{grid-column:2;grid-row:1/3}
.bs-all .mirror img{aspect-ratio:auto;height:clamp(460px,calc(74vh/var(--ui,1)),680px)}
.bs-all .facts{gap:28px}
.bs-all .facts b{font-size:36px}
.bs-all .services{display:grid;grid-template-columns:1fr 1fr;column-gap:56px}
.bs-all .services button{grid-template-columns:104px 1fr 22px;padding:20px 0}
.bs-all .services img{height:134px;border-radius:52px 52px 0 0}
.bs-all .services strong{font-size:32px}
.bs-all .works{grid-template-columns:repeat(5,1fr);gap:14px}
.bs-all .quotes{grid-template-columns:1fr 1fr;gap:64px}
.bs-all blockquote{font-size:27px}
.bs-all .reviews{margin-top:120px;padding-block:110px}
.bs-all .contact{grid-template-columns:1fr 1fr;gap:72px;align-items:center}
.bs-all .tour.walk{margin-top:120px}
.bs-all .walk .rail{left:50%}
.bs-all .walk h2{text-align:left;top:44%;right:50%}
.bs-all .walk figcaption{left:40px;bottom:48px}
}
@media (hover:hover) {.bs-all .services button:hover strong{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:6px}
.bs-all .list a:hover span{text-decoration:underline;text-underline-offset:4px}
.bs-all .works a:hover img{transform:scale(1.04)}
.bs-all .works img{transition:transform .7s var(--ease)}
}
@media (prefers-reduced-motion:reduce) {.bs-all *,.bs-all ::backdrop{animation:none!important;transition:none!important}
.bs-all .mirror{box-shadow:0 0 46px 12px #ffffffd9}
}
@media (prefers-reduced-transparency:reduce) {.bs-all .glass{background:var(--pale);-webkit-backdrop-filter:none;backdrop-filter:none}
}
.bs-all{background:var(--blush);-webkit-text-size-adjust:100%}
.bs-all .bs{container-type:inline-size;position:relative;background:var(--blush);color:var(--green);font:400 17px/1.5 var(--sans);letter-spacing:normal;text-align:left;-webkit-font-smoothing:antialiased;padding-bottom:64px;overflow-x:clip}
.bs-all .live{padding-bottom:calc(120px + env(safe-area-inset-bottom))}
.bs-all .dock,.bs-all .sheet{font:400 17px/1.5 var(--sans);letter-spacing:normal;color:var(--green)}
.bs-all .on-green,.bs-all .btn:not(.quiet),.bs-all .fab,.bs-all .grid :checked+span,.bs-all .times :checked+span{color:var(--on)}
.bs-all ul{list-style:none;padding:0}
.bs-all .top button.name{display:flex;align-items:center;gap:12px;font:400 25px/1.15 var(--serif);text-align:left;overflow-wrap:anywhere;max-width:calc(100% - 64px)}
.bs-all .top .name img{width:auto;height:46px;max-width:120px;object-fit:contain}.bs-all .top .name img.pic{width:46px;border-radius:50%;object-fit:cover}
.bs-all .call{flex:none;width:46px;height:46px;border-radius:50%;display:grid;place-items:center}
.bs-all .still{display:none}
.bs-all .still span{padding:0 16px;font-size:15px;font-weight:500}
.bs-all .hero-text,.bs-all .hero-text h1{overflow-wrap:anywhere;min-width:0}
.bs-all .facts b{white-space:nowrap}
.bs-all .services em s{font-weight:400;color:var(--soft);margin-left:8px}
.bs-all .services .blank,.bs-all .cards .blank{display:grid;place-items:center;background:var(--pale);color:var(--soft)}
.bs-all .services .blank{height:96px;border-radius:40px 40px 0 0}.bs-all .cards .blank{height:clamp(120px,19dvh,176px);border-radius:999px 999px 0 0}
.bs-all .seg{overflow-x:auto;scrollbar-width:none;max-width:100%;width:fit-content;min-width:min(100%,460px)}.bs-all .seg button{flex:1 0 auto;padding:0 16px;white-space:nowrap}
.bs-all .works a,.bs-all .works figure{display:block;border-radius:22px;overflow:hidden}
.bs-all .contact.alone{grid-template-columns:minmax(0,1fr)}
.bs-all .list a>*,.bs-all .list div>*{min-width:0;overflow-wrap:anywhere}.bs-all .list small{text-align:right}
.bs-all .more{text-decoration:underline;text-underline-offset:4px}
.bs-all .end{margin-top:56px;font-size:15px;color:var(--soft)}
.bs-all .edit{outline:0;border-radius:6px}.bs-all .edit:hover,.bs-all .edit:focus{box-shadow:0 0 0 2px var(--green)}
.bs-all .dock .tabs button{position:relative;flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:11px;line-height:14px;font-weight:500;border-radius:28px;padding:0}
.bs-all .lens{left:5px;width:calc((100% - 10px)/4);transform:translateX(calc(var(--i,0)*100%))}
.bs-all .field textarea{display:block;width:100%;border:1.5px solid transparent;border-radius:20px;background:#fff;padding:14px 20px;font:inherit;font-size:18px;color:inherit;resize:none;outline:0}.bs-all .field textarea:focus{border-color:var(--green)}
.bs-all .pays{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:14px}.bs-all .pays button{min-height:50px;border-radius:24px;background:#fff;font-size:16px;font-weight:500;padding:0 10px}.bs-all .pays [aria-pressed=true]{background:var(--green);color:var(--on)}
.bs-all .slide{animation:bs-slide .48s var(--ease) both}.bs-all .slide.from-left{animation-name:bs-slide-back}
@keyframes bs-slide{from{opacity:0;transform:translateX(56px)}}
@keyframes bs-slide-back{from{opacity:0;transform:translateX(-56px)}}
.bs-all .tick{animation:bs-tick .65s .45s var(--ease) both}
@keyframes bs-tick{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
.bs-all .btn:disabled{opacity:.6}
@container (min-width:860px){.bs-all .still{display:flex;align-items:center;height:52px;border-radius:33px;padding:0 8px;position:absolute;left:50%;top:18px;translate:-50% 0;white-space:nowrap}.bs-all .contact.alone .list{display:grid;grid-template-columns:1fr 1fr;column-gap:48px}.bs-all .contact.alone .list a+a{border-top:0}.bs-all .top .name{max-width:30%}.bs-all .live{padding-bottom:96px}}
@media (min-width:860px){.bs-all .dock .tabs button{font-size:15px;line-height:20px}.bs-all .dock .tabs svg,.bs-all .dock .fab svg{display:none}}
@media (max-width:350px){.bs-all .dock .tabs button{font-size:10px}}
`;
