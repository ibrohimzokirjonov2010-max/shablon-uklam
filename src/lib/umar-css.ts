/** Styles of the "Sartarosh Umar" design: the barber's own stylesheet, kept inside `.um-all`. The navy is written with a hue (`--dh`) and a strength (`--cs`), the red with its own (`--ah`, `--as`), so an owner's colour turns the whole page.
 *  `§` = anything in the box, `¤` = the box itself, `«(width)|…»` = a width rule: by the window on the site itself, by the box in a preview. */
const FACES = `@font-face{font-family:UmMona;src:url(/umar/mona-sans.woff2) format("woff2");font-weight:200 900;font-stretch:75% 125%;font-display:swap}`;
const SITE = `§:where(a){text-decoration:underline}§:where(input){padding:1px 2px}§:where(textarea){padding:2px}§:where(button){padding:1px 6px;text-align:center}§:where(button,input,textarea){letter-spacing:normal;line-height:normal}§:where(b,strong){font-weight:bolder}§:where(h1,h2,h3){font-size:1.17em;font-weight:bold;letter-spacing:normal}§label,§label :is(span,input,textarea){letter-spacing:normal}§:where(textarea){display:inline-block;vertical-align:baseline}§:where(svg){vertical-align:baseline}§:where(input,textarea)::placeholder{color:#757575}
¤{color-scheme:light dark; --navy:oklch(0.2978 calc(0.1199*var(--cs,1)) calc(268.81 + var(--dh,0)));--navy-deep:oklch(0.2335 calc(0.0917*var(--cs,1)) calc(269.75 + var(--dh,0)));--red:oklch(0.5123 calc(0.1981*var(--as,1)) calc(21.10 + var(--ah,0)));--red-press:oklch(0.4510 calc(0.1745*var(--as,1)) calc(21.03 + var(--ah,0))); --bg:#fff;--bg2:oklch(0.9647 calc(0.0027*var(--cs,1)) calc(286.35 + var(--dh,0)));--bg3:oklch(0.9294 calc(0.0067*var(--cs,1)) calc(286.27 + var(--dh,0)));--ink:oklch(0.2260 calc(0.0765*var(--cs,1)) calc(271.43 + var(--dh,0)));--dim:oklch(0.4783 calc(0.0472*var(--cs,1)) calc(276.86 + var(--dh,0)));--line:oklch(0.2260 calc(0.0765*var(--cs,1)) calc(271.43 + var(--dh,0)) / 0.122);--pick:oklch(0.2978 calc(0.1199*var(--cs,1)) calc(268.81 + var(--dh,0)));--pick-ink:#fff;--link:oklch(0.5123 calc(0.1981*var(--as,1)) calc(21.10 + var(--ah,0))); --glass:rgba(255,255,255,.56);--glass-ink:oklch(0.2260 calc(0.0765*var(--cs,1)) calc(271.43 + var(--dh,0)));--bar:rgba(255,255,255,.76);--rim:rgba(255,255,255,.95);--rim2:rgba(255,255,255,.25);--drop:0 10px 34px oklch(0.2335 calc(0.0917*var(--cs,1)) calc(269.75 + var(--dh,0)) / .2),0 1px 3px oklch(0.2335 calc(0.0917*var(--cs,1)) calc(269.75 + var(--dh,0)) / .12); --focus:oklch(0.5248 calc(0.2084*var(--cs,1)) calc(265.51 + var(--dh,0)));--ph:min(calc(50*var(--vh)),480px); --spring:linear(0,.009,.035 2.1%,.141,.281 6.7%,.723 12.9%,.938 16.700%,1.017,1.077,1.121,1.149 24.300%,1.159,1.163,1.161,1.154 29.900%,1.129 32.800%,1.051 39.600%,1.017 43.100%,.991,.977 51%,.974 53.800%,.975 57.100%,.997 69.800%,1.003 76.900%,1.004 83.800%,1); --gut:max(20px,env(safe-area-inset-left));}
@media (prefers-color-scheme:dark){¤{--bg:oklch(0.1934 calc(0.0692*var(--cs,1)) calc(271.06 + var(--dh,0)));--bg2:oklch(0.2506 calc(0.0856*var(--cs,1)) calc(271.38 + var(--dh,0)));--bg3:oklch(0.3113 calc(0.0994*var(--cs,1)) calc(271.78 + var(--dh,0)));--ink:oklch(0.9684 calc(0.0094*var(--cs,1)) calc(279.69 + var(--dh,0)));--dim:oklch(0.7673 calc(0.0535*var(--cs,1)) calc(276.66 + var(--dh,0)));--line:#ffffff24;--focus:oklch(0.8053 calc(0.0975*var(--cs,1)) calc(271.87 + var(--dh,0)));--pick:#fff;--pick-ink:oklch(0.2260 calc(0.0765*var(--cs,1)) calc(271.43 + var(--dh,0)));--link:oklch(0.7711 calc(0.1384*var(--as,1)) calc(10.79 + var(--ah,0))); --glass:oklch(0.2679 calc(0.0965*var(--cs,1)) calc(271.06 + var(--dh,0)) / .56);--bar:oklch(0.2350 calc(0.0864*var(--cs,1)) calc(270.72 + var(--dh,0)) / .74);--glass-ink:#fff;--rim:rgba(255,255,255,.55);--rim2:rgba(255,255,255,.08);--drop:0 10px 34px rgba(0,0,0,.42);}}
§*{box-sizing:border-box;min-width:0;margin:0}
§[hidden]{display:none!important}
§.page{background:var(--bg);color:var(--ink);font:400 17px/1.5 UmMona,-apple-system,system-ui,sans-serif;-webkit-font-smoothing:antialiased;overflow-x:clip;-webkit-tap-highlight-color:transparent}
§img{display:block;max-width:100%;height:auto}
§button,§input,§textarea{font:inherit;color:inherit;border:0;background:none;border-radius:0}
§button{cursor:pointer;touch-action:manipulation;-webkit-user-select:none;user-select:none}
§a{color:inherit;text-underline-offset:3px}
§ul{list-style:none;padding:0}
§:focus-visible{outline:3px solid var(--focus);outline-offset:3px}
§.sprite{position:absolute}
§.i{width:24px;height:24px;flex:none;fill:none;stroke:currentColor;stroke-width:1.900;stroke-linecap:round;stroke-linejoin:round}
§.title{font-size:clamp(34px,calc(4.400*var(--vw)),60px);font-weight:760;font-stretch:112%;line-height:1.05;letter-spacing:-.022em;text-wrap:balance}
§.under,§.hint{color:var(--dim)}
§.hint{font-size:15px;margin-top:14px}
§.hint a{color:var(--link);font-weight:600;white-space:nowrap}
§.glass{position:relative;color:var(--glass-ink);background:var(--glass);-webkit-backdrop-filter:blur(20px) saturate(1.900);backdrop-filter:blur(20px) saturate(1.900);box-shadow:var(--drop),inset 0 0 14px rgba(255,255,255,.18);border-radius:var(--r,30px)}
§.glass::after{content:"";position:absolute;inset:0;border-radius:inherit;padding:1.200px;background:linear-gradient(155deg,var(--rim),var(--rim2) 32%,var(--rim2) 66%,var(--rim));-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0);pointer-events:none}
@media (prefers-reduced-transparency:reduce){¤{--glass:var(--bg);--bar:var(--bg)}
§.glass{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}}
§.btn{display:inline-flex;align-items:center;justify-content:center;gap:9px;min-height:44px;padding:0 20px;border-radius:99px;font-weight:640;text-decoration:none;white-space:nowrap;transition:transform .45s var(--spring),background .2s}
§.btn:active,§.fab:active,§.round:active,§.slot:active,§.day:active{transform:scale(.95)}
§.btn .i{width:21px;height:21px}
§.big{min-height:54px;padding:0 26px}
§.red{background:var(--red);color:#fff;box-shadow:inset 0 1px 0 rgba(255,255,255,.35),inset 0 -1px 0 rgba(0,0,0,.12)}
§.clear{color:#fff;background:rgba(255,255,255,.14);box-shadow:inset 0 0 0 1px rgba(255,255,255,.28)}
§.white{background:#fff;color:var(--navy)}
§.soft{background:var(--bg2);color:var(--ink)}
§.btn:disabled{opacity:.42;cursor:default}
@media (hover:hover){§.red:hover:enabled{background:var(--red-press)}
§.clear:hover{background:rgba(255,255,255,.24)}
§.soft:hover{background:var(--bg3)}
§.white:hover{background:oklch(0.9417 calc(0.0149*var(--cs,1)) calc(277.85 + var(--dh,0)))}}
§.hero{background:var(--navy);color:#fff;position:relative}
§.hero-photo{overflow:hidden;background:#131313}
§.hero-photo img{width:100%;height:100%;object-fit:cover;object-position:30% 22%}
§.pole{position:relative;overflow:hidden;background:var(--ustun) center/320px}
§.pole canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
§h1{font-size:clamp(46px,calc(6.300*var(--vw)),88px);font-weight:800;font-stretch:118%;line-height:.96;letter-spacing:-.035em}
§.lead{font-size:clamp(18px,calc(1.500*var(--vw)),22px);line-height:1.4;color:oklch(0.9044 calc(0.0346*var(--cs,1)) calc(276.70 + var(--dh,0)));max-width:25em;text-wrap:pretty}
§.actions{display:flex;flex-wrap:wrap;gap:10px}
§.open{display:flex;align-items:center;gap:9px;font-size:15px;color:oklch(0.9044 calc(0.0346*var(--cs,1)) calc(276.70 + var(--dh,0)))}
§.open i{width:9px;height:9px;border-radius:9px;background:oklch(0.6896 calc(0.0833*var(--cs,1)) calc(276.18 + var(--dh,0)))}
§.open.yes i{background:#4fe08a}
§.widget{--r:32px;position:absolute;padding:18px 20px 20px}
§.widget h2{font-size:15px;font-weight:600;line-height:1.3;opacity:.82}
§.widget-day{font-size:24px;font-weight:740;font-stretch:108%;line-height:1.2;letter-spacing:-.015em;margin:2px 0 14px}
§.next{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:8px}
§.next .slot,§.ghost{height:46px;border-radius:16px;background:rgba(255,255,255,.62)}
§.next .slot{color:oklch(0.2260 calc(0.0765*var(--cs,1)) calc(271.43 + var(--dh,0)))}
§.next .slot:first-child{background:var(--red);color:#fff}
@media (prefers-color-scheme:dark){§.ghost,§.next .slot{background:rgba(255,255,255,.16)}
§.next .slot{color:#fff}}
§.service{position:relative;display:grid;grid-template-columns:1fr auto;gap:2px 16px;width:100%;text-align:left;padding:16px 60px 16px 18px;align-items:baseline;transition:background .2s}
§.service-name{font-weight:680;font-size:19px;letter-spacing:-.01em;line-height:1.3}
§.service-note{grid-column:1;color:var(--dim);font-size:15px;line-height:1.4}
§.service-meta{grid-column:1;font-size:15px;font-weight:600;margin-top:4px}
§.service-meta b{color:var(--link);font-weight:700;margin-right:6px}
§.service .i{position:absolute;right:16px;top:50%;margin-top:-17px;width:34px;height:34px;padding:7px;border-radius:34px;background:var(--navy);color:#fff;stroke-width:2.400}
@media (prefers-color-scheme:dark){§.service .i{background:#fff;color:var(--navy)}}
§.service:active{background:var(--bg3)}
§.group li+li{border-top:1px solid var(--line)}
§.group{background:var(--bg2);border-radius:28px;overflow:hidden}
§.quote{background:var(--red) var(--atlas) center/360px}
§.quote figure{--r:36px}
§blockquote{font-size:clamp(23px,calc(2.900*var(--vw)),40px);font-weight:700;font-stretch:108%;line-height:1.22;letter-spacing:-.02em;text-wrap:balance}
§figcaption{margin-top:16px;font-weight:600;opacity:.85}
§.about img{object-fit:cover;width:100%}
§.about p{margin:16px 0 26px;font-size:18px;color:var(--dim);max-width:34em;text-wrap:pretty}
§.ticket{background:var(--navy);color:#fff;border-radius:30px;overflow:hidden;display:grid;grid-template-columns:34px 1fr;margin-bottom:14px}
§.ticket::before{content:"";background:var(--ustun) center/200px}
§.ticket>div{padding:20px 20px 18px}
§.ticket h3{font-size:26px;font-weight:760;font-stretch:108%;line-height:1.15;letter-spacing:-.02em}
§.ticket p{color:oklch(0.9044 calc(0.0346*var(--cs,1)) calc(276.70 + var(--dh,0)));margin-top:6px}
§.ticket .actions{margin-top:18px}
§.ticket.old{background:var(--bg2);color:var(--ink)}
§.ticket.old::before{filter:grayscale(1);opacity:.35}
§.ticket.old p{color:var(--dim)}
§.ticket.old h3{font-size:20px}
§.empty{background:var(--bg2);border-radius:30px;padding:34px 24px;text-align:center}
§.empty p{color:var(--dim);margin:6px auto 22px;max-width:22em}
§.empty h3{font-size:21px}
§.place{background:var(--navy);color:#fff}
§.address{font-size:clamp(22px,calc(2.300*var(--vw)),32px);line-height:1.28;font-weight:560;letter-spacing:-.012em;margin:18px 0 26px;max-width:21em;text-wrap:pretty}
§.place-actions{display:flex;flex-wrap:wrap;gap:10px}
§dl{margin-top:34px}
§dl div{display:flex;justify-content:space-between;gap:16px;padding:13px 0;border-top:1px solid #ffffff2b}
§dt{color:oklch(0.8304 calc(0.0597*var(--cs,1)) calc(275.54 + var(--dh,0)))}
§dd{font-weight:620}
§dl a{display:inline-block;padding:10px 0;margin:-10px 0}
§.install{display:flex;align-items:center;gap:14px;width:100%;margin-top:22px;padding:14px 18px 14px 14px;text-align:left;border-radius:26px;background:rgba(255,255,255,.12);line-height:1.3}
§.install img{border-radius:13px}
§.install>span{flex:1}
§.install b,§.install span span{display:block}
§.install b{font-weight:660}
§.install span span{font-size:14px;color:oklch(0.9044 calc(0.0346*var(--cs,1)) calc(276.70 + var(--dh,0)));margin-top:2px}
§.credit{font-size:13px;color:oklch(0.8304 calc(0.0597*var(--cs,1)) calc(275.54 + var(--dh,0)));margin-top:28px}
§.cloth{background:var(--atlas) center/300px}
§.tabbar{position:fixed;z-index:20;left:0;right:0;bottom:0;display:flex;justify-content:center;gap:8px;padding:0 14px max(14px,calc(env(safe-area-inset-bottom) - 8px));pointer-events:none}
§.tabbar>*{pointer-events:auto}
§.tabs{--r:34px;--glass:var(--bar);flex:1;max-width:340px;display:grid;grid-template-columns:repeat(4,1fr);padding:4px;touch-action:none}
§.tabs button,§.fab{position:relative;z-index:1;height:58px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:11px;font-weight:620;line-height:1.2;letter-spacing:-.01em}
§.tabs button{border-radius:30px;transition:color .2s}
§.tabs .i{width:25px;height:25px;transition:transform .5s var(--spring)}
§.tabs [aria-current]{color:oklch(0.4610 calc(0.1789*var(--as,1)) calc(21.14 + var(--ah,0)))}
§.tabs [aria-current] .i{transform:scale(1.080)}
§.pill{position:absolute;left:4px;top:4px;bottom:4px;width:calc((100% - 8px)/4);border-radius:30px;background:oklch(0.2703 calc(0.1078*var(--cs,1)) calc(270.16 + var(--dh,0)) / .1);box-shadow:inset 0 0 0 .5px rgba(255,255,255,.5),inset 0 1px 1px rgba(255,255,255,.55);transform:translateX(calc(var(--at,0)*100%));transition:transform .55s var(--spring),scale .4s var(--spring),background .2s}
@media (prefers-color-scheme:dark){§.tabs [aria-current]{color:oklch(0.7996 calc(0.1178*var(--as,1)) calc(10.16 + var(--ah,0)))}
§.pill{background:rgba(255,255,255,.15);box-shadow:inset 0 1px 0 rgba(255,255,255,.3)}}
§.tabs.drag .pill{transition:scale .4s var(--spring),background .2s;scale:1.140 1.180;background:rgba(255,255,255,.28)}
§.fab{width:66px;height:66px;border-radius:50%;background:var(--red);color:#fff;box-shadow:var(--drop),inset 0 1px 1px rgba(255,255,255,.6),inset 0 -1px 1px rgba(255,255,255,.22);transition:transform .45s var(--spring)}
§.badge{position:absolute;top:5px;left:calc(50% + 6px);min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:var(--red);color:#fff;font-size:11px;font-weight:700;line-height:18px;text-align:center}
§dialog{border:0;padding:0;color:var(--ink);background:none;max-width:none;max-height:none}
§dialog::backdrop{background:oklch(0.1730 calc(0.0608*var(--cs,1)) calc(272.44 + var(--dh,0)) / .45);animation:um-fade .25s}
@keyframes um-fade{from{opacity:0}}
@keyframes um-rise{from{transform:translateY(100%)}}
@keyframes um-pop{from{transform:scale(.94);opacity:0}}
§.sheet{position:fixed;inset:auto 0 0;width:100%;height:min(720px,calc(calc(100*var(--vh)) - env(safe-area-inset-top) - 14px));margin:0}
§.sheet[open]{animation:um-rise .5s cubic-bezier(.2,.9,.25,1)}
§.sheet-in{height:100%;display:flex;flex-direction:column;background:var(--bg);border-radius:38px 38px 0 0;overflow:hidden;position:relative}
§.grab{padding:8px 0 4px;touch-action:none;cursor:grab}
§.grab i{display:block;width:38px;height:5px;border-radius:5px;background:var(--line);margin:auto}
§.sheet header{display:grid;grid-template-columns:44px 1fr 44px;align-items:center;gap:8px;padding:4px 16px 10px}
§.sheet header h2{font-size:18px;font-weight:700;text-align:center;line-height:1.2;outline:0}
§.round{width:44px;height:44px;border-radius:44px;display:grid;place-items:center;background:var(--bg2);transition:transform .45s var(--spring)}
§.progress{display:flex;gap:5px;padding:0 20px 12px}
§.progress i{flex:1;height:4px;border-radius:4px;background:var(--bg3);transition:background .3s}
§.progress i.on{background:var(--red)}
§.step{flex:1;overflow-y:auto;overscroll-behavior:contain;padding:6px 20px 120px;scrollbar-width:none}
§.sheet footer{position:absolute;left:0;right:0;bottom:0;display:flex;align-items:center;gap:14px;padding:14px 20px max(18px,env(safe-area-inset-bottom));background:var(--bg);box-shadow:0 -1px 0 var(--line)}
§.sheet footer p{flex:1;font-size:15px;line-height:1.3;color:var(--dim)}
§.sheet footer p b{display:block;color:var(--ink);font-weight:680}
§.sheet footer p:empty{display:none}
§.sheet footer p:empty+.btn{flex:1}
§.error{position:absolute;left:16px;right:16px;bottom:calc(98px + env(safe-area-inset-bottom));padding:13px 18px;border-radius:20px;background:var(--red);color:#fff;font-weight:600;font-size:15px;line-height:1.35;z-index:2;animation:um-pop .3s}
§.pick{display:grid;gap:8px}
§.opt{display:grid;grid-template-columns:1fr auto;align-items:center;gap:2px 14px;text-align:left;padding:14px 18px;border-radius:24px;background:var(--bg2);transition:background .2s,color .2s}
§.opt b{font-weight:680;font-size:17px;line-height:1.3}
§.opt span{grid-column:1;font-size:15px;color:var(--dim)}
§.opt .i{grid-area:1/2/3/3;opacity:0;stroke-width:2.600}
§.opt[aria-pressed=true]{background:var(--pick);color:var(--pick-ink)}
§.opt[aria-pressed=true] span{color:inherit;opacity:.82}
§.opt[aria-pressed=true] .i{opacity:1}
§.days{display:flex;gap:7px;overflow-x:auto;margin:0 -20px;padding:2px 20px 16px;scrollbar-width:none;scroll-padding:20px}
§.day{flex:none;width:60px;height:78px;border-radius:22px;background:var(--bg2);display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.2;font-size:13px;color:var(--dim);transition:transform .45s var(--spring),background .2s}
§.day b{font-size:23px;font-weight:720;color:var(--ink);line-height:1.15}
§.day[aria-pressed=true]{background:var(--pick);color:var(--pick-ink)}
§.day[aria-pressed=true] b{color:inherit}
§.day:disabled{opacity:.4;cursor:default}
§.part{margin-bottom:18px}
§.part h3{font-size:15px;font-weight:640;color:var(--dim);margin-bottom:8px}
§.slots{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
§.slot{height:48px;border-radius:16px;background:var(--bg2);font-weight:660;transition:transform .45s var(--spring),background .2s}
§.slot[aria-pressed=true]{background:var(--pick);color:var(--pick-ink)}
§.slot:disabled{background:none;box-shadow:inset 0 0 0 1px var(--line);color:var(--dim);font-weight:450;text-decoration:line-through;opacity:.62;cursor:default}
§.note{padding:28px 10px;text-align:center;color:var(--dim)}
§.note .btn{margin-top:14px}
§.recap{background:var(--navy);color:#fff;border-radius:26px;padding:16px 20px;margin-bottom:18px;line-height:1.35}
§.recap b{display:block;font-size:20px;font-weight:720}
§.recap span{color:oklch(0.9044 calc(0.0346*var(--cs,1)) calc(276.70 + var(--dh,0)));font-size:15px}
§.fields{display:grid;gap:14px}
§.fields label{display:block;font-size:15px;font-weight:620}
§.fields input,§.fields textarea{display:block;width:100%;font-size:17px;font-weight:450;padding:14px 16px;border-radius:18px;background:var(--bg2);margin-top:6px;outline-offset:0;resize:none}
§.fields ::placeholder{color:var(--dim);opacity:.75}
§.phone{display:flex;align-items:center;background:var(--bg2);border-radius:18px;margin-top:6px;padding-left:16px;font-size:17px;font-weight:450}
§.phone input{margin:0;background:none;padding-left:8px}
§.phone:focus-within{outline:3px solid var(--focus)}
§.phone input:focus{outline:0}
§.bad input,§.bad .phone{box-shadow:inset 0 0 0 2px var(--red)}
§.done{text-align:center;padding-top:30px}
§.tick{width:92px;height:92px;margin:0 auto 22px;border-radius:92px;background:var(--red);color:#fff;display:grid;place-items:center;animation:um-pop .7s var(--spring)}
§.tick .i{width:48px;height:48px;stroke-width:2.400;stroke-dasharray:24;animation:um-draw .5s .18s both}
@keyframes um-draw{from{stroke-dashoffset:24}to{stroke-dashoffset:0}}
§.done-when{font-size:28px;font-weight:760;font-stretch:108%;line-height:1.15;letter-spacing:-.02em;margin-bottom:8px;text-wrap:balance}
§.done .btn{margin-top:24px}
§.alert{margin:auto;overflow:visible;width:min(340px,calc(calc(100*var(--vw)) - 40px))}
§.alert[open]{animation:um-pop .35s var(--spring)}
§.alert .glass{--r:34px;--glass:var(--bg);padding:24px 20px 20px}
§.alert h2{font-size:20px;line-height:1.25}
§.alert p{color:var(--dim);margin:8px 0 20px}
§.alert ol{padding-left:1.2em}
§.alert form>div{display:flex;gap:8px}
§.alert .btn{flex:1;padding:0 12px}
§.noscript{position:fixed;inset:auto 0 0;background:var(--red);color:#fff;padding:16px 20px;z-index:30}
«(max-width: 899px)|§.nav{display:none}
§.page{padding-bottom:0}
§.js .view{display:none}
§.js .view.on{display:block}
§.view:not(.hero):not(.quote){padding-inline:var(--gut)}
§.js .mine,§.js .services{min-height:calc(100*var(--vh));padding-top:calc(env(safe-area-inset-top) + 26px);padding-bottom:120px}
§.js .place.on{min-height:calc(100*var(--vh));display:flex;flex-direction:column;padding:0}
§.place-in{padding:calc(env(safe-area-inset-top) + 26px) var(--gut) 28px}
§.cloth{flex:1;min-height:150px}
§.hero-photo{height:var(--ph)}
§.pole{height:42px}
§.hero-text{padding:24px var(--gut) 34px}
§h1{font-size:clamp(40px,calc(12.600*var(--vw)),62px)}
§.lead{margin:12px 0 20px}
§.actions{margin-bottom:16px}
§.actions .big{flex:1 1 auto}
§.hero-text .actions{flex-wrap:nowrap}
§.hero-text .btn{padding:0 18px}
§.widget{left:14px;right:14px;top:calc(var(--ph) - 14px);transform:translateY(-100%)}
§.services .under{margin:6px 0 18px}
§.services-head img{border-radius:28px;aspect-ratio:2.100;object-fit:cover;margin-bottom:16px}
§.quote{padding:64px 16px}
§.quote figure{padding:28px 24px}
§.about{padding-top:40px;padding-bottom:130px}
§.about img{border-radius:30px;aspect-ratio:1.400;margin-bottom:26px}
§.mine .title{margin-bottom:20px}
§.view.enter{animation:um-screen .32s cubic-bezier(.2,.8,.3,1)}
@keyframes um-screen{from{opacity:0;transform:translateY(10px)}}
§.page::before{content:"";position:fixed;z-index:15;inset:0 0 auto;height:env(safe-area-inset-top);background:oklch(0.2978 calc(0.1199*var(--cs,1)) calc(268.81 + var(--dh,0)) / .86);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);transition:opacity .25s}
§.page.on-photo::before{opacity:0}»
«(max-width: 899px) and (max-height: 700px)|¤{--ph:calc(38*var(--vh))}
§.lead{margin:8px 0 14px}
§.hero-text{padding-top:18px}»
«(max-width: 359px)|§.about .btn{white-space:normal;line-height:1.25;padding-block:8px}
§.slots{grid-template-columns:repeat(3,1fr)}
§.tabs button{font-size:10px}»
«(min-width: 900px)|¤{--gut:max(calc(4.500*var(--vw)),calc((calc(100*var(--vw)) - 1320px)/2))}
§.tabbar,§.grab{display:none}
§.nav{--r:36px;position:fixed;z-index:20;top:18px;left:50%;translate:-50% 0;width:min(1120px,calc(calc(100*var(--vw)) - 48px));height:66px;display:flex;align-items:center;gap:28px;padding:0 11px 0 26px}
§.brand{font-weight:780;font-stretch:112%;font-size:19px;letter-spacing:-.02em;text-decoration:none;margin-right:auto}
§.nav nav{display:flex;gap:4px}
§.nav nav a{text-decoration:none;font-weight:600;font-size:16px;padding:10px 14px;border-radius:20px}
§.nav nav a:hover{background:oklch(0.6227 calc(0.0914*var(--cs,1)) calc(276.16 + var(--dh,0)) / .2)}
§.hero{display:grid;grid-template-columns:minmax(min(calc(var(--gut) + 500px),calc(60*var(--vw))),46fr) clamp(84px,calc(8.500*var(--vw)),140px) minmax(0,54fr);height:max(620px,calc(100*var(--vh)));max-height:1100px}
§.hero-text{order:-2;align-self:center;padding:90px min(calc(3*var(--vw)),40px) 30px var(--gut);display:grid;gap:26px;justify-items:start}
§.pole{order:-1}
§.widget{right:calc(4*var(--vw));bottom:44px;width:min(400px,calc(38*var(--vw)));padding:22px 24px 24px}
§.services{display:grid;grid-template-columns:5fr 7fr;gap:calc(5*var(--vw));padding:120px var(--gut)}
§.services .under{margin:14px 0 34px;font-size:19px}
§.services-head img{border-radius:36px;aspect-ratio:1;object-fit:cover}
§.group{background:none;border-radius:0;border-block:1px solid var(--line)}
§.service{padding:23px 66px 23px 12px;grid-template-columns:1fr auto}
§.service-name{font-size:25px;font-weight:700;font-stretch:106%}
§.service-note{font-size:16px}
§.service-meta{grid-area:1/2/3/3;align-self:center;margin:0}
§.service .i{width:44px;height:44px;padding:10px;margin-top:-22px;right:8px;transition:transform .5s var(--spring)}
§.service:hover{background:var(--bg2)}
§.service:hover .i{transform:rotate(90deg)}
§.quote{padding:110px var(--gut);background-size:460px}
§.quote figure{max-width:820px;margin:auto;padding:52px 56px}
§.about{display:grid;grid-template-columns:7fr 5fr;gap:calc(5*var(--vw));align-items:center;padding:120px var(--gut)}
§.about img{border-radius:36px;aspect-ratio:1.420}
§.about p{margin:22px 0 32px;font-size:20px}
§.mine{padding:0 var(--gut) 120px}
§.mine .title{margin-bottom:28px}
§.mine-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(380px,1fr));gap:16px}
§.js .mine:not(.has){display:none}
§.place{display:grid;grid-template-columns:1fr calc(34*var(--vw))}
§.place-in{padding:110px calc(6*var(--vw)) 60px var(--gut)}
§.cloth{background-size:420px}
§.install{display:none}
§.sheet{inset:0;margin:auto;width:min(680px,calc(92*var(--vw)));height:min(760px,calc(90*var(--vh)))}
§.sheet[open]{animation:um-pop .4s var(--spring)}
§.sheet-in{border-radius:38px}
§.sheet header{padding-top:18px}
§.days{display:grid;grid-template-columns:repeat(7,1fr);overflow:visible}
§.day{width:auto}
§.slots{grid-template-columns:repeat(6,1fr)}»
«(min-width: 900px) and (max-height: 760px)|§.hero-text{gap:18px}
§h1{font-size:clamp(46px,calc(5.400*var(--vw)),80px)}»
@media (prefers-reduced-motion:reduce){§*,§*::before,§*::after{animation:none!important;transition:none!important}}`;
/** What Sayt Studio adds: an owner's logo and photos, old prices, card payment, texts edited in the studio. */
const OWN = `§h1[style]{font-size:calc(clamp(46px,calc(6.300*var(--vw)),88px)*var(--fit,1))}
§.service-meta :is(b,s){white-space:nowrap}
§.brand:has(img){display:flex;align-items:center;gap:10px}
§.brand img{width:44px;height:44px;border-radius:13px;object-fit:contain;background:#fff}
§.mark{display:none}
§.service.pic{grid-template-columns:auto 1fr auto;column-gap:14px}
§.service.pic .service-pic{grid-column:1;grid-row:1/span 3;align-self:center;width:64px;height:64px;border-radius:18px;object-fit:cover}
§.service.pic :is(.service-name,.service-note,.service-meta){grid-column:2}
§.service-meta s{color:var(--dim);font-weight:450;margin-right:6px}
§.shelf{font-size:22px;font-weight:720;margin:30px 0 12px}
§.hero-photo[data-own] img{object-position:center}
§.pays{display:grid;grid-template-columns:1fr 1fr;gap:8px}
§.pays button{min-height:52px;padding:6px 10px;border-radius:18px;background:var(--bg2);font-size:15px;font-weight:620;line-height:1.25}
§.pays [aria-pressed=true]{background:var(--pick);color:var(--pick-ink)}
§.edit{outline:2px dashed currentColor;outline-offset:6px;border-radius:6px;cursor:text}
§h1,§.address,§.about p,§.lead,§.done-what{overflow-wrap:break-word}
«(max-width: 899px)|§h1[style]{font-size:calc(clamp(40px,calc(12.600*var(--vw)),62px)*max(var(--fit,1),.62))}
§.mark{display:block;position:absolute;z-index:1;top:calc(env(safe-area-inset-top) + 14px);left:14px;width:56px;height:56px;padding:4px;border-radius:16px;object-fit:contain;background:#fff}
§.tabs{grid-template-columns:repeat(var(--n,4),1fr)}
§.pill{width:calc((100% - 8px)/var(--n,4))}»
«(min-width: 900px)|§.service.pic .service-meta{grid-area:1/3/3/4}
§.service.pic .service-pic{width:72px;height:72px;grid-row:1/3}»`;
/** The preview: nothing floats over the window of Sayt Studio. */
const NEAR = `html:has(.um-all.live){background:#fff;scroll-padding-top:100px;scroll-behavior:smooth}@media (prefers-color-scheme:dark){html:has(.um-all.live){background:#0a1033}}@media (prefers-reduced-motion:reduce){html:has(.um-all.live){scroll-behavior:auto}}
.um-all{--atlas:url(/umar/atlas.webp);--ustun:url(/umar/ustun.webp);--vw:1cqw;--vh:8.6px;text-align:left;letter-spacing:normal;-webkit-text-size-adjust:100%}
.um-all.live{--vw:calc(1vw/var(--ui,1));--vh:calc(1svh/var(--ui,1))}
.um-all.live .sheet{--vh:calc(1dvh/var(--ui,1))}
.um-all:not(.live){container-type:inline-size;isolation:isolate;scroll-margin-top:112px;overflow:clip}
.um-all:not(.live) .page{position:relative}.um-all:not(.live) .page::before{display:none}
.um-all:not(.live) .nav{position:absolute}
.um-all:not(.live) .tabbar{position:sticky;margin-top:-80px}
.um-all:not(.live) .sheet:modal{height:min(720px,calc(100dvh/var(--ui,1) - 28px));max-width:560px;margin-inline:auto}
.um-all[data-flat] .tabbar{display:none}.um-all[data-flat] .next .slot{pointer-events:none}
@container (min-width:840px){.um-all:not(.live) .sheet:modal{max-width:680px;margin:auto}}
@media (min-width:900px){.um-all:not(.live) .sheet:modal{inset:0;margin:auto}.um-all:not(.live) .sheet:modal .sheet-in{border-radius:38px}}`;
const mark = (css: string, when = "") => css.replaceAll("¤", `.um-all${when}>:where(.um-in)`).replaceAll("§", `.um-all${when} :where(.um-in) `);
const both = (css: string) => mark(css.replace(/«([^|]+)\|([^»]*)»/g, (_, width: string, inner: string) => `@media ${width}{${mark(inner, ":where(.live)")}}${/height/.test(width) ? "" : `@container ${width.replace("900", "840").replace("899", "839")}{${mark(inner, ":not(:where(.live))")}}`}`));
export const UMAR_CSS = `${FACES}${both(SITE)}${both(OWN)}${NEAR}`;
