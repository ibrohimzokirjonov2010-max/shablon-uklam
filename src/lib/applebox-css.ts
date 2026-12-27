/** Styles of the "Apple Box" design: the shop's own stylesheet, turned to work inside a box, so a preview is drawn like a real screen. "§" stands for the scope: the page measures its box, what lies over the window measures the window. */
const RANGE = {"latin": "U+0,U+D,U+20-7E,U+A0-FF,U+131,U+152-153,U+2C6,U+2DA,U+2DC,U+300-304,U+308-309,U+323,U+1EA0-1EA1,U+1EA4-1EAD,U+1EB8-1EB9,U+1EBE-1EC7,U+1ECC-1ECD,U+1ED0-1ED9,U+2002,U+2009,U+200B,U+2013-2014,U+2018-201A,U+201C-201E,U+2022,U+2026,U+2039-203A,U+2044,U+20AC,U+2122,U+2191,U+2193,U+2212,U+FEFF", "latin-ext": "U+0,U+D,U+20,U+A0,U+100-107,U+10A-113,U+116-11B,U+11E-123,U+126-12B,U+12E-130,U+132-133,U+136-13E,U+141-148,U+14A-14B,U+150-151,U+154-155,U+158-15B,U+15E-16B,U+16E-17E,U+1A0-1A1,U+1AF-1B0,U+218-21B,U+237,U+2C7,U+2DD,U+300-301,U+303-304,U+308-309,U+323,U+1E24-1E25,U+1E36-1E37,U+1E80-1E85,U+1E9E,U+1EF2-1EF9,U+2020,U+20AB,U+20B4,U+20B9-20BA,U+20BD", "cyrillic": "U+0,U+D,U+20,U+A0,U+301,U+400-45F,U+490-491,U+2116", "extra": "U+2D8-2D9,U+2DB,U+307,U+30A-30C,U+312,U+315,U+326-328,U+2000-2001,U+2003-2008,U+200A,U+2010-2012,U+2015,U+2021,U+2030,U+2070,U+2074-2079,U+2080-2089,U+2190,U+2192,U+21B0-21B1,U+25B2,U+25B6,U+25BC,U+25C0,U+2713,U+2B0E-2B0F"};
const FACES = (["display", "text"] as const).flatMap((kind) => Object.entries(RANGE).map(([part, range]) => `@font-face{font-family:"Wix Madefor ${kind === "display" ? "Display" : "Text"} Variable";font-weight:400 800;font-display:swap;src:url(/applebox/${kind}-${part}.woff2) format("woff2");unicode-range:${range}}`)).join("");
const IN = ".ab-all :where(.ab) ", OUT = ".ab-all :where(.ab-out) ";
const BASE = `
.ab-all{--amber: #f4af3e; --amber-d: #e79a1c; --ink: #17171c; --mut: #64646c; --line: #e4e4e7; --tile: #f2f2f3; --bg: #fff; --red: #d6331c; --green: #18794e; --disp: "Wix Madefor Display Variable", "Wix Madefor Display", system-ui, sans-serif; --text: "Wix Madefor Text Variable", "Wix Madefor Text", system-ui, sans-serif; --gut: max(18px, env(safe-area-inset-left, 0px)); --sab: env(safe-area-inset-bottom, 0px); --sat: env(safe-area-inset-top, 0px); --spring: linear(0, .009, .035 2.1%, .141 4.4%, .723 12.9%, .938 16.7%, 1.017, 1.067, 1.089 24.2%, 1.09 27%, 1.078 30.3%, 1.017 41.4%, .996 49.4%, .993 58.6%, 1); --out: cubic-bezier(.2, .8, .2, 1); --sheen: 0deg; color-scheme: light;}
§*,§*::before,§*::after{box-sizing: border-box; min-width: 0;}
§.ab-in{margin: 0; font: 400 16px/1.5 var(--text); color: var(--ink); overflow-x: clip; -webkit-font-smoothing: antialiased; -webkit-tap-highlight-color: transparent; touch-action: manipulation;}
§h1,§h2,§h3,§p,§ul,§dl,§dd,§fieldset{margin: 0; padding: 0;}
§ul{list-style: none;}
§fieldset{border: 0;}
§h1,§h2,§h3,§.big,§.btn,§.price b,§legend{font-family: var(--disp);}
§h1{font-weight: 800; font-size: clamp(34px, 9cqw, 52px); line-height: 1.04; letter-spacing: -.025em; text-wrap: balance;}
§h2{font-weight: 800; font-size: clamp(25px, 6.6cqw, 38px); line-height: 1.1; letter-spacing: -.02em; text-wrap: balance;}
§h2.sm{font-size: 20px; margin: 30px 0 14px;}
§h3{font-weight: 600; font-size: 15px; line-height: 1.3;}
§a{color: inherit; text-decoration: none;}
§img{display: block; max-width: 100%; height: auto; user-select: none; -webkit-user-drag: none;}
§button,§input,§select,§textarea{font: inherit; color: inherit;}
§button{border: 0; background: none; padding: 0; cursor: pointer; user-select: none; -webkit-user-select: none;}
§:focus-visible{outline: 2.5px solid var(--ink); outline-offset: 3px; border-radius: 10px;}
§.i{width: 24px; height: 24px; flex: none; display: block;}
§.vh{position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%);}
§.nw{white-space: nowrap;}
§.wrap{padding-inline: var(--gut);}
§.mut,§.found{color: var(--mut);}
§.lead{font-size: 17px; color: #3b3b42; text-wrap: pretty;}
§.lead a{text-decoration: underline; text-underline-offset: 3px;}
§.hd{display: flex; align-items: baseline; justify-content: space-between; gap: 14px;}
§.hd > a{font-weight: 600; font-size: 15px; white-space: nowrap; text-decoration: underline; text-underline-offset: 4px; text-decoration-color: var(--amber); text-decoration-thickness: 2px; padding: 10px 0;}
§.g{position: absolute; inset: 0; border-radius: inherit; pointer-events: none; z-index: -1; background: linear-gradient(180deg, rgb(255 255 255 / .62), rgb(255 255 255 / .4) 45%, rgb(255 255 255 / .54)); -webkit-backdrop-filter: blur(11px) saturate(1.9) brightness(1.04); backdrop-filter: var(--lens, blur(11px) saturate(1.9) brightness(1.04)); box-shadow: 0 0 0 .5px rgb(23 18 8 / .16), 0 1px 2px rgb(23 18 8 / .08), 0 10px 30px -6px rgb(23 18 8 / .24), inset 0 0 0 .5px rgb(255 255 255 / .5), inset 0 1.5px 1px -.5px #fff, inset 0 -1.5px 1px -.5px rgb(255 255 255 / .85), inset 0 9px 14px -11px #fff, inset 0 -12px 16px -12px rgb(23 18 8 / .2), inset 7px 0 10px -9px rgb(255 255 255 / .9), inset -7px 0 10px -9px rgb(255 255 255 / .9);}
§.g::after{content: ""; position: absolute; inset: 0; border-radius: inherit; padding: 1.3px; background: conic-gradient(from calc(300deg + var(--sheen)), #fff 0 6%, rgb(255 255 255 / .1) 20% 42%, rgb(255 255 255 / .95) 50% 57%, rgb(255 255 255 / .1) 72% 88%, #fff); -webkit-mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0); mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0);}
.ab-all[data-lens="off"] :where(.ab,.ab-out) .g::before{content: ""; position: absolute; inset: 0; border-radius: inherit; padding: 5px; -webkit-backdrop-filter: blur(1px) brightness(1.16) saturate(2.2); backdrop-filter: blur(1px) brightness(1.16) saturate(2.2); -webkit-mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0); mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0); opacity: .8;}
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))){§.g{background: rgb(255 255 255 / .94);}
§.dark > .g{background: rgb(40 40 48 / .95);}}
§.bar,§.acc{transition: width .5s var(--spring), height .4s var(--out), left .5s var(--spring), bottom .5s var(--spring), color .25s;}
§.dark{color: #fff;}
§.g{transition: background-color .25s;}
§.dark > .g{background: linear-gradient(180deg, rgb(92 92 104 / .42), rgb(40 40 48 / .5) 45%, rgb(70 70 80 / .4)); box-shadow: 0 0 0 .5px rgb(0 0 0 / .5), 0 10px 30px -6px rgb(0 0 0 / .6), inset 0 0 0 .5px rgb(255 255 255 / .22), inset 0 1.5px 1px -.5px rgb(255 255 255 / .75), inset 0 -1.5px 1px -.5px rgb(255 255 255 / .45), inset 0 9px 14px -11px rgb(255 255 255 / .6), inset 7px 0 10px -9px rgb(255 255 255 / .5), inset -7px 0 10px -9px rgb(255 255 255 / .5);}
§.dark .acc-in small{color: #d5d5db;}
@media (prefers-reduced-transparency: reduce){§.g{background: #fff; -webkit-backdrop-filter: none; backdrop-filter: none;}}
§.dock{position: fixed; z-index: 50; left: 50%; bottom: calc(max(12px, var(--sab) - 6px)); width: min(100cqw - 32px, 430px); transform: translateX(-50%); height: 64px;}
§.bar{position: absolute; left: 0; bottom: 0; width: 100%; height: 64px; border-radius: 32px; touch-action: none; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; isolation: auto; transition: width .5s var(--spring), height .4s var(--out); z-index: 1;}
§.row{position: absolute; inset: 0; padding: 4px; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); transition: opacity .2s;}
§.row a{display: grid; border-radius: 28px;}
§.row a:focus-visible{outline-offset: -4px; border-radius: 28px;}
§.cell{display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; height: 56px;}
§.cell .i{width: 25px; height: 25px;}
§.lb{font: 600 10.5px/1 var(--text); letter-spacing: -.005em;}
§.ic{position: relative;}
§.row.hot{pointer-events: none; color: var(--ink); z-index: 3; will-change: transform, clip-path;}
§.hot .lb{font-weight: 750;}
§.badge{position: absolute; top: -5px; left: calc(50% + 5px); min-width: 17px; height: 17px; padding: 0 4.5px; border-radius: 9px; background: var(--red); color: #fff; font: 700 11px/17px var(--text); text-align: center;}
§.lens{--p: 0; position: absolute; left: 0; top: 0; border-radius: 99px; z-index: 2; pointer-events: none; will-change: transform, width, height;}
§.lens > i{position: absolute; inset: 0; border-radius: inherit; opacity: calc(1 - var(--p) * .84); background: linear-gradient(180deg, var(--amber-2), var(--amber) 55%, var(--amber-3)); box-shadow: inset 0 1px .5px rgb(255 255 255 / .85), inset 0 -1px 1px rgb(255 255 255 / .5), inset 0 -8px 12px -8px rgb(170 95 0 / .4), 0 0 0 .5px rgb(120 70 0 / .28);}
§.lens .drop{z-index: 0; opacity: calc(var(--p) * 1.2); background: linear-gradient(180deg, rgb(255 255 255 / .3), rgb(255 255 255 / .04) 50%, rgb(255 255 255 / .2)); -webkit-backdrop-filter: brightness(1.08) saturate(1.5); box-shadow: 0 0 0 .5px rgb(23 18 8 / .22), 0 8px 22px -4px rgb(23 18 8 / .34), inset 0 2px 2px -1px #fff, inset 0 -2px 2px -1px #fff, inset 0 0 12px rgb(255 255 255 / .55), inset 0 -9px 14px -10px rgb(23 18 8 / .28);}
.ab-all[data-lens="off"] :where(.ab,.ab-out) .drop{backdrop-filter: brightness(1.08) saturate(1.5);}
§.expand{position: absolute; inset: 0; display: grid; place-items: center; opacity: 0; pointer-events: none; border-radius: 32px; z-index: 4; transition: opacity .2s;}
§.acc{position: absolute; left: 0; right: 0; bottom: 72px; height: 58px; border-radius: 29px; transition: left .5s var(--spring), bottom .5s var(--spring); animation: ab-accin .45s var(--spring);}
@keyframes ab-accin{from { transform: translateY(70px) scale(.9); }}
§.acc-in{height: 100%; display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 0 6px 0 22px;}
§.acc-in span{display: grid; line-height: 1.2;}
§.acc-in small{font-size: 12px; color: #3d3d44;}
§.acc-in b{font: 800 18px/1.15 var(--disp); white-space: nowrap; letter-spacing: -.01em;}
§.acc .btn{height: 46px; border-radius: 23px; padding-inline: 22px;}
§.mini .bar{width: 58px; height: 58px;}
§.mini .row,§.mini .lens{opacity: 0; pointer-events: none;}
§.mini .expand{opacity: 1; pointer-events: auto;}
§.mini .acc{left: 66px; bottom: 0;}
§.mini .acc-in{padding-left: 18px; gap: 8px;}
§.mini .acc .btn{padding-inline: 17px; font-size: 15px;}
§.mini .acc b{font-size: 16.5px;}
§.lens{transition: opacity .2s;}
§.boxi .ajar{opacity: 0; transform: scale(.8);}
§.boxi g{transition: opacity .16s, transform .4s var(--spring); transform-origin: 12px 14px;}
§.boxi.open .ajar{opacity: 1; transform: none;}
§.boxi.open .shut{opacity: 0; transform: scale(.86);}
§.boxi.solid .f{fill: currentColor;}
§.boxi.solid .l{stroke: var(--amber); stroke-width: 1.5;}
§.boxi.solid .ajar path:last-child{stroke-width: 1.7;}
§.flyer{position: fixed; z-index: 60; pointer-events: none; object-fit: contain; will-change: transform; max-width: none;}
§.top{position: sticky; top: 0; z-index: 40; display: flex; align-items: center; justify-content: space-between; gap: 12px; height: calc(60px + var(--sat)); padding: calc(8px + var(--sat)) var(--gut) 8px; margin-bottom: calc(-60px - var(--sat)); pointer-events: none;}
§.top > *{pointer-events: auto;}
§.edge{position: absolute; inset: 0 0 -16px; pointer-events: none !important; z-index: -1; opacity: 0; transition: opacity .25s; background: linear-gradient(rgb(255 255 255 / .94) 45%, rgb(255 255 255 / 0)); -webkit-backdrop-filter: blur(9px); backdrop-filter: blur(9px); -webkit-mask: linear-gradient(#000 55%, transparent); mask: linear-gradient(#000 55%, transparent);}
§.stuck .edge{opacity: 1;}
§.top.home .edge{background: none; -webkit-backdrop-filter: none; backdrop-filter: none;}
§.gbtn{position: relative; isolation: auto; z-index: 0; height: 44px; min-width: 44px; border-radius: 22px; display: grid; place-items: center;}
§.gbtn > .g{z-index: -1;}
§.pair{display: flex;}
§.pair a,§.pair button{width: 46px; height: 44px; display: grid; place-items: center;}
§.pair .i{width: 22px; height: 22px;}
§.gap{width: 44px;}
§.ttl{position: absolute; left: 50%; transform: translate(-50%, 8px); max-width: 48cqw; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font: 700 16px/1.2 var(--disp); opacity: 0; transition: .25s var(--out); pointer-events: none !important;}
§.stuck .ttl{opacity: 1; transform: translate(-50%, 0);}
§.brand{display: inline-flex; padding: 8px 0;}
§.logo{display: inline-flex; align-items: center; font: 800 21px/1 var(--disp); letter-spacing: -.01em; color: var(--ink);}
§.logo svg{height: 1.12em; margin: -.16em .02em 0;}
§.top.home .brand{transition: opacity .2s, transform .3s;}
§.top.home.stuck .brand{opacity: 0; transform: translateY(-10px); pointer-events: none;}
§.desk{display: none;}
§.desk-only{display: none !important;}
§.btn{display: inline-flex; align-items: center; justify-content: center; gap: 8px; height: 52px; padding: 0 24px; border-radius: 26px; font-weight: 700; font-size: 16px; white-space: nowrap; transition: transform .35s var(--spring), background .15s;}
§.btn .i{width: 20px; height: 20px;}
§.btn:active{transform: scale(.955); transition-duration: .08s;}
§.btn.ink{background: var(--ink); color: #fff;}
§.btn.amber{background: linear-gradient(var(--amber-l), var(--amber)); color: var(--ink); box-shadow: inset 0 1px 0 rgb(255 255 255 / .55), 0 0 0 .5px rgb(120 70 0 / .3);}
§.btn.line{box-shadow: inset 0 0 0 1.5px var(--ink);}
§.btn.ghost{box-shadow: inset 0 0 0 1.5px rgb(23 23 28 / .55);}
§.btn.sm{height: 44px; padding: 0 16px; font-size: 14.5px;}
§.btn.wide{width: 100%;}
§.btn:disabled{opacity: .55;}
§.acts{display: flex; flex-wrap: wrap; gap: 10px;}
§.page{min-height: calc(100*var(--vh)); min-height: calc(100*var(--vh)); padding-bottom: calc(110px + var(--sab));}
§.pg{padding-top: calc(74px + var(--sat));}
§.page.fwd{animation: ab-fwd .42s var(--out);}
§.page.back{animation: ab-bck .36s var(--out);}
§.page.tab{animation: ab-tab .24s ease-out;}
@keyframes ab-fwd{from { opacity: 0; translate: 38px 0; }}
@keyframes ab-bck{from { opacity: 0; translate: -26px 0; }}
@keyframes ab-tab{from { opacity: 0; }}
§.hero{background: var(--amber); padding-top: calc(76px + var(--sat)); overflow: clip;}
§.hero-tx{padding-inline: var(--gut); position: relative; z-index: 2;}
§.hero h1{font-size: clamp(41px, 12.2cqw, 60px); line-height: .98; letter-spacing: -.035em;}
§.hero p{margin: 14px 0 20px; font-size: 16.5px; line-height: 1.45; max-width: 36ch; color: var(--hero-p);}
§.hbox{--mx: 0; --my: 0; position: relative; aspect-ratio: 1; width: min(118cqw, 620px); left: 50%; margin: -7% 0 -9%; transform: translateX(-50%);}
§.hbox img{position: absolute; height: auto;}
§.rise{animation: ab-rise .95s var(--spring) calc(.12s + var(--i) * .07s) backwards; translate: calc(var(--mx) * var(--d) * -16px) calc(var(--my) * var(--d) * -70px);}
@keyframes ab-rise{from { transform: translateY(62%) scale(.86); }}
§.sheet{position: relative; z-index: 3; background: var(--bg); border-radius: 30px 30px 0 0; padding-top: 30px; display: grid; gap: 60px; grid-template-columns: minmax(0, 1fr);}
§.sheet h2{margin-bottom: 18px;}
§.hd h2{margin-bottom: 14px;}
§.bento{display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px;}
§.bt{position: relative; height: 178px; border-radius: 24px; overflow: clip; display: block; padding: 16px; transition: transform .4s var(--spring);}
§.bt:active{transform: scale(.97);}
§.bt span{position: relative; z-index: 1; display: grid; gap: 2px;}
§.bt b{font: 800 19px/1.1 var(--disp); letter-spacing: -.01em;}
§.bt small{font-size: 13px; line-height: 1.3; opacity: .8;}
§.bt.dk{color: #fff;}
§.bt img{position: absolute; width: 132px; right: -12px; bottom: -16px;}
§.b-quvvat{grid-row: span 2; height: auto;}
§.b-quvvat img{width: 250px; max-width: none; right: -36px; bottom: -34px;}
§.b-soat img{width: 148px;}
§.b-chexol img{width: 160px; bottom: -34px;}
§.b-avto img{width: 160px; right: -14px;}
§.b-uy img{width: 150px; bottom: -22px;}
§.b-qurilma img{width: 178px; bottom: -34px; right: -14px;}
§.pair .on{color: var(--red);}
§.promo{background: var(--ink); color: #fff; border-radius: 30px; overflow: clip; display: grid;}
§.promo-art{position: relative; height: 270px; background: radial-gradient(closest-side, #54545f, transparent);}
§.promo-art img{position: absolute; width: 270px; left: 50%; top: 16px; margin-left: -168px;}
§.promo-art img + img{width: 156px; top: 118px; margin-left: 28px;}
§.promo-tx{padding: 0 20px 22px;}
§.promo h2{margin-bottom: 10px; font-size: clamp(28px, 7.6cqw, 40px);}
§.promo p{color: #c9c9cf;}
§.count{display: flex; gap: 8px; margin: 18px 0 20px;}
§.count span{flex: 1; max-width: 92px; background: #2a2a31; border-radius: 16px; padding: 10px 4px 9px; text-align: center; font-size: 12.5px; color: #c9c9cf;}
§.count b{display: block; font: 800 25px/1.1 var(--disp); color: #fff; font-variant-numeric: tabular-nums;}
§.promo-buy{display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 14px;}
§.promo .price{font-size: 16px;}
§.promo .price b{font-size: 27px;}
§.promo s{color: #9d9da6;}
§.price{display: block; font-size: 14px; white-space: nowrap;}
§.price b{font-weight: 800; font-size: 18px; letter-spacing: -.01em;}
§.price s{margin-left: 8px; color: var(--mut); font-size: .86em;}
§.ask{font: 700 15px/1.6 var(--disp);}
§.rail{display: flex; gap: 12px; overflow-x: auto; scroll-snap-type: x mandatory; scroll-padding-inline: var(--gut); padding: 2px var(--gut) 6px; scrollbar-width: none; -webkit-overflow-scrolling: touch;}
§.rail::-webkit-scrollbar{display: none;}
§.rail .card{flex: 0 0 min(43cqw, 216px); scroll-snap-align: start;}
§.robot{background: #dfe3ea; padding: 10px var(--gut) 34px; display: grid; justify-items: center;}
§.robot-art{position: relative; width: min(84cqw, 460px); aspect-ratio: 1; transition: transform .5s var(--spring);}
§.robot-art:active{transform: scale(.97) rotate(-1.5deg);}
§.robot-art img{position: absolute; inset: 0;}
§.robot-tx{max-width: 460px;}
§.robot p{margin-bottom: 18px;}
§.robot h2{margin-bottom: 10px;}
§.budget{padding-inline: 0;}
§.budget > :not(.rail){margin-inline: var(--gut);}
§.budget h2{margin-bottom: 4px;}
§.big{display: block; font-weight: 800; font-size: clamp(42px, 12.5cqw, 76px); line-height: 1.1; letter-spacing: -.04em; font-variant-numeric: tabular-nums;}
§.big small{font-size: .38em; letter-spacing: -.01em; font-weight: 700;}
§.slider{position: relative; height: 48px; margin-block: 14px 8px; --k: 46px;}
§.slider input{position: absolute; inset: 0; width: 100%; margin: 0; opacity: 0; z-index: 3; cursor: grab; touch-action: pan-y;}
§.track{position: absolute; left: 0; right: 0; top: 20px; height: 8px; border-radius: 4px; background: #e2e2e5; overflow: clip;}
§.track i{position: absolute; inset: 0 auto 0 0; width: calc(var(--k) / 2 + var(--v) * (100% - var(--k))); background: var(--amber); transition: width .25s var(--out);}
§.knob{position: absolute; top: 9px; left: calc(var(--v) * (100% - var(--k))); width: var(--k); height: 30px; border-radius: 15px; z-index: 2; transition: left .3s var(--spring), scale .35s var(--spring);}
§.knob .g{z-index: 0;}
§.slider input:active ~ .knob{scale: 1.22;}
§.slider input:focus-visible ~ .knob{outline: 2.5px solid var(--ink); outline-offset: 3px;}
§.budget .found{margin-bottom: 14px;}
§.branches{display: grid; gap: 10px;}
§.branches article{background: var(--tile); border-radius: 24px; padding: 20px;}
§.branches h3{font-weight: 800; font-size: 21px;}
§.branches p{color: #44444b; margin: 4px 0 16px;}
§.branches div{display: flex; gap: 8px;}
§.foot{background: var(--ink); color: #fff; border-radius: 30px 30px 0 0; padding: 40px 0 calc(130px + var(--sab)); margin-bottom: calc(-110px - var(--sab));}
§.foot-in{display: grid; gap: 26px;}
§.foot h2{max-width: 14em;}
§.tel{display: block; font: 800 25px/1.6 var(--disp); color: var(--foot); white-space: nowrap;}
§.foot li a{display: inline-block; padding: 9px 0;}
§.foot p{font-size: 13.5px; color: #a9a9b1;}
§.card{position: relative;}
§.card > a{display: block; border-radius: 22px;}
§.tile{position: relative; background: var(--tile); border-radius: 22px; aspect-ratio: 1; display: grid; place-items: center; overflow: clip; margin-bottom: 10px;}
§.tile img{width: 100%; transition: transform .5s var(--out);}
§.card h3{padding-right: 4px; min-height: 2.6em; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;}
§.card .price,§.card .ask{margin-top: 5px; min-height: 26px;}
§.card s{display: none;}
§.dots{position: absolute; left: 12px; bottom: 12px; display: flex; gap: 5px;}
§.dots i{width: 11px; height: 11px; border-radius: 50%; box-shadow: 0 0 0 1.5px #fff, 0 0 0 2px rgb(0 0 0 / .2);}
§.tag{position: absolute; left: 10px; top: 10px; display: inline-flex; align-items: center; gap: 4px; background: #fff; border-radius: 12px; padding: 4px 9px; font-weight: 700; font-size: 12.5px; line-height: 1.3;}
§.tag.hot{background: var(--red); color: #fff;}
§.tag .i{width: 15px; height: 15px;}
§.heart{position: absolute; right: 2px; top: 2px; width: 44px; height: 44px; display: grid; place-items: center; color: #55555d; transition: transform .4s var(--spring);}
§.heart .i{width: 22px; height: 22px;}
§.heart:active{transform: scale(.8);}
§.heart.on{color: var(--red);}
§.add{position: absolute; right: 0; bottom: -7px; width: 44px; height: 44px; display: grid; place-items: center;}
§.add::before{content: ""; position: absolute; inset: 4px; border-radius: 50%; background: var(--ink); transition: transform .35s var(--spring);}
§.add .i{position: relative; width: 20px; height: 20px; color: #fff;}
§.add:active::before{transform: scale(.84);}
§.grid{display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 26px 12px;}
§.sort select{appearance: none; border: 0; background: var(--tile) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none' stroke='%2317171c' stroke-width='2' stroke-linecap='round'%3E%3Cpath d='m1.500 1.500 4.500 4.500 4.500-4.500'/%3E%3C/svg%3E") no-repeat right 14px center; height: 44px; border-radius: 22px; padding: 0 36px 0 16px; font-weight: 600; font-size: 16px; max-width: 46cqw; text-overflow: ellipsis;}
§.chips-w{position: sticky; top: calc(58px + var(--sat)); z-index: 30; margin: 14px calc(var(--gut) * -1) 6px;}
§.chips{position: relative; display: flex; gap: 8px; overflow-x: auto; padding: 6px var(--gut); scrollbar-width: none;}
§.chips::-webkit-scrollbar{display: none;}
§.chips button,§.ideas button{flex: none; height: 44px; padding: 0 17px; border-radius: 22px; background: rgb(240 240 242 / .86); -webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px); font-weight: 600; font-size: 15px; transition: transform .35s var(--spring);}
§.chips button:active,§.ideas button:active{transform: scale(.95);}
§.chips .on{background: var(--ink); color: #fff;}
§.found{font-size: 14.5px; margin: 8px 0 14px;}
§.find{position: sticky; top: calc(62px + var(--sat)); z-index: 41; display: flex; align-items: center; gap: 10px; height: 54px; border-radius: 27px; padding: 0 8px 0 18px; margin: 16px 0 20px;}
§.find > .g{z-index: -1;}
§.find input{flex: 1; height: 100%; border: 0; background: none; outline: none; font-size: 17px; appearance: none;}
§.find input::-webkit-search-cancel-button{display: none;}
§.find input::placeholder{color: #5c5c64;}
§.find:focus-within{outline: 2px solid var(--ink);}
§.find button{width: 44px; height: 44px; display: grid; place-items: center;}
§.ideas{display: flex; flex-wrap: wrap; gap: 8px;}
§.none{padding: 30px 0; display: grid; gap: 12px; justify-items: start;}
§.pd-pic{position: relative; background: var(--pbg, var(--tile)); padding: calc(44px + var(--sat)) 0 0; border-radius: 0 0 34px 34px;}
§.pd-pic > div{width: min(92cqw, 520px); margin: auto; aspect-ratio: 1;}
§.pd-pic img{width: 100%; animation: ab-tab .3s;}
§.pd-pic .heart{right: 14px; top: auto; bottom: 12px; color: var(--ink);}
§.pd-pic .heart.on{color: var(--red);}
§.pd-tx{padding: 24px var(--gut) 0; display: grid; gap: 18px; grid-template-columns: minmax(0, 1fr);}
§.pd h1{font-size: clamp(30px, 8cqw, 46px);}
§.pd h2{font-size: 21px; margin-bottom: 10px;}
§.giftline{display: flex; gap: 10px; align-items: center; background: #fbe3dd; color: #8c1f0f; font-weight: 600; border-radius: 18px; padding: 12px 16px; font-size: 15px;}
§.opt legend{font-weight: 600; font-size: 15px; margin-bottom: 8px; font-family: var(--text);}
§.opt em{font-style: normal; color: var(--red);}
§.sw,§.sz{display: flex; flex-wrap: wrap; gap: 8px;}
§.sw{gap: 2px; margin-left: -4px;}
§.sw input,§.sz input,§.seg input,§.picks input{position: absolute; opacity: 0; width: 1px; height: 1px;}
§.sw label{width: 48px; height: 48px; display: grid; place-items: center; cursor: pointer;}
§.sw i{width: 32px; height: 32px; border-radius: 50%; box-shadow: inset 0 0 0 1px rgb(0 0 0 / .14); outline: 2.5px solid transparent; outline-offset: 3px; transition: .2s;}
§.sw input:checked + i{outline-color: var(--ink);}
§.sw input:focus-visible + i{outline: 2.5px dashed var(--ink);}
§.sz span{display: grid; place-items: center; height: 46px; padding: 0 17px; border-radius: 23px; box-shadow: inset 0 0 0 1.5px #c9c9ce; font-weight: 600; font-size: 15px; cursor: pointer; transition: .15s;}
§.sz input:checked + span{background: var(--ink); color: #fff; box-shadow: none;}
§.sz input:focus-visible + span{outline: 2.5px solid var(--amber-d); outline-offset: 2px;}
§.bad .sz{animation: ab-shake .4s;}
§.bad .sz span{box-shadow: inset 0 0 0 1.5px var(--red);}
@keyframes ab-shake{20%, 60% { translate: -6px; } 40%, 80% { translate: 6px; }}
§.step{display: inline-flex; align-items: center; background: var(--tile); border-radius: 26px; height: 44px; flex: none;}
§.step button{width: 44px; height: 44px; display: grid; place-items: center;}
§.step .i{width: 18px; height: 18px;}
§.step button:disabled{opacity: .3;}
§.step output{min-width: 22px; text-align: center; font: 700 16px var(--disp); font-variant-numeric: tabular-nums;}
§.buyrow{display: flex; gap: 10px;}
§.buyrow .step{height: 52px;}
§.buyrow .step button{height: 52px;}
§.buyrow .btn{flex: 1; padding-inline: 14px;}
§.pts{display: grid; gap: 10px;}
§.pts li{display: flex; gap: 10px;}
§.pts .i{width: 22px; height: 22px; padding: 4px; border-radius: 50%; background: var(--amber); stroke-width: 3; margin-top: 1px;}
§.kit{display: flex; flex-wrap: wrap; gap: 8px;}
§.kit li{background: var(--tile); border-radius: 12px; padding: 8px 13px; font-size: 15px;}
§.video{display: flex; align-items: center; gap: 14px; background: var(--ink); color: #fff; border-radius: 22px; padding: 14px 16px 14px 14px;}
§.video > i{width: 46px; height: 46px; border-radius: 50%; background: var(--amber); color: var(--ink); display: grid; place-items: center; flex: none;}
§.video span{flex: 1; display: grid;}
§.video small{color: #bdbdc5; font-size: 13.5px;}
§.svc{display: grid; gap: 10px; color: #3b3b42;}
§.svc li{display: flex; gap: 12px; align-items: center;}
§.svc a{text-decoration: underline; text-underline-offset: 3px;}
§.more{margin-top: 46px;}
§.lines{margin: 18px 0 0; display: grid; gap: 10px;}
§.ln{position: relative; border-radius: 24px; overflow: clip; transition: opacity .2s, scale .2s; --r: 0;}
§.ln.gone{opacity: 0; scale: .96;}
§.bin{position: absolute; inset: 0; background: var(--red); color: #fff; display: grid; justify-items: end; align-items: center; padding-right: 26px; opacity: var(--r);}
§.ln-in{position: relative; display: flex; gap: 14px; background: var(--tile); border-radius: 24px; padding: 12px 16px 12px 12px;}
§.ln-pic{flex: 0 0 96px; height: 96px; border-radius: 16px; background: #fff; display: block;}
§.ln-tx{flex: 1; display: flex; flex-direction: column;}
§.ln-tx small{color: var(--mut); font-size: 14px;}
§.ln-tx > div{display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-top: auto; padding-top: 8px;}
§.ln-tx b{font: 800 16px var(--disp); white-space: nowrap;}
§.ln .step{background: #fff; margin-left: -6px;}
§.giftrow .ln-in{background: var(--amber-p);}
§.giftrow .tag{position: static;}
§.sumcard{background: var(--tile); border-radius: 26px; padding: 20px; margin-top: 18px;}
§.sumcard h2{font-size: 21px; margin-bottom: 12px;}
§.sumcard p{font-size: 14px; color: var(--mut); margin-top: 14px;}
§.tot > div{display: flex; justify-content: space-between; gap: 16px; padding: 6px 0;}
§.tot dt{color: #44444b;}
§.tot dd{flex: none;}
§.tot dd{white-space: nowrap; font-weight: 600;}
§.tot .sumr{border-top: 1.5px dashed #c2c2c8; margin-top: 8px; padding-top: 13px; align-items: baseline;}
§.sumr dt{font-weight: 700; color: var(--ink);}
§.sumr dd{font: 800 24px var(--disp); letter-spacing: -.02em;}
§.empty{display: grid; justify-items: center; text-align: center; gap: 12px; padding-top: calc(120px + var(--sat));}
§.ebox{width: 148px; height: 148px; border-radius: 42px; background: var(--amber); display: grid; place-items: center; margin-bottom: 8px;}
§.ebox .i{width: 92px; height: 92px;}
§.empty .btn{margin-top: 8px;}
§.co fieldset{margin-top: 28px;}
§.co legend{font-weight: 800; font-size: 20px; margin-bottom: 12px; letter-spacing: -.01em;}
§.seg{display: grid; grid-template-columns: 1fr 1fr; background: #e9e9ec; border-radius: 25px; padding: 4px; margin-bottom: 10px;}
§.seg span{display: grid; place-items: center; height: 44px; border-radius: 22px; font-weight: 600; font-size: 15px; cursor: pointer; transition: .2s;}
§.seg input:checked + span{background: #fff; box-shadow: 0 2px 8px rgb(0 0 0 / .14);}
§.seg input:focus-visible + span{outline: 2.5px solid var(--ink);}
§.box{background: var(--tile); border-radius: 24px; overflow: clip;}
§.fld{display: block; padding: 11px 18px 10px; position: relative;}
§.fld + .fld,§.fld + .geo,§.picks label + label{border-top: 1px solid #dfdfe3;}
§.fld > span:first-child{font-size: 13.5px; color: #55555d; display: block;}
§.fld input,§.fld textarea,§.fld select{width: 100%; border: 0; background: none; outline: none; padding: 2px 0; font-size: 17px; font-weight: 550; resize: none; appearance: none; display: block; line-height: 1.4;}
§.fld ::placeholder{color: #83838b; font-weight: 400;}
§.fld:focus-within{box-shadow: inset 3px 0 0 var(--amber); background: #ececef;}
§.fld em{display: block; font-style: normal; font-size: 14px; color: #b3240f; font-weight: 600;}
§.fld:has([aria-invalid]){background: #fbe3dd;}
§.tel-in{display: flex; gap: 7px; align-items: baseline; font-size: 17px;}
§.tel-in b{font-weight: 550;}
§.tel-in input{padding-left: 4px;}
§.geo{width: 100%; display: flex; gap: 12px; align-items: center; min-height: 52px; padding: 10px 18px; font-weight: 600; font-size: 15.5px; text-align: left;}
§.geo.ok{color: var(--green);}
§.picks label{display: flex; gap: 14px; align-items: center; min-height: 54px; padding: 10px 18px; cursor: pointer;}
§.picks i{width: 24px; height: 24px; border-radius: 50%; box-shadow: inset 0 0 0 2px #b4b4bb; flex: none; transition: .2s; background: #fff;}
§.picks input:checked + i{box-shadow: inset 0 0 0 7.5px var(--ink);}
§.picks input:focus-visible + i{outline: 2.5px solid var(--amber-d); outline-offset: 2px;}
§.picks small{display: block; color: var(--mut); font-size: 14px;}
§.picks b{font-weight: 650;}
§.hint{font-size: 14px; color: var(--mut); margin: 10px 4px 0;}
§.trap{position: absolute; left: -9999px;}
§.mini li{display: flex; gap: 12px; align-items: center; padding: 6px 0;}
§.mini img{width: 52px; height: 52px; background: #fff; border-radius: 12px; flex: none;}
§.mini span{flex: 1; font-size: 15px; line-height: 1.3;}
§.mini small{display: block; color: var(--mut);}
§.mini b{font: 700 15px var(--disp); white-space: nowrap;}
§ul.mini{margin-bottom: 10px;}
§.done{display: grid; justify-items: center; text-align: center; gap: 14px;}
§.done > p{max-width: 42ch;}
§.done .acts{justify-content: center;}
§.rcpt{width: 100%; max-width: 520px; text-align: left;}
§.rcpt .hd h2{margin: 0;}
§.rcpt .hd button{display: flex; gap: 6px; align-items: center; font-weight: 600; font-size: 14.5px; height: 44px;}
§.rcpt .hd .i{width: 19px; height: 19px;}
§.rcpt > small{color: var(--mut);}
§.parcel{width: 156px; height: 156px; border-radius: 46px; background: var(--amber); display: grid; place-items: center; animation: ab-pop .7s var(--spring);}
§.parcel .i{width: 100px; height: 100px;}
@keyframes ab-pop{from { transform: scale(.5) rotate(-12deg); opacity: 0; }}
§.cab{display: grid; gap: 34px; grid-template-columns: minmax(0, 1fr);}
§.cab h2{font-size: 22px; margin-bottom: 12px;}
§.install{display: flex; align-items: center; gap: 14px; background: var(--amber-p); border-radius: 24px; padding: 14px;}
§.install img{border-radius: 14px;}
§.install div{flex: 1;}
§.install small{display: block; font-size: 14px; line-height: 1.4;}
§.install small .i{display: inline-block; width: 18px; height: 18px; vertical-align: -4px;}
§.ords,§.list{background: var(--tile); border-radius: 24px; overflow: clip;}
§.ords li + li,§.list li + li{border-top: 1px solid #dfdfe3;}
§.ords a{display: flex; align-items: center; gap: 12px; padding: 12px 16px;}
§.ords a > span{flex: 1;}
§.ords a > .stack{flex: none; display: flex;}
§.stack img{background: #fff; border-radius: 12px;}
§.stack img + img{margin-left: -30px;}
§.ords small{display: block; font-size: 13.5px; color: var(--mut);}
§.ords b{font: 700 15.5px var(--disp); white-space: nowrap;}
§.ords .r{text-align: right;}
§.ords .sent{color: var(--green);}
§.ords .draft{color: #b3240f; font-weight: 600;}
§.list a{display: flex; align-items: center; gap: 14px; min-height: 56px; padding: 0 16px; font-weight: 550;}
§.list span{flex: 1;}
§.list .i{width: 21px; height: 21px;}
§.list .i:last-child{color: #9a9aa2;}
§.toast{position: fixed; z-index: 45; left: 50%; top: calc(66px + var(--sat)); translate: -50% 0; display: flex; align-items: center; gap: 14px; height: 50px; border-radius: 25px; padding: 0 8px 0 20px; font-weight: 600; font-size: 15px; white-space: nowrap; max-width: calc(100cqw - 32px); animation: ab-toast .5s var(--spring);}
§.toast > .g{z-index: -1;}
§.toast span{overflow: hidden; text-overflow: ellipsis;}
§.toast > span:last-child{padding-right: 12px;}
§.toast button{height: 36px; padding: 0 14px; border-radius: 18px; background: var(--ink); color: #fff; font-weight: 600; font-size: 14px; flex: none;}
@keyframes ab-toast{from { transform: translateY(-130px) scale(.9); }}
@media (hover: hover){§.card:hover .tile img{transform: scale(1.045);}
§.btn.ink:hover{background: #33333b;}
§.hd > a:hover{text-decoration-color: var(--ink);}
§.bt img{transition: transform .6s var(--out);}
§.bt:hover img{transform: scale(1.05) rotate(-1.5deg);}}
@media (prefers-reduced-motion: reduce){§*,§*::before,§*::after{animation-duration: .01ms !important; transition-duration: .01ms !important;}
§.rise{translate: none;}}
`;
const WIDE600 = `
§.grid{grid-template-columns: repeat(3, minmax(0, 1fr));}
§.branches{grid-template-columns: repeat(3, minmax(0, 1fr));}
§.branches div{flex-wrap: wrap;}
`;
const SMALL = `
§.ln-pic{flex-basis: 76px; height: 76px;}
§.ln-tx > div{flex-wrap: wrap;}
§.acc-in{padding-left: 17px;}
§.acc-in b{font-size: 16px;}
§.acc .btn{padding-inline: 14px; font-size: 15px;}
§.mini .acc .btn{padding-inline: 12px; font-size: 14px;}
§.mini .acc b{font-size: 14.5px;}
§.mini .acc-in{padding-left: 14px;}
§.btn{padding-inline: 18px;}
`;
const DESK = `
§.ab-in{--gut: max(40px, calc((100cqw - 1240px) / 2));}
§.dock,§.top{display: none;}
§.desk{display: block; position: fixed; z-index: 50; top: 16px; left: 0; right: 0; pointer-events: none;}
§.desk-only{display: flex !important;}
§.desk-in{pointer-events: auto; position: relative; width: min(1240px, 100cqw - 48px); margin: auto; height: 64px; border-radius: 32px; display: flex; align-items: center; gap: 22px; padding: 0 8px 0 26px;}
§.desk-in > .g{z-index: -1;}
§.desk nav{display: flex; gap: 2px;}
§.desk nav a{padding: 10px 14px; border-radius: 20px; font-weight: 600; font-size: 15.5px;}
§.desk nav a:hover{background: rgb(23 23 28 / .08);}
§.desk nav [aria-current]{background: rgb(23 23 28 / .1);}
§.desk-search{flex: 1; display: flex; align-items: center; gap: 10px; height: 44px; border-radius: 22px; padding: 0 16px; background: rgb(23 23 28 / .07); color: #3a3a41; font-size: 15px;}
§.desk-search:hover{background: rgb(23 23 28 / .11);}
§.desk-search .i{width: 20px; height: 20px;}
§.desk-tel{font: 700 15.5px var(--disp); white-space: nowrap;}
§.ico{width: 44px; height: 44px; display: grid; place-items: center; margin-inline: -10px;}
§.desk-cart{display: flex; align-items: center; gap: 9px; height: 48px; border-radius: 24px; background: var(--ink); color: #fff; padding: 0 20px 0 16px; font: 700 15.5px var(--disp); white-space: nowrap;}
§.desk-cart b{background: var(--amber); color: var(--ink); min-width: 22px; height: 22px; border-radius: 11px; font: 800 13px/22px var(--disp); text-align: center; padding: 0 5px;}
§.page{padding-bottom: 90px;}
§.pg{padding-top: 124px;}
§.hero{padding-top: 0;}
§.hero-in{display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.12fr); align-items: center; max-width: 1240px; margin: auto; min-height: min(calc(100*var(--vh)), 820px);}
§.hero-tx{padding: 90px 0 60px 0; margin-left: max(0px, 40px - (100cqw - 1240px) / 2);}
§.hero h1{font-size: clamp(58px, 6.300cqw, 88px);}
§.hero p{font-size: 19px; margin: 22px 0 28px;}
§.hbox{width: 118%; left: 0; transform: none; margin: 60px 0 -40px -3%; width: 112%;}
§.sheet{padding-top: 56px; gap: 96px; border-radius: 44px 44px 0 0;}
§.bento{grid-template-columns: repeat(4, minmax(0, 1fr)); grid-auto-rows: 236px; gap: 14px;}
§.bt{height: auto; padding: 24px; border-radius: 30px;}
§.bt b{font-size: 25px;}
§.bt small{font-size: 15px;}
§.bt img{width: 210px;}
§.b-quvvat img{width: 440px; right: -78px; bottom: -56px;}
§.b-soat img{width: 206px;}
§.b-audio img{width: 184px;}
§.b-chexol img{width: 226px;}
§.b-avto img{width: 226px;}
§.b-uy img{width: 214px;}
§.b-qurilma img{width: 236px; bottom: -40px;}
§.bento{grid-template-areas: "a b c d" "a e f g";}
§.b-quvvat{grid-area: a;}
§.promo{grid-template-columns: 1.1fr 1fr; align-items: center; border-radius: 44px; min-height: 440px;}
§.promo-art{height: 440px;}
§.promo-art img{width: 430px; margin-left: -270px; top: 6px;}
§.promo-art img + img{width: 250px; margin-left: 50px; top: 160px;}
§.promo-tx{padding: 44px 56px 44px 0;}
§.promo h2{font-size: 46px;}
§.promo p{font-size: 18px;}
§.promo-buy{justify-content: flex-start; gap: 28px;}
§.rail .card{flex-basis: 236px;}
§.rail{gap: 18px; scroll-snap-type: x proximity;}
§.card h3{font-size: 16.500px;}
§.robot{grid-template-columns: 1fr 1fr; align-items: center; padding: 30px var(--gut); gap: 40px;}
§.robot h2{font-size: 46px;}
§.robot p{font-size: 18px;}
§.budget h2{font-size: 26px;}
§.slider{max-width: 720px;}
§.branches article{padding: 28px; border-radius: 30px;}
§.foot{padding: 64px 0 60px; margin-bottom: -90px; border-radius: 44px 44px 0 0;}
§.foot-in{grid-template-columns: 2fr 1fr 1fr;}
§.foot-in > p{grid-column: 1 / -1;}
§.tel{font-size: 32px;}
§.grid{grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 40px 20px;}
§.chips-w{top: 88px; margin-inline: 0;}
§.chips{padding-inline: 0;}
§.find{top: 92px; max-width: 720px; height: 60px; border-radius: 30px;}
§.pd{display: grid; grid-template-columns: 1.1fr 1fr; gap: 56px; padding: 112px var(--gut) 0; align-items: start;}
§.pd-pic{border-radius: 44px; padding: 20px 0; position: sticky; top: 100px;}
§.pd-pic > div{width: min(88%, 560px);}
§.pd-tx{padding: 14px 0 0; gap: 22px;}
§.pd-tx .price{font-size: 19px;}
§.pd-tx .price b{font-size: 36px;}
§.buyrow{flex-wrap: wrap;}
§.buyrow .btn.amber{order: -1;}
§.two{display: grid; grid-template-columns: minmax(0, 1.55fr) minmax(0, 1fr); gap: 48px; align-items: start;}
§.two aside{position: sticky; top: 104px;}
§.sumcard{padding: 28px; border-radius: 32px; margin-top: 0;}
§.wide{margin-top: 18px;}
§.toast{top: 94px;}
§.ln-pic{flex-basis: 116px; height: 116px;}
§.co fieldset{margin-top: 34px;}
`;
const OWN = `
§.ab-in{position:relative;overflow-x:clip}
§.hero{box-shadow:0 46px 0 var(--amber)}
.ab-all :where(.ab-out)>.ab-in{overflow:visible}
.ab-all.sun{--amber:#f4af3e;--amber-d:#e79a1c;--amber-l:#f9bd57;--amber-2:#ffc868;--amber-3:#f6b850;--amber-p:#fdeed3;--hero-p:#33260b;--on:#17171c;--foot:#f4af3e}
§.desk{position:sticky;top:16px;height:0;left:auto;right:auto}
.ab-all .ab .page{position:relative}
§:where(h1,h2,h3,legend){letter-spacing:normal}
§.bt{display:flex;flex-direction:column;align-items:flex-start}
§.bt,§.row button,§.list button,§.ords button{text-align:left}
§.row button{display:grid;border-radius:28px;color:inherit}§.row button:focus-visible{outline-offset:-4px;border-radius:28px}
§.pair button.link,§.brand{color:inherit}
§.card>button.go{display:block;width:100%;border-radius:22px;text-align:left}
§.hd>button{font-weight:600;font-size:15px;white-space:nowrap;text-decoration:underline;text-underline-offset:4px;text-decoration-color:var(--amber);text-decoration-thickness:2px;padding:10px 0}
§.desk nav button{padding:10px 14px;border-radius:20px;font-weight:600;font-size:15.5px}§.desk nav button:hover{background:rgb(23 23 28/.08)}§.desk nav button[aria-current]{background:rgb(23 23 28/.1)}
§.rcpt .hd button{text-decoration:none}§.desk-search span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
§.foot li button{display:inline-block;padding:9px 0}
§.svc button,§.lead button{text-decoration:underline;text-underline-offset:3px}
§.ln-tx h3 button{text-align:left}
§.ords button{display:flex;width:100%;align-items:center;gap:12px;padding:12px 16px}§.ords button>span{flex:1}§.ords button>.stack{flex:none;display:flex}
§.list button{display:flex;width:100%;align-items:center;gap:14px;min-height:56px;padding:0 16px;font-weight:550}
§.logo.name{font-size:20px;max-width:min(52cqw,260px)}§.logo.name span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}§.logo.name img{height:34px;width:auto;max-width:130px;object-fit:contain;margin-right:8px}
§img.photo{aspect-ratio:1;object-fit:cover}§.bt img.photo{right:0;bottom:0;width:62%;border-radius:20px 0 0 0}§.pd-pic img.photo{border-radius:26px}
§.noimg{display:grid;place-items:center;width:100%;aspect-ratio:1;font:800 44px/1 var(--disp);color:var(--mut)}
§.tag.gone{background:var(--ink);color:#fff}§.card s{color:var(--mut)}§.pd-tx .price s{display:inline}
§.hbox .box-name{position:absolute;overflow:visible;font:800 86px var(--disp);letter-spacing:-.01em;pointer-events:none}
§.hbox.shot img{position:relative;width:78%;margin:14% auto 0;aspect-ratio:1;object-fit:cover;border-radius:34px}
§.edit{outline:2px dashed #2f6bff80;outline-offset:5px;border-radius:4px;cursor:text}§.edit:focus{outline-style:solid}
§.say{font-size:14.5px;font-weight:600;color:#b3240f;margin-top:12px}
§.sz input:disabled+span{opacity:.38;text-decoration:line-through;cursor:default}
§.promo-row{display:flex;gap:8px;padding:10px 12px 10px 18px;align-items:center}§.promo-row input{flex:1;height:44px;border:0;background:none;outline:none;font-size:17px;font-weight:550}
§.btn[disabled]{pointer-events:none}
§.bento.n2{grid-auto-rows:178px}§.bento .first{grid-row:span 2;height:auto}§.bento .first img:not(.photo){width:250px;max-width:none;right:-36px;bottom:-34px}
@container (min-width:960px){.ab-all .ab .bento{grid-template-columns:repeat(var(--cols,4),minmax(0,1fr))}.ab-all .ab .bento:not(.seven){grid-template-areas:none}.ab-all .ab .bento .first:not(.b-quvvat) img:not(.photo){width:380px;right:-60px;bottom:-50px}.ab-all .ab .logo.name{font-size:21px;max-width:260px}.ab-all .ab .hbox.shot img{width:84%;margin:18% auto 0}.ab-all .ab .top{display:none}}
.ab-all:not(.live) .pd .buyrow .btn.amber.desk-only,.ab-all:not(.live) .sumcard .btn.wide.desk-only,.ab-all:not(.live) .pd .buyrow.desk-only{display:flex!important}
.ab-all:not(.live) .pd .buyrow{flex-wrap:wrap}.ab-all:not(.live) .pd .buyrow .btn{flex:1 0 auto}
.ab-all:not(.live){isolation:isolate;scroll-margin-top:112px}.ab-all:not(.live) .ab .toast{top:92px}
.ab-all.night :is(.hero,.bt.b-quvvat.amb){color:var(--on)}.ab-all.night .hero .btn.ink{background:#fff;color:#17171c}.ab-all.night .hero .btn.ghost{box-shadow:inset 0 0 0 1.5px #ffffff99}.ab-all.night :is(.btn.amber,.row.hot,.ebox,.parcel,.pts .i,.video>i,.desk-cart b){color:var(--on)}.ab-all.night .top.home .logo{color:var(--on)}.ab-all.night .boxi.solid .l{stroke:var(--amber)}
`;
const both = (css: string) => css.replaceAll("§", ".ab-all :where(.ab,.ab-out) ");
export const APPLEBOX_CSS = `${FACES}
.ab-all{--vh:8.6px;background:#fff;letter-spacing:normal;text-align:left;-webkit-text-size-adjust:100%}.ab-all.live{--vh:calc(1svh/var(--ui,1))}
.ab-all .ab{container-type:inline-size;position:relative}.ab-all :where(svg){vertical-align:baseline;max-width:none}
${both(BASE)}
@container (min-width:600px){${WIDE600.replaceAll("§", IN)}}
@container (max-width:380px){${SMALL.replaceAll("§", IN)}}@media (max-width:380px){${SMALL.replaceAll("§", OUT)}}
@container (min-width:960px){${DESK.replaceAll("§", IN)}}@media (min-width:960px){${DESK.replaceAll("§", OUT)}}
${both(OWN)}`;
