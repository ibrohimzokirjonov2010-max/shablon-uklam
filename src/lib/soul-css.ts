/** Styles of the "Soul Watch" design: the shop's own stylesheet, kept inside `.sw-all`. Its plum is written with a hue (`--dh`) and a strength (`--cs`), so an owner's colour turns the whole page.
 *  `§` = anything in the box, `¤` = the box itself, `«(width)|…»` = a width rule: by the window on the site itself, by the box in a preview. */
const FACES = `@font-face{font-family:SwFlar;font-style:normal;font-display:swap;font-weight:100 900;src:url(/soul/commissioner-cyrillic-flar-normal.woff2) format('woff2-variations');unicode-range:U+0, U+D, U+20, U+A0, U+301, U+400-45F, U+490-491, U+4B0-4B1, U+2116}@font-face{font-family:SwFlar;font-style:normal;font-display:swap;font-weight:100 900;src:url(/soul/commissioner-cyrillic-ext-flar-normal.woff2) format('woff2-variations');unicode-range:U+0, U+D, U+20, U+A0, U+462-463, U+46A-46B, U+472-475, U+48A-48F, U+492-4AF, U+4B2-4FF, U+510-513, U+51A-51D, U+524-529, U+52E-52F, U+20B4}@font-face{font-family:SwFlar;font-style:normal;font-display:swap;font-weight:100 900;src:url(/soul/commissioner-latin-ext-flar-normal.woff2) format('woff2-variations');unicode-range:U+0, U+D, U+20, U+A0, U+100-130, U+134-148, U+14A-151, U+154-17E, U+18F, U+192, U+1A0-1A1, U+1AF-1B0, U+1C4-1CC, U+1E6-1E7, U+1EA-1EB, U+1FA-21B, U+22A-22D, U+230-233, U+237, U+259, U+2BC, U+2BE-2BF, U+2C7-2CC, U+2DD, U+300-301, U+303-304, U+308-309, U+323, U+1E08-1E09, U+1E0C-1E0F, U+1E14-1E17, U+1E1C-1E1D, U+1E20-1E21, U+1E24-1E25, U+1E2A-1E2B, U+1E2E-1E2F, U+1E36-1E37, U+1E3A-1E3B, U+1E42-1E49, U+1E4C-1E53, U+1E5A-1E5B, U+1E5E-1E69, U+1E6C-1E6F, U+1E78-1E7B, U+1E80-1E85, U+1E8E-1E8F, U+1E92-1E93, U+1E97, U+1E9E, U+1EF2-1EF9, U+2020, U+20A1, U+20A3-20A4, U+20A6-20A7, U+20A9, U+20AB, U+20AD-20AE, U+20B1-20B2, U+20B4-20B5, U+20B8-20BA, U+20BC-20BD, U+2113}@font-face{font-family:SwFlar;font-style:normal;font-display:swap;font-weight:100 900;src:url(/soul/commissioner-latin-flar-normal.woff2) format('woff2-variations');unicode-range:U+0, U+D, U+20-7E, U+A0-AC, U+AE-FF, U+131, U+152-153, U+1FA-1FB, U+22A-22D, U+2BB-2BC, U+2C6, U+2DA, U+2DC, U+300-304, U+308-30A, U+323, U+327, U+1E08-1E09, U+1E2E-1E2F, U+1E4C-1E4F, U+1EA0-1EA1, U+1EA4-1EAD, U+1EB8-1EB9, U+1EBE-1EC7, U+1ECC-1ECD, U+1ED0-1ED9, U+2009, U+200B, U+2013-2014, U+2018-201A, U+201C-201E, U+2022, U+2026, U+2032-2033, U+2039-203A, U+2044, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215}@font-face{font-family:SwFlar;font-style:normal;font-display:swap;font-weight:100 900;src:url(/soul/commissioner-extra-flar-normal.woff2) format('woff2-variations');unicode-range:U+2D8-2D9, U+2DB, U+307, U+30B-30C, U+30F, U+311-312, U+324, U+326, U+328, U+32E, U+331, U+2007-2008, U+200A, U+2010, U+2012, U+2015, U+2021, U+2028-2029, U+2030, U+2070, U+2074-2079, U+2080-2089, U+2126, U+212E, U+2190, U+2192, U+2194-2199, U+2202, U+2205-2206, U+220F, U+2211, U+2219-221A, U+221E, U+222B, U+2248, U+2260, U+2264-2265, U+25CA, U+FB01-FB02}`;
const SITE = `§:where(input:not([type=range])){padding:1px 2px}§:where(legend){padding-inline:2px}§:where(textarea){padding:2px}§small{font-size:smaller}§:where(button,input,select,textarea){letter-spacing:normal;border-radius:0}§legend{display:table}§summary{display:list-item}§:where(b,strong){font-weight:bolder}§:where(input,textarea)::placeholder{color:#757575}§dd,§dl,§p,§h1,§h2{margin:0}§dialog{color:inherit}§:where(output){display:inline}
¤{--ink: oklch(0.2389 calc(0.0375*var(--cs,1)) calc(335.12 + var(--dh,0))); --ink-2: oklch(0.4784 calc(0.0347*var(--cs,1)) calc(335.05 + var(--dh,0))); --line: oklch(0.2389 calc(0.0375*var(--cs,1)) calc(335.12 + var(--dh,0)) / 0.11); --bg: oklch(0.9670 calc(0.0041*var(--cs,1)) calc(337.35 + var(--dh,0))); --surface: #fff; --soft: oklch(0.9258 calc(0.0101*var(--cs,1)) calc(335.48 + var(--dh,0))); --plum: oklch(0.5090 calc(0.0546*var(--cs,1)) calc(335.58 + var(--dh,0))); --plum-deep: oklch(0.3235 calc(0.0489*var(--cs,1)) calc(334.10 + var(--dh,0))); --plum-light: oklch(0.8464 calc(0.0284*var(--cs,1)) calc(334.96 + var(--dh,0))); --sale: #a82c50; --err: #a8243f; --ok: #24704e; --r-l: 30px; --r-m: 22px; --r-s: 14px; --pad: 18px; --ease: cubic-bezier(0.32, 0.72, 0, 1); --spring: linear(0, 0.009, 0.035 2.1%, 0.141, 0.281 6.7%, 0.723 12.9%, 0.938 16.7%, 1.017, 1.077, 1.121, 1.149 24.3%, 1.159, 1.163, 1.161, 1.154 29.9%, 1.129 32.8%, 1.051 39.6%, 1.017 43.1%, 0.991, 0.977 51%, 0.974 53.8%, 0.975 57.1%, 0.997 69.8%, 1.003 76.9%, 1.004 83.8%, 1); --safe-t: env(safe-area-inset-top, 0px); --safe-b: env(safe-area-inset-bottom, 0px); --dock: 66px; color-scheme: light;}
§*,§*::before,§*::after{box-sizing: border-box;}
§*{margin: 0; -webkit-tap-highlight-color: transparent;}
§.sw-body{font-family: SwFlar, system-ui, sans-serif; font-size: 16px; line-height: 1.5; color: var(--ink); background: var(--bg); min-height: calc(100*var(--vh)); padding-bottom: calc(var(--dock) + 34px + var(--safe-b)); overflow-x: clip; touch-action: manipulation;}
§img,§svg{display: block;}
§img{max-width: 100%; height: auto;}
§a{color: inherit; text-decoration: none;}
§button,§input,§select,§textarea{font: inherit; color: inherit;}
§button{background: none; border: 0; padding: 0; cursor: pointer;}
§button,§nav,§.dock,§.btn,§.chip{user-select: none; -webkit-user-select: none;}
§ul,§ol{list-style: none; padding: 0;}
§fieldset{border: 0; padding: 0; min-width: 0;}
§[hidden]{display: none !important;}
§:focus-visible{outline: 3px solid var(--plum); outline-offset: 3px; border-radius: 8px;}
§h1,§h2{font-weight: 420; font-variation-settings: 'FLAR' 100; line-height: 1.08; letter-spacing: -0.018em; text-wrap: balance;}
§h1{font-size: clamp(2.35rem, 1.7rem + calc(2.7*var(--vw)), 4rem);}
§h2{font-size: clamp(1.6rem, 1.35rem + calc(1*var(--vw)), 2.25rem);}
§strong,§b{font-weight: 620;}
§p{text-wrap: pretty;}
§small{font-size: 0.8125rem;}
§.muted{color: var(--ink-2);}
§.small{font-size: 0.875rem;}
§.skip{position: absolute; left: -999px; top: 8px; z-index: 99; background: var(--ink); color: #fff; padding: 10px 16px; border-radius: 12px;}
§.skip:focus{left: 8px;}
§.wrap{width: 100%; max-width: 1280px; margin-inline: auto; padding-inline: max(var(--pad), env(safe-area-inset-left));}
§.narrow{max-width: 720px;}
§.block{margin-top: clamp(48px, calc(7*var(--vw)), 104px);}
§.mt{margin-top: 40px;}
§.head{display: flex; align-items: baseline; justify-content: space-between; gap: 16px; margin-bottom: 16px;}
§.more{display: inline-flex; align-items: center; gap: 2px; color: var(--plum); font-weight: 560; white-space: nowrap; padding: 8px 0;}
§.glass{--tint: 255 255 255; position: relative; isolation: isolate; background: linear-gradient(180deg, rgb(var(--tint) / 0.62), rgb(var(--tint) / 0.4)); -webkit-backdrop-filter: blur(18px) saturate(1.8) brightness(1.04); backdrop-filter: blur(18px) saturate(1.8) brightness(1.04); box-shadow: 0 10px 34px oklch(0.2389 calc(0.0375*var(--cs,1)) calc(335.12 + var(--dh,0)) / 0.16), 0 1.5px 5px oklch(0.2389 calc(0.0375*var(--cs,1)) calc(335.12 + var(--dh,0)) / 0.08);}
§.glass::after{content: ''; position: absolute; inset: 0; border-radius: inherit; padding: 1.2px; background: linear-gradient(135deg, #fff 0%, rgb(255 255 255 / 0.55) 22%, rgb(255 255 255 / 0.12) 46%, rgb(255 255 255 / 0.18) 62%, rgb(255 255 255 / 0.9) 100%); -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0); pointer-events: none; z-index: 2;}
§.glass::before{content: ''; position: absolute; inset: 0; border-radius: inherit; box-shadow: inset 0 9px 14px -10px rgb(255 255 255 / 0.95), inset 0 -8px 12px -9px rgb(255 255 255 / 0.6), inset 0 0 0 0.5px oklch(0.2389 calc(0.0375*var(--cs,1)) calc(335.12 + var(--dh,0)) / 0.06); pointer-events: none; z-index: -1;}
@media (prefers-reduced-transparency: reduce), (prefers-contrast: more){§.glass{background: #fff !important; -webkit-backdrop-filter: none !important; backdrop-filter: none !important;}}
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))){§.glass{background: rgb(255 255 255 / 0.94);}}
§.btn{display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 52px; padding: 0 26px; border-radius: 99px; font-weight: 600; white-space: nowrap; text-align: center; transition: scale 0.35s var(--spring), background-color 0.2s, opacity 0.2s;}
§.btn:active,§.round:active,§.fav:active,§.tabs a:active .tab-i,§.dock-search:active{scale: 0.94;}
§.btn-dark{background: var(--plum-deep); color: #fff; box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.22), inset 0 -10px 18px -12px rgb(255 255 255 / 0.22);}
§.btn-light{background: #fff; color: var(--plum-deep);}
§.btn-soft{background: var(--soft); color: var(--plum-deep);}
§.btn-s{min-height: 44px; padding: 0 18px;}
§.btn-w{width: 100%;}
§.btn:disabled{opacity: 0.45; cursor: default;}
§.btn.busy{color: transparent; position: relative;}
§.btn.busy::after{content: ''; position: absolute; width: 20px; height: 20px; border-radius: 50%; border: 2.4px solid rgb(255 255 255 / 0.35); border-top-color: #fff; animation: sw-spin 0.8s linear infinite;}
§.round{display: inline-grid; place-items: center; flex: none; width: 46px; height: 46px; border-radius: 50%; position: relative; transition: scale 0.35s var(--spring);}
§.count{position: absolute; top: -3px; right: -7px; min-width: 19px; height: 19px; padding: 0 5px; border-radius: 10px; background: var(--sale); color: #fff; font-size: 11.5px; font-weight: 700; line-height: 19px; text-align: center;}
@media (hover: hover){§.btn-dark:hover{background: oklch(0.3879 calc(0.0551*var(--cs,1)) calc(335.39 + var(--dh,0)));}
§.btn-light:hover{background: oklch(0.9560 calc(0.0100*var(--cs,1)) calc(335.48 + var(--dh,0)));}
§.btn-soft:hover{background: oklch(0.8811 calc(0.0161*var(--cs,1)) calc(335.09 + var(--dh,0)));}}
§.dock{position: fixed; z-index: 40; inset: auto 0 0; display: flex; gap: 10px; justify-content: center; padding: 0 14px calc(12px + var(--safe-b) * 0.72); pointer-events: none;}
§.dock > *{pointer-events: auto;}
§.dock::before{content: ''; position: absolute; z-index: -1; inset: -14px 0 0; -webkit-backdrop-filter: blur(5px); backdrop-filter: blur(5px); -webkit-mask: linear-gradient(transparent, #000 55%); mask: linear-gradient(transparent, #000 55%);}
§.tabs{flex: 1; max-width: 400px; height: var(--dock); border-radius: 99px; padding: 5px; display: grid; grid-template-columns: repeat(4, 1fr);}
§.tabs a{position: relative; z-index: 1; display: grid; place-content: center; justify-items: center; gap: 1px; font-size: 11.5px; font-weight: 560; line-height: 1.2; color: var(--ink); border-radius: 99px;}
§.tab-i{position: relative; transition: scale 0.4s var(--spring);}
§.tabs [aria-current]{color: oklch(0.3164 calc(0.0794*var(--cs,1)) calc(336.09 + var(--dh,0))); font-weight: 680;}
§.tabs [aria-current] svg{fill: oklch(0.5090 calc(0.0546*var(--cs,1)) calc(335.58 + var(--dh,0)) / 0.22); stroke-width: 1.9;}
§.tab-thumb{position: absolute; z-index: 0; top: 5px; bottom: 5px; left: 5px; width: calc((100% - 10px) / 4); translate: calc(var(--at) * 100%) 0; border-radius: 99px; background: oklch(0.5090 calc(0.0546*var(--cs,1)) calc(335.58 + var(--dh,0)) / 0.17); box-shadow: inset 0 1px 1px rgb(255 255 255 / 0.7), inset 0 -1px 2px rgb(255 255 255 / 0.35);}
§.home .tab-thumb{background: rgb(255 255 255 / 0.46);}
§.dock-search{width: var(--dock); height: var(--dock); border-radius: 50%; display: grid; place-items: center; transition: scale 0.35s var(--spring);}
§.bar{display: none;}
§.hero{position: relative; overflow: clip; min-height: min(calc(100*var(--vh)), 900px); display: flex; flex-direction: column; justify-content: flex-end; color: #fff; background: radial-gradient(120% 70% at 62% 26%, oklch(0.6478 calc(0.0552*var(--cs,1)) calc(336.77 + var(--dh,0))) 0%, oklch(0.5243 calc(0.0562*var(--cs,1)) calc(335.26 + var(--dh,0))) 44%, oklch(0.3866 calc(0.0490*var(--cs,1)) calc(336.28 + var(--dh,0))) 100%); border-radius: 0 0 38px 38px;}
§.hero-leaf{position: absolute; inset: -9% -34% auto auto; width: 118%; color: #fff; opacity: 0.13; animation: sw-grow 1.5s var(--ease) both;}
§.hero-leaf .logo{width: 100%; height: auto;}
§.hero-logo{position: absolute; z-index: 3; top: calc(18px + var(--safe-t)); left: var(--pad);}
§.hero-logo .logo{height: 52px; width: auto;}
§.hero-watch{position: absolute; top: 0; left: 50%; height: 84%; aspect-ratio: 600 / 760; translate: -42% -5%; rotate: 7deg; animation: sw-arrive 1.1s var(--ease) both;}
§.hero-watch img,§.hero-watch svg{position: absolute; inset: 0; width: 100%; height: 100%; max-width: none;}
§.hero-watch svg{overflow: visible;}
§.live .hand-s{animation: sw-hand 60s linear infinite; animation-delay: var(--s);}
§.live .hand-m{animation: sw-hand 3600s linear infinite; animation-delay: var(--m);}
§.live .hand-h{animation: sw-hand 43200s linear infinite; animation-delay: var(--h);}
§.hero-clock{position: absolute; z-index: 3; top: calc(22px + var(--safe-t)); right: var(--pad); display: flex; gap: 8px; align-items: baseline; padding: 9px 16px; border-radius: 99px; font-size: 14px; color: var(--ink);}
§.hero-clock time{font-weight: 660; font-variant-numeric: tabular-nums;}
§.hero-copy{position: relative; z-index: 2; padding: 150px var(--pad) calc(var(--dock) + 40px + var(--safe-b)); background: linear-gradient(180deg, oklch(0.3498 calc(0.0470*var(--cs,1)) calc(335.56 + var(--dh,0)) / 0), oklch(0.3498 calc(0.0470*var(--cs,1)) calc(335.56 + var(--dh,0)) / 0.86) 42%, oklch(0.3405 calc(0.0399*var(--cs,1)) calc(338.78 + var(--dh,0))));}
§.hero-copy h1{font-size: clamp(2.65rem, calc(11.6*var(--vw)), 3.4rem); line-height: 1; max-width: 9.5em;}
§.hero-copy p{margin-top: 14px; max-width: 36ch; color: oklch(0.9359 calc(0.0159*var(--cs,1)) calc(335.07 + var(--dh,0)));}
§.hero-act{display: flex; gap: 10px; margin-top: 22px;}
§.hero-act .btn{flex: 1; padding: 0 14px;}
§.btn-glass{--tint: 255 255 255; background: rgb(255 255 255 / 0.16); color: #fff;}
§.btn-glass::before{box-shadow: inset 0 9px 14px -11px rgb(255 255 255 / 0.7);}
§.groups{display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 14px;}
§.group{position: relative; overflow: clip; border-radius: var(--r-l); height: 268px; background: var(--tone);}
§.group img{position: absolute; left: 50%; top: -14%; height: 118%; width: auto; max-width: none; translate: -50% 0; transition: scale 0.7s var(--ease);}
§.group-t{position: absolute; inset: auto 0 0; padding: 70px 16px 15px; display: grid; background: linear-gradient(180deg, transparent, rgb(255 255 255 / 0.78) 58%);}
§.group-t strong{font-size: 1.25rem; font-weight: 520; font-variation-settings: 'FLAR' 100; line-height: 1.2;}
§.group-t small{color: oklch(0.3820 calc(0.0346*var(--cs,1)) calc(335.89 + var(--dh,0))); line-height: 1.35;}
§.group:nth-child(3):last-child{grid-column: 1 / -1; height: 210px;}
§.group:nth-child(3):last-child img{height: 184%; top: -42%; left: 72%;}
§.group:nth-child(3):last-child .group-t{background: linear-gradient(90deg, rgb(255 255 255 / 0.6), transparent 70%); inset: 0; align-content: end; padding-right: 58%;}
§.rail{display: grid; grid-auto-flow: column; grid-auto-columns: min(calc(62*var(--vw)), 260px); gap: 12px; overflow-x: auto; scroll-snap-type: x mandatory; --edge: max(var(--pad), calc((calc(100*var(--vw)) - 1280px) / 2 + var(--pad))); scroll-padding-inline: var(--edge); padding: 4px var(--edge) 8px; scrollbar-width: none;}
§.rail::-webkit-scrollbar{display: none;}
§.rail > *{scroll-snap-align: start;}
§.hues{display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px 8px; margin-top: 20px;}
§.hues a{display: grid; justify-items: center; gap: 8px; font-size: 0.875rem; text-align: center; line-height: 1.2;}
§.hues i{width: 62px; height: 62px; border-radius: 50%; background: radial-gradient(circle at 32% 26%, rgb(255 255 255 / 0.55), transparent 46%), var(--c); box-shadow: inset 0 0 0 1px oklch(0.2389 calc(0.0375*var(--cs,1)) calc(335.12 + var(--dh,0)) / 0.12), inset 0 -8px 14px -6px rgb(0 0 0 / 0.28), 0 6px 14px oklch(0.2389 calc(0.0375*var(--cs,1)) calc(335.12 + var(--dh,0)) / 0.14); transition: scale 0.4s var(--spring);}
§.hues a:active i{scale: 0.9;}
§.steps{counter-reset: s; margin-top: 18px; display: grid;}
§.steps li{counter-increment: s; display: grid; grid-template-columns: 46px 1fr; padding: 18px 0; border-top: 1px solid var(--line);}
§.steps li::before{content: counter(s); grid-row: span 2; font-size: 1.9rem; line-height: 1; font-variation-settings: 'FLAR' 100; font-weight: 400; color: var(--plum);}
§.steps strong{font-size: 1.0625rem;}
§.steps p{color: var(--ink-2); max-width: 46ch;}
§.social{display: grid; gap: 12px;}
§.social a{display: flex; align-items: center; gap: 16px; padding: 20px; border-radius: var(--r-l); background: var(--plum); color: #fff;}
§.social a + a{background: var(--plum-light); color: var(--ink);}
§.social strong{display: block; font-size: 1.1875rem;}
§.install{display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 14px; margin-top: 32px; padding: 14px; background: var(--surface); border-radius: var(--r-l);}
§.install img{border-radius: 15px;}
§.install span{display: grid; line-height: 1.3;}
§.install small{color: var(--ink-2);}
§.install-steps{display: grid; gap: 18px; margin-bottom: 20px;}
§.install-steps li{display: grid; grid-template-columns: 44px 1fr; align-items: center; gap: 12px;}
§.install-steps svg{width: 44px; height: 44px; padding: 10px; border-radius: 13px; background: var(--soft); color: var(--plum-deep);}
§.card{position: relative; min-width: 0;}
§.card-link{display: block;}
§.card-media{position: relative; display: block; overflow: clip; border-radius: var(--r-l); aspect-ratio: 4 / 5; background: radial-gradient(90% 70% at 50% 42%, rgb(255 255 255 / 0.72), transparent 78%), var(--tone);}
§.card-media img{position: absolute; inset: 0; height: 100%; width: 100%; object-fit: cover; transition: scale 0.7s var(--ease);}
§.card-body{display: grid; grid-template-columns: minmax(0, 1fr); padding: 11px 6px 0; line-height: 1.35;}
§.card-top{display: flex; justify-content: space-between; align-items: center; gap: 8px;}
§.card-name{font-size: 1.0625rem; font-weight: 560;}
§.card-meta{color: var(--ink-2); font-size: 0.8125rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;}
§.card-price{display: flex; flex-wrap: wrap; align-items: baseline; column-gap: 8px; white-space: nowrap; margin-top: 4px; font-weight: 640; font-variant-numeric: tabular-nums;}
§.price s{margin-left: 8px;}
§.card-price s,§.price s{font-weight: 400; font-size: 0.8125rem; color: var(--ink-2);}
§.dots{display: flex;}
§.dots i{width: 13px; height: 13px; border-radius: 50%; margin-left: -4px; box-shadow: 0 0 0 1.5px var(--bg), inset 0 0 0 1px oklch(0.2389 calc(0.0375*var(--cs,1)) calc(335.12 + var(--dh,0)) / 0.16);}
§.tag{position: absolute; left: 11px; top: 11px; padding: 3px 10px; border-radius: 99px; font-size: 0.75rem; font-weight: 620; background: rgb(255 255 255 / 0.86);}
§.tag-sale{background: var(--sale); color: #fff;}
§.fav{position: absolute; top: 5px; right: 5px; width: 44px; height: 44px; display: grid; place-items: center; border-radius: 50%; transition: scale 0.35s var(--spring);}
§.fav::before{content: ''; position: absolute; inset: 4px; border-radius: 50%; background: rgb(255 255 255 / 0.72);}
§.fav svg{position: relative;}
§[data-fav][aria-pressed='true'] svg{fill: var(--sale); stroke: var(--sale); animation: sw-pop 0.5s var(--spring);}
§.grid{display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 22px 12px;}
§.demo-note{font-size: 0.8125rem; color: #6b4a12; background: #f8ecd2; padding: 7px 13px; border-radius: 12px; width: fit-content; margin-bottom: 14px;}
§.page{padding-top: calc(26px + var(--safe-t));}
§.large{font-size: 2.35rem; margin-bottom: 14px;}
§.seg-bar{position: sticky; z-index: 20; top: calc(10px + var(--safe-t)); display: flex; gap: 8px; margin: 4px -6px 12px;}
§.seg{flex: 1; min-width: 0; display: grid; grid-template-columns: repeat(var(--n), 1fr); padding: 4px; border-radius: 99px; height: 48px;}
§.seg label{position: relative; z-index: 1; cursor: pointer;}
§.seg input{position: absolute; inset: 0; opacity: 0; cursor: pointer;}
§.seg span{display: grid; place-items: center; height: 100%; font-size: 0.875rem; font-weight: 560; border-radius: 99px;}
§.seg .seg-thumb{position: absolute; z-index: 0; top: 4px; bottom: 4px; left: 4px; height: auto; width: calc((100% - 8px) / var(--n)); translate: calc(var(--at, 0) * 100%) 0; background: var(--plum-deep); box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.25);}
§.seg.ready .seg-thumb{transition: translate 0.45s var(--ease);}
§.seg input:checked + span{color: #fff;}
§.seg input:focus-visible + span{outline: 3px solid var(--plum); outline-offset: 2px;}
§.filter-btn{width: 48px; height: 48px;}
§.filter-btn .count{top: -4px; right: -2px; z-index: 3;}
§.found{margin-bottom: 12px; font-size: 0.875rem;}
§.empty{display: grid; justify-items: center; text-align: center; gap: 10px; padding: 64px 12px;}
§.empty > svg{color: var(--plum); stroke-width: 1.1;}
§.empty h2,§.empty h1{font-size: 1.6rem;}
§.empty .btn{margin-top: 12px;}
§.chips{display: flex; flex-wrap: wrap; gap: 8px;}
§.chip{position: relative; cursor: pointer;}
§.chip > span,§a.chip{display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 16px; border-radius: 99px; background: oklch(0.5090 calc(0.0546*var(--cs,1)) calc(335.58 + var(--dh,0)) / 0.12); font-weight: 520; font-size: 0.9375rem; transition: background-color 0.2s, color 0.2s;}
§.chip input{position: absolute; inset: 0; opacity: 0; cursor: pointer;}
§.chip input:checked + span{background: var(--plum-deep); color: #fff;}
§.chip input:focus-visible + span{outline: 3px solid var(--plum); outline-offset: 2px;}
§.chip i{width: 18px; height: 18px; border-radius: 50%; box-shadow: 0 0 0 1.5px rgb(255 255 255 / 0.85), inset 0 0 0 1px rgb(0 0 0 / 0.15);}
§.filters{display: grid; gap: 22px;}
§.filters legend,§.group-f legend{font-weight: 620; margin-bottom: 10px; padding: 0;}
§.filters-foot{display: grid; grid-template-columns: auto 1fr; gap: 10px; position: sticky; z-index: 2; bottom: calc(-22px - var(--safe-b) * 0.6); margin: 0 -22px calc(-22px - var(--safe-b) * 0.6); padding: 22px 22px calc(18px + var(--safe-b) * 0.6); background: linear-gradient(180deg, oklch(0.9711 calc(0.0058*var(--cs,1)) calc(333.98 + var(--dh,0)) / 0), oklch(0.9711 calc(0.0058*var(--cs,1)) calc(333.98 + var(--dh,0))) 34%);}
§.range{-webkit-appearance: none; appearance: none; width: 100%; height: 44px; background: none; cursor: pointer; touch-action: pan-y;}
§.range::-webkit-slider-runnable-track{height: 6px; border-radius: 6px; background: linear-gradient(90deg, var(--plum) var(--fill, 50%), oklch(0.5090 calc(0.0546*var(--cs,1)) calc(335.58 + var(--dh,0)) / 0.22) 0);}
§.range::-moz-range-track{height: 6px; border-radius: 6px; background: linear-gradient(90deg, var(--plum) var(--fill, 50%), oklch(0.5090 calc(0.0546*var(--cs,1)) calc(335.58 + var(--dh,0)) / 0.22) 0);}
§.range::-webkit-slider-thumb{-webkit-appearance: none; width: 40px; height: 26px; margin-top: -10px; border-radius: 26px; background: #fff; box-shadow: 0 2px 10px oklch(0.2389 calc(0.0375*var(--cs,1)) calc(335.12 + var(--dh,0)) / 0.26), 0 0 0 0.5px oklch(0.2389 calc(0.0375*var(--cs,1)) calc(335.12 + var(--dh,0)) / 0.12); transition: scale 0.35s var(--spring);}
§.range::-moz-range-thumb{width: 40px; height: 26px; border: 0; border-radius: 26px; background: #fff; box-shadow: 0 2px 10px oklch(0.2389 calc(0.0375*var(--cs,1)) calc(335.12 + var(--dh,0)) / 0.26);}
§.range:active::-webkit-slider-thumb{scale: 1.16;}
§.sheet{border: 0; color: inherit; padding: 0; margin: auto auto 0; width: calc(100% - 12px); max-width: 560px; max-height: calc(calc(100*var(--vh)) - var(--safe-t) - 28px); margin-bottom: calc(6px + var(--safe-b) * 0.3); border-radius: 36px; overflow: clip; background: linear-gradient(180deg, oklch(0.9790 calc(0.0041*var(--cs,1)) calc(337.35 + var(--dh,0)) / 0.9), oklch(0.9711 calc(0.0058*var(--cs,1)) calc(333.98 + var(--dh,0)) / 0.96)); -webkit-backdrop-filter: blur(30px) saturate(1.7); backdrop-filter: blur(30px) saturate(1.7); box-shadow: inset 0 1px 1px #fff, inset 0 0 0 1px rgb(255 255 255 / 0.5), 0 20px 70px oklch(0.2389 calc(0.0375*var(--cs,1)) calc(335.12 + var(--dh,0)) / 0.35); transform: translateY(105%); transition: transform 0.45s var(--ease), translate 0.35s var(--ease), overlay 0.45s allow-discrete, display 0.45s allow-discrete;}
§.sheet[open]{display: flex; flex-direction: column; transform: none;}
@starting-style{§.sheet[open]{transform: translateY(105%);}}
§.sheet::backdrop{background: oklch(0.2389 calc(0.0375*var(--cs,1)) calc(335.12 + var(--dh,0)) / 0); transition: background-color 0.4s, overlay 0.4s allow-discrete, display 0.4s allow-discrete;}
§.sheet[open]::backdrop{background: oklch(0.2389 calc(0.0375*var(--cs,1)) calc(335.12 + var(--dh,0)) / 0.34);}
@starting-style{§.sheet[open]::backdrop{background: oklch(0.2389 calc(0.0375*var(--cs,1)) calc(335.12 + var(--dh,0)) / 0);}}
§.sheet-head{position: relative; flex: none; display: flex; align-items: center; justify-content: space-between; padding: 24px 16px 10px 22px; touch-action: none;}
§.sheet-head::before{content: ''; position: absolute; top: 8px; left: 50%; width: 38px; height: 5px; border-radius: 5px; translate: -50% 0; background: oklch(0.2389 calc(0.0375*var(--cs,1)) calc(335.12 + var(--dh,0)) / 0.2);}
§.sheet-head h2{font-size: 1.45rem;}
§.sheet-head .round{background: oklch(0.5090 calc(0.0546*var(--cs,1)) calc(335.58 + var(--dh,0)) / 0.14); width: 44px; height: 44px;}
§.sheet-body{overflow-y: auto; overscroll-behavior: contain; padding: 8px 22px calc(22px + var(--safe-b) * 0.6);}
§.sheet-tall{height: min(calc(78*var(--vh)), 640px);}
§.field-search{display: flex; align-items: center; gap: 10px; padding: 0 16px; height: 52px; border-radius: 99px; background: oklch(0.5090 calc(0.0546*var(--cs,1)) calc(335.58 + var(--dh,0)) / 0.13); margin-bottom: 16px;}
§.field-search input{flex: 1; min-width: 0; border: 0; background: none; outline: 0; height: 100%;}
§.field-search:focus-within{box-shadow: 0 0 0 2.5px var(--plum);}
§.rows{display: grid;}
§.row{display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 14px; padding: 9px 0;}
§.row + .row{border-top: 1px solid var(--line);}
§.row img{width: 56px; height: 64px; object-fit: cover; border-radius: var(--r-s);}
§.row span{display: grid; line-height: 1.35;}
§.row small{color: var(--ink-2);}
§.row b{font-variant-numeric: tabular-nums;}
§.is-pdp{padding-bottom: calc(110px + var(--safe-b));}
§.pdp-top{position: fixed; z-index: 30; inset: calc(10px + var(--safe-t)) 14px auto; display: flex; justify-content: space-between; pointer-events: none;}
§.pdp-top > *,§.pdp-top-r > *{pointer-events: auto;}
§.pdp-top-r{display: flex; gap: 10px;}
§.stage{position: relative; height: min(calc(57*var(--vh)), 560px); overflow: clip; background: radial-gradient(75% 60% at 50% 44%, rgb(255 255 255 / 0.85), transparent 76%), linear-gradient(180deg, var(--tone), var(--deep)); transition: background-color 0.4s;}
§.shots{display: flex; height: 100%; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; overscroll-behavior-x: contain;}
§.shots::-webkit-scrollbar{display: none;}
§.shot{flex: 0 0 100%; width: 100%; height: 100%; max-width: none; object-fit: cover; scroll-snap-align: center; scroll-snap-stop: always;}
§.shot.photo{object-fit: cover;}
§.pager{position: absolute; bottom: 38px; left: 50%; translate: -50% 0; display: flex; padding: 0 6px; border-radius: 99px; background: rgb(255 255 255 / 0.62);}
§.pager button{width: 24px; height: 28px; display: grid; place-items: center;}
§.pager button::before{content: ''; width: 7px; height: 7px; border-radius: 7px; background: oklch(0.2389 calc(0.0375*var(--cs,1)) calc(335.12 + var(--dh,0)) / 0.28); transition: width 0.3s var(--ease), background-color 0.3s;}
§.pager [aria-current]::before{width: 20px; background: var(--ink);}
§.pdp-info{position: relative; z-index: 2; margin-top: -28px; padding: 26px var(--pad) 0; border-radius: 34px 34px 0 0; background: var(--bg);}
§.pdp-title{display: flex; justify-content: space-between; align-items: baseline; gap: 14px; flex-wrap: wrap;}
§.pdp-title h1{font-size: 2.35rem;}
§.price{font-size: 1.3rem; font-weight: 640; font-variant-numeric: tabular-nums; white-space: nowrap;}
§.lead{margin: 8px 0 14px; color: var(--ink-2); max-width: 52ch;}
§.variants{margin: 16px 0 18px;}
§.variants legend{margin-bottom: 10px;}
§.variants label{position: relative; display: inline-block; margin-right: 10px; cursor: pointer;}
§.variants input{position: absolute; inset: 0; opacity: 0; cursor: pointer;}
§.variants img{width: 68px; height: 80px; object-fit: cover; border-radius: 18px; background: var(--tone); transition: box-shadow 0.25s;}
§.variants input:checked + img{box-shadow: 0 0 0 2.5px var(--bg), 0 0 0 5px var(--plum-deep);}
§.variants input:focus-visible + img{outline: 3px solid var(--plum); outline-offset: 6px;}
§.variants .out img{opacity: 0.42;}
§.variants .out::after{content: ''; position: absolute; left: 12px; right: 12px; top: 50%; height: 1.5px; background: var(--ink); rotate: -45deg; pointer-events: none;}
§.buy{position: fixed; z-index: 30; inset: auto 12px calc(12px + var(--safe-b) * 0.72); display: flex; align-items: center; gap: 10px; padding: 7px 7px 7px 22px; border-radius: 99px;}
§.buy-p{flex: 1; min-width: 0; display: grid; line-height: 1.25;}
§.buy-p b{font-size: 1.0625rem; font-variant-numeric: tabular-nums; white-space: nowrap;}
§.buy-p small{color: oklch(0.3985 calc(0.0363*var(--cs,1)) calc(335.34 + var(--dh,0))); overflow: hidden; text-overflow: ellipsis; white-space: nowrap;}
§.buy-cart{width: 52px; height: 52px; background: oklch(0.5090 calc(0.0546*var(--cs,1)) calc(335.58 + var(--dh,0)) / 0.16);}
§.buy-cart .count{top: 2px; right: 2px;}
§.quick-btn + .demo-note{margin: 22px 0 -10px;}
§.facts{margin-top: 26px; display: grid; background: var(--surface); border-radius: var(--r-m); padding: 4px 18px;}
§.facts div{display: flex; justify-content: space-between; gap: 16px; padding: 12px 0;}
§.facts div + div{border-top: 1px solid var(--line);}
§.facts dt{color: var(--ink-2);}
§.facts dd{font-weight: 540; text-align: right;}
§.links{background: var(--surface); border-radius: var(--r-m); overflow: clip;}
§.links a{display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 14px; padding: 14px 18px; min-height: 58px;}
§.links li + li a{border-top: 1px solid var(--line);}
§.links svg:first-child{color: var(--plum);}
§.links svg:last-child{color: var(--ink-2);}
§.links span{display: grid; line-height: 1.35;}
§.links small{color: var(--ink-2);}
§.links a:active{background: var(--soft);}
§.wrist{border-radius: var(--r-l); overflow: clip; background: var(--surface);}
§.wrist-stage{position: relative; height: 300px; background: linear-gradient(180deg, oklch(0.9002 calc(0.0169*var(--cs,1)) calc(337.64 + var(--dh,0))), oklch(0.8090 calc(0.0287*var(--cs,1)) calc(334.99 + var(--dh,0))));}
§.wrist-stage svg{width: 100%; height: 100%;}
§.wrist-verdict{position: absolute; left: 14px; bottom: 14px; padding: 9px 16px; border-radius: 99px; font-weight: 600; font-size: 0.9375rem;}
§.wrist-panel{padding: 22px 18px; display: grid; gap: 12px;}
§.wrist-label{display: flex; justify-content: space-between; margin-top: 4px; margin-bottom: -10px;}
§.wrist-label b{font-size: 1.125rem; font-variant-numeric: tabular-nums;}
§.wrist-pick{display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px;}
§.wrist-pick button{display: grid; justify-items: center; gap: 4px; padding: 7px 2px 8px; border-radius: 18px; background: var(--bg); transition: box-shadow 0.25s;}
§.wrist-pick img{width: 46px; height: 58px; object-fit: cover;}
§.wrist-pick span{font-size: 0.875rem; font-weight: 560; line-height: 1.2;}
§.wrist-pick small{display: block; font-weight: 400; color: var(--ink-2);}
§.wrist-pick [aria-pressed='true']{box-shadow: inset 0 0 0 2.5px var(--plum-deep);}
§.how summary{cursor: pointer; color: var(--plum); font-weight: 560; padding: 8px 0;}
§.how p{color: var(--ink-2); font-size: 0.9375rem; max-width: 56ch;}
§.line{display: grid; grid-template-columns: 104px 1fr; gap: 16px; padding: 14px 0;}
§.line + .line{border-top: 1px solid var(--line);}
§.line-img{border-radius: var(--r-m);}
§.line-b{display: flex; flex-direction: column; min-width: 0;}
§.line-t{display: flex; justify-content: space-between; align-items: baseline; gap: 10px;}
§.line-t b{white-space: nowrap; font-variant-numeric: tabular-nums;}
§.line-b h2{font-size: 1.25rem;}
§.line-f{margin-top: auto; display: flex; align-items: center; justify-content: space-between;}
§.line-x{padding: 10px 4px; color: var(--ink-2); font-size: 0.9375rem;}
§.stepper{display: flex; align-items: center; background: var(--soft); border-radius: 99px;}
§.stepper button{width: 44px; height: 44px; display: grid; place-items: center;}
§.stepper button:disabled{opacity: 0.3;}
§.stepper output{min-width: 22px; text-align: center; font-weight: 620;}
§.sum{margin: 14px 0 100px; display: grid; gap: 8px; border-top: 1px solid var(--line); padding-top: 16px;}
§.sum div{display: flex; justify-content: space-between;}
§.sum dt{color: var(--ink-2);}
§.sum dd{font-weight: 600;}
§.checkout-bar{position: fixed; z-index: 35; inset: auto 14px calc(var(--dock) + 24px + var(--safe-b) * 0.72); display: flex; align-items: center; gap: 12px; padding: 7px 7px 7px 24px; border-radius: 99px;}
§.bare .checkout-bar{bottom: calc(12px + var(--safe-b) * 0.72);}
§.sw-body.bare:not(.is-pdp){padding-bottom: calc(110px + var(--safe-b));}
§.nav-top{position: fixed; z-index: 30; top: calc(10px + var(--safe-t)); left: 14px; right: 14px; display: flex; align-items: center; pointer-events: none;}
§.nav-top a{pointer-events: auto;}
§.nav-top > span{display: none;}
§.nav-top + .page{padding-top: calc(74px + var(--safe-t));}
§.form{display: grid; gap: 18px;}
§.rows + .form{margin-top: 22px;}
§.group-f{background: var(--surface); border-radius: var(--r-l); padding: 18px; display: grid; gap: 14px;}
§.group-f legend{float: left; width: 100%; font-size: 1.125rem; margin-bottom: 0;}
§.group-f legend + *{clear: both;}
§.field{display: grid; gap: 6px;}
§.field label{font-size: 0.9375rem; font-weight: 540;}
§.field input,§.field select,§.field textarea{width: 100%; min-height: 52px; padding: 0 16px; border: 1.5px solid transparent; border-radius: 16px; background: oklch(0.9459 calc(0.0083*var(--cs,1)) calc(337.44 + var(--dh,0))); outline: 0; font-size: 1rem; transition: border-color 0.2s, background-color 0.2s;}
§.field textarea{padding: 13px 16px; resize: vertical; background: var(--surface);}
§.field select{appearance: none; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' fill='none' stroke='%236a5665' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m7 10 5 5 5-5'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 12px center; padding-right: 44px;}
§.field :is(input, select, textarea):focus{border-color: var(--plum); background-color: #fff;}
§.field [aria-invalid='true']{border-color: var(--err);}
§.field ::placeholder{color: oklch(0.5491 calc(0.0297*var(--cs,1)) calc(335.91 + var(--dh,0)));}
§.tel{position: relative;}
§.tel span{position: absolute; left: 16px; top: 0; line-height: 52px; font-weight: 560;}
§.tel input{padding-left: 66px; font-variant-numeric: tabular-nums;}
§.err{color: var(--err); font-size: 0.875rem; font-weight: 520;}
§.err:empty{display: none;}
§.hp{position: absolute; left: -9999px; opacity: 0;}
§.order{background: var(--surface); border-radius: var(--r-l); padding: 20px; margin-bottom: 14px; display: grid; gap: 16px;}
§.order-h{display: grid; grid-template-columns: auto 1fr; gap: 14px;}
§.order-h h2{font-size: 1.35rem; margin-bottom: 4px;}
§.order-i{width: 48px; height: 48px; border-radius: 50%; display: grid; place-items: center; background: #dcefe5; color: var(--ok);}
§.order-n{font-weight: 640; font-size: 1.0625rem; font-variant-numeric: tabular-nums;}
§.wait .order-i{background: #f8ecd2; color: #7a5510;}
§.order li{display: flex; justify-content: space-between; gap: 12px; padding: 8px 0; border-top: 1px solid var(--line); font-variant-numeric: tabular-nums;}
§.order-act{display: grid; gap: 8px;}
§h1:focus{outline: 0;}
§.faq{margin-top: 14px;}
§.faq details{border-top: 1px solid var(--line);}
§.faq details:last-child{border-bottom: 1px solid var(--line);}
§.faq summary{cursor: pointer; padding: 17px 34px 17px 0; font-weight: 580; list-style: none; position: relative;}
§.faq summary::-webkit-details-marker{display: none;}
§.faq summary::after{content: ''; position: absolute; right: 6px; top: 24px; width: 9px; height: 9px; border: solid var(--plum); border-width: 0 2px 2px 0; rotate: 45deg; transition: rotate 0.3s var(--ease);}
§.faq [open] summary::after{rotate: 225deg;}
§.faq p{padding: 0 0 18px; color: var(--ink-2); max-width: 60ch;}
§.toast{position: fixed; z-index: 90; top: calc(12px + var(--safe-t)); left: 50%; display: flex; align-items: center; gap: 12px; width: max-content; max-width: calc(calc(100*var(--vw)) - 24px); padding: 8px 18px 8px 9px; border-radius: 99px; font-weight: 560; font-size: 0.9375rem; translate: -50% calc(-100% - 40px); scale: 0.7; opacity: 0; visibility: hidden; transition: translate 0.55s var(--ease), scale 0.6s var(--spring), opacity 0.25s, visibility 0s 0.5s; --tint: 255 255 255; background: rgb(255 255 255 / 0.8);}
§.toast.on{translate: -50% 0; scale: 1; opacity: 1; visibility: visible; transition-delay: 0s;}
§.toast img,§.toast-i{width: 42px; height: 42px; border-radius: 50%; object-fit: cover;}
§.toast-i{display: grid; place-items: center; background: var(--soft); color: var(--plum-deep);}
§.toast a{color: oklch(0.4079 calc(0.0763*var(--cs,1)) calc(335.19 + var(--dh,0))); font-weight: 680; padding: 10px 4px;}
§.foot{margin-top: 64px; padding: 34px 0 10px; border-top: 1px solid var(--line);}
§.foot-desktop{display: none;}
§.foot-grid{display: grid; gap: 22px;}
§.foot .logo{height: 74px; width: auto; color: var(--plum); justify-self: start;}
§.foot nav{display: flex; flex-wrap: wrap; gap: 0 22px;}
§.foot nav a{padding: 10px 0;}
«(min-width: 620px)|¤{--pad: 28px;}
§.grid{grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 30px 18px;}
§.hues{grid-template-columns: repeat(8, 1fr);}
§.social{grid-template-columns: 1fr 1fr;}
§.group{height: 340px;}»
«(min-width: 900px)|§.sw-body,§.is-pdp,§.sw-body.bare:not(.is-pdp){padding-bottom: 0;}
§.dock,§.hero-logo,§.nav-top{display: none;}
§.foot,§.foot-desktop{display: block; margin-top: 110px; padding: 44px 0 50px;}
§.foot-grid{grid-template-columns: 1fr auto auto; gap: 64px;}
§.foot nav{display: grid; align-content: start;}
§.foot nav a{padding: 5px 0;}
§.bar{position: fixed; z-index: 50; inset: 18px 0 auto; margin: auto; width: 100%; max-width: 1280px; padding: 0 var(--pad); display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; pointer-events: none;}
§.bar > *{pointer-events: auto;}
§.bar-logo{color: var(--plum); justify-self: start;}
§.bar-logo .logo{height: 56px; width: auto;}
§.home .bar{position: absolute;}
§.home .bar-logo{color: #fff;}
§.bar-nav{display: flex; border-radius: 99px; padding: 5px;}
§.bar-nav a{padding: 11px 19px; border-radius: 99px; font-weight: 540; font-size: 0.9375rem; transition: background-color 0.2s;}
§.bar-nav a:hover,§.bar-tools > *:hover{background: oklch(0.5090 calc(0.0546*var(--cs,1)) calc(335.58 + var(--dh,0)) / 0.16);}
§.bar-tools{display: flex; border-radius: 99px; padding: 5px; justify-self: end;}
§.bar-tools > *{position: relative; width: 45px; height: 45px; display: grid; place-items: center; border-radius: 50%; transition: background-color 0.2s;}
§.bar-tools .count{top: 1px; right: 0;}
§.page{padding-top: 124px;}
§.nav-top + .page{padding-top: 124px;}
§.large{font-size: clamp(2.8rem, calc(4*var(--vw)), 3.6rem); margin-bottom: 20px;}
§.hero{min-height: min(calc(100*var(--vh)), 860px); justify-content: center; border-radius: 0 0 48px 48px; background: radial-gradient(60% 90% at 72% 44%, oklch(0.6675 calc(0.0548*var(--cs,1)) calc(336.72 + var(--dh,0))) 0%, oklch(0.5243 calc(0.0562*var(--cs,1)) calc(335.26 + var(--dh,0))) 52%, oklch(0.3920 calc(0.0509*var(--cs,1)) calc(335.93 + var(--dh,0))) 100%);}
§.hero-leaf{width: 640px; inset: -150px 40px auto auto;}
§.hero-watch{height: 118%; left: 71%; top: -8%; translate: -50% 0;}
§.hero-clock{top: auto; bottom: 44px; right: max(var(--pad), calc((calc(100*var(--vw)) - 1280px) / 2 + var(--pad)));}
§.hero-copy{background: none; width: 100%; max-width: 1280px; margin: 0 auto; padding: 90px var(--pad) 40px;}
§.hero-copy h1{font-size: clamp(3.6rem, calc(6.2*var(--vw)), 5.6rem); max-width: 7.4em;}
§.hero-copy p{font-size: 1.1875rem; margin-top: 22px; max-width: 34ch;}
§.hero-act{margin-top: 32px;}
§.hero-act .btn{flex: none; padding: 0 28px; min-height: 56px;}
§.groups{grid-template-columns: 1.15fr 1fr 1fr; gap: 18px; margin-top: 18px;}
§.group,§.group:nth-child(3):last-child{height: 480px; grid-column: auto;}
§.group:nth-child(3):last-child img{height: 118%; top: -12%; left: 50%;}
§.group:nth-child(3):last-child .group-t{inset: auto 0 0; background: linear-gradient(180deg, transparent, rgb(255 255 255 / 0.78) 58%); padding-right: 24px;}
§.group-t{padding: 90px 24px 22px;}
§.group-t strong{font-size: 1.6rem;}
§.group-t small{font-size: 0.9375rem;}
§.rail{grid-auto-columns: 280px; gap: 18px;}
§.hues{max-width: 860px;}
§.hues i{width: 76px; height: 76px;}
§.steps{grid-template-columns: repeat(3, 1fr); gap: 40px; margin-top: 28px;}
§.steps li{grid-template-columns: 1fr; gap: 6px; align-content: start;}
§.steps li::before{font-size: 2.6rem; margin-bottom: 10px; grid-row: auto;}
§.social a{padding: 30px;}
§.wrist{display: grid; grid-template-columns: 1.25fr 1fr;}
§.wrist-stage{height: auto; min-height: 480px;}
§.wrist-stage svg{position: absolute; inset: 0;}
§.wrist-panel{padding: 44px 40px; align-content: center; gap: 16px;}
§.wrist-panel .btn{justify-self: start;}
§.seg-bar{max-width: 520px; margin: 0 0 26px; top: 90px;}
§.filter-btn{display: none;}
§.cat{display: grid; grid-template-columns: 250px 1fr; gap: 44px; align-items: start;}
§.sheet-side,§.sheet-side[open]{display: block; position: static; transform: none; width: auto; max-height: none; margin: 0; background: none; box-shadow: none; -webkit-backdrop-filter: none; backdrop-filter: none; border-radius: 0; overflow: visible; transition: none;}
§.sheet-side .sheet-head,§.sheet-side [data-show]{display: none;}
§.sheet-side .sheet-body{padding: 0; overflow: visible;}
§.sheet-side .chip > span{min-height: 38px; padding: 0 14px; font-size: 0.875rem;}
§.filters-foot{position: static; margin: 0; padding: 0; background: none;}
§.sheet:not(.sheet-side){margin: auto; max-height: min(calc(86*var(--vh)), 720px); transform: translateY(24px) scale(0.96); opacity: 0; transition: transform 0.3s var(--ease), opacity 0.25s, overlay 0.3s allow-discrete, display 0.3s allow-discrete;}
§.sheet:not(.sheet-side)[open]{transform: none; opacity: 1;}
§.sheet-head::before{display: none;}
§.pdp{max-width: 1280px; margin: auto; padding: 108px var(--pad) 0; display: grid; grid-template-columns: 1.12fr 1fr; gap: 56px; align-items: start;}
§.stage{position: sticky; top: 108px; height: min(calc(calc(100*var(--vh)) - 140px), 760px); border-radius: 40px;}
§.pdp-top{position: absolute; z-index: 5; inset: auto; top: 126px; left: max(calc(var(--pad) + 18px), calc((calc(100*var(--vw)) - 1280px) / 2 + var(--pad) + 18px)); width: auto; gap: 10px;}
§.pager{bottom: 18px;}
§.pdp-info{margin: 0; padding: 12px 0 0; background: none; border-radius: 0;}
§.pdp-title{display: block;}
§.pdp-title h1{font-size: clamp(3rem, calc(4.4*var(--vw)), 4.2rem);}
§.pdp-title .price{margin-top: 12px; font-size: 1.6rem;}
§.lead{font-size: 1.125rem; margin: 14px 0 18px;}
§.variants img{width: 84px; height: 98px;}
§.buy{position: static; padding: 0; background: none; box-shadow: none; -webkit-backdrop-filter: none; backdrop-filter: none; margin-bottom: 10px;}
§.buy::before,§.buy::after,§.buy .buy-p,§.buy .buy-cart{display: none;}
§.buy .btn{flex: 1; min-height: 58px;}
§.checkout-bar,§.bare .checkout-bar{position: static; margin-top: 8px; box-shadow: none; background: var(--soft); -webkit-backdrop-filter: none !important; backdrop-filter: none !important;}
§.sum{margin-bottom: 20px;}
§.line{grid-template-columns: 132px 1fr;}
§.group-f{padding: 26px;}
§.links-2{display: grid; grid-template-columns: 1fr 1fr;}
§.toast{top: 92px;}»
«(min-width: 1180px)|§.cat .grid{grid-template-columns: repeat(3, minmax(0, 1fr));}
§.page > .grid{grid-template-columns: repeat(4, minmax(0, 1fr));}»
«(min-width: 900px) and (max-width: 1179px)|§.cat .grid{grid-template-columns: repeat(2, minmax(0, 1fr));}»
@media (hover: hover){§.card-link:hover img,§.group:hover img{scale: 1.045;}
§.hues a:hover i{scale: 1.08;}
§.foot a:hover,§.more:hover{text-decoration: underline; text-underline-offset: 4px;}}
«(max-width: 359px)|§.seg span{font-size: 0.8125rem;}
§.buy .btn{padding: 0 18px;}»
«(max-width: 899px) and (max-height: 480px)|§.hero{min-height: 540px;}
§.stage{height: 420px;}»
@keyframes sw-spin{to { rotate: 1turn; }}
@keyframes sw-hand{from { transform: translate(300px, 380px) rotate(0); } to { transform: translate(300px, 380px) rotate(360deg); }}
@keyframes sw-pop{from { scale: 0.6; }}
@keyframes sw-arrive{from { opacity: 0; transform: translateY(9%) rotate(-7deg); }}
@keyframes sw-grow{from { opacity: 0; clip-path: inset(100% 0 0 0); } to { clip-path: inset(0); }}
«(max-width: 899px)|»
@media (prefers-reduced-motion: reduce){§*,§*::before,§*::after{transition-duration: 0.01ms !important; scroll-behavior: auto !important;}
§.hero-leaf,§.hero-watch,§[data-fav] svg{animation: none !important;}}
@media print{§.dock,§.bar,§.toast{display: none;}}`;
/** What Sayt Studio adds: an owner's name and photos, many sections, sizes, promo codes, texts edited in the studio. */
const OWN = `§.logo-img{height:52px; width:auto; max-width:190px; object-fit:contain;}
§.bar-logo .logo-img,§.bar-logo{max-width:260px;}
§.logo-t{display:block; max-width:min(calc(52*var(--vw)),260px); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-weight:480; font-size:1.7rem; line-height:1.2; letter-spacing:-.02em; font-variation-settings:'FLAR' 100;}
§.foot .logo-t{color:var(--plum); max-width:320px;}
§.hero-logo{max-width:calc(56*var(--vw));}
§.hero.own .hero-photo{position:absolute; inset:0 0 16%;}
§.hero.own .hero-photo img{width:100%; height:100%; object-fit:cover; -webkit-mask:linear-gradient(#000 60%, transparent); mask:linear-gradient(#000 60%, transparent);}
§.card-media img.photo,§.group img.photo{object-fit:cover;}
§.groups .group.group:nth-child(n):nth-child(n) img.photo{left:0; top:0; width:100%; height:100%; translate:none;}
§.pdp-title:has(+ .variants[hidden]),§.lead:has(+ .variants[hidden]){margin-bottom:18px;}
§.groups[data-n="2"] .group:nth-child(2){grid-column:auto;}
§.seg-none{flex:1;}
§.seg[data-many]{grid-template-columns:none; grid-auto-flow:column; grid-auto-columns:max-content; overflow-x:auto; scrollbar-width:none; border-radius:99px;}
§.seg[data-many] span:not(.seg-thumb){padding:0 16px; white-space:nowrap;}
§.seg[data-many] .seg-thumb{display:none;}
§.seg[data-many] input:checked + span{background:var(--plum-deep);}
§.sizes{margin:0 0 18px;}
§.sizes legend{margin-bottom:10px;}
§.kod{display:flex; gap:8px;}
§.kod input{flex:1; min-width:0;}
§.sum-f{margin:0 0 6px;}
§.group-f[hidden] + .group-f{margin-top:0;}
§.install.no-pic{grid-template-columns:1fr auto; padding-left:20px;}
§.edit{outline:2px dashed #fff; outline-offset:6px; border-radius:6px; cursor:text;}
§.skip{font-size:1rem;}
«(min-width: 900px)|§.hero.own .hero-photo{inset:0 0 0 46%;}
§.hero.own .hero-photo img{-webkit-mask:linear-gradient(90deg, transparent, #000 34%); mask:linear-gradient(90deg, transparent, #000 34%);}
§.groups[data-n="2"]{grid-template-columns:1fr 1fr;}
§.seg-bar:has(.seg[data-many]){max-width:760px;}
§.seg-bar:has(.seg-none){display:none;}»`;
/** Moving from page to page like an app. */
const MOVES = `.sw-all.live :where(.sw-in) .tabs{view-transition-name:dock}.sw-all.live :where(.sw-in) .tab-thumb{view-transition-name:tab-thumb}.sw-all.live :where(.sw-in) .dock-search{view-transition-name:dock-search}.sw-all.live :where(.sw-in) .buy{view-transition-name:dock}.sw-all.live :where(.sw-in) .bare .checkout-bar{view-transition-name:dock}.sw-all.live :where(.sw-in) .bar-nav{view-transition-name:bar-nav}.sw-all.live :where(.sw-in) .bar-tools{view-transition-name:bar-tools}@media (min-width:900px){.sw-all.live .buy,.sw-all.live .checkout-bar{view-transition-name:none}}
html:has(.sw-all.live)::view-transition-group(*){animation-duration:.42s;animation-timing-function:cubic-bezier(.32,.72,0,1)}
html:has(.sw-all.live)::view-transition-old(root),html:has(.sw-all.live)::view-transition-new(root){animation-duration:.22s}
::view-transition-group(dock),::view-transition-group(dock-search),::view-transition-group(bar-nav),::view-transition-group(bar-tools){z-index:5;border-radius:99px;overflow:clip}
::view-transition-group(tab-thumb){z-index:6;animation-duration:.4s}
@keyframes sw-push-in{from{transform:translateX(100%)}}@keyframes sw-push-out{to{transform:translateX(-26%);filter:brightness(.86)}}@keyframes sw-pop-in{from{transform:translateX(-26%);filter:brightness(.86)}}@keyframes sw-pop-out{to{transform:translateX(100%)}}
@media (max-width:899px){
html:active-view-transition-type(push)::view-transition-new(root),html:active-view-transition-type(push)::view-transition-new(panel){animation:sw-push-in .44s cubic-bezier(.32,.72,0,1) both}
html:active-view-transition-type(push)::view-transition-old(root){animation:sw-push-out .44s cubic-bezier(.32,.72,0,1) both}
html:active-view-transition-type(pop)::view-transition-old(panel){animation:sw-pop-out .4s cubic-bezier(.32,.72,0,1) both}
html:active-view-transition-type(pop)::view-transition-new(root){animation:sw-pop-in .4s cubic-bezier(.32,.72,0,1) both;z-index:-1}
html:active-view-transition-type(pop)::view-transition-old(root){animation:sw-pop-out .4s cubic-bezier(.32,.72,0,1) both;z-index:1}}`;
/** The preview: nothing floats over the window of Sayt Studio. */
const NEAR = `html:has(.sw-all.live){background:#f6f3f5;scroll-padding-top:96px;scroll-behavior:smooth}html:has(.sw-all dialog.sheet:modal){overflow:hidden}
.sw-all{--vw:1cqw;--vh:8.6px;background:oklch(0.9670 calc(0.0041*var(--cs,1)) calc(337.35 + var(--dh,0)));text-align:left;letter-spacing:normal;-webkit-text-size-adjust:100%}
.sw-all.live{--vw:calc(1vw/var(--ui,1));--vh:calc(1svh/var(--ui,1))}
.sw-all:not(.live){container-type:inline-size;isolation:isolate;scroll-margin-top:112px;overflow:clip}
.sw-all:not(.live) .sw-body{position:relative;min-height:0;padding-bottom:0}
.sw-all:not(.live) .bar{position:absolute}
.sw-all:not(.live) :is(.pdp-top,.nav-top){position:absolute}
.sw-all:not(.live) .dock{position:sticky;bottom:0;inset:auto 0 0;margin-top:20px}
.sw-all:not(.live) :is(.buy,.checkout-bar){position:sticky;inset:auto;bottom:12px}
.sw-all:not(.live) .checkout-bar{bottom:92px}.sw-all:not(.live) .bare .checkout-bar{bottom:12px}
.sw-all:not(.live) .sum{margin-bottom:20px}
.sw-all:not(.live) .sheet:modal{max-height:calc(100dvh/var(--ui,1) - 28px)}
.sw-all[data-flat] :is(.dock,.toast){display:none}
@container (min-width:900px){.sw-all:not(.live) .dock{display:none}.sw-all:not(.live) :is(.buy,.checkout-bar){position:static}.sw-all:not(.live) .pdp-top{position:absolute}}`;
const mark = (css: string, when = "") => css.replaceAll("¤", `.sw-all${when}>:where(.sw-in)`).replaceAll("§", `.sw-all${when} :where(.sw-in) `);
const both = (css: string) => mark(css.replace(/«([^|]+)\|([^»]*)»/g, (_, width: string, inner: string) => `@media ${width}{${mark(inner, ":where(.live)")}}${/height/.test(width) ? "" : `@container ${width}{${mark(inner, ":not(:where(.live))")}}`}`));
export const SOUL_CSS = `${FACES}${both(SITE)}${both(OWN)}${MOVES}${NEAR}`;
