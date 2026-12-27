/** Styles of the "Almaz Silver" design: the shop's own stylesheet, kept inside `.az-all`. Its garnet is written with a hue (`--dh`) and a strength (`--cs`), so an owner's colour turns the whole page.
 *  `§` = anything in the box, `¤` = the box itself, `«(width)|…»` = a width rule: by the window on the site itself, by the box in a preview. */
const FACES = `@font-face { font-family: AlTenor; src: url(/almaz/tenor.woff2) format("woff2"); font-display: swap; }@font-face { font-family: AlInter; src: url(/almaz/inter.woff2) format("woff2"); font-weight: 100 900; font-display: swap; }@font-face { font-family: AlVibes; src: url(/almaz/greatvibes.woff2) format("woff2"); font-display: swap; }@font-face { font-family: AlMarck; src: url(/almaz/marck.woff2) format("woff2"); font-display: swap; }`;
const SITE = `§:where(input){padding:1px 2px}§:where(b,strong){font-weight:bolder}§small{font-size:smaller}§svg{vertical-align:baseline}§:where(button,input,select,textarea){letter-spacing:normal;border-radius:0}§legend{display:table}§ol{list-style:decimal}§summary{display:list-item}§:where(input,textarea)::placeholder{color:#757575}
¤{color-scheme: dark; --tun: oklch(0.1910 calc(0.0704*var(--cs,1)) calc(12.55 + var(--dh,0))); --anor: oklch(0.2641 calc(0.0995*var(--cs,1)) calc(16.55 + var(--dh,0))); --anor2: oklch(0.3238 calc(0.1227*var(--cs,1)) calc(18.93 + var(--dh,0))); --kumush: #f6f1f2; --xira: oklch(0.8284 calc(0.0422*var(--cs,1)) calc(4.90 + var(--dh,0))); --chiziq: oklch(0.9357 calc(0.0336*var(--cs,1)) calc(6.37 + var(--dh,0)) / .16); --sarlavha: AlTenor, "Times New Roman", serif; --ui: -apple-system, BlinkMacSystemFont, AlInter, "Segoe UI", Roboto, sans-serif; --prujina: linear(0, .009, .035 2.1%, .141, .281 6.7%, .723 12.900%, .938 16.700%, 1.017, 1.077, 1.121, 1.149 24.300%, 1.159, 1.163, 1.161, 1.154 29.900%, 1.129 32.800%, 1.051 39.600%, 1.017 43.100%, .991, .977 51%, .974 53.800%, .975 57.100%, .997 69.800%, 1.003 76.900%, 1.004 83.800%, 1); --silliq: cubic-bezier(.22, 1, .36, 1); --chet: max(20px, env(safe-area-inset-left), env(safe-area-inset-right)); --past: calc(max(12px, env(safe-area-inset-bottom) - 8px)); --tepa: env(safe-area-inset-top, 0px); --yon: max(var(--chet), (calc(100*var(--vw)) - 1320px) / 2 + var(--chet));}
§*,§::before,§::after{box-sizing: border-box; min-width: 0;}
¤{margin: 0; background: var(--anor); color: var(--kumush); font: 400 1.0625rem/1.5 var(--ui); overflow-x: clip; -webkit-tap-highlight-color: transparent; -webkit-font-smoothing: antialiased; min-height: calc(100*var(--vh)); padding-bottom: calc(96px + var(--past));}
§img,§picture{display: block; max-width: 100%; height: auto;}
§a{color: inherit; text-decoration: none;}
§button,§input,§select,§textarea{font: inherit; color: inherit;}
§button{background: none; border: 0; padding: 0; cursor: pointer;}
§h1,§h2,§p,§ul,§ol,§dl,§dd,§fieldset,§pre{margin: 0; padding: 0; border: 0;}
§ul{list-style: none;}
§legend{padding: 0;}
§h1,§h2{font-family: var(--sarlavha); font-weight: 400; line-height: 1.06; letter-spacing: -.012em; text-wrap: balance;}
§h1{font-size: clamp(2.5rem, calc(10.5*var(--vw)), 4.6rem);}
§h2{font-size: clamp(1.75rem, calc(6.6*var(--vw)), 2.75rem);}
§p{text-wrap: pretty;}
§svg{width: 26px; height: 26px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; flex: none;}
§:focus-visible{outline: 3px solid #fff; outline-offset: 3px;}
§h1:focus,§.varaq:focus{outline: 0;}
§::selection{background: var(--kumush); color: var(--anor);}
§[hidden]{display: none !important;}
§.yashirin{position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap;}
§.shisha{position: relative; isolation: isolate; border-radius: 999px; background: linear-gradient(180deg, oklch(0.9593 calc(0.0212*var(--cs,1)) calc(3.08 + var(--dh,0)) / .17), oklch(0.9382 calc(0.0328*var(--cs,1)) calc(3.66 + var(--dh,0)) / .07) 46%, oklch(0.9382 calc(0.0328*var(--cs,1)) calc(3.66 + var(--dh,0)) / .12)), oklch(0.2992 calc(0.1049*var(--cs,1)) calc(13.14 + var(--dh,0)) / .46); -webkit-backdrop-filter: blur(16px) saturate(1.9) brightness(1.08); backdrop-filter: blur(16px) saturate(1.9) brightness(1.08); box-shadow: 0 0 0 .5px oklch(0.1346 calc(0.0542*var(--cs,1)) calc(3.91 + var(--dh,0)) / .6), 0 10px 30px oklch(0.1346 calc(0.0542*var(--cs,1)) calc(3.91 + var(--dh,0)) / .36), 0 2px 6px oklch(0.1346 calc(0.0542*var(--cs,1)) calc(3.91 + var(--dh,0)) / .22), inset 0 0 12px oklch(0.9574 calc(0.0226*var(--cs,1)) calc(0.53 + var(--dh,0)) / .10), inset 0 -10px 18px -12px oklch(0.9574 calc(0.0226*var(--cs,1)) calc(0.53 + var(--dh,0)) / .26);}
§.shisha::after{content: ""; position: absolute; inset: 0; border-radius: inherit; padding: 1.2px; pointer-events: none; z-index: 3; background: conic-gradient(from var(--nur, -28deg), rgb(255 255 255 / .95), rgb(255 255 255 / .18) 16%, rgb(255 255 255 / .05) 34%, rgb(255 255 255 / .62) 50%, rgb(255 255 255 / .16) 66%, rgb(255 255 255 / .05) 84%, rgb(255 255 255 / .95)); -webkit-mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0); mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0);}
@media (prefers-reduced-transparency: reduce){§.shisha,§.varaq{background: oklch(0.3180 calc(0.1087*var(--cs,1)) calc(13.07 + var(--dh,0))) !important; -webkit-backdrop-filter: none !important; backdrop-filter: none !important;}}
§.tugma{display: inline-flex; align-items: center; justify-content: center; min-height: 52px; padding: 0 24px; border-radius: 999px; font-weight: 600; font-size: 1.0625rem; letter-spacing: -.01em; text-align: center; white-space: nowrap; cursor: pointer; background: var(--kumush); color: oklch(0.2442 calc(0.0924*var(--cs,1)) calc(17.41 + var(--dh,0))); transition: transform .5s var(--prujina), background-color .2s; user-select: none; -webkit-user-select: none;}
§.tugma:active{transform: scale(.955); transition-duration: .12s;}
§.tugma.shisha{color: var(--kumush); background: linear-gradient(180deg, oklch(0.9593 calc(0.0212*var(--cs,1)) calc(3.08 + var(--dh,0)) / .17), oklch(0.9382 calc(0.0328*var(--cs,1)) calc(3.66 + var(--dh,0)) / .07) 46%, oklch(0.9382 calc(0.0328*var(--cs,1)) calc(3.66 + var(--dh,0)) / .12)), oklch(0.2992 calc(0.1049*var(--cs,1)) calc(13.14 + var(--dh,0)) / .46);}
§.tugma.toq{background: oklch(0.2641 calc(0.0995*var(--cs,1)) calc(16.55 + var(--dh,0))); color: var(--kumush);}
§.tugma.ikkinchi{background: oklch(0.9509 calc(0.0259*var(--cs,1)) calc(2.76 + var(--dh,0)) / .14); color: var(--kumush);}
§.keng{width: 100%;}
@media (hover: hover){§.tugma:not(.shisha):hover{background-color: #fff;}
§.tugma.toq:hover{background-color: oklch(0.3238 calc(0.1227*var(--cs,1)) calc(18.93 + var(--dh,0)));}
§.tugma.ikkinchi:hover{background-color: oklch(0.9509 calc(0.0259*var(--cs,1)) calc(2.76 + var(--dh,0)) / .22);}
§.havola:hover{text-decoration: underline; text-underline-offset: 4px;}}
§.tugmalar{display: flex; flex-wrap: wrap; gap: 12px;}
§.dumaloq{display: inline-flex; align-items: center; justify-content: center; width: 48px; height: 48px; transition: transform .5s var(--prujina);}
§.dumaloq:active{transform: scale(1.12); transition-duration: .12s;}
§.havola{display: inline-flex; align-items: center; gap: 2px; min-height: 44px; color: var(--kumush); font-weight: 500;}
§.havola svg{width: 20px; height: 20px;}
§.tepa{position: fixed; inset: 0 0 auto; z-index: 20; display: flex; align-items: center; justify-content: space-between; padding: calc(var(--tepa) + 8px) var(--chet) 8px; pointer-events: none;}
§.tepa > *{pointer-events: auto;}
§.tepa::before{content: ""; position: absolute; inset: 0 0 -26px; z-index: -1; background: linear-gradient(oklch(0.2103 calc(0.0792*var(--cs,1)) calc(13.81 + var(--dh,0)) / .82), oklch(0.2103 calc(0.0792*var(--cs,1)) calc(13.81 + var(--dh,0)) / .45) 55%, transparent); pointer-events: none;}
§.belgi{font: 400 1.5rem/44px var(--sarlavha); letter-spacing: -.01em;}
§.tepa .dumaloq span{display: none;}
§.panel{position: fixed; z-index: 30; left: 50%; bottom: var(--past); translate: -50% 0; width: min(calc(100% - 28px), 430px); height: 66px; padding: 4px; display: flex; touch-action: none; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none;}
§.panel a{position: relative; z-index: 2; flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1px; border-radius: 999px; color: oklch(0.9209 calc(0.0226*var(--cs,1)) calc(3.84 + var(--dh,0))); font-size: .6875rem; font-weight: 500; letter-spacing: -.005em; white-space: nowrap; -webkit-user-drag: none;}
§.panel a[aria-current]{color: #fff; font-weight: 650;}
§.panel a[aria-current] svg{stroke-width: 2.1;}
§.panel a:focus-visible{outline-offset: -3px;}
§.panel em{position: absolute; top: 5px; left: calc(50% + 6px); min-width: 18px; height: 18px; padding: 0 5px; border-radius: 9px; background: #fff; color: oklch(0.3016 calc(0.1137*var(--cs,1)) calc(17.30 + var(--dh,0))); font: 700 .6875rem/18px var(--ui); text-align: center;}
§.panel,§.tepa{transition: color .3s;}
§.panel.oq{background: linear-gradient(180deg, rgb(255 255 255 / .74), rgb(255 250 251 / .52) 46%, rgb(255 255 255 / .68)); box-shadow: 0 0 0 .5px oklch(0.2641 calc(0.0995*var(--cs,1)) calc(16.55 + var(--dh,0)) / .28), 0 10px 28px oklch(0.2641 calc(0.0995*var(--cs,1)) calc(16.55 + var(--dh,0)) / .20), inset 0 0 12px rgb(255 255 255 / .5);}
§.panel.oq a{color: oklch(0.3419 calc(0.0803*var(--cs,1)) calc(8.48 + var(--dh,0)));}
§.panel.oq a[aria-current]{color: oklch(0.2442 calc(0.0924*var(--cs,1)) calc(17.41 + var(--dh,0)));}
§.panel.oq em{background: oklch(0.3826 calc(0.1416*var(--cs,1)) calc(16.57 + var(--dh,0))); color: #fff;}
§.panel.oq .tomchi{background: oklch(0.2641 calc(0.0995*var(--cs,1)) calc(16.55 + var(--dh,0)) / .13); box-shadow: inset 0 0 0 .5px oklch(0.2641 calc(0.0995*var(--cs,1)) calc(16.55 + var(--dh,0)) / .16), inset 0 1px 1px rgb(255 255 255 / .7);}
§.panel.oq a:focus-visible{outline-color: oklch(0.2442 calc(0.0924*var(--cs,1)) calc(17.41 + var(--dh,0)));}
§.tepa.oq{color: oklch(0.2264 calc(0.0841*var(--cs,1)) calc(13.53 + var(--dh,0)));}
§.tepa.oq::before{background: linear-gradient(rgb(243 240 241 / .98) 58%, transparent);}
§.tepa.oq .shisha{background: linear-gradient(180deg, rgb(255 255 255 / .74), rgb(255 250 251 / .52)); box-shadow: 0 0 0 .5px oklch(0.2641 calc(0.0995*var(--cs,1)) calc(16.55 + var(--dh,0)) / .28), 0 8px 22px oklch(0.2641 calc(0.0995*var(--cs,1)) calc(16.55 + var(--dh,0)) / .16);}
§.tomchi{position: absolute; z-index: 1; left: 0; top: 4px; bottom: 4px; width: 80px; border-radius: 999px; will-change: transform; background: linear-gradient(180deg, oklch(0.9678 calc(0.0166*var(--cs,1)) calc(3.65 + var(--dh,0)) / .30), oklch(0.9468 calc(0.0284*var(--cs,1)) calc(1.35 + var(--dh,0)) / .15)); box-shadow: inset 0 1px 1px rgb(255 255 255 / .6), inset 0 -1px 1px rgb(255 255 255 / .28), inset 0 0 0 .5px rgb(255 255 255 / .22), 0 2px 8px oklch(0.1346 calc(0.0542*var(--cs,1)) calc(3.91 + var(--dh,0)) / .28);}
§.sahifa.ichki{padding: calc(var(--tepa) + 84px) var(--chet) 24px; max-width: 1320px; margin-inline: auto;}
§.sahifa.ichki > h1{font-size: clamp(2.35rem, calc(9.500*var(--vw)), 3.6rem); margin-bottom: 18px;}
§.bolim{padding: 64px var(--chet) 0; max-width: 1320px; margin-inline: auto;}
§.bolim > h2{margin-bottom: 22px;}
§.sarlavha-qator{display: flex; align-items: center; justify-content: space-between; gap: 16px;}
§.izoh{font-size: .875rem; line-height: 1.45; color: var(--xira);}
§.kirish{position: relative; height: min(calc(100*var(--vh)), 900px); min-height: 560px; overflow: clip; background: var(--anor);}
§.kirish-rasm img{position: absolute; inset: 0; width: 100%; height: min(80%, calc((100% - 335px) / .64)); object-fit: cover; object-position: 56% 0; -webkit-mask: linear-gradient(#000 60%, transparent 98%); mask: linear-gradient(#000 60%, transparent 98%);}
§.kirish::after{content: ""; position: absolute; inset: auto 0 0; height: 62%; background: linear-gradient(transparent, oklch(0.2641 calc(0.0995*var(--cs,1)) calc(16.55 + var(--dh,0)) / .72) 48%, var(--anor) 92%);}
§.kirish-matn{position: absolute; z-index: 2; inset: auto 0 0; padding: 0 var(--chet) calc(104px + var(--past));}
§.kirish-matn p{margin: 14px 0 22px; max-width: 34ch; color: oklch(0.9085 calc(0.0262*var(--cs,1)) calc(2.80 + var(--dh,0)));}
@supports (animation-timeline: scroll()){@media (prefers-reduced-motion: no-preference){§.kirish-rasm img{animation: az-chuqur linear both; animation-timeline: scroll(); animation-range: 0 90vh; transform-origin: 60% 30%;}
@keyframes az-chuqur{to { transform: translateY(9%) scale(1.12); }}}}
§.turkumlar{display: grid; grid-template-columns: 1fr 1fr; gap: 12px;}
§.turkumlar a{position: relative; display: block; aspect-ratio: 4/5; border-radius: 28px; overflow: hidden; background: var(--anor2); transition: transform .6s var(--prujina);}
§.turkumlar a:active,§.karta:active .karta-rasm{transform: scale(.97); transition-duration: .15s;}
§.turkumlar img{width: 100%; height: 100%; object-fit: cover; transition: transform 1.1s var(--silliq);}
§.turkumlar a::after{content: ""; position: absolute; inset: 45% 0 0; background: linear-gradient(transparent, oklch(0.1910 calc(0.0704*var(--cs,1)) calc(12.55 + var(--dh,0)) / .78));}
§.turkumlar b{position: absolute; z-index: 1; left: 16px; right: 12px; bottom: 14px; font: 400 1.3rem/1.1 var(--sarlavha);}
§.yozdir{margin-top: 64px; background: var(--tun);}
§.yozdir img{width: 100%; aspect-ratio: 1/1; object-fit: cover; object-position: 50% 42%; -webkit-mask: linear-gradient(#000 62%, transparent); mask: linear-gradient(#000 62%, transparent);}
§.yozdir > div{padding: 0 var(--chet) 56px; margin-top: -26px; position: relative;}
§.yozdir p{margin: 14px 0 22px; color: var(--xira); max-width: 46ch;}
§.tez{display: flex; gap: 10px;}
§.maydon{width: 100%; min-height: 52px; padding: 12px 18px; border-radius: 18px; border: 1px solid var(--chiziq); background: oklch(0.1541 calc(0.0571*var(--cs,1)) calc(6.76 + var(--dh,0)) / .42); color: #fff; font-size: 1.0625rem; appearance: none; transition: border-color .2s;}
§.maydon::placeholder{color: oklch(0.7309 calc(0.0552*var(--cs,1)) calc(3.72 + var(--dh,0))); opacity: 1;}
§.maydon:focus{outline: 0; border-color: #fff;}
§.tez .maydon{border-radius: 999px;}
§textarea.maydon{resize: vertical; display: block;}
§select.maydon{background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 26 26' fill='none' stroke='%23f6f1f2' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m9 10.500 4-4 4 4M9 15.500l4 4 4-4'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 12px center; background-size: 24px;}
§select option{background: oklch(0.2641 calc(0.0995*var(--cs,1)) calc(16.55 + var(--dh,0)));}
§.kumush{margin-top: 0; background: linear-gradient(168deg, #f7f5f6, #dedadc 52%, #f1eeef); color: oklch(0.2264 calc(0.0841*var(--cs,1)) calc(13.53 + var(--dh,0))); padding-bottom: 60px;}
§.kumush p{margin: 14px 0 24px; max-width: 48ch; color: oklch(0.3419 calc(0.0803*var(--cs,1)) calc(8.48 + var(--dh,0)));}
§.solishtir{display: grid; gap: 26px; margin-top: 36px;}
§.solishtir dt{font-weight: 600; margin-bottom: 8px;}
§.solishtir dd{position: relative; display: flex; align-items: baseline; gap: 8px; height: 38px; padding: 0 14px; margin-top: 6px; line-height: 38px; font-size: .9375rem; white-space: nowrap;}
§.solishtir i{position: absolute; inset: 0 auto 0 0; width: var(--k); border-radius: 12px; background: oklch(0.8183 calc(0.0098*var(--cs,1)) calc(352.42 + var(--dh,0))); z-index: 0;}
§.solishtir dd > b{position: relative; font-size: 1.0625rem;}
§.solishtir dd{isolation: isolate;}
§.solishtir i{z-index: -1;}
§.solishtir dd:nth-of-type(1){color: #fff;}
§.solishtir dd:nth-of-type(1) i{background: oklch(0.3826 calc(0.1416*var(--cs,1)) calc(16.57 + var(--dh,0)));}
§.karta{display: block; width: 100%; text-align: left;}
§.karta-rasm{display: block; aspect-ratio: 4/5; border-radius: 26px; overflow: hidden; background: var(--anor2); transition: transform .6s var(--prujina);}
§.karta-rasm img{width: 100%; height: 100%; object-fit: cover; transition: transform 1.1s var(--silliq);}
§.karta b{display: block; margin: 12px 4px 0; font-weight: 600; line-height: 1.25;}
§.karta small{display: block; margin: 3px 4px 0; font-size: .9375rem; color: var(--xira); font-variant-numeric: tabular-nums;}
@media (hover: hover){§.karta:hover img,§.turkumlar a:hover img{transform: scale(1.045);}}
§.lenta{display: flex; gap: 14px; overflow-x: auto; scroll-snap-type: x mandatory; scroll-padding-inline: var(--chet); margin: 14px calc(var(--chet) * -1) 0; padding: 4px var(--chet) 8px; scrollbar-width: none;}
§.lenta::-webkit-scrollbar{display: none;}
§.lenta > *{flex: 0 0 min(calc(62*var(--vw)), 270px); scroll-snap-align: start;}
§.yetkaz{padding-bottom: 40px;}
§.yetkaz li{display: flex; justify-content: space-between; gap: 20px; padding: 18px 0; border-top: 1px solid var(--chiziq);}
§.yetkaz li b{font: 400 1.3rem/1.2 var(--sarlavha);}
§.yetkaz li span{color: var(--xira); text-align: right;}
§.oyoq{max-width: 1320px; margin: 24px auto 0; padding: 26px var(--chet) 30px; display: flex; flex-wrap: wrap; gap: 6px 28px; align-items: center; color: var(--xira); font-size: .9375rem;}
§.oyoq b{font: 400 1.3rem/1.2 var(--sarlavha); color: var(--kumush); flex: 1 0 100%;}
§.oyoq a{min-height: 44px; display: inline-flex; align-items: center; text-decoration: underline; text-decoration-color: oklch(0.8284 calc(0.0422*var(--cs,1)) calc(4.90 + var(--dh,0)) / .45); text-underline-offset: 4px;}
§.qidiruv{display: flex; align-items: center; height: 50px; padding: 0 16px; gap: 10px;}
§.qidiruv svg{width: 22px; height: 22px;}
§.qidiruv input{flex: 1; height: 100%; background: none; border: 0; outline: 0; font-size: 1.0625rem; appearance: none;}
§.qidiruv input::placeholder{color: oklch(0.8741 calc(0.0371*var(--cs,1)) calc(3.07 + var(--dh,0))); opacity: 1;}
§.qidiruv:focus-within{box-shadow: 0 0 0 2px #fff;}
§.chiplar{position: sticky; top: calc(var(--tepa) + 60px); z-index: 10; display: flex; gap: 8px; overflow-x: auto; margin: 14px calc(var(--chet) * -1) 0; padding: 6px var(--chet) 14px; scrollbar-width: none;}
§.chiplar::-webkit-scrollbar{display: none;}
§.chiplar button{flex: none; min-height: 44px; padding: 0 18px; border-radius: 999px; font-size: 1rem; font-weight: 500; background: oklch(0.3590 calc(0.1211*var(--cs,1)) calc(13.17 + var(--dh,0)) / .93); box-shadow: inset 0 .5px 0 rgb(255 255 255 / .34), 0 0 0 .5px oklch(0.1346 calc(0.0542*var(--cs,1)) calc(3.91 + var(--dh,0)) / .5); transition: background-color .25s, color .25s, transform .5s var(--prujina);}
§.chiplar button:active{transform: scale(.94);}
§.chiplar button[aria-pressed=true]{background: var(--kumush); color: oklch(0.2442 calc(0.0924*var(--cs,1)) calc(17.41 + var(--dh,0)));}
§.tor{display: grid; grid-template-columns: 1fr 1fr; gap: 26px 12px; grid-auto-flow: dense; margin-bottom: 28px;}
§.tor .katta{grid-column: span 2;}
§.tor .katta .karta-rasm{aspect-ratio: 1/1;}
§.tor .katta b{font: 400 1.6rem/1.1 var(--sarlavha); margin-top: 14px;}
§.topilmadi{grid-column: 1/-1; padding: 40px 0; color: var(--xira);}
§.sahna{position: sticky; top: calc(var(--tepa) + 56px); z-index: 5; height: min(calc(36*var(--vh)), 340px); margin: -14px calc(var(--chet) * -1) 0; background: radial-gradient(60% 50% at 50% 58%, oklch(0.3836 calc(0.1409*var(--cs,1)) calc(15.60 + var(--dh,0))), transparent 74%), var(--anor);}
§.sahna::after{content: ""; position: absolute; inset: 100% 0 auto; height: 22px; background: linear-gradient(var(--anor), transparent); pointer-events: none;}
§.sahna canvas{width: 100%; height: 100%; display: block; touch-action: pan-y; cursor: grab; outline-offset: -6px;}
§.sahna canvas:active{cursor: grabbing;}
§.sahna img{width: 100%; height: 100%; object-fit: cover;}
§.sozlama{border-radius: 34px; padding: 22px 20px; display: grid; gap: 20px;}
§.qator{position: relative;}
§.qator > label,§.qator > legend,§.qator > .sarlavha-qator > label{display: block; font-weight: 600; margin-bottom: 8px;}
§.qator > .sarlavha-qator{margin-bottom: 0;}
§.qator > .sarlavha-qator > label{margin: 0;}
§.qator > output{position: absolute; right: 2px; top: 0; font-size: .9375rem; color: var(--xira); font-variant-numeric: tabular-nums;}
§.belgilar{display: flex; gap: 8px; margin-top: 10px;}
§.belgilar button{width: 52px; height: 44px; border-radius: 14px; background: oklch(0.9509 calc(0.0259*var(--cs,1)) calc(2.76 + var(--dh,0)) / .13); font-size: 1.15rem;}
§.belgilar button:active{background: oklch(0.9509 calc(0.0259*var(--cs,1)) calc(2.76 + var(--dh,0)) / .28);}
§.segment{display: flex; gap: 4px; padding: 4px; border-radius: 20px; background: oklch(0.1541 calc(0.0571*var(--cs,1)) calc(6.76 + var(--dh,0)) / .42);}
§.segment label{flex: 1; position: relative; cursor: pointer;}
§.segment input{position: absolute; inset: 0; opacity: 0; cursor: pointer; margin: 0; width: 100%; height: 100%;}
§.segment span{display: flex; align-items: center; justify-content: center; min-height: 46px; padding: 4px 8px; border-radius: 16px; text-align: center; line-height: 1.15; overflow: hidden; white-space: nowrap; transition: background-color .25s, color .25s;}
§.segment input:checked + span{background: var(--kumush); color: oklch(0.2442 calc(0.0924*var(--cs,1)) calc(17.41 + var(--dh,0))); font-weight: 600;}
§.segment input:focus-visible + span{outline: 3px solid #fff; outline-offset: 2px;}
§.shriftlar span{font-size: 1.35rem; min-height: 56px; font-weight: 400 !important;}
§.segment.tik{flex-direction: column;}
§.segment.tik span{justify-content: space-between; padding-inline: 16px; white-space: normal;}
§.segment.tik small{font-size: .875rem; font-weight: 400; opacity: .85;}
§.bosh-savat{text-align: center; display: grid; justify-items: center; gap: 18px;}
§.bosh-savat img{width: min(100%, 420px); aspect-ratio: 1; object-fit: cover; object-position: 50% 45%; border-radius: 34px;}
§.savat{display: grid; gap: 28px;}
§#savat-royxat li{display: grid; grid-template-columns: 88px 1fr; gap: 14px; padding: 14px 0; border-bottom: 1px solid var(--chiziq);}
§#savat-royxat img{width: 88px; aspect-ratio: 4/5; object-fit: cover; border-radius: 18px;}
§#savat-royxat b{display: block; font-weight: 600;}
§#savat-royxat p{font-size: .9375rem; color: var(--xira); overflow-wrap: anywhere;}
§.soni{display: flex; align-items: center; gap: 4px; margin-top: 6px;}
§.soni button{width: 44px; height: 44px; border-radius: 50%; background: oklch(0.9509 calc(0.0259*var(--cs,1)) calc(2.76 + var(--dh,0)) / .13); font-size: 1.3rem; line-height: 1;}
§.soni button:active{background: oklch(0.9509 calc(0.0259*var(--cs,1)) calc(2.76 + var(--dh,0)) / .3);}
§.soni output{min-width: 34px; text-align: center; font-weight: 600; font-variant-numeric: tabular-nums;}
§.soni .olib{width: auto; background: none; margin-left: auto; font-size: .9375rem; color: var(--xira); padding: 0 4px; border-radius: 10px;}
§.jami{display: flex; justify-content: space-between; gap: 16px; font-weight: 600;}
§.jami span:last-child{text-align: right;}
§.xato{color: #ffd0a8; font-size: .9375rem; margin-top: 6px;}
§.maydon[aria-invalid=true]{border-color: #ffb27a;}
§.aloqa{display: grid; gap: 28px;}
§.aloqa-asosiy{display: grid; gap: 16px;}
§.yirik{font: 400 clamp(1.5rem, calc(6.500*var(--vw)), 2.4rem)/1.15 var(--sarlavha);}
§.aloqa-asosiy .tugmalar{margin-top: 6px;}
§.royxat{border-radius: 28px; background: oklch(0.9382 calc(0.0328*var(--cs,1)) calc(3.66 + var(--dh,0)) / .09); overflow: hidden;}
§.royxat li + li{border-top: 1px solid var(--chiziq); margin-left: 60px;}
§.royxat li + li > *{margin-left: -60px; width: calc(100% + 60px);}
§.royxat a,§.royxat button{display: flex; align-items: center; gap: 16px; width: 100%; min-height: 68px; padding: 10px 14px 10px 18px; text-align: left; transition: background-color .2s;}
§.royxat a:active,§.royxat button:active{background: oklch(0.9382 calc(0.0328*var(--cs,1)) calc(3.66 + var(--dh,0)) / .13);}
§.royxat span{flex: 1; font-size: .9375rem; line-height: 1.35; color: var(--xira);}
§.royxat b{display: block; font-size: 1.0625rem; font-weight: 500; color: var(--kumush);}
§.royxat .ong{width: 20px; height: 20px; opacity: .6;}
§.parvarish{margin: 56px calc(var(--chet) * -1) 0; padding: 48px var(--chet); background: linear-gradient(168deg, #f7f5f6, #dedadc 52%, #f1eeef); color: oklch(0.2264 calc(0.0841*var(--cs,1)) calc(13.53 + var(--dh,0)));}
§.parvarish ul{display: grid; gap: 18px; margin-top: 24px;}
§.parvarish li{color: oklch(0.3419 calc(0.0803*var(--cs,1)) calc(8.48 + var(--dh,0))); max-width: 44ch;}
§.parvarish b{color: oklch(0.2264 calc(0.0841*var(--cs,1)) calc(13.53 + var(--dh,0)));}
§.varaq{position: fixed; inset: auto 0 0; margin: 0 auto; width: calc(100% - 16px); max-width: 560px; max-height: calc(calc(100*var(--vh)) - var(--tepa) - 16px); margin-bottom: 8px; padding: 0; border: 0; border-radius: 38px; overflow: hidden; color: var(--kumush); background: oklch(0.2929 calc(0.1044*var(--cs,1)) calc(13.66 + var(--dh,0)) / .80); -webkit-backdrop-filter: blur(34px) saturate(1.7); backdrop-filter: blur(34px) saturate(1.7); box-shadow: inset 0 0 0 .75px oklch(0.9574 calc(0.0226*var(--cs,1)) calc(0.53 + var(--dh,0)) / .3), inset 0 1px 0 rgb(255 255 255 / .45), 0 0 0 .5px oklch(0.1346 calc(0.0542*var(--cs,1)) calc(3.91 + var(--dh,0)) / .7), 0 24px 70px oklch(0.1346 calc(0.0542*var(--cs,1)) calc(3.91 + var(--dh,0)) / .6);}
§.varaq::backdrop{background: oklch(0.1460 calc(0.0588*var(--cs,1)) calc(3.05 + var(--dh,0)) / .5); opacity: var(--parda, 1);}
§.varaq[open]{display: flex;}
§.varaq-ich{width: 100%; overflow-y: auto; overscroll-behavior: contain; -webkit-overflow-scrolling: touch; padding-bottom: max(0px, env(safe-area-inset-bottom) - 12px);}
§.varaq .yop{position: absolute; top: 14px; right: 14px; z-index: 5; width: 46px; height: 46px;}
§.varaq.kichik .varaq-ich{padding: 0 22px max(22px, env(safe-area-inset-bottom)); display: grid; gap: 14px; align-content: start;}
§.varaq.kichik h2{font-size: 1.65rem; padding-right: 56px;}
§.varaq ol{padding-left: 1.3em; display: grid; gap: 6px;}
§.varaq ol li::marker{color: var(--xira);}
§.tutqich{height: 26px; margin: 0 -22px -6px; touch-action: none; cursor: grab; display: grid; place-items: center;}
§.tutqich::before,§.m-rasm::before{content: ""; width: 38px; height: 5px; border-radius: 3px; background: oklch(0.9678 calc(0.0166*var(--cs,1)) calc(3.65 + var(--dh,0)) / .5);}
§.m-rasm{position: relative; touch-action: none; cursor: grab;}
§.m-rasm::before{position: absolute; top: 9px; left: 50%; translate: -50%; z-index: 2;}
§.m-rasm img{width: 100%; aspect-ratio: 1/1; max-height: calc(46*var(--vh)); object-fit: cover; object-position: 50% 45%; -webkit-mask: linear-gradient(#000 78%, transparent); mask: linear-gradient(#000 78%, transparent);}
§.m-matn{padding: 0 22px 22px; display: grid; gap: 14px; margin-top: -14px; position: relative;}
§.m-narx{font-size: 1.1875rem; font-weight: 600; margin-top: -6px;}
§.m-proba{color: var(--xira); font-size: .9375rem;}
§.olchamlar{display: flex; gap: 8px; overflow-x: auto; margin: 0 -22px; padding: 3px 22px; scrollbar-width: none;}
§.olchamlar::-webkit-scrollbar{display: none;}
§.olchamlar label{flex: none; position: relative;}
§.olchamlar input{position: absolute; opacity: 0; inset: 0; margin: 0; width: 100%; height: 100%; cursor: pointer;}
§.olchamlar span{display: grid; place-items: center; min-width: 56px; height: 48px; border-radius: 16px; background: oklch(0.9509 calc(0.0259*var(--cs,1)) calc(2.76 + var(--dh,0)) / .13); font-variant-numeric: tabular-nums; transition: background-color .2s, color .2s;}
§.olchamlar input:checked + span{background: var(--kumush); color: oklch(0.2442 calc(0.0924*var(--cs,1)) calc(17.41 + var(--dh,0))); font-weight: 650;}
§.olchamlar input:focus-visible + span{outline: 3px solid #fff;}
§.olchamlar.kerak span{box-shadow: inset 0 0 0 1.5px #ffb27a;}
§.olchov{display: flex; align-items: center; justify-content: center; gap: 26px;}
§.olchov svg{width: 128px; height: 128px;}
§.olchov circle{stroke: var(--kumush); stroke-width: 9; transition: r .25s var(--silliq);}
§.olchov output{display: block; font: 400 3.6rem/1 var(--sarlavha); font-variant-numeric: tabular-nums;}
§.olchov p span{color: var(--xira);}
§input[type=range]{width: 100%; height: 44px; margin: -10px 0; appearance: none; background: none; cursor: pointer;}
§input[type=range]::-webkit-slider-runnable-track{height: 6px; border-radius: 3px; background: oklch(0.9509 calc(0.0259*var(--cs,1)) calc(2.76 + var(--dh,0)) / .3);}
§input[type=range]::-moz-range-track{height: 6px; border-radius: 3px; background: oklch(0.9509 calc(0.0259*var(--cs,1)) calc(2.76 + var(--dh,0)) / .3);}
§input[type=range]::-webkit-slider-thumb{appearance: none; width: 40px; height: 28px; margin-top: -11px; border-radius: 14px; background: #fff; box-shadow: 0 2px 10px oklch(0.1346 calc(0.0542*var(--cs,1)) calc(3.91 + var(--dh,0)) / .5);}
§input[type=range]::-moz-range-thumb{width: 40px; height: 28px; border: 0; border-radius: 14px; background: #fff;}
§pre{font: 400 .9375rem/1.5 var(--ui); white-space: pre-wrap; overflow-wrap: anywhere; padding: 16px 18px; border-radius: 20px; background: oklch(0.1541 calc(0.0571*var(--cs,1)) calc(6.76 + var(--dh,0)) / .42); max-height: calc(34*var(--vh)); overflow-y: auto; user-select: text; -webkit-user-select: text;}
§.xabar{position: fixed; z-index: 60; left: 50%; translate: -50% 0; top: calc(var(--tepa) + 12px); padding: 14px 22px; font-weight: 600; white-space: nowrap; border: 0; margin: 0; color: #fff;}
«(min-width: 700px)|¤{--chet: max(36px, calc(5*var(--vw)));}
§.kirish{height: min(calc(100*var(--vh)), 660px); min-height: 430px;}
§.kirish h1{font-size: 3rem;}
§.kirish-rasm img{inset: 74px 0 auto; height: 100%; object-position: 80% 0; -webkit-mask: linear-gradient(transparent, #000 4%); mask: linear-gradient(transparent, #000 4%);}
§.kirish::after{inset: auto 0 0; height: 26%; background: linear-gradient(transparent, var(--anor));}
§.kirish-matn{inset: 0 auto 0 0; width: calc(var(--yon) + min(calc(47*var(--vw)), 620px)); display: flex; flex-direction: column; justify-content: center; padding: 40px 0 0 var(--yon);}
§.turkumlar{grid-template-columns: repeat(4, 1fr); gap: 16px;}
§.turkumlar b{font-size: 1.15rem;}
§.tor{grid-template-columns: repeat(3, 1fr); gap: 34px 18px;}
§.tor .katta{grid-row: span 2;}
§.tor .katta .karta{height: 100%; display: flex; flex-direction: column;}
§.tor .katta .karta-rasm{aspect-ratio: auto; flex: 1;}
§.yetkaz ul{display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px;}
§.yetkaz li{flex-direction: column; justify-content: start; gap: 6px; border-top-color: oklch(0.9357 calc(0.0336*var(--cs,1)) calc(6.37 + var(--dh,0)) / .45);}
§.yetkaz li span{text-align: left;}
§.ikki{display: grid; grid-template-columns: 1fr 1fr; gap: calc(6*var(--vw)); align-items: center;}
§.solishtir{margin-top: 0;}
§.varaq{bottom: 0; top: 0; margin-block: auto; height: fit-content; border-radius: 40px;}
§.varaq.mahsulot{max-width: 900px;}
§.varaq.mahsulot .varaq-ich{display: grid; grid-template-columns: 1fr 1fr;}
§.m-rasm{cursor: default;}
§.m-rasm::before,§.tutqich::before{display: none;}
§.m-rasm img{height: 100%; aspect-ratio: 4/5; max-height: none; -webkit-mask: none; mask: none;}
§.m-matn{margin: 0; padding: 40px 30px 30px; align-content: center;}
§.m-matn h2{padding-right: 40px;}
§.olchamlar{flex-wrap: wrap;}
§.olchamlar span{min-width: 50px; height: 44px;}
§.parvarish ul{grid-template-columns: 1fr 1fr; gap: 22px calc(6*var(--vw));}»
«(min-width: 900px)|¤{padding-bottom: 0;}
§.tepa{padding: 18px var(--yon);}
§.belgi{font-size: 1.75rem;}
§.turkumlar b{font-size: 1.5rem;}
§.tepa .dumaloq{width: auto; padding: 0 20px 0 14px; gap: 8px; font-weight: 500;}
§.tepa .dumaloq span{display: inline;}
§.tepa .dumaloq svg{width: 22px; height: 22px;}
§.panel{bottom: auto; top: 16px; width: auto; height: 52px;}
§.panel a{flex: none; flex-direction: row; padding: 0 20px; font-size: .9688rem;}
§.panel a svg{display: none;}
§.panel em{position: static; margin-left: 6px;}
§.kirish{height: min(calc(100*var(--vh)), 980px);}
§.kirish h1{font-size: clamp(3.4rem, calc(5.2*var(--vw)), 4.6rem);}
§.kirish-matn{padding-top: 60px;}
§.kirish-matn p{font-size: 1.2rem; margin: 20px 0 30px;}
§.bolim{padding-top: 96px;}
§.yozdir{margin-top: 96px;}
§.kumush{padding-bottom: 96px;}
§.yozdir{display: grid; grid-template-columns: 1fr 1fr; align-items: center;}
§.yozdir img{aspect-ratio: auto; height: 620px; -webkit-mask: linear-gradient(90deg, #000 60%, transparent); mask: linear-gradient(90deg, #000 60%, transparent);}
§.yozdir > div{margin: 0; padding: 40px var(--yon) 40px 40px;}
§.sahifa.ichki{padding-top: 120px; padding-bottom: 72px;}
§.qidiruv{max-width: 420px;}
§.chiplar{top: 84px; margin-inline: 0; padding-inline: 0;}
§.tor{grid-template-columns: repeat(4, 1fr);}
§.ustaxona{display: grid; grid-template-columns: 1.35fr 1fr; gap: 40px; align-items: center;}
§.sahna{position: relative; top: 0; height: min(calc(68*var(--vh)), 640px); margin: 0; background: radial-gradient(60% 46% at 50% 58%, oklch(0.3836 calc(0.1409*var(--cs,1)) calc(15.60 + var(--dh,0))), transparent 74%);}
§.sahna::after{display: none;}
§.savat{grid-template-columns: 1.1fr 1fr; gap: 56px; align-items: start;}
§.aloqa{grid-template-columns: 1fr 1fr; gap: 56px; align-items: center;}
§.sozlama{padding: 28px;}
§.sahifa.ichki .parvarish{margin-inline: calc(50% - calc(50*var(--vw))); margin-bottom: -72px; padding: 72px var(--yon);}
§.lenta > *{flex-basis: 290px;}
§.xabar{top: 84px;}»
«(min-width: 900px) and (max-width: 1180px)|§.tepa .dumaloq{width: 48px; padding: 0;}
§.tepa .dumaloq span{display: none;}
§.turkumlar b{font-size: 1.25rem;}»
«(min-width: 700px) and (max-height: 480px)|§.kirish{min-height: 0;}
§.kirish h1{font-size: 2.2rem;}
§.kirish-matn{justify-content: flex-start; padding-top: 72px;}
§.kirish-matn p{margin: 8px 0 14px; font-size: 1rem;}»
«(max-width: 480px)|§.tugmalar .tugma{flex: 1 1 auto; padding-inline: 14px; font-size: 1rem;}»
«(max-width: 370px)|§.kirish .tugmalar{gap: 8px;}
§.kirish .tugma{font-size: .9375rem; padding-inline: 10px;}
§.panel a{font-size: .625rem;}
§.tez{flex-wrap: wrap;}
§.tez .tugma{width: 100%;}»
«(max-height: 680px) and (max-width: 699px)|§.kirish h1{font-size: 2.1rem;}
§.kirish-matn p{margin: 10px 0 16px; font-size: 1rem;}
§.kirish-matn{padding-bottom: calc(92px + var(--past));}»
@media (prefers-reduced-motion: reduce){§*,§::before,§::after{transition-duration: .01ms !important; animation: none !important;}}`;
/** What Sayt Studio adds: an owner's name and photos, payment, texts edited in the studio. */
const OWN = `§.belgi{display:inline-flex; align-items:center; max-width:min(calc(56*var(--vw)),300px); overflow:hidden; white-space:nowrap; text-overflow:ellipsis;}
§.belgi img{height:40px; width:auto; max-width:180px; object-fit:contain; border-radius:8px;}
§.karta s,§.m-narx s{opacity:.65; font-weight:400;}
§.m-suratlar{position:absolute; z-index:3; left:0; right:0; bottom:26px; display:flex; justify-content:center; gap:2px;}
§.m-suratlar button{width:30px; height:36px; display:grid; place-items:center;}
§.m-suratlar button::before{content:""; width:9px; height:9px; border-radius:50%; background:rgb(255 255 255 / .5);}
§.m-suratlar button[aria-pressed=true]::before{background:#fff; width:12px; height:12px;}
§.tugma:disabled{opacity:.6; cursor:default;}
§.jami-qosh{font-weight:400;}
§.edit{outline:2px dashed #f6f1f2; outline-offset:6px; border-radius:6px; cursor:text;}
§.varaq{color-scheme:dark;}
§.turkumlar a:only-child{grid-column:1/-1; aspect-ratio:16/9;}`;
/** The preview: nothing floats over the window of Sayt Studio. */
const NEAR = `html:has(.az-all dialog[open]){overflow:hidden}html:has(.az-all.live){background:#4a0413}
.az-all{--vw:1cqw;--vh:8.6px;background:#4a0413;text-align:left;letter-spacing:normal;-webkit-text-size-adjust:100%}
.az-all[data-hue]{background:oklch(.2662 calc(.1067*var(--cs,1)) calc(15.9 + var(--dh,0)))}
.az-all[data-hue] :is(.kirish-rasm,.yozdir,#turkumlar,.karta-rasm,.m-rasm,#savat-royxat) img[src^="/almaz/"]{filter:hue-rotate(calc(var(--dh,0)*1deg)) saturate(calc(var(--cs,1)*.95))}
.az-all.live{--vw:calc(1vw/var(--ui,1));--vh:calc(1svh/var(--ui,1))}
.az-all:not(.live){container-type:inline-size;isolation:isolate;scroll-margin-top:112px;overflow:clip}
.az-all:not(.live) .az-in{position:relative;min-height:0;padding-bottom:0}
.az-all:not(.live) .tepa{position:absolute}
.az-all:not(.live) .panel{position:sticky;left:auto;translate:none;bottom:14px;margin:-80px auto 14px}
.az-all[data-flat] .panel{display:none}.az-all:not(.live) .sahifa{padding-bottom:104px}.az-all:not(.live) .sahifa#v-bosh{padding-bottom:0}.az-all:not(.live) .oyoq{padding-bottom:100px}
.az-all:not(.live) .xabar{position:absolute}
@container (min-width:900px){.az-all[data-flat] .panel{display:flex}.az-all:not(.live) .panel{position:absolute;top:16px;bottom:auto;left:50%;translate:-50% 0;margin:0}.az-all:not(.live) .oyoq{padding-bottom:30px}}`;
const mark = (css: string, when = "") => css.replaceAll("¤", `.az-all${when}>:where(.az-in)`).replaceAll("§", `.az-all${when} :where(.az-in) `);
const both = (css: string) => mark(css.replace(/«([^|]+)\|([^»]*)»/g, (_, width: string, inner: string) => `@media ${width}{${mark(inner, ":where(.live)")}}${/height/.test(width) ? "" : `@container ${width}{${mark(inner, ":not(:where(.live))")}}`}`));
export const ALMAZ_CSS = `${FACES}${both(SITE)}${both(OWN)}${NEAR}`;
