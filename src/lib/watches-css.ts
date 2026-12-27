/** Styles of the "Watches UZB" design: the shop's own stylesheet, kept inside `.wz-all`. `§` stands for the scope; the page is measured by its box, what floats over the window by the window. */
const FACES = `@font-face { font-family: 'WzForum'; font-style: normal; font-weight: 400; font-display: swap; src: url(/watches/forum-cyrillic.woff2) format('woff2'); unicode-range: U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116; } @font-face { font-family: 'WzForum'; font-style: normal; font-weight: 400; font-display: swap; src: url(/watches/forum-latin-ext.woff2) format('woff2'); unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF; } @font-face { font-family: 'WzForum'; font-style: normal; font-weight: 400; font-display: swap; src: url(/watches/forum-latin.woff2) format('woff2'); unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD; } @font-face { font-family: 'WzOnest'; font-style: normal; font-weight: 400 700; font-display: swap; src: url(/watches/onest-cyrillic.woff2) format('woff2'); unicode-range: U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116; } @font-face { font-family: 'WzOnest'; font-style: normal; font-weight: 400 700; font-display: swap; src: url(/watches/onest-latin-ext.woff2) format('woff2'); unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF; } @font-face { font-family: 'WzOnest'; font-style: normal; font-weight: 400 700; font-display: swap; src: url(/watches/onest-latin.woff2) format('woff2'); unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD; }`;
const BASE = `.wz-all{color-scheme: light; --ink: #17110d; --paper: #fff; --night: #140c08; --cognac: #4a2413; --mist: #f1f0ee; --mute: #6a615a; --brass: #d8ae6a; --red: #a3212b; --serif: WzForum, "Times New Roman", serif; --sans: WzOnest, system-ui, -apple-system, "Segoe UI", sans-serif; --gut: max(4.4cqw, 18px); --safe-b: env(safe-area-inset-bottom, 0px); --safe-t: env(safe-area-inset-top, 0px);}
§*{box-sizing: border-box; min-width: 0; margin: 0;}
.wz-all{-webkit-text-size-adjust: 100%; -webkit-tap-highlight-color: transparent; scroll-padding-top: 90px;}
§.wz-in{background: var(--paper); color: var(--ink); font: 16px/1.55 var(--sans); overflow-x: clip; -webkit-font-smoothing: antialiased;}
§img{max-width: 100%; height: auto; display: block;}
§a{color: inherit;}
§button,§input,§textarea,§select{font: inherit; color: inherit;}
§button{cursor: pointer;}
§ol,§ul{list-style: none; padding: 0;}
§fieldset{border: 0; padding: 0;}
§s{color: var(--mute); font-size: .72em;}
§h1,§h2,§h3,§.big{font-family: var(--serif); font-weight: 400; line-height: 1.06; text-wrap: balance;}
§h2{font-size: clamp(32px, 3.9cqw, 56px); letter-spacing: -.01em;}
§[hidden]{display: none !important;}
§.sr{position: absolute; clip-path: inset(50%);}
§:focus-visible{outline: 3px solid var(--brass); outline-offset: 3px;}
§main:focus,§.shots:focus:not(:focus-visible){outline: 0;}
§.skip{position: fixed; left: 12px; top: -80px; z-index: 99; background: #fff; padding: 12px 18px; border-radius: 12px;}
§.skip:focus{top: 12px;}
§.band{padding: clamp(60px, 7.5cqw, 116px) var(--gut);}
§.page{padding-top: calc(100px + var(--safe-t)); min-height: calc(100*var(--vh));}
§.note{font-size: 14px; color: var(--mute); max-width: 62ch;}
§.btn{display: inline-flex; align-items: center; justify-content: center; min-height: 52px; padding: 12px 28px; border: 0; border-radius: 99px; font-weight: 600; text-decoration: none; text-align: center; line-height: 1.2; transition: transform .25s cubic-bezier(.2, 1.6, .4, 1), background-color .2s;}
§.btn:active{transform: scale(.97);}
§.ink{background: var(--ink); color: #fff;}
§.light{background: #fff; color: var(--ink);}
§.soft{background: var(--mist);}
§.line{box-shadow: inset 0 0 0 1.5px currentColor;}
@media (hover: hover){§.ink:hover{background: var(--cognac);}
§.light:hover{background: #f0e2cb;}
§.line:hover{background: rgb(255 255 255 / .14);}
§.soft:hover{background: #e4e2de;}}
§.acts{display: flex; flex-wrap: wrap; gap: 12px;}
§.ask{display: inline-block; padding: 12px 0; border: 0; background: none; font-weight: 600; text-decoration: underline; text-underline-offset: 5px;}
§.top{position: fixed; inset: 0 0 auto; z-index: 20; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 24px; padding: calc(12px + var(--safe-t)) var(--gut) 12px; transition: color .3s;}
§.top.on-dark{color: #fbf6ec;}
§.top::before{content: ""; position: absolute; inset: 0; z-index: -1; opacity: 0; transition: opacity .3s; -webkit-backdrop-filter: blur(18px) saturate(1.6); backdrop-filter: blur(18px) saturate(1.6); background: rgb(255 255 255 / .82);}
§.top.stuck::before{opacity: 1;}
§.top.on-dark::before{background: rgb(20 12 8 / .6);}
§.logo{display: flex; align-items: center; gap: 10px; text-decoration: none; font: 21px/1 var(--serif); letter-spacing: .06em; min-height: 44px; white-space: nowrap; justify-self: start;}
§.logo svg{height: 29px;}
§.on-dark .logo svg{color: var(--brass);}
§.links{display: flex; gap: 6px;}
§.links a{padding: 11px 16px; text-decoration: none; font-weight: 500; border-radius: 99px;}
§.links [aria-current]{background: rgb(128 128 128 / .2);}
§.tools-r{justify-self: end; display: flex; align-items: center; gap: 6px;}
§.lang{display: flex;}
§.lang button{border: 0; background: none; min-width: 40px; min-height: 44px; font-weight: 600; font-size: 14px; opacity: .6;}
§.lang [aria-pressed=true]{opacity: 1; text-decoration: underline; text-underline-offset: 6px; text-decoration-thickness: 2px;}
§.ic{position: relative; width: 46px; height: 46px; display: grid; place-items: center;}
§.ic svg,§.heart svg,§.bb svg{width: 25px; height: 25px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round;}
§.badge{display: grid; place-items: center; min-width: 18px; height: 18px; padding: 0 5px; border-radius: 99px; background: var(--red); color: #fff; font: 600 11px/1 var(--sans);}
§.ic .badge{position: absolute; right: 1px; top: 3px;}
§.hero{position: relative; height: calc(100*var(--vh)); height: calc(100*var(--vh)); min-height: 480px; overflow: hidden; background: var(--night); color: #fbf6ec; display: flex; align-items: flex-end;}
§.hero video{position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 78% 50%;}
§.hero::after{content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, rgb(20 12 8 / .72), transparent 56%), linear-gradient(transparent 60%, rgb(20 12 8 / .6));}
§.hero-t{position: relative; z-index: 1; padding: 0 var(--gut) clamp(44px, calc(8*var(--vh)), 92px); width: min(100%, 860px);}
§.hero h1{font-size: clamp(40px, 5.7cqw, 88px); line-height: 1; letter-spacing: -.02em;}
§.hero p{font-size: clamp(16px, 1.3cqw, 19px); max-width: 46ch; margin: 20px 0 30px;}
§.pause{position: absolute; z-index: 1; right: var(--gut); bottom: clamp(44px, calc(8*var(--vh)), 92px); width: 50px; height: 50px; border: 0; border-radius: 50%; background: rgb(255 255 255 / .16); color: #fff; display: grid; place-items: center;}
§.pause svg{width: 24px; fill: none; stroke: currentColor; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round;}
§.pause .g,§.pause.off .p{display: none;}
§.pause.off .g{display: block; fill: currentColor;}
§.head{display: flex; justify-content: space-between; align-items: end; gap: 20px; margin-bottom: clamp(22px, 2.6cqw, 38px);}
§.more{font-weight: 600; padding: 10px 0; text-underline-offset: 5px; white-space: nowrap;}
§.row,§.grid{display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 40px 16px;}
§.card{position: relative;}
§.pic{position: relative; aspect-ratio: 4/5; overflow: hidden; border-radius: 6px; background: var(--mist); margin-bottom: 14px;}
§.pic img{width: 100%; height: 100%; object-fit: cover; transition: transform 1s cubic-bezier(.2, .8, .2, 1);}
§.card h3{font: 500 17px/1.3 var(--sans);}
§.card h3 a{text-decoration: none;}
§.card h3 a::after{content: ""; position: absolute; inset: 0;}
§.pr{font: 23px/1.25 var(--serif); margin-top: 4px;}
@media (hover: hover){§.card:hover .pic img{transform: scale(1.045);}}
§.heart{position: absolute; z-index: 1; top: 10px; right: 10px; width: 46px; height: 46px; border: 0; border-radius: 50%; background: rgb(255 255 255 / .8); color: var(--ink); display: grid; place-items: center; transition: transform .3s cubic-bezier(.2, 1.7, .4, 1);}
§.heart:active{transform: scale(.84);}
§.heart[aria-pressed=true]{color: var(--red);}
§.heart[aria-pressed=true] svg{fill: currentColor;}
§.tag{position: absolute; left: 12px; top: 14px; background: #fff; border-radius: 99px; padding: 5px 13px; font-size: 13px; font-weight: 600;}
§.info .tag{position: static; display: inline-block; background: var(--mist); margin-bottom: 14px;}
§.empty{grid-column: 1/-1; padding: 20px 0 50px;}
§.empty p{font: clamp(26px, 2.6cqw, 36px)/1.22 var(--serif); max-width: 26ch; margin-bottom: 26px;}
§.wait{display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 32px 6cqw; align-items: center; padding-top: 0;}
§.wait img{width: 100%; height: min(calc(58*var(--vh)), 620px); object-fit: cover; object-position: 70% 50%; border-radius: 6px;}
§.soon{display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: 28px 7cqw; align-items: end;}
§.soon h2{font-size: clamp(36px, 5cqw, 76px);}
§.soon p{font-size: 18px; margin-bottom: 26px; max-width: 44ch;}
§.cats{padding-top: 0;}
§.cats h2{margin-bottom: clamp(22px, 2.6cqw, 38px);}
§.cat-g{display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); gap: 16px;}
§.cat-g a{position: relative; height: clamp(320px, 43cqw, 640px); overflow: hidden; border-radius: 6px; color: #fff; text-decoration: none; background: var(--cognac);}
§.cat-g img{width: 100%; height: 100%; object-fit: cover; transition: transform 1.2s cubic-bezier(.2, .8, .2, 1);}
§.cat-g a::after{content: ""; position: absolute; inset: 45% 0 0; background: linear-gradient(transparent, rgb(20 12 8 / .72));}
§.cat-g span{position: absolute; z-index: 1; left: 24px; bottom: 20px; font: clamp(28px, 2.8cqw, 42px)/1 var(--serif);}
@media (hover: hover){§.cat-g a:hover img{transform: scale(1.04);}}
§.serve{background: var(--cognac); color: #fbf1e4; display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 7fr); gap: 40px 7cqw;}
§.serve li{display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 6px 30px; padding: 24px 0; border-top: 1px solid rgb(255 255 255 / .22);}
§.serve li:last-child{padding-bottom: 0;}
§.serve h3{font-size: 29px;}
§.visit{position: relative; min-height: min(calc(86*var(--vh)), 780px); display: flex; align-items: flex-end; background: var(--night); color: #fbf6ec; overflow: hidden;}
§.visit img{position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover;}
§.visit::after{content: ""; position: absolute; inset: 0; background: linear-gradient(transparent 20%, rgb(20 12 8 / .86));}
§.visit > div{position: relative; z-index: 1; padding: 60px var(--gut);}
§.visit p{margin: 14px 0 26px; font-size: 18px;}
§.vh{font-size: clamp(42px, 6cqw, 88px); letter-spacing: -.02em; margin-bottom: 24px;}
§.tools{display: flex; flex-wrap: wrap; gap: 14px 20px; align-items: center;}
§.find{position: relative; flex: 1 1 240px; max-width: 360px;}
§.find svg{position: absolute; left: 16px; top: 13px; width: 24px; fill: none; stroke: var(--mute); stroke-width: 2; stroke-linecap: round;}
§.find input{width: 100%; height: 50px; border: 0; border-radius: 99px; background: var(--mist); padding: 0 18px 0 50px; font-size: 17px;}
§.chips{display: flex; gap: 4px; overflow-x: auto; scrollbar-width: none; flex: 1 1 auto;}
§.chips a{flex: none; padding: 11px 17px; border-radius: 99px; text-decoration: none; font-weight: 500; line-height: 1.35;}
§.chips [aria-current]{background: var(--ink); color: #fff;}
§.sort select{height: 50px; border: 0; border-radius: 99px; background: var(--mist); padding: 0 16px; font-weight: 500; font-size: 16px;}
§.count{color: var(--mute); margin: 20px 0 14px; min-height: 1.5em;}
§.crumb{display: flex; margin-bottom: 14px; font-size: 15px;}
§.crumb a{padding: 9px 0; color: var(--mute); text-decoration: none;}
§.crumb a + a::before{content: "/"; margin: 0 10px;}
§.crumb a:hover{color: var(--ink);}
§.pd{display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: clamp(28px, 5cqw, 84px); align-items: start;}
§.gal{position: sticky; top: 92px; display: grid; grid-template-columns: 86px minmax(0, 1fr); gap: 14px;}
§.gal .shots:only-child{grid-column: 1/-1;}
§.shots{order: 2; display: flex; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; border-radius: 6px; background: var(--mist);}
§.shots img{flex: 0 0 100%; width: 100%; height: min(calc(82*var(--vh)), 860px); object-fit: cover; scroll-snap-align: start;}
§.thumbs{display: grid; gap: 10px; align-content: start;}
§.thumbs button{border: 0; padding: 0; background: none; border-radius: 4px; overflow: hidden; opacity: .6;}
§.thumbs [aria-pressed=true]{opacity: 1; outline: 2px solid var(--ink); outline-offset: 2px;}
§.info h1{font-size: clamp(36px, 3.7cqw, 56px); letter-spacing: -.012em;}
§.big-pr{font: clamp(28px, 2.4cqw, 36px)/1.2 var(--serif); color: var(--cognac); margin: 12px 0 18px;}
§.txt{font-size: 17px; max-width: 46ch;}
§.buy{display: flex; gap: 10px; margin-top: 26px;}
§.buy .btn{flex: 1; min-height: 58px;}
§.buy .heart{position: static; width: 58px; height: 58px; background: var(--mist);}
§.info h2{font-size: 27px; margin: 30px 0 8px;}
§.nas{background: var(--mist); border-radius: 6px; padding: 20px 22px; margin-top: 14px;}
§.nas-h{display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 12px;}
§.nas h2{margin: 0;}
§.nas b{font: 400 30px/1.2 var(--serif);}
§.seg{display: flex; padding: 4px; border-radius: 99px; background: #e0deda;}
§.seg button{border: 0; background: none; min-height: 40px; min-width: 62px; padding: 0 12px; border-radius: 99px; font-weight: 600; font-size: 15px;}
§.seg [aria-pressed=true]{background: #fff; box-shadow: 0 1px 6px rgb(0 0 0 / .14);}
§dl div{display: grid; grid-template-columns: minmax(0, 2fr) minmax(0, 3fr); gap: 16px; padding: 13px 0; border-bottom: 1px solid #dfdcd7;}
§dt{color: var(--mute);}
§dd{margin: 0;}
§details{border-bottom: 1px solid #dfdcd7; margin-bottom: 18px;}
§summary{min-height: 54px; display: flex; align-items: center; justify-content: space-between; cursor: pointer; font-weight: 600; list-style: none;}
§summary::-webkit-details-marker{display: none;}
§summary::after{content: "+"; font-size: 24px; font-weight: 400;}
§[open] summary::after{content: "−";}
§details p{padding-bottom: 18px;}
§.rel{margin-top: clamp(64px, 8cqw, 120px);}
§.co{display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: clamp(28px, 5cqw, 84px); align-items: start;}
§.lines li{display: grid; grid-template-columns: 112px minmax(0, 1fr) auto; gap: 4px 20px; align-items: center; padding: 20px 0; border-bottom: 1px solid #dfdcd7;}
§.lines li:first-child{padding-top: 0;}
§.lines img{border-radius: 4px;}
§.lines h3{font: 500 18px/1.3 var(--sans);}
§.lines h3 a{text-decoration: none;}
§.lines p{font: 22px/1.3 var(--serif);}
§.lines .note{font: 14px/1.4 var(--sans);}
§.step{display: flex; align-items: center; background: var(--mist); border-radius: 99px;}
§.step button{width: 46px; height: 46px; border: 0; background: none; font-size: 21px;}
§.step output{min-width: 24px; text-align: center; font-weight: 600;}
§.rm{grid-column: 2/-1; justify-self: start; border: 0; background: none; padding: 8px 0; color: var(--mute); text-decoration: underline; text-underline-offset: 4px; font-size: 15px;}
§form{background: var(--mist); border-radius: 6px; padding: clamp(22px, 2.6cqw, 38px); display: grid; gap: 16px;}
§form h2{font-size: 34px;}
§.f{display: grid; gap: 6px;}
§.f span,§legend{font-weight: 600; font-size: 15px; padding: 0;}
§.f input,§.f textarea{width: 100%; min-height: 52px; border: 1.5px solid #cfcbc5; border-radius: 10px; background: #fff; padding: 12px 15px; font-size: 16px;}
§.f textarea{resize: vertical;}
§.f [aria-invalid=true]{border-color: var(--red);}
§.f em{font-style: normal; font-size: 14px; color: var(--red);}
§.f em:empty{display: none;}
§form fieldset{display: flex; flex-wrap: wrap; gap: 8px;}
§form legend{margin-bottom: 7px;}
§form fieldset label{position: relative; flex: 1 1 auto;}
§form fieldset input{position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; margin: 0; cursor: pointer;}
§form fieldset span{display: grid; place-items: center; min-height: 50px; padding: 0 16px; border: 1.5px solid #cfcbc5; border-radius: 10px; background: #fff; font-weight: 500; text-align: center;}
§form :checked + span{border-color: var(--ink); background: var(--ink); color: #fff;}
§form :focus-visible + span{outline: 3px solid var(--brass); outline-offset: 2px;}
§.tot{display: flex; justify-content: space-between; align-items: baseline; gap: 14px; border-top: 1px solid #cfcbc5; padding-top: 16px; font-weight: 600;}
§.tot b{font: 400 36px/1.1 var(--serif);}
§form .btn{min-height: 58px;}
§.done{max-width: 720px;}
§.done h1{font-size: clamp(36px, 5cqw, 66px);}
§.done > p{margin: 18px 0; font-size: 18px; max-width: 54ch;}
§pre{font: 15px/1.6 var(--sans); white-space: pre-wrap; overflow-wrap: anywhere; background: var(--mist); border-radius: 6px; padding: 22px; margin-bottom: 22px;}
§.contact{background: var(--cognac); color: #fbf1e4;}
§.contact .note{color: #ecd3bd; margin-top: 18px;}
§.cgrid{display: grid; grid-template-columns: minmax(0, 6fr) minmax(0, 5fr); gap: clamp(28px, 5cqw, 90px); align-items: start; margin-top: 20px;}
§.phones a{display: block; text-decoration: none; margin-bottom: 26px;}
§.phones b{display: block; font: 400 clamp(33px, 5.2cqw, 78px)/1.05 var(--serif); letter-spacing: -.02em; white-space: nowrap;}
§.list li + li{border-top: 1px solid rgb(255 255 255 / .2);}
§.list a,§.list button{width: 100%; display: flex; justify-content: space-between; align-items: center; gap: 16px; min-height: 64px; border: 0; background: none; text-decoration: none; text-align: left; font-weight: 600; padding: 8px 0;}
§.list span{flex: 1;}
§.list em{flex: none; font-size: 15px; font-style: normal; font-weight: 400; color: var(--brass); text-align: right;}
§.foot{background: var(--night); color: #f6f0e6; padding: 56px var(--gut) 46px; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: end; gap: 30px;}
§.big{font-size: clamp(44px, 9cqw, 150px); letter-spacing: -.01em;}
§.foot a{display: inline-block; padding: 9px 14px 9px 0;}
§.toast{position: fixed; left: 50%; bottom: calc(26px + var(--safe-b)); translate: -50% 20px; z-index: 40; display: flex; gap: 18px; align-items: center; background: var(--ink); color: #fff; padding: 6px 24px; min-height: 52px; border-radius: 99px; font-weight: 500; visibility: hidden; opacity: 0; transition: .3s; white-space: nowrap;}
§.toast.on{visibility: visible; opacity: 1; translate: -50% 0;}
§.toast a{font-weight: 600; color: var(--brass); padding: 10px 0;}
§.view{animation: wz-viewin .4s cubic-bezier(.2, .8, .2, 1);}
@keyframes wz-viewin{from { opacity: 0; }}
§.dock,§.buybar{--glint: 0deg; display: none; position: fixed; z-index: 30; left: max(14px, env(safe-area-inset-left, 0px)); right: max(14px, env(safe-area-inset-right, 0px)); bottom: max(14px, calc(var(--safe-b) - 6px)); gap: 10px; justify-content: center; color: #1b1512; transform-origin: 50% 100%; transition: transform .5s cubic-bezier(.2, 1.2, .3, 1), color .3s; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none;}
§.dock.on-dark,§.buybar.on-dark{color: #fff;}
§.dock.mini{transform: scale(.88);}
§.tabs{position: relative; flex: 1; max-width: 420px;}
§.glass{position: relative; border-radius: 99px; background: linear-gradient(rgb(255 255 255 / .6), rgb(255 255 255 / .42)); -webkit-backdrop-filter: blur(16px) saturate(1.9); backdrop-filter: blur(16px) saturate(1.9); box-shadow: 0 10px 34px rgb(20 10 5 / .2), 0 1px 3px rgb(20 10 5 / .14), inset 0 -9px 16px -9px rgb(255 255 255 / .6), inset 0 9px 14px -10px rgb(255 255 255 / .9);}
§.on-dark .glass{background: linear-gradient(rgb(255 255 255 / .16), rgb(255 255 255 / .06)), rgb(32 18 12 / .34); box-shadow: 0 12px 34px rgb(0 0 0 / .36), inset 0 -9px 16px -10px rgb(255 255 255 / .3), inset 0 9px 14px -11px rgb(255 255 255 / .55);}
§.glass::after,§.lens::after{content: ""; position: absolute; inset: 0; border-radius: inherit; padding: 1.3px; pointer-events: none; background: conic-gradient(from calc(var(--glint) - 40deg), rgb(255 255 255 / .95), rgb(255 255 255 / .12) 22%, rgb(255 255 255 / .3) 40%, rgb(255 255 255 / .9) 52%, rgb(255 255 255 / .1) 74%, rgb(255 255 255 / .95)); -webkit-mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0); mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0);}
§.on-dark .glass::after,§.on-dark .lens::after{opacity: .62;}
.wz-all[data-refract] :where(.wz,.wz-out) .bar{backdrop-filter: url(#wz-bar);}
.wz-all[data-refract] :where(.wz,.wz-out) .orb{backdrop-filter: url(#wz-orb);}
§.bar{display: flex; height: 66px; padding: 4px; touch-action: none;}
§.bar a{flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; text-decoration: none; border-radius: 99px; position: relative; font-size: 11.5px; font-weight: 600; line-height: 1.2; -webkit-user-drag: none;}
§.dock svg{width: 26px; height: 26px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; pointer-events: none;}
§.bar a[aria-current]{color: #8a1c23;}
§.bar a[aria-current] svg{stroke-width: 2.2;}
§.on-dark .bar a[aria-current]{color: #f3cd86;}
§.bar .badge{position: absolute; top: 4px; left: 50%; margin-left: 5px;}
§.lens{--lift: 0; position: absolute; left: 0; top: 4px; border-radius: 99px; pointer-events: none; will-change: transform; background: rgb(20 12 8 / calc(.09 * (1 - var(--lift))));}
§.on-dark .lens{background: rgb(255 255 255 / calc(.15 * (1 - var(--lift))));}
§.lens::after{opacity: calc(var(--lift) * 1) !important;}
§.lens.live{box-shadow: 0 calc(10px * var(--lift)) calc(24px * var(--lift)) rgb(0 0 0 / .2), inset 0 0 calc(12px * var(--lift)) rgb(255 255 255 / .55); background: rgb(255 255 255 / .1);}
.wz-all[data-refract] :where(.wz,.wz-out) .lens.live{backdrop-filter: url(#wz-lens);}
§.orb{flex: none; width: 66px; height: 66px; border: 0; display: grid; place-items: center; color: inherit;}
§.orb:active{scale: 1.1;}
§.bb{display: flex; align-items: center; gap: 10px; width: 100%; max-width: 520px; height: 68px; padding: 7px;}
§.bb-back{flex: none; width: 50px; height: 54px; display: grid; place-items: center;}
§.bb > span{flex: 1; line-height: 1.2;}
§.bb b{display: block; font: 400 21px/1.15 var(--serif); white-space: nowrap;}
§.bb em{display: block; font-style: normal; font-size: 12.5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;}
§.bb .btn{flex: none; min-height: 54px; padding: 0 24px; background: var(--ink); color: #fff;}
§.on-dark .bb .btn{background: #fff; color: var(--ink);}
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))){§.glass{background: #f3f0ec;}
§.on-dark .glass{background: #3b302a;}}
@media (prefers-reduced-transparency: reduce){§.glass,.wz-all[data-refract] :where(.wz,.wz-out) .bar,.wz-all[data-refract] :where(.wz,.wz-out) .orb{background: #f3f0ec; backdrop-filter: none;}
§.on-dark .glass{background: #3b302a !important;}}
@media (prefers-reduced-motion: reduce){§*,§*::before,§*::after{animation: none !important; transition: none !important;}}`;
const LOW = `§.hero{min-height: 0;}
§.hero h1{font-size: 38px;}
§.hero p{display: none;}
§.hero .acts{margin-top: 18px;}
§.hero-t,§.pause{padding-bottom: 24px;}
§.pause{padding: 0; bottom: 24px;}`;
const M1080 = `§.links a{padding: 11px 10px; font-size: 15px;}
§.top{gap: 10px;}
§.grid{grid-template-columns: repeat(3, minmax(0, 1fr));}
§.gal{grid-template-columns: 1fr;}
§.thumbs{order: 3; grid-auto-flow: column; justify-content: start; grid-auto-columns: 72px;}`;
const M800 = `§.dock{display: flex;}
.wz-all[data-at="soat"] :where(.wz,.wz-out) .dock{display: none;}
.wz-all[data-at="soat"] :where(.wz,.wz-out) .buybar{display: flex;}
§.links,§.wide{display: none;}
§.top{grid-template-columns: 1fr auto;}
§.foot{padding-bottom: calc(120px + var(--safe-b)); flex-direction: column; align-items: start;}
§.big{font-size: 15cqw; white-space: nowrap;}
§.hero{height: calc(100*var(--lvh));}
§.hero video{height: 66%; object-position: 70% 50%; -webkit-mask: linear-gradient(#000 62%, transparent); mask: linear-gradient(#000 62%, transparent);}
§.hero::after{background: linear-gradient(rgb(20 12 8 / .45), transparent 16%);}
§.hero-t{padding-bottom: calc(108px + var(--safe-b) + (calc(100*var(--lvh)) - calc(100*var(--vh))));}
§.hero h1{font-size: clamp(36px, 10.6cqw, 62px);}
§.hero p{margin: 12px 0 20px;}
§.hero .acts{flex-wrap: nowrap; gap: 8px;}
§.hero .btn{flex: 1; padding: 10px 12px; font-size: 15px;}
§.pause{bottom: auto; top: calc(70px + var(--safe-t)); width: 46px; height: 46px;}
§.row{display: flex; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; margin-inline: calc(-1 * var(--gut)); padding-inline: var(--gut); scroll-padding-inline: var(--gut); gap: 10px;}
§.row .card{flex: 0 0 min(66cqw, 300px); scroll-snap-align: start;}
§.row.none{display: block;}
§.grid{grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 28px 10px;}
§.card h3{font-size: 16px;}
§.pr{font-size: 21px;}
§.heart{top: 6px; right: 6px;}
§.tag{left: 8px; top: 10px;}
§.cat-g{grid-auto-flow: row; grid-template-columns: 1fr 1fr; gap: 10px;}
§.cat-g a{height: 58cqw;}
§.cat-g a:first-child:nth-last-child(odd){grid-column: 1/-1; height: 84cqw;}
§.cat-g span{left: 16px; right: 8px; bottom: 16px; font-size: clamp(21px, 6.6cqw, 30px);}
§.soon .acts{flex-wrap: nowrap; gap: 8px;}
§.soon .btn{flex: 1; padding: 10px 8px; font-size: 15px;}
§.empty .acts{flex-wrap: nowrap; gap: 8px;}
§.empty .acts .btn{flex: 1; padding: 10px 8px; font-size: 15px;}
§.visit{min-height: 640px;}
§.visit img{height: 68%; object-position: 72% 50%;}
§.visit::after{background: linear-gradient(transparent 26%, var(--night) 66%);}
§.visit > div{padding-bottom: 44px;}
§.wait{grid-template-columns: 1fr; padding-top: 0;}
§.wait img{height: calc(44*var(--vh));}
§.serve,§.co,§.cgrid,§.pd,§.soon{grid-template-columns: minmax(0, 1fr);}
§.serve li{grid-template-columns: 1fr; padding: 20px 0;}
§.page{padding-top: calc(76px + var(--safe-t)); padding-bottom: 60px;}
§.find{max-width: none; flex-basis: 100%;}
§.chips{flex: 1 1 100%; margin-inline: calc(-1 * var(--gut)); padding-inline: var(--gut); max-width: 100cqw; order: 3;}
§.sort{order: 4;}
§.gal{position: relative; top: 0; margin-inline: calc(-1 * var(--gut)); gap: 10px;}
§.shots{border-radius: 0;}
§.shots img{height: auto; aspect-ratio: 4/5; max-height: calc(72*var(--vh));}
§.thumbs{padding-inline: var(--gut); grid-auto-columns: 60px;}
§.buy .btn{display: none;}
§.buy{position: absolute; margin: 0; right: 8px; top: 8px;}
§.gal + .info{position: relative;}
§.buy .heart{width: 50px; height: 50px;}
§.info h1{padding-right: 56px;}
§.lines li{grid-template-columns: 88px minmax(0, 1fr); gap: 4px 14px;}
§.step{grid-column: 2; justify-self: start; margin-top: 6px;}
§.toast{bottom: calc(98px + var(--safe-b));}`;
const M360 = `§.bar a{font-size: 10px; letter-spacing: -.03em;}
§.logo{font-size: 18px; gap: 7px;}
§.dock{gap: 7px;}
§.phones b{font-size: 29px;}
§.bb .btn{padding: 0 14px;}
§.bb b{font-size: 18px;}
§.bb{gap: 4px;}
§.bb-back{width: 42px;}`;
/** What the page needs to live inside Sayt Studio: the reset, the preview without floating parts, the owner's colours. */
const OWN = `.wz-all{--vh:8.6px;--lvh:8.6px;background:var(--paper);letter-spacing:normal;text-align:left}
.wz-all.live{--vh:calc(1svh/var(--ui,1));--lvh:calc(1lvh/var(--ui,1))}
.wz-all .wz{container-type:inline-size;position:relative}
.wz-all :where(.wz-out)>.wz-in{background:none;overflow:visible}
.wz-all :where(svg){display:inline;vertical-align:baseline;max-width:none}
.wz-all :where(.wz,.wz-out) :where(h1,h2,h3,legend){letter-spacing:normal}
.wz-all :where(button,input,select,textarea){letter-spacing:inherit;line-height:inherit}
.wz-all.live{min-height:100svh}
§.top-w{position:sticky;top:0;height:0;z-index:20}§.top-w>.top{position:absolute}
§.links button,§.chips button,§.crumb button,§.logo,§.lang button,§button.more,§button.btn,§.ic,§.bb-back,§.bar button{font-family:inherit}
§.links button{border:0;background:none;padding:11px 16px;font-weight:500;border-radius:99px}
§.logo,§.ic,§.bb-back,§.cat-g button,§.crumb button,§.card h3 button,§.lines h3 button,§.shot-b{border:0;background:none;padding:0;color:inherit}
§.more{border:0;background:none;text-decoration:underline}
§.logo{font:21px/1 var(--serif);letter-spacing:.06em}§.logo img{height:32px;width:auto;max-width:150px;object-fit:contain}§.logo.own span{overflow:hidden;text-overflow:ellipsis}
§.card h3 button{font:inherit;text-align:left}§.card h3 button::after{content:"";position:absolute;inset:0}
§.lines h3 button{font:inherit;text-align:left}§.shot-b{display:block;width:100%}
§.cat-g button{position:relative;height:clamp(320px,43cqw,640px);overflow:hidden;border-radius:6px;color:#fff;background:var(--cognac);text-align:left}
§.cat-g button::after{content:"";position:absolute;inset:45% 0 0;background:linear-gradient(transparent,rgb(20 12 8/.72))}
@media (hover:hover){§.cat-g button:hover img{transform:scale(1.04)}§.crumb button:hover{color:var(--ink)}}
§.chips button{flex:none;border:0;background:none;padding:11px 17px;border-radius:99px;font-weight:500;line-height:1.35}§.chips button[aria-current]{background:var(--ink);color:#fff}
§.crumb button{padding:9px 0;color:var(--mute)}§.crumb button+button::before{content:"/";margin:0 10px}
§.bar button{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;border:0;background:none;padding:0;color:inherit;border-radius:99px;position:relative;font-size:11.5px;font-weight:600;line-height:1.2;touch-action:none}
§.bar button[aria-current]{color:var(--tab)}§.bar button[aria-current] svg{stroke-width:2.2}§.on-dark .bar button[aria-current]{color:#f3cd86}
§.toast button{border:0;background:none;font-weight:600;color:var(--brass);padding:10px 0;text-decoration:underline}
§.pic .noimg,§.lines .noimg,§.shots .noimg,§.thumbs .noimg{display:grid;place-items:center;width:100%;height:100%;aspect-ratio:4/5;font:44px/1 var(--serif);color:var(--mute)}§.shots .noimg{flex:0 0 100%}
§.visit.plain>div{padding-top:90px}
§.edit{outline:2px dashed #d8ae6a;outline-offset:5px;border-radius:4px;cursor:text}§.edit:focus{outline-style:solid}
§.opt{margin-top:22px}§.opt b{display:block;font-weight:600;font-size:15px;margin-bottom:8px}§.opt div{display:flex;flex-wrap:wrap;gap:8px}§.opt button{min-height:46px;padding:0 16px;border:1.5px solid #cfcbc5;border-radius:10px;background:#fff;font-weight:500}§.opt button[aria-pressed=true]{border-color:var(--ink);background:var(--ink);color:#fff}
§.f select{width:100%;min-height:52px;border:1.5px solid #cfcbc5;border-radius:10px;background:#fff;padding:12px 15px;font-size:16px}
§.code{display:flex;gap:8px}§.code .btn{min-height:52px!important;padding:0 20px;border-radius:10px;flex:none}
§.bill{display:grid;gap:4px;font-size:15px}§.bill div{display:flex;justify-content:space-between;gap:14px}
§.fail{color:var(--red);font-weight:600}§form .btn[disabled]{opacity:.6;pointer-events:none}
§.done:focus{outline:0}§.hero.still::after{background:linear-gradient(90deg,rgb(20 12 8/.72),transparent 70%),linear-gradient(transparent 50%,rgb(20 12 8/.6))}
§.hero>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
@container (max-width:1080px){.wz-all .wz .links button{padding:11px 10px;font-size:15px}}
@container (max-width:800px){.wz-all .wz .cat-g button{height:58cqw}.wz-all .wz .cat-g button:first-child:nth-last-child(odd){grid-column:1/-1;height:84cqw}.wz-all:not(.live) .wz .wide{display:grid}.wz-all:not(.live) .wz .hero-t{padding-bottom:44px}.wz-all:not(.live) .wz .foot{padding-bottom:56px}.wz-all:not(.live) .wz .buy{position:static;margin-top:22px}.wz-all:not(.live) .wz .buy .btn{display:inline-flex}.wz-all:not(.live) .wz .buy .heart{width:58px;height:58px}.wz-all:not(.live) .wz .info h1{padding-right:0}.wz-all .wz .hero>img{height:66%;-webkit-mask:linear-gradient(#000 62%,transparent);mask:linear-gradient(#000 62%,transparent)}.wz-all .wz .opt{padding-right:0}}
@container (max-width:420px){.wz-all:not(.live) .wz .top{gap:4px}.wz-all:not(.live) .wz .top .ic{width:38px}.wz-all:not(.live) .wz .top .lang button{min-width:32px}.wz-all:not(.live) .wz .logo{font-size:17px;gap:7px}}
@container (max-width:360px){.wz-all .wz .logo{font-size:18px;gap:7px}}
@media (max-width:360px){.wz-all .wz-out .bar button{font-size:10px;letter-spacing:-.03em}}
.wz-all:not(.live){isolation:isolate;scroll-margin-top:112px}.wz-all:not(.live) .wz-out .toast{bottom:26px}
@media (prefers-reduced-motion:reduce){.wz-all .toast,.wz-all .view{transition:none!important;animation:none!important}}
§.foot a{text-decoration:underline}§:where(input,textarea)::placeholder{color:#757575;opacity:1}
`;
const both = (css: string) => css.replaceAll("§", ".wz-all :where(.wz,.wz-out) ");
const at = (width: number, css: string) => `@container (max-width:${width}px){${css.replaceAll("§", ".wz-all :where(.wz) ")}}@media (max-width:${width}px){${css.replaceAll("§", ".wz-all :where(.wz-out) ")}}`;
export const WATCHES_CSS = `${FACES}${both(BASE)}
${at(1080, M1080)}
${at(800, M800)}
${at(360, M360)}
@media (min-width:560px) and (max-height:560px){${LOW.replaceAll("§", ".wz-all.live :where(.wz) ")}}
${both(OWN)}`;
