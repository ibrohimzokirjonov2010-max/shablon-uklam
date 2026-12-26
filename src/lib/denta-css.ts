/** Look of the "Denta" design: the stylesheet of the Denta clinic site. The page is measured by its container, so previews work too; the glass menu lies over the window. */
export const DENTA_CSS = `
@font-face{font-family:Geologica;src:url(/denta/geologica-latin.woff2) format('woff2');font-weight:300 700;font-display:swap}
@font-face{font-family:Geologica;src:url(/denta/geologica-latin-ext.woff2) format('woff2');font-weight:300 700;font-display:swap;unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+1E00-1E9F}
@font-face{font-family:Geologica;src:url(/denta/geologica-cyrillic.woff2) format('woff2');font-weight:300 700;font-display:swap;unicode-range:U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116}
@font-face{font-family:Onest;src:url(/burger505/onest-latin-wght-normal.woff2) format('woff2');font-weight:400 700;font-display:swap}
@font-face{font-family:Onest;src:url(/burger505/onest-latin-ext-wght-normal.woff2) format('woff2');font-weight:400 700;font-display:swap;unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+1E00-1E9F}
@font-face{font-family:Onest;src:url(/burger505/onest-cyrillic-wght-normal.woff2) format('woff2');font-weight:400 700;font-display:swap;unicode-range:U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116}
.dn-all{--leaf-2:color-mix(in srgb,var(--leaf) 84%,#5fb0a8);--leaf-3:color-mix(in srgb,var(--leaf) 68%,#7ccac4);--mist-2:color-mix(in srgb,var(--mist) 92%,var(--leaf));--line:color-mix(in srgb,var(--mist) 84%,var(--leaf));--tint:color-mix(in srgb,var(--leaf) 50%,#3aa39c);--tile:color-mix(in srgb,var(--tint) 11%,#fff);--tile-2:color-mix(in srgb,var(--tint) 28%,#fff);--white:#fff;--ink:color-mix(in srgb,var(--leaf) 55%,#0c1516);--soft:color-mix(in srgb,var(--leaf) 45%,#6d7676);--lip:#d0342a;--lip-2:#b3271f;--ok:#1d7a55;--display:Geologica,system-ui,sans-serif;--text:Onest,system-ui,sans-serif;--r:22px;--r-s:14px;--spring:cubic-bezier(.3,1.35,.5,1);--safe:env(safe-area-inset-bottom,0px);font:400 17px/1.55 var(--text);color:var(--ink);background:var(--mist);letter-spacing:normal;text-align:left;-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent;-webkit-text-size-adjust:100%}
.dn-all *,.dn-all ::before,.dn-all ::after{box-sizing:border-box}
.dn-all .dn{container-type:inline-size;position:relative;background:var(--mist)}
.dn-all h1,.dn-all h2,.dn-all h3,.dn-all p,.dn-all figure,.dn-all blockquote,.dn-all ul,.dn-all dl,.dn-all dd{margin:0;padding:0}
.dn-all ul{list-style:none}
.dn-all h1,.dn-all h2,.dn-all h3{font-family:var(--display);font-weight:500;line-height:1.12;letter-spacing:-.025em;text-wrap:balance}
.dn-all a{color:inherit}
.dn-all img,.dn-all svg{display:block;max-width:100%}
.dn-all button,.dn-all input{font:inherit;color:inherit}
.dn-all button{cursor:pointer;background:none;border:0;padding:0;text-align:inherit}
.dn-all :focus-visible{outline:3px solid #2b8a8a;outline-offset:3px}
.dn-all .ic{width:22px;height:22px;flex:none;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.dn-all .num{font-variant-numeric:tabular-nums}
.dn-all .btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:12px 26px;border-radius:99px;background:var(--lip);color:#fff;font-weight:600;text-decoration:none;text-align:center;transition:background .2s,transform .25s var(--spring)}
.dn-all .btn:hover{background:var(--lip-2)}
.dn-all .btn:active{transform:scale(.97)}
.dn-all .btn:disabled{opacity:.5;cursor:default}
.dn-all .btn.dark{background:var(--leaf)}
.dn-all .btn.dark:hover{background:var(--leaf-2)}
.dn-all .btn.ghost{background:var(--mist-2);color:var(--ink)}
.dn-all .btn.ghost:hover{background:var(--line)}
.dn-all .btn.small{min-height:44px;padding:8px 18px;font-size:16px}
.dn-all .btn.wide{width:100%}
.dn-all .field{display:grid;gap:7px;font-weight:600;font-size:15px;min-width:0}
.dn-all .field small{font-weight:400;color:var(--soft);font-size:14px}
.dn-all .field input{width:100%;min-width:0;min-height:52px;padding:12px 16px;border:1.5px solid var(--line);border-radius:var(--r-s);background:#fff;font-weight:400;font-size:17px;transition:border-color .2s}
.dn-all .err{color:var(--lip-2);font-weight:600;font-size:15px}
.dn-all .err:empty{display:none}
@keyframes dn-pop{from{transform:translateY(24px) scale(.97);opacity:0}
}
.dn-all .dock{display:none}
@media (max-width:760px){.dn-all .dock{position:fixed;z-index:50;left:14px;right:14px;bottom:calc(12px + var(--safe));display:grid;grid-auto-flow:column;grid-auto-columns:1fr;padding:5px;border-radius:99px;background:linear-gradient(180deg,#ffffffa8,#ffffff80);-webkit-backdrop-filter:blur(16px) saturate(190%);backdrop-filter:blur(16px) saturate(190%);box-shadow:0 12px 34px rgb(15 46 47/0.22),0 2px 6px rgb(15 46 47/0.12),inset 0 1px 1px #fff,inset 0 -1px 1px #ffffff80,inset 0 0 0 .5px #ffffffb0;touch-action:none;user-select:none;-webkit-user-select:none;transition:transform .45s var(--spring);transform-origin:50% 100%}
.dn-all .dock.lens{backdrop-filter:url(#dn-lens) blur(5px) saturate(180%);background:linear-gradient(180deg,#ffffffd0,#ffffffad)}
.dn-all .dock.compact{transform:scale(.93)}
.dn-all .dock .drop{position:absolute;top:5px;bottom:5px;left:0;border-radius:99px;background:linear-gradient(180deg,rgb(15 46 47/0.12),rgb(15 46 47/0.07));box-shadow:inset 0 1px 2px #fff,inset 0 -1px 2px #ffffffa0,0 2px 8px rgb(15 46 47/0.10);will-change:transform;pointer-events:none}
.dn-all .dock.held .drop{background:linear-gradient(180deg,#ffffff90,#ffffff40)}
.dn-all .dock button{position:relative;display:grid;justify-items:center;align-content:center;gap:2px;min-height:56px;border-radius:99px;font-size:12px;font-weight:600;line-height:1.2;color:#27403f;transition:color .2s;white-space:nowrap}
.dn-all .dock button[aria-current]{color:var(--lip-2)}
.dn-all .dock button .ic{width:25px;height:25px}
}
.dn-all .wrap{width:min(1240px,100% - 64px);margin-inline:auto}
.dn-all .top{position:fixed;z-index:40;inset:0 0 auto;display:flex;align-items:center;gap:28px;padding:14px max(32px,(100cqw - 1240px)/2);color:#fff;transition:background .3s}
.dn-all .top.solid{background:color-mix(in srgb,var(--leaf) 91%,transparent);backdrop-filter:blur(18px)}
.dn-all .logo{display:flex;align-items:center;gap:8px;font:600 23px/1 var(--display);letter-spacing:.02em;text-decoration:none;color:#fff}
.dn-all .logo img{width:46px;height:auto}
.dn-all .top nav{display:flex;gap:26px;margin-left:auto}
.dn-all .top nav a,.dn-all .call{text-decoration:none;font-weight:500;font-size:16px;white-space:nowrap;padding:8px 0}
.dn-all .top nav a:hover,.dn-all .call:hover{text-decoration:underline;text-underline-offset:6px}
.dn-all .call .ic{display:none}
.dn-all .hero{position:relative;min-height:min(calc(100svh/var(--ui,1)),860px);background:#0e1716;color:#fff;overflow:hidden;display:grid;align-items:end}
.dn-all .hero-img{position:absolute;right:0;top:0;height:100%;width:min(76%,1240px);object-fit:cover;object-position:60% 30%;-webkit-mask:linear-gradient(90deg,#0000,#000 38%);mask:linear-gradient(90deg,#0000,#000 38%)}
.dn-all .hero::after{content:"";position:absolute;inset:55% 0 0;background:linear-gradient(#0e171600,#0e1716e6)}
.dn-all .hero-in{position:relative;z-index:1;padding:130px 0 44px}
.dn-all .hero h1{font-size:clamp(48px,7.200cqw,104px);font-weight:400;line-height:.98;letter-spacing:-.045em;max-width:8.500em;hyphens:manual}
.dn-all .hero-in>p{max-width:33em;margin-top:26px;font-size:19px;color:#e3ecea}
.dn-all .hero-act{display:flex;align-items:center;flex-wrap:wrap;gap:14px;margin-top:32px}
.dn-all .soon{display:flex;align-items:center;gap:10px;min-height:52px;padding:8px 22px;border-radius:99px;background:#ffffff26;backdrop-filter:blur(14px) saturate(160%);box-shadow:inset 0 0 0 1px #ffffff40;font-weight:500}
.dn-all .soon:hover{background:#ffffff3d}
.dn-all .facts{display:flex;gap:52px;margin-top:64px}
.dn-all .facts div{display:flex;flex-direction:column-reverse}
.dn-all .facts dd{font:500 32px/1.1 var(--display);letter-spacing:-.02em}
.dn-all .facts dt{color:#d3dfdd;font-size:15px;margin-top:4px}
.dn-all .sec{padding-block:clamp(64px,8cqw,112px) 0}
.dn-all .sec-head{margin-bottom:36px}
.dn-all .sec-head h2{font-size:clamp(34px,4.200cqw,56px);font-weight:450}
.dn-all .sec-head p{margin-top:14px;max-width:36em;color:var(--soft);font-size:18px}
.dn-all .case{display:grid;grid-template-columns:1fr 300px;gap:24px;align-items:stretch}
.dn-all .ba{--p:50%;position:relative;aspect-ratio:2.05;border-radius:var(--r);overflow:hidden;background:var(--leaf);touch-action:pan-y}
.dn-all .ba img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.dn-all .ba .b{clip-path:inset(0 calc(100% - var(--p)) 0 0)}
.dn-all .ba input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:ew-resize;touch-action:pan-y}
.dn-all .ba .bar{position:absolute;inset:0 auto;left:var(--p);width:3px;margin-left:-1.500px;background:#fff;pointer-events:none}
.dn-all .ba .bar i{position:absolute;top:50%;left:50%;translate:-50% -50%;display:flex;justify-content:center;align-items:center;width:62px;height:44px;border-radius:99px;color:var(--ink);background:#ffffffd9;backdrop-filter:blur(8px);box-shadow:0 6px 22px #0006,inset 0 1px 1px #fff}
.dn-all .ba .bar .ic{width:20px;margin:0 -1px}
.dn-all .ba input:focus-visible~.bar i{outline:3px solid #2b8a8a;outline-offset:3px}
.dn-all .ba .tag{position:absolute;bottom:16px;padding:7px 16px;border-radius:99px;background:color-mix(in srgb,var(--leaf) 85%,transparent);color:#fff;font-weight:600;font-size:15px;pointer-events:none;transition:opacity .2s}
.dn-all .ba .tb{left:16px}
.dn-all .ba .ta{right:16px}
.dn-all .case-tabs{display:flex;flex-direction:column;gap:10px}
.dn-all .case-tabs button{flex:1;padding:20px 22px;border-radius:var(--r);background:var(--mist-2);transition:background .2s;display:flex;flex-direction:column;justify-content:center}
.dn-all .case-tabs button:hover{background:var(--line)}
.dn-all .case-tabs b{display:block;font:500 20px/1.250 var(--display)}
.dn-all .case-tabs span{color:var(--soft);font-size:16px;margin-top:4px}
.dn-all .case-tabs [aria-pressed=true]{background:var(--leaf);color:#fff}
.dn-all .case-tabs [aria-pressed=true] span{color:var(--pale)}
.dn-all .services{display:grid;grid-template-columns:1fr 1fr;column-gap:56px;border-top:1px solid var(--line)}
.dn-all .services button{display:grid;grid-template-columns:1fr auto;gap:4px 20px;align-items:baseline;width:100%;height:100%;padding:22px 0;border-bottom:1px solid var(--line);align-content:start}
.dn-all .services b{font:500 22px/1.250 var(--display);letter-spacing:-.015em;transition:color .2s}
.dn-all .services button:hover b{color:var(--lip-2)}
.dn-all .doctors{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px}
.dn-all .doc{display:flex;flex-direction:column;border-radius:var(--r);background:#fff;overflow:hidden}
.dn-all .doc .ph{aspect-ratio:1.050;background:linear-gradient(160deg,var(--leaf-3),var(--leaf));display:grid;place-items:center;color:#dfeae8;font:300 92px/1 var(--display)}
.dn-all .doc .ph img{width:100%;height:100%;object-fit:cover;object-position:50% 20%}
.dn-all .doc .in{padding:20px;display:flex;flex-direction:column;gap:14px;flex:1}
.dn-all .doc h3{font-size:21px}
.dn-all .doc .sp{color:var(--soft);font-size:16px;margin-top:4px}
.dn-all .doc dl{display:grid;gap:6px;font-size:15px}
.dn-all .doc dl div{display:flex;justify-content:space-between;gap:12px}
.dn-all .doc dl .col{display:block}
.dn-all .doc dt{color:var(--soft)}
.dn-all .doc dd{font-weight:600}
.dn-all .doc dl .col dd{font-weight:400}
.dn-all .doc .btn{margin-top:auto}
.dn-all .book-sec{margin-top:clamp(64px,8cqw,112px);padding-block:clamp(56px,7cqw,96px);background:var(--leaf);color:#fff}
.dn-all .book-grid{display:grid;grid-template-columns:minmax(260px,380px) minmax(0,1fr);gap:64px}
.dn-all .book-sec .sec-head p{color:var(--pale)}
.dn-all .book-alt{margin-top:32px!important}
.dn-all .book-alt a{color:#fff;font:500 24px var(--display);text-decoration:none}
.dn-all .book{background:var(--mist);color:var(--ink);border-radius:28px;padding:28px;min-height:520px;display:flex;flex-direction:column;gap:20px;min-width:0}
.dn-all .picked{display:grid;gap:8px}
.dn-all .picked button{display:flex;align-items:center;gap:12px;width:100%;min-height:50px;padding:10px 16px;border-radius:var(--r-s);background:var(--mist-2)}
.dn-all .picked button:hover{background:var(--line)}
.dn-all .picked b{flex:1;font-weight:600}
.dn-all .picked span{color:var(--soft);font-size:15px}
.dn-all .picked em{font-style:normal;color:var(--soft);font-size:15px}
.dn-all .stage{display:grid;gap:16px;animation:dn-in .35s ease-out}
@keyframes dn-in{from{opacity:0;transform:translateX(16px)}
}
.dn-all .stage h3{font-size:25px}
.dn-all .opts{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.dn-all .opts button{display:grid;gap:2px;align-content:center;min-height:68px;padding:12px 18px;border-radius:18px;background:#fff;transition:background .2s,transform .25s var(--spring)}
.dn-all .opts button:hover{background:var(--mist-2)}
.dn-all .opts button:active{transform:scale(.98)}
.dn-all .opts b{font-weight:600}
.dn-all .opts span{color:var(--soft);font-size:15px}
.dn-all .opts .dr{grid-template-columns:auto 1fr;column-gap:14px}
.dn-all .opts .dr i{grid-row:span 2;display:grid;place-items:center;width:48px;height:48px;border-radius:50%;background:var(--leaf);color:#fff;font:400 20px var(--display);overflow:hidden}
.dn-all .opts .dr i img{width:100%;height:100%;object-fit:cover}
.dn-all .opts .all{grid-column:1/-1}
.dn-all .slots{display:grid;grid-template-columns:repeat(auto-fill,minmax(88px,1fr));gap:8px;min-height:52px}
.dn-all .slots button{min-height:52px;border-radius:var(--r-s);background:#fff;font-weight:600;text-align:center}
.dn-all .slots button:hover{background:var(--leaf);color:#fff}
.dn-all .muted{color:var(--soft)}
.dn-all .form{display:grid;gap:16px}
.dn-all .done{display:grid;gap:18px;justify-items:start;margin-block:auto}
.dn-all .done .ok{display:grid;place-items:center;width:72px;height:72px;border-radius:50%;background:var(--ok);color:#fff;animation:dn-pop .5s var(--spring)}
.dn-all .done .ok .ic{width:34px;height:34px}
.dn-all .done h3{font-size:32px}
.dn-all .done .row{display:flex;flex-wrap:wrap;gap:10px}
.dn-all .reviews-head{display:flex;justify-content:space-between;align-items:end;gap:24px;margin-bottom:36px}
.dn-all .reviews-head .sec-head{margin:0}
.dn-all .score{display:flex;align-items:center;gap:16px;text-decoration:none}
.dn-all .score b{font:450 56px/1 var(--display);letter-spacing:-.04em}
.dn-all .score span{font-size:16px;color:var(--soft)}
.dn-all .score u{display:block;color:var(--ink);font-weight:600;text-underline-offset:4px}
.dn-all .reviews{display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding-inline:max(32px,(100cqw - 1240px)/2);padding-inline:max(32px,(100cqw - 1240px)/2);scrollbar-width:none}
.dn-all .reviews li{flex:0 0 min(400px,82cqw);scroll-snap-align:start;display:flex;flex-direction:column;justify-content:space-between;gap:26px;padding:26px;border-radius:var(--r);background:#fff}
.dn-all .reviews blockquote{font-size:18px;line-height:1.5}
.dn-all .reviews footer{display:flex;justify-content:space-between;gap:12px;font-size:15px;color:var(--soft)}
.dn-all .reviews footer b{display:block;color:var(--ink);font-size:16px}
.dn-all .reviews .insta{background:var(--leaf);color:#fff}
.dn-all .insta b{font:500 28px/1.150 var(--display)}
.dn-all .insta p{color:var(--pale);margin-top:8px}
.dn-all .rooms{display:grid;grid-template-columns:2.100fr 1fr 1fr;gap:16px}
.dn-all .rooms img{width:100%;height:440px;object-fit:cover;border-radius:var(--r)}
.dn-all .perks{display:grid;grid-template-columns:repeat(4,1fr);gap:28px;margin-top:32px}
.dn-all .perks li{color:var(--soft);font-size:16px}
.dn-all .perks b{display:block;color:var(--ink);font-size:18px}
.dn-all .faq-sec{display:grid;grid-template-columns:minmax(260px,380px) minmax(0,1fr);gap:64px}
.dn-all .faq details{border-bottom:1px solid var(--line)}
.dn-all .faq summary{display:flex;justify-content:space-between;gap:20px;padding:20px 0;font-weight:600;font-size:18px;cursor:pointer;list-style:none}
.dn-all .faq summary::-webkit-details-marker{display:none}
.dn-all .faq summary::after{content:"+";font:300 28px/1 var(--display);transition:rotate .3s var(--spring)}
.dn-all .faq [open] summary::after{rotate:45deg}
.dn-all .faq details p{padding:0 40px 22px 0;color:var(--soft)}
.dn-all .contact{display:grid;grid-template-columns:1.150fr 1fr;gap:16px}
.dn-all .contact figure img{width:100%;height:100%;object-fit:cover;border-radius:var(--r)}
.dn-all .contact-info{display:flex;flex-direction:column;justify-content:center;gap:24px;padding:36px;border-radius:var(--r);background:#fff}
.dn-all .contact-info h3{font-size:27px}
.dn-all .contact-info .tel{font:500 29px/1.2 var(--display);letter-spacing:-.02em;text-decoration:none}
.dn-all .links{display:flex;flex-wrap:wrap;gap:10px}
.dn-all .foot{margin-top:clamp(64px,8cqw,112px);background:var(--leaf);color:var(--pale);padding:36px 0;font-size:15px}
.dn-all .foot .wrap{display:flex;align-items:center;justify-content:space-between;gap:28px;flex-wrap:wrap}
@container (max-width:1080px){.dn-all .top nav{display:none}
.dn-all .call{margin-left:auto}
.dn-all .case{grid-template-columns:1fr}
.dn-all .case-tabs{flex-direction:row}
.dn-all .book-grid,.dn-all .faq-sec{grid-template-columns:1fr;gap:20px}
}
@keyframes dn-view{from{opacity:0;transform:translateY(14px)}
}
@container (max-width:760px){.dn-all .wrap{width:calc(100% - 36px)}
.dn-all .dn.live main>section[data-tab]{display:none}
.dn-all .dn.live[data-tab=home] main>[data-tab=home],.dn-all .dn.live[data-tab=services] main>[data-tab=services],.dn-all .dn.live[data-tab=book] main>[data-tab=book],.dn-all .dn.live[data-tab=doctors] main>[data-tab=doctors],.dn-all .dn.live[data-tab=contact] main>[data-tab=contact]{display:block}
.dn-all .dn.live[data-tab=home] main>.hero{display:grid}
.dn-all .foot{display:none}
.dn-all .dn.live[data-tab=contact] .foot{display:block;margin-top:48px;background:none;color:var(--soft)}
.dn-all .dn.live[data-tab=contact] .foot .logo{display:none}
.dn-all .top{padding:calc(10px + env(safe-area-inset-top,0px)) 18px 10px}
.dn-all .top .btn{display:none}
.dn-all .top .call{display:grid;place-items:center;align-content:center;width:46px;height:46px;border-radius:50%;background:#ffffff26;backdrop-filter:blur(12px);box-shadow:inset 0 0 0 1px #ffffff40;font-size:0;padding:0}
.dn-all .call .ic{display:block}
.dn-all .dn.live:not([data-tab=home]) .top{background:var(--leaf)}
.dn-all .dn.live:not([data-tab=home]) main{padding-top:calc(66px + env(safe-area-inset-top,0px))}
.dn-all .sec{padding-top:52px}
.dn-all .dn.live:not([data-tab=home]) .sec:not(.faq-sec){padding-top:26px}
.dn-all .sec-head{margin-bottom:22px}
.dn-all .sec-head h2{font-size:34px;font-weight:500}
.dn-all .sec-head p{font-size:17px;margin-top:8px}
.dn-all .hero{min-height:min(calc(100svh/var(--ui,1)),900px)}
.dn-all .hero-img{width:100%;height:47%;object-position:66% 30%;-webkit-mask:linear-gradient(#000 78%,#0000);mask:linear-gradient(#000 78%,#0000)}
.dn-all .hero::after{inset:38% 0 0;background:linear-gradient(#0e171600,#0e1716 22%)}
.dn-all .hero-in{padding:0 0 112px}
.dn-all .hero h1{font-size:min(calc((100cqw - 36px)/7.4),76px)}
.dn-all .hero-in>p{font-size:17px;margin-top:14px}
.dn-all .hero-act{margin-top:20px;gap:10px}
.dn-all .hero-act>*{width:100%;justify-content:center}
.dn-all .facts{margin-top:24px;gap:0;justify-content:space-between}
.dn-all .facts dd{font-size:24px}
.dn-all .facts dt{font-size:14px}
.dn-all .case{gap:14px}
.dn-all .ba{aspect-ratio:1.550}
.dn-all .case-tabs{overflow-x:auto;margin-inline:-18px;padding-inline:18px;scrollbar-width:none}
.dn-all .case-tabs button{flex:0 0 auto;padding:12px 20px;border-radius:99px;min-height:48px}
.dn-all .case-tabs b{font:600 16px var(--text)}
.dn-all .case-tabs span{display:none}
.dn-all .services{grid-template-columns:1fr;border:0;gap:10px}
.dn-all .services button{background:#fff;border:0;border-radius:var(--r);padding:18px 20px}
.dn-all .services b{font-size:19px}
.dn-all .doctors{grid-template-columns:1fr;gap:12px}
.dn-all .doc{flex-direction:row;align-items:stretch}
.dn-all .doc .ph{width:116px;aspect-ratio:auto;font-size:52px;flex:none}
.dn-all .doc .in{padding:18px}
.dn-all .doc .btn{min-height:46px;padding:8px 14px;font-size:16px}
.dn-all .book-sec{margin:0;padding-bottom:0;background:none;color:inherit}
.dn-all .book-sec .sec-head p{color:var(--soft)}
.dn-all .book-sec .sec-head .book-alt{display:none}
.dn-all .book{padding:0;background:none;min-height:0;border-radius:0}
.dn-all .opts{grid-template-columns:1fr}
.dn-all .slots{grid-template-columns:repeat(4,1fr)}
.dn-all .reviews-head{display:block;margin-bottom:20px}
.dn-all .score{margin-top:12px}
.dn-all .score b{font-size:46px}
.dn-all .reviews{padding-inline:18px;scroll-padding-inline:18px;gap:12px}
.dn-all .reviews li{padding:22px}
.dn-all .rooms{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;margin-inline:-18px;padding-inline:18px;scroll-padding-inline:18px;gap:12px;scrollbar-width:none}
.dn-all .rooms img{flex:0 0 82%;height:300px;scroll-snap-align:start}
.dn-all .perks{grid-template-columns:1fr 1fr;gap:20px}
.dn-all .perks li{font-size:15px}
.dn-all .perks b{font-size:17px}
.dn-all .contact{grid-template-columns:1fr;gap:12px}
.dn-all .contact figure img{height:230px}
.dn-all .contact-info{padding:24px;gap:20px}
}
@media (max-height:760px){@container (max-width:760px){.dn-all .hero{min-height:740px}
.dn-all .facts{display:none}
}
}
@container (min-width:761px) and (max-width:1080px){.dn-all .hero-in>p{max-width:19em}
.dn-all .hero-act{flex-direction:column;align-items:flex-start}
}
@container (min-width:761px){.dn-all .doctors{grid-template-columns:repeat(auto-fit,minmax(186px,1fr))}
.dn-all .doc .ph{aspect-ratio:.9}
.dn-all .doc .in{padding:18px}
}
@container (min-width:761px) and (max-width:1080px){.dn-all .doctors{display:flex;flex-wrap:wrap}
.dn-all .doc{flex:1 1 calc(33.333% - 16px)}
.dn-all .doc .ph{aspect-ratio:auto;height:280px}
}
.dn-all .services{grid-template-columns:repeat(3,1fr);gap:16px;border:0}
.dn-all .services button{display:flex;flex-direction:column;align-items:stretch;gap:0;padding:8px 8px 20px;border:0;border-radius:26px;background:#fff;transition:transform .35s var(--spring),box-shadow .35s}
.dn-all .services button:hover{transform:translateY(-4px);box-shadow:0 18px 40px rgb(15 46 47/0.12)}
.dn-all .services button:active{transform:scale(.98)}
.dn-all .services i{display:grid;place-items:center;height:190px;margin-bottom:16px;border-radius:20px;background:radial-gradient(circle at 50% 38%,var(--tile),var(--tile-2))}
.dn-all .si{width:128px;height:128px;transition:transform .5s var(--spring)}
.dn-all .services button:hover .si{transform:scale(1.07) rotate(-2deg)}
.dn-all .services b,.dn-all .services .num{padding-inline:12px}
.dn-all .services .num{margin-top:4px;color:var(--soft);font-weight:600;font-size:17px}
.dn-all .services-more{margin-top:20px}
@container (max-width:760px){.dn-all .services{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.dn-all .services button{padding:6px 6px 14px;border-radius:24px}
.dn-all .services i{height:104px;margin-bottom:10px;border-radius:19px}
.dn-all .si{width:84px;height:84px}
.dn-all .services b{font-size:17px;line-height:1.2;padding-inline:8px}
.dn-all .services .num{padding-inline:8px;font-size:15px;margin-top:auto;padding-top:4px}
.dn-all .services-more{width:100%;margin-top:12px}
}
.dn-all .map{grid-column:1/-1;height:400px;border-radius:var(--r);overflow:hidden;background:var(--mist-2)}
@container (max-width:760px){.dn-all .map{height:360px}
}
.dn-all .picked{gap:0;border-radius:20px;background:#fff;overflow:hidden}
.dn-all .picked button{border-radius:0;background:none;min-height:52px}
.dn-all .picked button+button{border-top:1px solid var(--mist-2)}
.dn-all .picked button:hover{background:var(--mist)}
.dn-all .picked span{width:64px}
.dn-all .picked em{color:var(--lip-2);font-weight:600}
.dn-all .month{padding:20px;border-radius:24px;background:#fff}
.dn-all .mh,.dn-all .dh{display:flex;justify-content:space-between;align-items:baseline;gap:12px}
.dn-all .mh b,.dn-all .dh b{font:500 21px/1.2 var(--display);letter-spacing:-.02em}
.dn-all .mh span,.dn-all .dh span{color:var(--soft);font-size:14px;text-align:right}
.dn-all .wk,.dn-all .grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));justify-items:center}
.dn-all .wk{margin:16px 0 6px;color:var(--soft);font-size:14px}
.dn-all .grid{row-gap:4px}
.dn-all .grid button{position:relative;display:grid;place-items:center;width:46px;height:46px;border-radius:50%;font:500 18px/1 var(--display);transition:background .2s,color .2s}
.dn-all .grid button:not(:disabled)::after{content:"";position:absolute;bottom:6px;width:5px;height:5px;border-radius:50%;background:#27a06f}
.dn-all .grid button:not(:disabled):not([aria-pressed=true]):not(.on):hover{background:var(--mist)}
.dn-all .grid button:disabled{color:#a3b4b3;cursor:default}
.dn-all .grid .today{color:var(--lip-2)}
.dn-all .grid small{position:absolute;top:3px;font:600 10px/1 var(--text);color:var(--lip-2)}
.dn-all .grid [aria-pressed=true],.dn-all .grid [aria-pressed=true]:hover{background:var(--leaf);color:#fff}
.dn-all .grid [aria-pressed=true]::after{background:#7fe0b6!important}
.dn-all .grid [aria-pressed=true] small{color:#fff}
.dn-all .day{display:grid;gap:16px}
.dn-all .day:empty{display:none}
.dn-all .dh{padding:4px 4px 0}
.dn-all .part{display:grid;gap:8px}
.dn-all .part>span{padding-left:4px;color:var(--soft);font-size:15px;font-weight:600}
.dn-all .slots{grid-template-columns:repeat(auto-fill,minmax(76px,1fr));min-height:0}
.dn-all .slots button{min-height:48px;font-size:17px;transition:background .2s,color .2s,transform .25s var(--spring)}
.dn-all .slots button:active{transform:scale(.95);background:var(--leaf);color:#fff}
@container (min-width:1081px){.dn-all .stage:has(.month){grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:24px;align-items:start}
.dn-all .stage:has(.month)>h3,.dn-all .stage:has(.month)>.err{grid-column:1/-1}
.dn-all .mh span{display:none}
}
@container (max-width:760px){.dn-all .going .sec-head p{display:none}
.dn-all .going .sec-head{margin-bottom:16px}
.dn-all .month{padding:18px 12px}
.dn-all .mh{padding-inline:8px}
.dn-all .mh span{font-size:13px}
.dn-all .slots{grid-template-columns:repeat(4,minmax(0,1fr))}
}
@container (max-width:760px){.dn-all .map{position:relative}
}
@container (max-width:360px){.dn-all .picked span{display:none}
.dn-all .mh span{display:none}
.dn-all .grid button{width:38px;height:42px}
}
.dn-all .opts button,.dn-all .opts .dr{grid-template-columns:auto minmax(0,1fr) auto;column-gap:14px;gap:0 14px;min-height:72px;padding:9px 16px 9px 9px;border-radius:22px;align-content:center}
.dn-all .opts i,.dn-all .opts .dr i{grid-row:span 2}
.dn-all .opts b{align-self:end;line-height:1.25}
.dn-all .opts span{align-self:start;line-height:1.4}
.dn-all .opts button>.ic{grid-area:1/3/3/4;align-self:center;width:18px;color:#8aa09f;transition:transform .3s var(--spring)}
.dn-all .opts button:hover>.ic{transform:translateX(3px)}
.dn-all .sv i{display:grid;place-items:center;width:54px;height:54px;border-radius:16px;background:radial-gradient(circle at 50% 38%,var(--tile),var(--tile-2))}
.dn-all .sv .si{width:44px;height:44px}
.dn-all .opts .dr i{width:54px;height:54px;border-radius:16px}
@container (max-width:760px){.dn-all .opts{gap:0;border-radius:26px;background:#fff;overflow:hidden}
.dn-all .opts button,.dn-all .opts .dr{position:relative;min-height:66px;padding:6px 16px 6px 10px;border-radius:0;background:none}
.dn-all .opts button:active{transform:none;background:var(--mist-2)}
.dn-all .opts button+button::before{content:"";position:absolute;top:0;left:76px;right:0;height:1px;background:var(--mist-2)}
.dn-all .opts i,.dn-all .opts .dr i{width:52px;height:52px}
}
.dn-all .top{position:sticky;top:0;inset-inline:auto;height:74px;margin-bottom:-74px}
.dn-all .dn:not(.live) .top{position:relative}
.dn-all .hero-img{max-width:none}
.dn-all .logo{min-width:0}.dn-all .logo img.pic{height:44px;width:auto;max-width:120px;border-radius:10px;object-fit:contain}.dn-all .logo span{overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;line-height:1.1}.dn-all .logo svg{width:34px;height:34px}
.dn-all .top nav button{font-weight:500;font-size:16px;white-space:nowrap;padding:8px 0}.dn-all .top nav button:hover{text-decoration:underline;text-underline-offset:6px}
.dn-all :is(.top,.book-sec,.foot,.foot .logo){color:var(--on)}.dn-all .hero,.dn-all .top:not(.solid),.dn-all .top:not(.solid) .logo{color:#fff}.dn-all .top.solid .logo{color:var(--on)}
.dn-all :is(.btn.dark,.case-tabs [aria-pressed=true],.reviews .insta,.grid [aria-pressed=true],.grid [aria-pressed=true]:hover,.opts .dr i,.slots button:hover){color:var(--on)}
.dn-all .book-alt a{color:var(--on)}
.dn-all :is(.cases-3,.case-tabs) b{overflow-wrap:anywhere}
.dn-all .case-tabs:empty{display:none}.dn-all .case.one{grid-template-columns:1fr}
.dn-all .services li,.dn-all .opts button{min-width:0}.dn-all .services b,.dn-all .opts b{overflow-wrap:anywhere}
.dn-all .services i img,.dn-all .opts i img{width:100%;height:100%;object-fit:cover;border-radius:inherit}.dn-all .services i{overflow:hidden}
.dn-all .services .num s,.dn-all .opts .num s{opacity:.6;font-weight:400;margin-left:6px}
.dn-all .edit{outline:0;border-radius:6px}.dn-all .edit:hover,.dn-all .edit:focus{box-shadow:0 0 0 2px #2b8a8a}
.dn-all .field textarea{width:100%;min-height:92px;padding:12px 16px;border:1.5px solid var(--line);border-radius:var(--r-s);background:#fff;font-weight:400;font-size:17px;resize:vertical}
.dn-all .field input::placeholder,.dn-all .field textarea::placeholder{color:#7b8b8b}
.dn-all .slots button:disabled{background:transparent;color:#9fafae;text-decoration:line-through;cursor:default}
.dn-all .doc.solo{max-width:420px}
.dn-all .pays{display:grid;grid-template-columns:1fr 1fr;gap:8px}.dn-all .pays button{min-height:50px;padding:8px 12px;border-radius:var(--r-s);background:#fff;font-weight:600;text-align:center}.dn-all .pays [aria-pressed=true]{background:var(--leaf);color:var(--on)}
.dn-all .contact.plain{grid-template-columns:1fr}
.dn-all .map a{position:relative;display:block;height:100%;overflow:hidden;color:var(--ink)}
.dn-all .map a>img{position:absolute;left:50%;top:50%;width:900px;height:760px;max-width:none;margin:-370px 0 0 -470px}
.dn-all .map i{position:absolute;left:50%;top:50%;margin:-52px 0 0 -53px;display:grid;place-items:center;width:60px;height:60px;border-radius:50% 50% 50% 6px;rotate:-45deg;background:var(--lip);border:3px solid #fff;box-shadow:0 10px 24px rgb(15 46 47/.35)}.dn-all .map i img{width:34px;rotate:45deg}
.dn-all .map span{position:absolute;left:14px;bottom:14px;padding:12px 20px;border-radius:99px;background:var(--leaf);color:var(--on);font-weight:600}
.dn-all .map small{position:absolute;right:10px;bottom:8px;font-size:12px;color:var(--soft);background:#ffffffb0;padding:0 6px;border-radius:6px}
.dn-all .foot .logo{color:var(--on)}
.dn-all .dock .drop{width:calc((100% - 10px)/var(--n));left:5px}
@container (min-width:1500px){.dn-all .map a>img{width:1800px;height:1520px;margin:-740px 0 0 -940px}.dn-all .map i{margin-top:-46px}}
@container (min-width:901px) and (max-width:1499px){.dn-all .map a>img{width:1500px;height:1267px;margin:-617px 0 0 -783px}}
@container (max-width:760px){.dn-all .top{height:calc(66px + env(safe-area-inset-top,0px));margin-bottom:calc(-66px - env(safe-area-inset-top,0px))}.dn-all .dn .book-sec{color:inherit}.dn-all .dn.live{padding-bottom:0}.dn-all .dn.live main{padding-bottom:calc(104px + var(--safe))}.dn-all .dn.live:not([data-tab=home]) main{padding-top:calc(66px + env(safe-area-inset-top,0px))}.dn-all .dn.live main>section{animation:dn-view .34s cubic-bezier(.2,.8,.3,1)}.dn-all .dn.live[data-tab=contact] .foot{margin-top:-90px;padding-bottom:calc(110px + var(--safe))}.dn-all .dn:not(.live) .foot{margin-top:40px}.dn-all .dn:not(.live) .book-sec{padding-top:52px;padding-bottom:0}.dn-all .dn:not(.live) .hero{min-height:760px}.dn-all .dn:not(.live) .hero-in{padding-bottom:36px}}
@media (max-width:760px){body:has(.dn-all .live) .ss-toasts{bottom:auto;top:calc(8px + env(safe-area-inset-top,0px))}}
@media (max-width:359px){.dn-all .dock button{font-size:11px}}
@media (prefers-reduced-motion:reduce){.dn-all *,.dn-all ::before,.dn-all ::after{animation:none!important;transition:none!important}}
@media (prefers-reduced-transparency:reduce){.dn-all .dock{background:#fff!important;backdrop-filter:none!important}}
`;
