/** Look of the "Sadaf" design: the stylesheet of the Sadaf Dental page, measured by its container; the glass menu lies over the window. */
export const SADAF_CSS = `
@font-face{font-family:Onest;src:url(/burger505/onest-latin-wght-normal.woff2) format('woff2');font-weight:400 700;font-display:swap}
@font-face{font-family:Onest;src:url(/burger505/onest-latin-ext-wght-normal.woff2) format('woff2');font-weight:400 700;font-display:swap;unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+1E00-1E9F}
@font-face{font-family:Onest;src:url(/burger505/onest-cyrillic-wght-normal.woff2) format('woff2');font-weight:400 700;font-display:swap;unicode-range:U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116}
@font-face{font-family:Unbounded;src:url(/burger505/unbounded-latin-wght-normal.woff2) format('woff2');font-weight:500 600;font-display:swap}
@font-face{font-family:Unbounded;src:url(/burger505/unbounded-latin-ext-wght-normal.woff2) format('woff2');font-weight:500 600;font-display:swap;unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+1E00-1E9F}
@font-face{font-family:Unbounded;src:url(/burger505/unbounded-cyrillic-wght-normal.woff2) format('woff2');font-weight:500 600;font-display:swap;unicode-range:U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116}
.sd-all{--spring:cubic-bezier(.2,.9,.25,1.15);--safe:env(safe-area-inset-bottom,0px);--line:color-mix(in srgb,var(--ink) 20%,transparent);--mute:color-mix(in srgb,var(--ink) 72%,#fff);color:var(--ink);background:var(--bg);font:17px/1.55 Onest,system-ui,sans-serif;text-align:left}
.sd-all .sd{container-type:inline-size}
.sd-all *{box-sizing:border-box;min-width:0}
.sd-all button,.sd-all input,.sd-all select,.sd-all textarea{font:inherit;color:inherit}
.sd-all button{cursor:pointer}
.sd-all a{color:inherit}
.sd-all :is(h1,h2,h3){font-family:Unbounded,Onest,sans-serif;font-weight:600;line-height:1.12;margin:0;text-wrap:balance;letter-spacing:0}
.sd-all h1{font-size:clamp(27px,3.4cqw,46px)}
.sd-all h2{font-size:clamp(25px,3.2cqw,40px)}
.sd-all h3{font-size:19px;line-height:1.3}
.sd-all p{margin:0;max-width:62ch}
.sd-all .w{max-width:1240px;margin:auto;padding-inline:clamp(16px,4cqw,40px)}
.sd-all .s{padding-block:clamp(56px,8cqw,104px)}
.sd-all :focus-visible{outline:3px solid var(--red);outline-offset:3px}
.sd-all .b{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:50px;padding:10px 26px;border:0;border-radius:99px;background:var(--red);color:var(--on);font-weight:600;text-decoration:none;text-align:center;transition:filter .2s,transform .2s}
.sd-all .b:hover{filter:brightness(.92)}
.sd-all .b:active{transform:scale(.97)}
.sd-all .b:disabled{opacity:.6}
.sd-all .b.o{background:none;color:var(--ink);box-shadow:inset 0 0 0 2px var(--ink)}
.sd-all .b.wide{width:100%}
.sd-all .top{position:sticky;top:0;z-index:20;background:var(--pink);padding-top:env(safe-area-inset-top,0px)}
.sd-all .sd:not(.live) .top{position:relative}
.sd-all .top .w{position:relative;display:flex;align-items:center;gap:28px;min-height:72px}
.sd-all .logo{display:flex;align-items:center;gap:10px;margin-right:auto;padding:0;border:0;background:none;font:600 19px/1.2 Unbounded,Onest,sans-serif;text-align:left;overflow-wrap:anywhere}
.sd-all .logo svg{width:34px;flex:none}
.sd-all .logo img{width:44px;height:44px;object-fit:contain;border-radius:12px;flex:none}
.sd-all .top nav{display:flex;gap:6px}
.sd-all .top nav button{padding:10px 12px;border:0;background:none;font-weight:500;border-radius:99px;text-align:left}
.sd-all .top nav button:hover{background:var(--soft)}
.sd-all .top .b{min-height:44px;padding:8px 20px}
.sd-all .top .menu,.sd-all .top .ring{display:none}
.sd-all .top .ring{width:46px;height:46px;flex:none;place-items:center;border-radius:50%;background:var(--bg);color:var(--ink)}
.sd-all .ic{width:22px;height:22px;flex:none}
.sd-all .hero{background:var(--pink);padding-block:clamp(20px,3cqw,44px) clamp(48px,6cqw,80px)}
.sd-all .hero .w{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:clamp(24px,5cqw,72px)}
.sd-all .hero .w>:first-child{align-self:end}
.sd-all .hero .teeth{grid-column:2;grid-row:1/3;align-self:center}
.sd-all .hero .lead{margin-block:20px}
.sd-all .teeth{max-width:540px;width:100%;margin:auto}
.sd-all .teeth svg{display:block;width:100%;height:auto;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.sd-all .t{cursor:pointer;outline:0}
.sd-all .t path{fill:#fff;stroke:var(--ink);stroke-width:2;transition:fill .18s}
.sd-all .t .g{fill:none;stroke-width:1.6;opacity:.45}
.sd-all .t:hover path:first-child{fill:var(--soft)}
.sd-all .t[aria-checked=true] path:first-child{fill:var(--red)}
.sd-all .t[aria-checked=true] .g{stroke:var(--on);opacity:.9}
.sd-all .t:focus-visible path:first-child{stroke:var(--red);stroke-width:5}
.sd-all .teeth text{font:600 15px Onest,sans-serif;fill:var(--ink);text-anchor:middle}
.sd-all .teeth .num{font:600 52px Unbounded,sans-serif}
.sd-all .chips{display:flex;flex-wrap:wrap;gap:8px}
.sd-all .chips button:not(.b){min-height:44px;padding:8px 16px;border-radius:99px;border:2px solid var(--line);background:none;font-weight:500;transition:background .18s,color .18s,border-color .18s}
.sd-all .chips button:not(.b):hover{border-color:var(--ink)}
.sd-all .chips [aria-pressed=true]:not(.b){background:var(--ink);color:#fff;border-color:var(--ink)}
.sd-all .chips button:disabled{opacity:.4;text-decoration:line-through;cursor:not-allowed}
.sd-all .res{margin-top:22px;padding:20px 22px;border-radius:22px;background:var(--bg)}
.sd-all .res p{margin:6px 0 14px}
.sd-all .res small{display:block;margin-top:12px;font-size:15px;color:var(--mute)}
.sd-all .head{display:grid;gap:14px;margin-bottom:36px}
.sd-all .price{border-top:2px solid var(--ink)}
.sd-all .price button{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.4fr) auto;gap:8px 28px;align-items:center;width:100%;text-align:left;padding:22px 12px;background:none;border:0;border-bottom:1px solid var(--line);transition:background .18s}
.sd-all .price button:hover{background:var(--soft)}
.sd-all .price b{font:600 18px/1.3 Unbounded,Onest,sans-serif;overflow-wrap:anywhere}
.sd-all .price span{color:var(--mute)}
.sd-all .price i{font-style:normal;font-weight:700;font-variant-numeric:tabular-nums;white-space:nowrap}
.sd-all .price s{margin-left:8px;font-weight:500;color:var(--mute)}
.sd-all .note{color:var(--mute);font-size:15px;margin-top:16px}
.sd-all .cmp{background:var(--soft)}
.sd-all .cmp .w{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.5fr);gap:clamp(24px,5cqw,64px);align-items:center}
.sd-all .cmp p{margin-top:16px}
.sd-all .cmp .chips{margin-top:24px}
.sd-all .ba{position:relative;aspect-ratio:640/380;border-radius:28px;overflow:hidden;background:var(--gum);isolation:isolate}
.sd-all .ba>:is(svg,img){position:absolute;inset:0;display:block;width:100%;height:100%;object-fit:cover}
.sd-all .ba .z{clip-path:inset(0 0 0 var(--x))}
.sd-all .ba .bar{position:absolute;inset-block:0;left:var(--x);width:4px;margin-left:-2px;background:#fff;pointer-events:none}
.sd-all .ba .bar i{position:absolute;top:50%;left:50%;display:flex;align-items:center;justify-content:center;width:48px;height:48px;margin:-24px;border-radius:50%;background:#fff;color:#3a0b20;box-shadow:0 4px 14px #3a0b2040}
.sd-all .ba .bar .ic{width:18px;height:18px;margin-inline:-1px}
.sd-all .ba input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:ew-resize;touch-action:pan-y}
.sd-all .ba:focus-within{outline:3px solid var(--red);outline-offset:3px}
.sd-all .ba>span:not(.bar){position:absolute;bottom:14px;padding:4px 14px;border-radius:99px;background:#3a0b20;color:#fff;font-size:15px;pointer-events:none}
.sd-all .docs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px;margin:0;padding:0;list-style:none}
.sd-all .docs li{display:flex;flex-direction:column}
.sd-all .docs .face{display:grid;place-items:center;width:100%;aspect-ratio:280/300;border-radius:28px;margin-bottom:16px;overflow:hidden;container-type:inline-size;font:600 72px/1 Unbounded,sans-serif}
.sd-all .docs .face{background:var(--pink)}
.sd-all .docs .face img{width:100%;height:100%;object-fit:cover}
.sd-all .docs .face span{display:grid;place-items:center;width:78cqw;height:78cqw;border-radius:50%;background:var(--gum);font-size:32cqw}
.sd-all .docs p{color:var(--mute);margin:6px 0 14px}
.sd-all .docs .b{margin-top:auto;align-self:start;min-height:44px;padding:8px 20px}
.sd-all .docs.few{grid-template-columns:repeat(auto-fit,minmax(0,290px))}
.sd-all .book{background:var(--ink);color:#fff}
.sd-all .book .w{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.7fr);gap:clamp(28px,5cqw,72px);align-items:start}
.sd-all .book ol{list-style:decimal;padding-left:22px;margin:24px 0}
.sd-all .book li{margin-block:8px}
.sd-all .card{background:var(--bg);color:var(--ink);border-radius:28px;padding:clamp(20px,3cqw,36px)}
.sd-all form.card{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px;margin:0}
.sd-all form>*{grid-column:1/-1}
.sd-all form>.h{grid-column:auto}
.sd-all form :is(label,legend){display:block;font-weight:600;margin-bottom:8px;padding:0}
.sd-all form small{font-size:inherit;font-weight:500;color:var(--mute)}
.sd-all fieldset{border:0;margin:0;padding:0}
.sd-all form :is(input,select,textarea){display:block;width:100%;min-height:50px;padding:11px 14px;border:2px solid var(--line);border-radius:14px;background:var(--bg);font-size:17px;transition:border-color .18s}
.sd-all form select{appearance:none;padding-right:42px;background:var(--bg) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23777' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") right 14px center/20px no-repeat;text-overflow:ellipsis}
.sd-all form :is(input,select,textarea):focus{outline:0;border-color:var(--red)}
.sd-all form textarea{resize:vertical}
.sd-all .err{color:#b3123f;font-weight:500;font-size:15px}
.sd-all .err:empty{display:none}
.sd-all .none{color:var(--mute);min-height:44px;display:flex;align-items:center}
.sd-all .sum{display:grid;gap:4px;margin:16px 0 22px;padding:18px;border-radius:16px;background:var(--soft)}
.sd-all .sum div{display:grid;grid-template-columns:88px minmax(0,1fr);gap:12px}
.sd-all .sum dt{color:var(--mute)}
.sd-all .sum dd{margin:0;font-weight:600;overflow-wrap:anywhere}
.sd-all .done h3{font-size:clamp(21px,2.4cqw,27px)}
.sd-all .done p{margin-top:8px}
.sd-all .faq .w{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.7fr);gap:clamp(20px,5cqw,72px)}
.sd-all details{border-bottom:1px solid var(--line)}
.sd-all summary{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:20px 0;font-weight:600;font-size:18px;cursor:pointer;list-style:none}
.sd-all summary::-webkit-details-marker{display:none}
.sd-all summary .ic{transition:transform .25s}
.sd-all details[open] summary .ic{transform:rotate(180deg)}
.sd-all details p{padding-bottom:22px;color:var(--mute)}
.sd-all .foot{background:var(--pink);padding-block:56px 40px}
.sd-all .foot .w{display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:32px}
.sd-all .foot h3{margin-bottom:10px;overflow-wrap:anywhere}
.sd-all .foot a{display:block;width:max-content;max-width:100%;padding-block:7px;text-decoration:underline;text-underline-offset:3px}
.sd-all .foot .note{grid-column:1/-1;color:var(--ink)}
.sd-all .edit{outline:0;cursor:text}
.sd-all .edit:hover{box-shadow:0 0 0 2px var(--red);border-radius:6px}
@container (max-width:940px){
.sd-all .top .menu{display:inline-flex}
.sd-all .top nav{display:none;position:absolute;inset:100% 0 auto;background:var(--pink);flex-direction:column;padding:8px 16px 24px}
.sd-all .top nav.on{display:flex}
.sd-all .top nav button{font-size:20px}
.sd-all .top .w{gap:10px}
.sd-all .docs{grid-template-columns:repeat(2,minmax(0,1fr))}
.sd-all .cmp .w,.sd-all .book .w,.sd-all .faq .w{grid-template-columns:minmax(0,1fr)}}
@container (max-width:760px){
.sd-all .sd>*{font-size:16px}
.sd-all .top .w{min-height:64px}
.sd-all .top .menu,.sd-all .top .b{display:none}
.sd-all .top .ring{display:grid}
.sd-all .logo{font-size:17px}
.sd-all .hero .w,.sd-all .foot .w{grid-template-columns:minmax(0,1fr)}
.sd-all .hero .teeth{grid-column:auto;grid-row:auto}
.sd-all .hero .lead{margin-block:12px 18px}
.sd-all .teeth{max-width:340px;margin-bottom:20px}
.sd-all .price button{grid-template-columns:minmax(0,1fr) auto;padding:18px 4px;gap:4px 16px}
.sd-all .price b{font-size:16px}
.sd-all .price span{grid-column:1/-1;grid-row:2}
.sd-all .head{margin-bottom:26px}
.sd-all .docs,.sd-all .docs.few{grid-template-columns:repeat(2,minmax(0,1fr));gap:26px 14px}
.sd-all .docs h3{font-size:16px}
.sd-all .docs p{font-size:15px}
.sd-all .docs .face{border-radius:22px;margin-bottom:12px}
.sd-all .foot{padding-block:44px 32px}
.sd-all .foot .w{gap:24px}
.sd-all .live .foot{padding-bottom:calc(116px + var(--safe))}}
@container (max-width:480px){
.sd-all form>.h{grid-column:1/-1}
.sd-all .card{margin-inline:-4px;border-radius:24px}
.sd-all .res{padding:18px}
.sd-all .res .b{width:100%}
.sd-all .days{flex-wrap:nowrap;overflow-x:auto;margin-inline:-20px;padding:3px 20px;scrollbar-width:none;scroll-snap-type:x proximity}
.sd-all .days button{flex:none;scroll-snap-align:center}
.sd-all .slots{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))}
.sd-all .slots button:not(.b){padding-inline:0}}
@container (max-width:340px){.sd-all .slots{grid-template-columns:repeat(3,minmax(0,1fr))}.sd-all .price button{grid-template-columns:minmax(0,1fr)}.sd-all .price span{grid-row:auto}}
@media (max-width:760px){body:has(.sd-all .live) .ss-toasts{bottom:auto;top:calc(8px + env(safe-area-inset-top,0px))}}
@media (prefers-reduced-motion:reduce){.sd-all *,.sd-all ::before,.sd-all ::after{animation:none!important;transition:none!important}}
.sd-all .dock{display:none}
@media (max-width:760px){.sd-all .dock{position:fixed;z-index:50;left:14px;right:14px;bottom:calc(12px + var(--safe));display:grid;grid-auto-flow:column;grid-auto-columns:1fr;padding:5px;border-radius:99px;background:linear-gradient(180deg,#ffffffa8,#ffffff80);-webkit-backdrop-filter:blur(16px) saturate(190%);backdrop-filter:blur(16px) saturate(190%);box-shadow:0 12px 34px rgb(58 11 32/0.22),0 2px 6px rgb(58 11 32/0.12),inset 0 1px 1px #fff,inset 0 -1px 1px #ffffff80,inset 0 0 0 .5px #ffffffb0;touch-action:none;user-select:none;-webkit-user-select:none;transition:transform .45s var(--spring);transform-origin:50% 100%}
.sd-all .dock.lens{backdrop-filter:url(#dn-lens) blur(5px) saturate(180%);background:linear-gradient(180deg,#ffffffd0,#ffffffad)}
.sd-all .dock.compact{transform:scale(.93)}
.sd-all .dock .drop{position:absolute;top:5px;bottom:5px;left:0;border-radius:99px;background:linear-gradient(180deg,rgb(58 11 32/0.12),rgb(58 11 32/0.07));box-shadow:inset 0 1px 2px #fff,inset 0 -1px 2px #ffffffa0,0 2px 8px rgb(58 11 32/0.10);will-change:transform;pointer-events:none}
.sd-all .dock.held .drop{background:linear-gradient(180deg,#ffffff90,#ffffff40)}
.sd-all .dock button{position:relative;display:grid;justify-items:center;align-content:center;gap:2px;min-height:56px;border-radius:99px;font-size:12px;font-weight:600;line-height:1.2;color:var(--ink);transition:color .2s;white-space:nowrap}
.sd-all .dock button[aria-current]{color:var(--red)}
.sd-all .dock button .ic{width:25px;height:25px}
.sd-all .dock .drop{width:calc((100% - 10px)/var(--n));left:5px}
@media (max-width:359px){.sd-all .dock button{font-size:11px}}
@media (prefers-reduced-transparency:reduce){.sd-all .dock{background:#fff!important;backdrop-filter:none!important}}
`;
