/** Styles of the "Fortime" design: the shop's own two stylesheets, turned to work inside a box, so a preview is drawn like a real screen. "§" stands for the scope: the page itself measures its box, what lies over the window measures the window. */
const LATIN = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD", EXT = "U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+1E00-1E9F,U+20A0-20AB";
const face = (part: string, range: string) => `@font-face{font-family:Archivo;src:url(/fortime/archivo-${part}.woff2) format("woff2");font-weight:400 800;font-stretch:62% 125%;font-display:swap;unicode-range:${range}}`;
const IN = ".ft-all :where(.ft) ", OUT = ".ft-all :where(.ft-out) ";

const BASE = `
§*{box-sizing:border-box;min-width:0}
§.ft-in{margin:0;background:#fff;color:var(--ink);font:400 17px/1.55 var(--wide);overflow-x:clip;-webkit-font-smoothing:antialiased}
§h1,§h2,§h3,§p,§ul,§ol,§dl,§dd,§figure,§fieldset,§legend{margin:0;padding:0;border:0}
§ul,§ol{list-style:none}
§h1,§h2,§.brand-name{font-stretch:118%;font-weight:640;line-height:1.08;letter-spacing:-.018em;text-wrap:balance}
§h1{font-size:clamp(32px,4.4cqw,49.6px)}
§h2{font-size:clamp(24.8px,2.9cqw,36px)}
§h3{font-size:18.4px;font-weight:640;line-height:1.3}
§p{text-wrap:pretty}
§a{color:inherit;text-decoration:none}
§img{display:block;max-width:100%;height:auto;background:var(--mist)}
§button,§input,§select,§textarea{font:inherit;color:inherit}
§button{cursor:pointer;background:none;border:0;padding:0}
§[hidden]{display:none!important}
§:focus-visible{outline:3px solid var(--hot);outline-offset:3px}
§.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
§.skip{position:absolute;left:16px;top:-80px;z-index:99;background:#fff;padding:12px 18px}
§.skip:focus{top:12px}
§.i{flex:none}
§.wrap{width:min(1280px,100%);margin-inline:auto;padding-left:max(clamp(16px,4cqw,48px),env(safe-area-inset-left));padding-right:max(clamp(16px,4cqw,48px),env(safe-area-inset-right))}
§.sec{padding-block:clamp(48px,7cqw,96px)}
§.sec-head{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:end;gap:12px 32px;margin-bottom:clamp(20px,3cqw,36px)}
§.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:12px 28px;background:var(--green);color:#fff;font-weight:620;line-height:1.2;clip-path:polygon(0 0,100% 0,100% calc(100% - 14px),calc(100% - 14px) 100%,0 100%);transition:background .18s}
§.btn:hover{background:var(--deep)}
§.btn:focus-visible{outline:2px solid #fff;outline-offset:-6px}
§.btn.hot{background:var(--hot)}
§.btn.hot:hover{background:var(--hot-d)}
§.btn.ghost{background:var(--mist);color:var(--green)}
§.btn.ghost:hover{background:var(--mist2)}
§.btn.ghost:focus-visible{outline-color:var(--green)}
§.btn.line{background:#ffffff1c}
§.btn.line:hover{background:#ffffff30}
§.btn.small{min-height:46px;padding:8px 20px}
§.btns{display:flex;flex-wrap:wrap;gap:12px}
§.more{display:inline-flex;align-items:center;gap:8px;min-height:44px;font-weight:620;color:var(--green)}
§.more .i{transition:transform .2s}
§.more:hover .i{transform:translateX(5px)}
§.link{min-height:44px;text-decoration:underline;text-underline-offset:4px;color:var(--mute)}
§.link:hover{color:var(--ink)}
§.tag{display:inline-block;font-size:13.44px;font-weight:560;line-height:1.3;color:var(--hot-d)}
§.head{position:sticky;top:0;z-index:20;background:var(--green);color:#fff}
§.head-in{display:flex;align-items:center;gap:24px;height:72px}
§.logo{display:flex;align-items:center;gap:12px;font-size:21.12px;font-weight:640;font-stretch:122%;letter-spacing:-.01em}
§.nav{display:flex;gap:clamp(16px,2.2cqw,32px);margin-inline:auto}
§.nav a{padding:12px 0;font-size:15.68px;color:var(--soft);white-space:nowrap;box-shadow:inset 0 0 #fff;transition:color .15s}
§.nav a:hover,§.nav a[aria-current]{color:#fff}
§.nav a[aria-current]{text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:8px}
§.acts{display:flex;margin-right:-10px}
§.act{position:relative;display:grid;place-items:center;width:46px;height:46px;color:inherit}
§.head .act:focus-visible,§.head a:focus-visible,§.foot a:focus-visible,§.drawer :focus-visible{outline-color:#fff}
§.n{position:absolute;top:3px;right:1px;min-width:19px;height:19px;padding:0 5px;background:var(--hot);color:#fff;font-size:12px;font-weight:700;line-height:19px;text-align:center}
§.burger{display:none}
§.drawer{width:min(420px,100%);max-width:none;height:calc(100*var(--vh));max-height:none;margin:0 0 0 auto;padding:14px 24px 32px;border:0;background:var(--green);color:#fff}
§.drawer[open]{display:flex;flex-direction:column}
§.drawer::backdrop,§.light::backdrop{background:#0b1813cc}
§.drawer>.act{margin-left:auto;margin-right:-10px}
§.drawer nav{display:grid;margin-block:12px auto}
§.drawer nav a{padding:14px 0;font-size:24px;font-weight:600;font-stretch:115%}
§.drawer .btn{background:#fff;color:var(--green)}
§.hero{background:var(--green);color:#fff;overflow:hidden}
§.hero-in{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.12fr);gap:clamp(24px,5cqw,80px);align-items:center;min-height:min(680px,calc(calc(100*var(--vh)) - 72px))}
§.hero-text{padding-block:48px}
§.hero h1{font-size:clamp(37.6px,5cqw,65.6px);line-height:1.02}
§.hero p{max-width:34em;margin:22px 0 32px;font-size:17.92px;color:var(--soft)}
§.bars{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(8px,1.2cqw,16px);align-self:stretch;height:100%;min-height:520px}
§.bar{--w:calc((min(1280px,100cqw) - 160px)*.17);display:block;position:relative;overflow:hidden}
§.bar img{width:100%;height:100%;object-fit:cover;transition:scale .5s cubic-bezier(.2,.7,.2,1)}
§.bar:hover img{scale:1.05}
§.bar:focus-visible{outline:3px solid #fff;outline-offset:-8px}
§.b1{margin-bottom:9%;clip-path:polygon(0 0,100% 0,100% calc(100% - var(--w)),0 100%)}
§.b2{margin-top:9%;clip-path:polygon(0 var(--w),100% 0,100% 100%,0 100%)}
§.b3{margin-bottom:22%;clip-path:polygon(0 0,100% 0,100% calc(100% - var(--w)),0 100%)}
@media(prefers-reduced-motion:no-preference){§.bar{animation:ft-drop .8s cubic-bezier(.16,.8,.24,1) backwards}
§.b2{animation-name:ft-rise;animation-delay:.08s}
§.b3{animation-delay:.16s}
@keyframes ft-drop{from{transform:translateY(-101%)}}
@keyframes ft-rise{from{transform:translateY(101%)}}}
§.facts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px clamp(24px,5cqw,72px);padding-block:clamp(32px,4cqw,52px)}
§.facts h2{font-size:20.8px}
§.facts p{margin-top:8px;color:var(--mute);font-size:16px}
§.facts+.sec{padding-top:clamp(20px,3cqw,40px)}
§.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(28px,3.4cqw,48px) var(--gap)}
§.grid.three{grid-template-columns:repeat(3,minmax(0,1fr))}
§.card{position:relative}
§.card-link{display:grid;gap:2px}
§.shot{position:relative;aspect-ratio:4/5;margin-bottom:12px;overflow:hidden;background:var(--mist);clip-path:polygon(0 0,100% 0,100% calc(100% - var(--cut)),calc(100% - var(--cut)) 100%,0 100%)}
§.shot img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
§.shot .alt{opacity:0;transition:opacity .3s}
§.card-brand{color:var(--mute);font-size:15.04px}
§.card-name{font-weight:560;line-height:1.3}
§.card-row{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:4px 12px;margin-top:4px}
§.card-row b{font-weight:700;font-size:17.28px;font-variant-numeric:tabular-nums}
§.dots{display:flex;gap:5px}
§.dots i{width:13px;height:13px;border-radius:50%;box-shadow:inset 0 0 0 1px #0000002e}
§.fav{position:absolute;top:8px;right:8px;display:grid;place-items:center;width:44px;height:44px;background:#fffffff0;color:var(--green)}
§.fav:hover{background:#fff;color:var(--hot)}
§.fav[aria-pressed=true]{color:var(--hot)}
§.fav[aria-pressed=true] path{fill:currentColor}
@media(hover:hover){§.card-link:hover .alt{opacity:1}
§.card-link:hover .card-name{text-decoration:underline;text-underline-offset:4px}}
§.namoz{background:var(--tint)}
§.namoz-in{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:clamp(28px,6cqw,88px);align-items:center;padding-block:clamp(40px,6cqw,80px)}
§.namoz-pic{display:grid;grid-template-columns:1.5fr 1fr;gap:var(--gap);align-items:end}
§.namoz-pic img{width:100%;aspect-ratio:4/5;object-fit:cover}
§.namoz-pic img:first-child{clip-path:polygon(0 0,100% 0,100% calc(100% - 56px),calc(100% - 56px) 100%,0 100%)}
§.namoz-pic img:last-child{clip-path:polygon(36px 0,100% 0,100% 100%,0 100%,0 36px)}
§.namoz p{margin-top:16px;max-width:34em}
§.ticks{display:grid;gap:10px;margin-top:22px}
§.ticks li{display:flex;gap:12px;line-height:1.45}
§.ticks .i{margin-top:2px;color:var(--green)}
§.big-price{font-size:28px;font-weight:700;font-stretch:112%;margin:24px 0 20px!important}
§.own{padding-top:clamp(48px,7cqw,96px)}
§.own .sec-head p{margin-top:10px;color:var(--mute)}
§.own-row{display:grid;grid-template-columns:repeat(4,minmax(0,1fr))}
§.own-row a{position:relative;overflow:hidden}
§.own-row img{width:100%;aspect-ratio:4/5;object-fit:cover;transition:scale .5s cubic-bezier(.2,.7,.2,1)}
§.own-row a:hover img{scale:1.04}
§.own-row span{position:absolute;left:0;bottom:0;padding:8px 26px 8px 16px;background:#fff;font-weight:600;clip-path:polygon(0 0,calc(100% - 14px) 0,100% 14px,100% 100%,0 100%)}
§.own-row a:focus-visible{outline-offset:-6px;z-index:1}
§.brands{margin-top:clamp(16px,2cqw,28px);border-top:1px solid var(--line)}
§.brands a{display:grid;grid-template-columns:minmax(0,1fr) auto auto;align-items:center;gap:clamp(16px,3cqw,40px);min-height:92px;padding-block:10px;border-bottom:1px solid var(--line);transition:background .2s,padding .25s}
§.brand-name{font-size:clamp(24px,3.6cqw,43.2px)}
§.brand-n{color:var(--mute);white-space:nowrap}
§.brand-pics{display:grid;grid-template-columns:repeat(3,58px);gap:6px;justify-items:end;direction:rtl}
§.brand-pics img{width:58px;height:72px;object-fit:cover}
@media(hover:hover){§.brands a:hover{background:var(--mist);padding-inline:18px}}
§.brands-more{display:flex;flex-wrap:wrap;align-items:center;gap:4px 22px;padding-top:18px;color:var(--mute)}
§.brands-more a{padding-block:10px;color:var(--ink);font-weight:600}
§.brands-more a:hover{text-decoration:underline;text-underline-offset:4px}
§.titan{background:var(--deep);color:#fff}
§.titan-in{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.86fr);gap:clamp(28px,6cqw,96px);align-items:center}
§.titan-in>div{padding-block:clamp(40px,6cqw,88px)}
§.titan p{margin-top:16px;max-width:32em;color:var(--soft)}
§.titan .big-price{color:#fff}
§.titan img{width:100%;height:100%;max-height:600px;object-fit:cover;clip-path:polygon(0 0,100% 0,100% 100%,90px 100%,0 calc(100% - 90px))}
§.steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px clamp(24px,4cqw,56px);margin-top:28px;counter-reset:s}
§.steps li{counter-increment:s;display:grid;grid-template:auto 1fr/auto 1fr;column-gap:16px}
§.steps li::before{content:counter(s);grid-row:span 2;display:grid;place-items:center;width:42px;height:42px;background:var(--green);color:#fff;font-weight:700;clip-path:polygon(0 0,100% 0,100% calc(100% - 12px),calc(100% - 12px) 100%,0 100%)}
§.steps p{margin-top:6px;color:var(--mute);font-size:16px}
§.proof{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:24px 48px;padding-bottom:clamp(56px,7cqw,96px)}
§.proof p{margin-top:12px;max-width:44em;color:var(--mute)}
§.foot{background:var(--green);color:#fff}
§.foot-in{display:grid;grid-template-columns:1.5fr 1fr 1fr 1.3fr;gap:36px clamp(20px,4cqw,56px);padding-block:clamp(40px,5cqw,72px) 32px}
§.foot-brand p{margin-top:18px;max-width:14em;font-size:17.6px;font-weight:560}
§.foot nav{display:grid;align-content:start}
§.foot h2{font-size:16px;font-stretch:100%;letter-spacing:0;margin-bottom:8px}
§.foot nav a{padding:8px 0;color:var(--soft);font-size:16px;overflow-wrap:anywhere}
§.foot nav a:hover{color:#fff;text-decoration:underline;text-underline-offset:4px}
§.copy{padding-bottom:28px;color:var(--soft2);font-size:14.4px}
§.cat{padding-block:clamp(24px,4cqw,48px) clamp(56px,7cqw,96px)}
§.cat-top{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px 40px}
§.search{display:flex;align-items:center;gap:10px;flex:1 1 280px;max-width:460px;height:52px;padding-inline:16px;background:var(--mist);color:var(--mute)}
§.search:focus-within{outline:2px solid var(--green)}
§.search input{flex:1;height:100%;border:0;background:none;outline:0;color:var(--ink)}
§.search input::placeholder,§.order ::placeholder{color:#66756c}
§.cat-bar{display:flex;align-items:center;gap:16px;margin-block:20px 24px;padding-block:10px;border-block:1px solid var(--line)}
§.id-count{color:var(--mute);margin-right:auto}
§.sort{display:flex;align-items:center;gap:10px;color:var(--mute)}
§select{appearance:none;min-height:46px;padding:8px 40px 8px 14px;border:1px solid var(--line);border-radius:0;background:#fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none' stroke='%231b392d' stroke-width='1.8'%3E%3Cpath d='m1 1 5 5 5-5'/%3E%3C/svg%3E") no-repeat right 14px center;color:var(--ink)}
§.id-open-filters,§.show{display:none}
§.cat-body{display:grid;grid-template-columns:220px minmax(0,1fr);gap:clamp(24px,4cqw,56px)}
§.filters{align-self:start;overflow:auto;display:grid;gap:22px;padding:4px}
§.filters legend{font-weight:640;margin-bottom:4px}
§.chk{display:flex;align-items:center;gap:12px;min-height:38px;cursor:pointer}
§.chk small{margin-left:auto;color:var(--mute);font-size:14.08px}
§.chk input{appearance:none;flex:none;width:21px;height:21px;margin:0;border:1.5px solid #84948b;background:#fff}
§.chk input:checked{border-color:var(--green);background:var(--green) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='3.500'%3E%3Cpath d='m4 12.500 5 5L20 6.500'/%3E%3C/svg%3E") center/16px no-repeat}
§.empty{padding-block:clamp(40px,8cqw,110px);max-width:36em;display:grid;gap:16px;justify-items:start}
§.empty p{color:var(--mute)}
§.wrap.empty{max-width:1280px}
§.crumbs{display:flex;flex-wrap:wrap;gap:0 10px;padding-block:14px;color:var(--mute);font-size:15.04px}
§.crumbs a{padding-block:8px}
§.crumbs a:hover{color:var(--ink);text-decoration:underline;text-underline-offset:4px}
§.crumbs a+a::before{content:"/";margin-right:10px;color:#a6b3ab}
§.pdp{display:grid;grid-template-columns:minmax(0,1.12fr) minmax(0,1fr);gap:clamp(40px,5cqw,72px) clamp(28px,5cqw,80px)}
§.gal{display:grid;grid-template-columns:76px minmax(0,1fr);gap:14px;align-items:start}
§.gal:not(:has(.thumbs)){grid-template-columns:minmax(0,1fr)}
§.gal-main{position:relative;order:2}
§.thumbs{display:grid;gap:10px;max-height:680px;overflow:auto;scrollbar-width:none;padding:3px}
§.thumbs button{opacity:.62;transition:opacity .15s}
§.thumbs button:hover,§.thumbs [aria-current]{opacity:1}
§.thumbs [aria-current]{outline:2px solid var(--green);outline-offset:1px}
§.thumbs button:focus-visible{outline:3px solid var(--hot)}
§.thumbs img{width:100%;aspect-ratio:4/5;object-fit:cover}
§.track{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;overscroll-behavior-x:contain;clip-path:polygon(0 0,100% 0,100% calc(100% - 48px),calc(100% - 48px) 100%,0 100%)}
§.track::-webkit-scrollbar,§.thumbs::-webkit-scrollbar{display:none}
§.track:focus-visible{outline-offset:-6px}
§.track figure{flex:0 0 100%;scroll-snap-align:start;scroll-snap-stop:always}
§.track img{width:100%;aspect-ratio:4/5;object-fit:cover}
§.zoom{position:absolute;top:12px;right:12px;background:#fffffff0;color:var(--green)}
§.gal-n{position:absolute;left:12px;bottom:12px;padding:3px 12px;background:#fffffff0;font-size:14.72px;font-variant-numeric:tabular-nums}
§.buy{align-self:start}
§.buy-brand{display:inline-block;padding-block:6px;color:var(--mute)}
§.buy-brand:hover{text-decoration:underline;text-underline-offset:4px}
§.buy h1{font-size:clamp(28.8px,3.2cqw,41.6px)}
§.price{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 16px;margin-top:16px;font-size:28px;font-weight:700;font-stretch:112%;font-variant-numeric:tabular-nums}
§.price .tag{font-size:16px;font-stretch:100%}
§.lead{margin-top:14px;max-width:36em}
§.colors{margin-top:26px;display:flex;flex-wrap:wrap;gap:10px}
§.colors legend{margin-bottom:10px;color:var(--mute)}
§.colors b{color:var(--ink);font-weight:620}
§.colors label{position:relative;cursor:pointer}
§.colors input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer}
§.colors i{display:block;width:46px;height:46px;border:4px solid #fff;outline:1px solid #a9b6ae;clip-path:none}
§.colors input:checked+i{outline:2.5px solid var(--green)}
§.colors input:focus-visible+i{outline:3px solid var(--hot)}
§.buy-btns{display:grid;grid-template-columns:minmax(0,1fr) 52px;gap:10px;margin-top:28px}
§.wide{width:100%}
§.buy-btns [data-add]{grid-column:1/-1;min-height:58px}
§.fav.big{position:static;width:52px;height:52px;background:var(--mist)}
§.buy .ticks{margin-top:26px;padding-top:24px;border-top:1px solid var(--line)}
§.buy .ticks b{font-weight:620}
§.specs h2,§.live h2{font-size:24px;margin-bottom:16px}
§.specs dl>div{display:grid;grid-template-columns:minmax(0,11em) minmax(0,1fr);gap:16px;padding-block:12px;border-top:1px solid var(--line)}
§.specs dt{color:var(--mute)}
§.specs dd{font-weight:520}
§.live .more{margin-block:8px 16px}
§details{border-top:1px solid var(--line)}
§details:last-of-type{border-bottom:1px solid var(--line)}
§summary{display:flex;justify-content:space-between;align-items:center;gap:16px;padding-block:16px;font-weight:600;cursor:pointer;list-style:none}
§summary::-webkit-details-marker{display:none}
§summary::after{content:"";flex:none;width:9px;height:9px;margin-right:4px;border:solid var(--green);border-width:0 2px 2px 0;rotate:45deg;transition:rotate .2s}
§details[open] summary::after{rotate:225deg}
§details p{padding-bottom:18px;color:var(--mute);max-width:44em}
§.sticky{position:fixed;inset:auto 0 0;z-index:15;display:none;align-items:center;justify-content:space-between;gap:16px;padding:10px 16px calc(10px + env(safe-area-inset-bottom));background:#fff;border-top:1px solid var(--line);translate:0 110%;transition:translate .25s}
§.sticky.on{translate:0 0}
§.sticky b{display:block;font-size:18.4px;line-height:1.2;white-space:nowrap}
§.sticky span{color:var(--mute);font-size:14.72px}
§.light{width:100cqw;max-width:none;height:calc(100*var(--vh));max-height:none;padding:0;border:0;background:transparent}
§.light[open]{display:grid;place-items:center}
§.light img{max-height:calc(96*var(--vh));width:min(96cqw,calc(77*var(--vh)));object-fit:contain;background:none}
§.light .act{position:fixed;top:12px;right:12px;background:#fff;color:var(--green)}
§.cart-page{padding-block:clamp(28px,4cqw,56px) clamp(56px,7cqw,96px)}
§.cart{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:clamp(32px,6cqw,88px);margin-top:28px;align-items:start}
§.lines{border-top:1px solid var(--line)}
§.lines li{display:grid;grid-template-columns:92px minmax(0,1fr) auto;gap:4px 18px;padding-block:18px;border-bottom:1px solid var(--line)}
§.lines img{width:92px;aspect-ratio:4/5;object-fit:cover}
§.lines a:hover{text-decoration:underline;text-underline-offset:4px}
§.lines .t{font-weight:600;line-height:1.3}
§.lines .c{color:var(--mute)}
§.lines .p{font-weight:700;white-space:nowrap;font-variant-numeric:tabular-nums}
§.qty{display:flex;align-items:center;gap:2px;margin-top:8px}
§.qty button{width:44px;height:44px;background:var(--mist);font-size:20.8px;line-height:1}
§.qty button:hover{background:var(--mist2)}
§.qty output{min-width:38px;text-align:center;font-weight:620}
§.qty .link{width:auto;margin-left:14px;background:none;font-size:16px}
§.qty .link:hover{background:none}
§.sum{margin-top:20px;font-size:20.8px}
§.sum b{font-weight:700}
§.note{margin-top:10px;color:var(--mute);font-size:15.2px}
§.order,§.done{display:grid;gap:18px;padding:clamp(20px,3cqw,36px);background:var(--mist);clip-path:polygon(0 0,100% 0,100% calc(100% - 40px),calc(100% - 40px) 100%,0 100%)}
§.order h2,§.done h2{font-size:24px}
§.f{display:grid;gap:6px}
§.f label{font-weight:600}
§.f small{font-weight:400;color:var(--mute)}
§.f input,§.f select,§textarea{width:100%;min-height:52px;padding:12px 14px;border:1.5px solid #aebbb3;border-radius:0;background-color:#fff}
§textarea{resize:vertical;line-height:1.5}
§.f :focus-visible,§textarea:focus-visible{outline:2px solid var(--green);outline-offset:0}
§.f [aria-invalid=true]{border-color:var(--hot-d)}
§.err{color:var(--hot-d);font-size:15.2px;font-weight:560}
§.order .note{margin:0}
§.done:focus{outline:0}
§.done .btn.ghost{background:#fff}
§.page-head{background:var(--green);color:#fff;padding-block:clamp(36px,6cqw,80px)}
§.page-head p{margin-top:16px;max-width:38em;font-size:17.92px;color:var(--soft)}
§.rows{padding-block:clamp(16px,3cqw,40px) clamp(40px,5cqw,72px)}
§.rows section{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:12px clamp(24px,5cqw,72px);padding-block:clamp(28px,4cqw,48px)}
§.rows section+section{border-top:1px solid var(--line)}
§.rows h2{font-size:25.6px}
§.rows p{max-width:42em}
§.rows p+p{margin-top:14px}
§.warr{margin-bottom:16px}
§.warr>div{display:grid;grid-template-columns:4.5em minmax(0,1fr);gap:16px;padding-block:12px;border-bottom:1px solid var(--line)}
§.warr dt{font-weight:700}
§.about{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:clamp(28px,6cqw,88px);padding-block:clamp(36px,6cqw,88px);align-items:start}
§.about-pics{display:grid;grid-template-columns:1.4fr 1fr;gap:var(--gap);align-items:end}
§.about-pics img{width:100%;aspect-ratio:4/5;object-fit:cover;clip-path:polygon(0 0,100% 0,100% calc(100% - 40px),calc(100% - 40px) 100%,0 100%)}
§.prose h2{font-size:24px}
§.prose p{margin:12px 0 32px;max-width:40em}
§.contacts{padding-block:clamp(16px,3cqw,40px)}
§.contacts a{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.5fr) auto;gap:2px clamp(16px,4cqw,56px);align-items:center;padding-block:24px;border-bottom:1px solid var(--line)}
§.contacts span{grid-row:span 2;font-weight:600}
§.contacts b{font-size:clamp(20px,2.8cqw,30.4px);font-weight:640;font-stretch:112%;overflow-wrap:anywhere}
§.contacts small{grid-column:2;grid-row:2;font-size:16px;color:var(--mute)}
§.contacts .i{grid-column:3;grid-row:1/3;color:var(--green)}
§.contacts a:hover b{text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:6px}
§.address{padding-bottom:48px}
§.tabs,§.back,§.head-t,§.grab,§.chips{display:none}
::view-transition-group(*){animation-duration:.32s;animation-timing-function:cubic-bezier(.2,.8,.2,1)}
::view-transition{pointer-events:none}
§.id-track{view-transition-name:shot}
::view-transition-old(shot),::view-transition-new(shot){height:100%;object-fit:cover}
§.toast{position:fixed;left:50%;bottom:28px;z-index:30;translate:-50% 0;display:flex;align-items:center;gap:18px;max-width:calc(100cqw - 32px);padding:14px 20px;background:var(--deep);color:#fff}
§.toast a{font-weight:640;text-decoration:underline;text-underline-offset:4px;white-space:nowrap}
@media(prefers-reduced-motion:reduce){§*{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
@keyframes ft-pop{from{opacity:0;scale:.86;translate:-50% 18px}}
`;
const MID = `
§.nav{display:none}
§.acts{margin-left:auto}
§.burger{display:grid}
§.grid{grid-template-columns:repeat(3,minmax(0,1fr))}
§.grid.three{grid-template-columns:repeat(2,minmax(0,1fr))}
§.sec .grid:not(.three)>:nth-child(4){display:none}
§.foot-in{grid-template-columns:1fr 1fr}
§.gal{grid-template-columns:minmax(0,1fr)}
§.gal-main{order:0}
§.thumbs{grid-auto-flow:column;grid-auto-columns:62px;justify-content:start}
`;
/** Up to 800 px the site looks like an app. */
const PHONE = `
§.ft-in{font-size:16px}
§.head-in{height:62px;gap:12px}
§.logo span{font-size:19.2px}
§.act-fav{display:none}
§.hero-in{grid-template-columns:minmax(0,1fr);min-height:0;gap:0}
§.hero-text{padding-block:36px 28px}
§.hero p{margin:16px 0 24px;font-size:16.8px}
§.bars{height:clamp(300px,82cqw,560px);min-height:0}
§.bar{--w:28cqw}
§.facts,§.steps{grid-template-columns:minmax(0,1fr);gap:20px}
§.grid,§.grid.three{grid-template-columns:repeat(2,minmax(0,1fr))}
§.sec .grid:not(.three)>:nth-child(4){display:block}
§.namoz-in,§.titan-in,§.pdp,§.cart,§.about,§.rows section{grid-template-columns:minmax(0,1fr)}
§.titan-in>div{padding-bottom:0}
§.own-row{grid-template-columns:repeat(2,minmax(0,1fr))}
§.brand-pics{display:none}
§.brands a{grid-template-columns:minmax(0,1fr) auto;min-height:68px}
§.cat-body{grid-template-columns:minmax(0,1fr)}
§.id-open-filters{display:inline-flex}
§.sort{font-size:0;gap:0}
§.sort select{font-size:16px}
§.filters{display:none;position:fixed;inset:0;z-index:40;align-self:stretch;height:calc(100*var(--vh));padding:24px 20px 0;background:#fff;align-content:start;overscroll-behavior:contain}
§.filters .show{position:sticky;bottom:0;padding-bottom:calc(16px + env(safe-area-inset-bottom))}
§.show .btn{width:100%;min-height:54px}
§.filters.on{display:grid}
§.show{display:block}
§.chk{min-height:44px}
§.id-count{margin-left:auto;margin-right:0;order:3;font-size:15.04px}
§.is-pdp .sticky{display:flex}
§.is-pdp .foot{padding-bottom:78px}
§.is-pdp .toast{bottom:92px}
§.crumbs{padding-block:6px}
§.contacts a{grid-template-columns:minmax(0,1fr) auto}
§.contacts span{grid-row:1;color:var(--mute);font-weight:500}
§.contacts b{grid-row:2}
§.contacts small{grid-column:1;grid-row:3}
§.contacts .i{grid-column:2;grid-row:1/4}
§.ft-in{
  --top:env(safe-area-inset-top,0px);--bot:env(safe-area-inset-bottom,0px);--hh:calc(56px + var(--top));
  --dock:max(14px,calc(var(--bot) - 10px));--gut:18px;
  --spring:cubic-bezier(.22,1.1,.36,1);}
§.ft-in{background:var(--green);-webkit-tap-highlight-color:transparent;touch-action:manipulation}
§main{background:#fff}
§.wrap{padding-left:max(var(--gut),env(safe-area-inset-left));padding-right:max(var(--gut),env(safe-area-inset-right))}
§button,§.btn,§.act,§.tabs,§.chips,§.head,§summary{-webkit-user-select:none;user-select:none}
§.i{stroke-width:1.7}
§.glass{position:relative;background:linear-gradient(#ffffffc4,#ffffff9e);-webkit-backdrop-filter:blur(20px) saturate(1.9);backdrop-filter:blur(20px) saturate(1.9);box-shadow:0 0 0 .5px #0d241a47,0 8px 24px #0d241a24,inset 0 -6px 12px #ffffff40}
§.glass.lens{background:linear-gradient(#ffffffb0,#ffffff85);backdrop-filter:blur(5px) var(--lens) saturate(1.7)}
§.glass::before{content:"";position:absolute;inset:0;border-radius:inherit;padding:1.2px;background:linear-gradient(160deg,#fff,#ffffff4d 32%,#ffffff1f 62%,#ffffffd9);-webkit-mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0);mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0);pointer-events:none}
§.head{height:var(--hh);padding-top:var(--top);background:none}
§.head::before{content:"";position:absolute;inset:0 0 -16px;z-index:-1;background:linear-gradient(color-mix(in srgb,var(--green) 98%,#0000),color-mix(in srgb,var(--green) 92%,#0000));-webkit-backdrop-filter:blur(14px) saturate(1.5);backdrop-filter:blur(14px) saturate(1.5);-webkit-mask:linear-gradient(#000 calc(100% - 26px),#0000);mask:linear-gradient(#000 calc(100% - 26px),#0000);opacity:0;transition:opacity .2s;pointer-events:none}
§.head.on::before,§.is-pdp .head::before{opacity:1}
§.is-pdp .head::before{background:linear-gradient(#0c1a14a6,#0c1a1400);-webkit-backdrop-filter:none;backdrop-filter:none}
§.is-pdp .head.title::before{background:linear-gradient(color-mix(in srgb,var(--green) 98%,#0000),color-mix(in srgb,var(--green) 92%,#0000));-webkit-backdrop-filter:blur(14px) saturate(1.5);backdrop-filter:blur(14px) saturate(1.5)}
§.is-pdp .head.title .act{background:#ffffff1f}
§.head-in{height:56px;gap:8px}
§.logo{min-height:44px}
§.logo .mark{width:22px;height:30px}
§.logo span{font-size:17.92px}
§.back{display:grid;margin-left:-6px}
§.ft-in:not(.is-root) .logo{display:none}
§.head .act{width:44px;height:44px;border-radius:50%;background:#ffffff1f;box-shadow:inset 0 0 0 .5px #ffffff59,inset 0 1px 0 #ffffff66,0 0 0 .5px #00000024;transition:scale .3s var(--spring),background .2s}
§.is-pdp .head .act{background:#10241b8c;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}
§.act-find,§.act-fav,§.ft-in:not(.is-pdp) .act-cart{display:none}
§.acts{gap:8px;margin-right:-6px}
§.head-t{display:block;position:absolute;left:72px;right:72px;overflow:hidden;font:600 16.96px/1.3 var(--ui-font);text-align:center;text-overflow:ellipsis;white-space:nowrap;opacity:0;translate:0 8px;transition:opacity .2s,translate .3s var(--spring);pointer-events:none}
§.is-pdp .head-t{right:124px}
§.head.title .head-t{opacity:1;translate:0}
§.head.title:has(.head-t:not(:empty)) .logo span{opacity:0}
§.logo span{transition:opacity .2s}
§.head .n{top:-2px;right:-3px}
§.tabs{position:fixed;inset:auto 0 var(--dock);z-index:18;display:flex;gap:10px;width:min(100% - 24px,460px);margin-inline:auto;font-family:var(--ui-font);color:#16291f}
§.tabs-c{display:flex;flex:1;height:64px;padding:4px;border-radius:32px}
§.tabs a{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;transition:scale .35s var(--spring)}
§.tabs-c a{flex:1;border-radius:28px;font-size:11.04px;font-weight:600;letter-spacing:-.005em}
§.tabs a:active{scale:.93}
§.tabs :focus-visible{outline-color:var(--green);outline-offset:-2px}
§.pill{position:absolute;inset:0;border-radius:28px;opacity:0}
§.tabs a[aria-current] .pill{opacity:1;background:color-mix(in srgb,var(--green) 15%,#0000);box-shadow:inset 0 0 0 .5px color-mix(in srgb,var(--green) 18%,#0000),inset 0 1px 1px color-mix(in srgb,var(--green) 12%,#0000);view-transition-name:tab}
§.tabs .i,§.tabs span{position:relative}
§.tabs-c a[aria-current]{color:#0f2a1f}
§.tabs-c a[aria-current="page"][data-tab=home] path,§.tabs-c a[aria-current="page"][data-tab=heart] path{fill:currentColor}
§.tab-cart{flex:none;width:64px;height:64px;border-radius:50%;color:#fff}
§.tab-cart.glass,§.tab-cart.glass.lens{background:linear-gradient(color-mix(in srgb,color-mix(in srgb,var(--green) 88%,#fff) 88%,#0000),color-mix(in srgb,var(--green) 91%,#0000))}
§.tab-cart.glass::before{background:linear-gradient(160deg,#ffffffb3,#ffffff1f 35%,#ffffff14 65%,#ffffff80)}
§.n{border-radius:10px;font-family:var(--ui-font)}
§.tabs .n{top:5px;right:calc(50% - 24px)}
§.tab-cart .n{top:8px!important;right:9px!important}
§.btn{border-radius:27px;clip-path:none;transition:scale .35s var(--spring),background .18s}
§.btn:active,§.act:active,§.fav:active,§.chips button:active{scale:.95}
§.btn.line{box-shadow:inset 0 0 0 .5px #ffffff73,inset 0 1px 0 #ffffff59}
§.btn:focus-visible{outline-offset:-5px}
§.fav{border-radius:50%;background:#ffffffb8;-webkit-backdrop-filter:blur(10px) saturate(1.6);backdrop-filter:blur(10px) saturate(1.6);box-shadow:0 0 0 .5px #0d241a33,inset 0 1px 0 #fff;transition:scale .35s var(--spring)}
§.fav.big{background:var(--mist);-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:none}
§.act,§.zoom{border-radius:50%}
§select{border-radius:23px}
§.hero-text{padding-top:20px}
§.hero,§.page-head{padding-bottom:28px}
§.hero .bars{margin-bottom:0}
§.hero+*,§.page-head+*{position:relative;margin-top:-28px;padding-top:30px;background:#fff;border-radius:28px 28px 0 0}
§.page-head{padding-block:12px 60px}
§main:has(>.cat,>.cart-page,>.empty){background:var(--green)}
§.cat,§.cart-page,§.wrap.empty{background:#fff;border-radius:28px 28px 0 0;padding-top:24px;min-height:calc(calc(100*var(--vh)) - var(--hh))}
§.wrap.empty{align-content:start}
§.foot{padding-bottom:calc(84px + var(--dock))}
§.is-pdp .foot{padding-bottom:calc(86px + var(--dock))}
§h1{font-size:33.6px}
§.shot,§.own-row a,§.namoz-pic img:first-child,§.namoz-pic img:last-child,§.about-pics img{clip-path:none;border-radius:22px}
§.shot{box-shadow:inset 0 0 0 .5px #0000001a}
§.card-link{transition:scale .4s var(--spring)}
§.card-link:active{scale:.97}
§.steps li::before{clip-path:none;border-radius:50%}
§.titan img{clip-path:none;border-radius:28px 28px 0 0;aspect-ratio:1}
§.own-row{display:flex;gap:12px;overflow-x:auto;padding-inline:var(--gut);scroll-snap-type:x mandatory;scroll-padding-inline:var(--gut);scrollbar-width:none}
§.own-row::-webkit-scrollbar,§.chips::-webkit-scrollbar{display:none}
§.own-row a{flex:0 0 68%;scroll-snap-align:start}
§.own-row span{left:10px;bottom:10px;padding:6px 14px;border-radius:16px;clip-path:none;background:#ffffffc7;-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);font:600 15.2px/1.3 var(--ui-font)}
§.search{max-width:none;height:48px;border-radius:24px}
§.cat-top h1{flex:1 0 100%}
§.chips{display:flex;gap:8px;overflow-x:auto;margin:16px calc(var(--gut)*-1) 0;padding-inline:var(--gut);scrollbar-width:none}
§.chips button{flex:none;min-height:44px;padding:0 18px;border-radius:22px;background:var(--mist);font:600 15.52px var(--ui-font);transition:scale .35s var(--spring),background .2s,color .2s}
§.chips [aria-pressed=true]{background:var(--green);color:#fff}
§.cat-bar{margin-block:10px 14px;border:0;padding-block:4px}
§.drawer,§.filters{font-family:var(--ui-font);color:var(--ink);background:#f7faf8eb;-webkit-backdrop-filter:blur(34px) saturate(1.8);backdrop-filter:blur(34px) saturate(1.8);box-shadow:0 0 0 .5px #0d241a40,inset 0 1px 0 #fff,0 20px 60px #0d241a40;border-radius:36px}
html:has(.ft-all dialog[open]){overflow:hidden}
§.drawer{overscroll-behavior:contain;position:fixed;inset:auto 8px max(8px,calc(var(--bot) - 14px));width:auto;max-width:520px;height:auto;max-height:calc(84*var(--vh));margin:0 auto;padding:0 20px 20px;overflow-y:auto;translate:0 110%;transition:translate .42s cubic-bezier(.2,.9,.25,1),overlay .42s allow-discrete,display .42s allow-discrete}
§.drawer[open]{translate:0}
@starting-style{§.drawer[open]{translate:0 110%}}
§.drawer::backdrop{background:#0b181366;opacity:0;transition:opacity .3s,overlay .42s allow-discrete,display .42s allow-discrete}
§.drawer[open]::backdrop{opacity:1}
@starting-style{§.drawer[open]::backdrop{opacity:0}}
§.grab{display:block;flex:none;height:30px;margin-inline:-20px;touch-action:none;cursor:grab}
§.grab::after{content:"";display:block;width:38px;height:5px;margin:0 auto;translate:0 9px;border-radius:3px;background:#14201a4d}
§.drawer>.act{position:absolute;top:14px;right:14px;margin:0;background:#14201a14}
§.drawer :focus-visible{outline-color:var(--green)}
§.drawer nav{margin-block:4px 16px;gap:0}
§.drawer nav a{padding:15px 2px;border-bottom:.5px solid #14201a2e;font-size:17.92px;font-weight:550;font-stretch:100%}
§.drawer nav a:first-child{padding-right:52px}
§.drawer nav a:last-child{border:0}
§.drawer nav a[aria-current]{color:var(--hot-d)}
§.drawer .btn{background:var(--green);color:#fff}
§.filters{display:grid;inset:auto 8px max(8px,calc(var(--bot) - 14px));height:auto;max-height:min(calc(82*var(--vh)),720px);padding:0 20px;gap:18px;visibility:hidden;translate:0 110%;transition:translate .42s cubic-bezier(.2,.9,.25,1),visibility 0s .42s}
§.filters.on{visibility:visible;translate:0;transition:translate .42s cubic-bezier(.2,.9,.25,1);box-shadow:0 0 0 .5px #0d241a40,inset 0 1px 0 #fff,0 0 0 200vmax #0b181359}
§.filters .grab{position:sticky;top:0;z-index:2;margin-bottom:-18px}
§.filters .show{margin:-10px -20px 0;padding:26px 20px 16px;background:linear-gradient(#f5f9f700,#f5f9f7 26px)}
§.filters>.btn{border-radius:23px}
§.chk input{width:24px;height:24px;border-radius:50%}
§.is-pdp main{margin-top:calc(var(--hh)*-1)}
§.is-pdp .crumbs{display:none}
§.is-pdp .pdp{display:block}
§.gal{margin-inline:calc(var(--gut)*-1)}
§.track{clip-path:none}
§.track img{aspect-ratio:4/5;max-height:calc(78*var(--vh))}
§.thumbs{display:none}
§.gal-n,§.zoom{bottom:42px;top:auto;background:#ffffffb8;-webkit-backdrop-filter:blur(12px) saturate(1.6);backdrop-filter:blur(12px) saturate(1.6);box-shadow:0 0 0 .5px #0d241a33,inset 0 1px 0 #fff}
§.gal-n{left:16px;padding:5px 14px;border-radius:16px;font:600 14.4px/1.3 var(--ui-font)}
§.zoom{right:14px}
§.buy{position:relative;margin:-28px calc(var(--gut)*-1) 0;padding:20px var(--gut) 0;background:#fff;border-radius:28px 28px 0 0}
§.buy-brand{padding-block:10px;margin-block:-4px}
§.colors i{border-radius:50%}
§.buy-btns [data-add]{display:none}
§.specs,§.live{margin-top:40px}
§.sticky{inset:auto 0 var(--dock);width:min(100% - 24px,460px);margin-inline:auto;height:68px;padding:8px 8px 8px 26px;border:0;border-radius:34px;translate:0;transition:none;font-family:var(--ui-font);position:fixed}
§.sticky b{font-size:17.92px}
§.sticky span{display:block;overflow:hidden;color:#33463c;text-overflow:ellipsis;white-space:nowrap}
§.sticky .btn{height:52px;padding:0 24px;border-radius:26px;background:linear-gradient(#d74a1c,#bd3a10);box-shadow:inset 0 1px 0 #ffffff73,inset 0 0 0 .5px #7d2407}
§.light .act{top:calc(12px + var(--top))}
§.order,§.done{clip-path:none;border-radius:28px;margin-inline:-6px}
§.lines img{border-radius:14px}
§.f input,§.f select,§textarea{border-radius:16px;border-width:1px}
§.qty{width:max-content;border-radius:22px}
§.qty button:not(.link){border-radius:50%}
§.contacts .i{width:26px}
§.toast{bottom:calc(var(--dock) + 78px)!important;width:max-content;padding:12px 20px;border-radius:26px;background:color-mix(in srgb,var(--deep) 88%,#0000);-webkit-backdrop-filter:blur(18px) saturate(1.6);backdrop-filter:blur(18px) saturate(1.6);box-shadow:inset 0 0 0 .5px #ffffff47,0 8px 28px #0d241a40;font:500 15.68px/1.35 var(--ui-font)}
§.toast:not([hidden]){animation:ft-pop .45s var(--spring)}
@media(max-height:420px){§.tabs-c span{display:none}
§.tabs-c,§.tab-cart{height:50px}
§.tab-cart{width:50px}
§.head{position:absolute;left:0;right:0}
§.head+*+main,§main{padding-top:0}}
@media(prefers-reduced-transparency:reduce),(prefers-contrast:more){§.glass,§.fav,§.gal-n,§.zoom,§.drawer,§.filters,§.own-row span{background:#fff;-webkit-backdrop-filter:none;backdrop-filter:none}
§.tab-cart.glass,§.head::before,§.is-pdp .head.title::before,§.toast{background:var(--green);-webkit-backdrop-filter:none;backdrop-filter:none}}
`;
const SMALL = `
§.hero .btn{width:100%}
§.fav{width:42px;height:42px;top:4px;right:4px}
§.cat-bar{gap:10px}
§.cat-bar .btn{padding-inline:14px}
§.id-count{font-size:14.08px;white-space:nowrap}
§.sort select{padding-inline:10px 30px;background-position:right 10px center}
§.lines li{grid-template-columns:76px minmax(0,1fr)}
§.lines img{width:76px}
§.lines .p{grid-column:2}
§.foot-in{gap:28px 16px}
§.specs dl>div{grid-template-columns:minmax(0,8.5em) minmax(0,1fr)}
`;
const OWN = `
§.ft-in{min-height:calc(100*var(--vh))}
.ft-all :where(.ft-out)>.ft-in{min-height:0;background:none;overflow:visible}
§.card-link,§.brands button,§.buy-brand,§.lines button.t,§.foot nav button,§.drawer nav button{text-align:left}
§.done{scroll-margin-top:calc(var(--hh,72px) + 16px)}
.ft-all:not(.live) .act-cart{display:grid!important}
§.nav button,§.foot nav button,§.crumbs button,§.brands button,§.brands-more button,§.drawer nav button,§.contacts button{color:inherit}
§.nav button{padding:12px 0;font-size:15.68px;color:var(--soft);white-space:nowrap}§.nav button:hover,§.nav button[aria-current]{color:#fff}§.nav button[aria-current]{text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:8px}
§.logo img{height:38px;width:auto;max-width:120px;object-fit:contain;background:none}§.logo span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
§.drawer nav button{padding:14px 0;font-size:24px;font-weight:600;font-stretch:115%}
§.foot nav button{padding:8px 0;color:var(--soft);font-size:16px}§.foot nav button:hover{color:#fff;text-decoration:underline;text-underline-offset:4px}
§.foot-brand img{height:84px;width:auto;max-width:200px;object-fit:contain;background:none}§.foot-brand b{display:block;font-size:28px;font-weight:640;font-stretch:118%;line-height:1.15;overflow-wrap:anywhere}
§.brands button{display:grid;width:100%;grid-template-columns:minmax(0,1fr) auto auto;align-items:center;gap:clamp(16px,3cqw,40px);min-height:92px;padding-block:10px;border-bottom:1px solid var(--line);transition:background .2s,padding .25s}
@media(hover:hover){§.brands button:hover{background:var(--mist);padding-inline:18px}}
§.brands-more button{padding-block:10px;color:var(--ink);font-weight:600}§.brands-more button:hover{text-decoration:underline;text-underline-offset:4px}
§.crumbs button{padding-block:8px}§.crumbs button:hover{color:var(--ink);text-decoration:underline;text-underline-offset:4px}§.crumbs button+button::before{content:"/";margin-right:10px;color:#a6b3ab}
§.card-link{width:100%}§.card-link>span{min-width:0}§.card-link:focus-visible{outline-offset:4px}
§.own-row button{position:relative;overflow:hidden}§.own-row button:hover img{scale:1.04}§.own-row button:focus-visible{outline-offset:-6px;z-index:1}
§.lines button.t{font-weight:600;line-height:1.3}§.lines button.t:hover{text-decoration:underline;text-underline-offset:4px}
§s{color:var(--mute);font-weight:400;font-size:.82em;text-decoration-thickness:1px}
§.noimg{display:grid;place-items:center;width:100%;height:100%;aspect-ratio:4/5;background:var(--mist);color:var(--mute);font-size:44px;font-weight:640}
§.btn[disabled]{opacity:.5;pointer-events:none}
§.card-row b{white-space:nowrap}
§.id-count,§.gal-n{white-space:nowrap}
§.pay{display:flex;flex-wrap:wrap;gap:8px}§.pay label{position:relative;display:inline-flex;align-items:center;min-height:48px;padding:0 18px;border:1.5px solid #aebbb3;background:#fff;font-weight:560;cursor:pointer}§.pay input{position:absolute;inset:0;width:100%;height:100%;opacity:0;margin:0;min-height:0;cursor:pointer}§.pay label:has(:checked){border-color:var(--green);background:var(--green);color:var(--on)}§.pay label:has(:focus-visible){outline:3px solid var(--hot);outline-offset:2px}
§.promo{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px}§.promo .btn{background:#fff;color:var(--green)}
§.bill{display:grid;gap:4px;margin-top:12px;color:var(--mute)}§.bill div{display:flex;justify-content:space-between;gap:16px}
§.edit{outline:2px dashed #2f6bff80;outline-offset:5px;cursor:text}§.edit:focus{outline-style:solid}
§dialog{color:inherit}
§dialog.drawer{color:#fff}
.ft-all :where(.ft-out) dialog.filters{display:none}
.ft-all:not(.live) .ft .buy-btns [data-add]{display:inline-flex}
.ft-all .hero .bars[data-n="1"]{grid-template-columns:minmax(0,1fr)}.ft-all .hero .bars[data-n="2"]{grid-template-columns:repeat(2,minmax(0,1fr))}
.ft-all .hero .bars[data-n="1"] .bar{--w:120px;margin-bottom:0}
@container (max-width:1020px){.ft-all .ft .drawer{display:none}}
@container (max-width:800px){.ft-all .ft .cat-body>.filters{display:none}.ft-all .ft .brands button{grid-template-columns:minmax(0,1fr) auto;min-height:68px}.ft-all .ft .own-row button{flex:0 0 68%;scroll-snap-align:start;border-radius:22px}.ft-all .ft .pay label{border-radius:24px;border-width:1px}.ft-all .ft .logo img{height:30px}}
@media (max-width:800px){.ft-all .ft-out dialog{color:var(--ink)}.ft-all .ft-out dialog.filters[open]{display:grid;margin:0;width:auto;max-width:none;border:0;translate:0;visibility:visible;box-shadow:0 0 0 .5px #0d241a40,inset 0 1px 0 #fff;animation:ft-up .42s cubic-bezier(.2,.9,.25,1)}.ft-all .ft-out dialog.filters::backdrop{background:#0b181359}.ft-all .ft-out .drawer nav button{padding:15px 2px;border-bottom:.5px solid #14201a2e;font-size:17.92px;font-weight:550;font-stretch:100%}.ft-all .ft-out .drawer nav button:first-child{padding-right:52px}.ft-all .ft-out .drawer nav button:last-child{border:0}.ft-all .ft-out .drawer nav button[aria-current]{color:var(--hot-d)}
.ft-all .tabs button{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;transition:scale .35s var(--spring)}.ft-all .tabs-c button{flex:1;border-radius:28px;font-size:11.04px;font-weight:600;letter-spacing:-.005em}.ft-all .tabs button:active{scale:.93}.ft-all .tabs button[aria-current] .pill{opacity:1;background:color-mix(in srgb,var(--green) 15%,#0000);box-shadow:inset 0 0 0 .5px color-mix(in srgb,var(--green) 18%,#0000),inset 0 1px 1px color-mix(in srgb,var(--green) 12%,#0000)}.ft-all .tabs-c button[aria-current]{color:#0f2a1f}.ft-all .tabs-c button[aria-current][data-tab=home] path,.ft-all .tabs-c button[aria-current][data-tab=heart] path{fill:currentColor}}
@media (min-width:801px){.ft-all .ft-out .tabs,.ft-all .ft-out .sticky{display:none}}
@keyframes ft-up{from{translate:0 110%}}
@media (prefers-reduced-motion:reduce){.ft-all *{transition:none!important;animation:none!important}}
`;
const both = (css: string) => css.replaceAll("§", ".ft-all :where(.ft,.ft-out) ");
export const FORTIME_CSS = `${face("latin", LATIN)}${face("latin-ext", EXT)}
.ft-all{color-scheme:light;--cut:26px;--gap:clamp(12px,1.8cqw,24px);--wide:Archivo,Arial,sans-serif;--ui-font:-apple-system,system-ui,Roboto,sans-serif;letter-spacing:normal;text-align:left;-webkit-text-size-adjust:100%;--vh:8.6px;background:#fff}
.ft-all.live{--vh:calc(1svh/var(--ui,1))}
.ft-all .ft{container-type:inline-size;position:relative}
.ft-all :where(svg){display:inline;vertical-align:baseline;max-width:none}
${both(BASE)}
@container (max-width:1020px){${MID.replaceAll("§", IN)}}
@container (max-width:800px){${PHONE.replaceAll("§", IN)}}
@media (max-width:800px){${PHONE.replaceAll("§", OUT)}}
@container (max-width:480px){${SMALL.replaceAll("§", IN)}}
${both(OWN)}`;
