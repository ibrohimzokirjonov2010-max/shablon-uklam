/** Look of the "505" design: the stylesheet of the 505 Burger site. The page is measured by its container, so previews work too; the glass menu, the basket bar and the sheets lie over the window. */
export const BURGER_CSS = `
@font-face{font-family:Unbounded;src:url(/burger505/unbounded-latin-wght-normal.woff2) format('woff2');font-weight:200 900;font-display:swap}
@font-face{font-family:Unbounded;src:url(/burger505/unbounded-latin-ext-wght-normal.woff2) format('woff2');font-weight:200 900;font-display:swap;unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+1E00-1E9F}
@font-face{font-family:Unbounded;src:url(/burger505/unbounded-cyrillic-wght-normal.woff2) format('woff2');font-weight:200 900;font-display:swap;unicode-range:U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116}
@font-face{font-family:Onest;src:url(/burger505/onest-latin-wght-normal.woff2) format('woff2');font-weight:200 900;font-display:swap}
@font-face{font-family:Onest;src:url(/burger505/onest-latin-ext-wght-normal.woff2) format('woff2');font-weight:200 900;font-display:swap;unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+1E00-1E9F}
@font-face{font-family:Onest;src:url(/burger505/onest-cyrillic-wght-normal.woff2) format('woff2');font-weight:200 900;font-display:swap;unicode-range:U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116}
.b5-all{--ketchup-deep:color-mix(in srgb,var(--ketchup) 80%,#000);--ketchup-soft:color-mix(in srgb,var(--ketchup) 10%,#fff);--ink:color-mix(in srgb,var(--ketchup) 16%,#080101);--ink-2:color-mix(in srgb,var(--ketchup) 14%,#574341);--smoke:#f4f2f2;--line:#ece6e5;--white:#fff;--cheddar:#ffb81c;--r-sm:12px;--r-md:18px;--r-lg:26px;--pill:999px;--ease-out:cubic-bezier(.2,.9,.3,1);--ease-spring:cubic-bezier(.3,1.6,.5,1);--font-d:Unbounded,system-ui,sans-serif;--font-b:Onest,system-ui,sans-serif;font:400 16px/1.45 var(--font-b);color:var(--ink);letter-spacing:normal;text-align:left;background:var(--white);-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent}
.b5-all *,.b5-all ::before,.b5-all ::after{box-sizing:border-box}
.b5-all a{text-decoration:none}
.b5-all .b5{container-type:inline-size;position:relative;background:var(--white)}
.b5-all .b5-in{min-height:calc(100vh/var(--ui,1));display:flex;flex-direction:column}.b5-all .b5-in>main,.b5-all .b5-in>.home{flex:1}
.b5-all .b5:not(.live) .b5-in{min-height:0}
.b5-all button, .b5-all input, .b5-all textarea { font: inherit; color: inherit; }
.b5-all button { cursor: pointer; border: 0; background: none; padding: 0; }
.b5-all h1, .b5-all h2, .b5-all h3 { font-family: var(--font-d); font-weight: 800; margin: 0; line-height: 1.05; letter-spacing: -0.01em; }
.b5-all svg { flex: none; }
.b5-all :focus-visible { outline: 3px solid var(--cheddar); outline-offset: 2px; border-radius: 8px; }
.b5-all .btn {display: inline-flex; align-items: center; justify-content: center; gap: 8px;height: 54px; padding: 0 26px; border-radius: var(--pill);background: var(--ketchup); color: var(--white);font-weight: 700; font-size: 16px; text-decoration: none; white-space: nowrap;box-shadow: inset 0 -4px 0 rgba(0, 0, 0, 0.16);transition: transform 0.15s var(--ease-out), background 0.2s, opacity 0.2s;}
.b5-all .btn:hover { background: var(--ketchup-deep); }
.b5-all .btn:active { transform: scale(0.97); }
.b5-all .btn--ghost { background: var(--white); color: var(--ketchup); box-shadow: inset 0 0 0 2px var(--ketchup); }
.b5-all .btn--ghost:hover { background: var(--ketchup-soft); }
.b5-all .btn--block { width: 100%; }
.b5-all .topbar { position: sticky; top: 0; z-index: 30; background: var(--ketchup); }
.b5-all .topbar__inner { max-width: 1160px; margin: 0 auto; display: flex; align-items: center; gap: 12px; padding: 8px 16px; }
.b5-all .topbar__logo { height: 50px; width: auto; display: block; transition: transform 0.25s var(--ease-spring); }
.b5-all .topbar a:hover .topbar__logo { transform: rotate(-3deg) scale(1.04); }
.b5-all .topbar__zone {margin-left: auto; display: flex; align-items: center; gap: 6px;color: var(--white); font-weight: 600; font-size: 14px;}
.b5-all .cartbtn {position: relative; width: 46px; height: 46px; border-radius: 50%;background: var(--white); color: var(--ketchup);display: grid; place-items: center;transition: transform 0.15s var(--ease-out);}
.b5-all .cartbtn:active { transform: scale(0.92); }
.b5-all .cartbtn__badge {position: absolute; top: -4px; right: -4px;min-width: 22px; height: 22px; padding: 0 6px; border-radius: var(--pill);background: var(--cheddar); color: var(--ink);font-family: var(--font-d); font-size: 11px; font-weight: 800;display: grid; place-items: center; box-shadow: 0 0 0 2px var(--ketchup);animation: b5-pop 0.35s var(--ease-spring);}
@keyframes b5-pop { from { transform: scale(0.3); }
 }
.b5-all .hero { position: relative; max-width: 1160px; margin: 16px auto 0; width: calc(100% - 32px); }
.b5-all .hero__track { border-radius: var(--r-lg); }
.b5-all .hero__track { display: flex; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; }
.b5-all .hero__track::-webkit-scrollbar { display: none; }
.b5-all .slide { flex: 0 0 100%; scroll-snap-align: start; position: relative; display: block; aspect-ratio: 2 / 1; background: var(--ketchup); }
.b5-all .slide img { object-fit: cover; }
.b5-all .hero__dots { justify-content: center; margin-top: 10px; display: flex; gap: 6px; z-index: 2; }
.b5-all .hero__dots button { width: 22px; height: 6px; border-radius: var(--pill); background: var(--line); overflow: hidden; position: relative; }
.b5-all .hero__dots button.on { width: 44px; }
.b5-all .hero__dots button span { position: absolute; inset: 0; background: var(--ketchup); transform: scaleX(0); transform-origin: left; }
.b5-all .hero__dots button.on span { animation: b5-progress 5.5s linear forwards; }
@keyframes b5-progress { to { transform: scaleX(1); }
 }
.b5-all .tabs { position: sticky; top: 66px; z-index: 20; background: rgba(255, 255, 255, 0.92); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); padding: 12px 0; }
.b5-all .tabs__inner { max-width: 1160px; margin: 0 auto; padding: 0 16px; display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none; }
.b5-all .tabs__inner::-webkit-scrollbar { display: none; }
.b5-all .tab {flex: none; display: inline-flex; align-items: center; gap: 8px;height: 44px; padding: 0 18px; border-radius: var(--pill);background: var(--smoke); font-weight: 600; font-size: 15px; white-space: nowrap;transition: background 0.2s, color 0.2s, transform 0.15s var(--ease-out);}
.b5-all .tab:active { transform: scale(0.96); }
.b5-all .tab--active { background: var(--ink); color: var(--white); }
.b5-all .menu { max-width: 1160px; margin: 0 auto; padding: 0 16px 24px; }
.b5-all .menu__section { padding-top: 22px; scroll-margin-top: 130px; }
.b5-all .menu__title { font-size: clamp(24px, 3cqw, 32px); margin: 0 0 16px; display: flex; align-items: baseline; gap: 10px; }
.b5-all .menu__count { font-family: var(--font-b); font-size: 15px; font-weight: 600; color: var(--ink-2); }
.b5-all .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 28px 18px; }
.b5-all .card { display: flex; flex-direction: column; gap: 12px; }
.b5-all .card__img {position: relative; display: block; aspect-ratio: 5 / 4; border-radius: var(--r-md); overflow: hidden; background: var(--ink);}
.b5-all .card__img img { object-fit: cover; transition: transform 0.5s var(--ease-out); }
.b5-all .card__img:hover img { transform: scale(1.05); }
.b5-all .card__body { display: flex; flex-direction: column; gap: 6px; flex: 1; padding: 0 2px; }
.b5-all .card__name { font-size: 18px; font-weight: 800; }
.b5-all .card__name a { text-decoration: none; }
.b5-all .card__name a:hover { color: var(--ketchup); }
.b5-all .card__desc { margin: 0; font-size: 14px; color: var(--ink-2); flex: 1; }
.b5-all .sizes { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 4px; }
.b5-all .size {min-width: 44px; height: 30px; padding: 0 10px; border-radius: var(--pill);background: var(--smoke); font-weight: 700; font-size: 13px; color: var(--ink-2);transition: background 0.15s, color 0.15s;}
.b5-all .size--on { background: var(--ink); color: var(--white); }
.b5-all .card__foot { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: 6px; }
.b5-all .price { font-family: var(--font-d); font-weight: 800; font-size: 17px; white-space: nowrap; }
.b5-all .add {width: 44px; height: 44px; border-radius: 50%; background: var(--ketchup); color: var(--white);display: grid; place-items: center; transition: transform 0.15s var(--ease-out), background 0.2s;}
.b5-all .add:hover { background: var(--ketchup-deep); transform: rotate(90deg); }
.b5-all .add:active { transform: scale(0.88); }
.b5-all .stepper {display: inline-flex; align-items: center; background: var(--ketchup); color: var(--white);border-radius: var(--pill); height: 44px; animation: b5-grow 0.3s var(--ease-spring);}
@keyframes b5-grow { from { transform: scale(0.7); opacity: 0.4; }
 }
.b5-all .stepper button { width: 40px; height: 100%; display: grid; place-items: center; color: var(--white); border-radius: var(--pill); }
.b5-all .stepper button:active { background: rgba(0, 0, 0, 0.14); }
.b5-all .stepper__n { min-width: 22px; text-align: center; font-family: var(--font-d); font-weight: 800; font-size: 15px; animation: b5-tick 0.25s var(--ease-out); }
@keyframes b5-tick { from { transform: translateY(-8px); opacity: 0; }
 }
.b5-all .stepper--big { height: 54px; }
.b5-all .stepper--big button { width: 50px; }
.b5-all .fly-ghost {position: fixed; z-index: 100; pointer-events: none; border-radius: 50%;background: var(--ink) center / cover no-repeat; box-shadow: 0 10px 24px rgba(42, 9, 7, 0.35);border: 3px solid var(--white);}
.b5-all .foot { max-width: 1160px; margin: 0 auto; padding: 40px 16px 130px; display: flex; flex-wrap: wrap; align-items: center; gap: 20px 40px; border-top: 1px solid var(--line); }
.b5-all .foot__logo { height: 72px; width: auto; }
.b5-all .foot__list { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; color: var(--ink-2); font-weight: 500; font-size: 15px; }
.b5-all .foot__list li { display: flex; align-items: center; gap: 10px; }
.b5-all .foot__list svg { color: var(--ketchup); }
.b5-all .foot__list a { color: var(--ketchup); font-weight: 700; text-decoration: none; }
.b5-all .cartbar {position: fixed; z-index: 40; left: 50%; transform: translateX(-50%);bottom: max(16px, env(safe-area-inset-bottom));width: min(560px, calc(100% - 24px)); height: 62px; padding: 0 22px 0 8px;display: flex; align-items: center; gap: 12px;background: var(--ketchup); color: var(--white); border-radius: var(--pill);font-weight: 700; font-size: 16px;box-shadow: inset 0 -4px 0 rgba(0, 0, 0, 0.16), 0 14px 32px color-mix(in srgb,var(--ketchup) 45%,transparent);transition: transform 0.15s var(--ease-out), background 0.2s;animation: b5-rise 0.4s var(--ease-spring);}
.b5-all .cartbar b { margin-left: auto; font-family: var(--font-d); font-weight: 800; }
.b5-all .cartbar__count {min-width: 46px; height: 46px; border-radius: 50%; background: var(--white); color: var(--ketchup);display: grid; place-items: center; font-family: var(--font-d); font-weight: 800; font-size: 16px;animation: b5-pop 0.35s var(--ease-spring);}
.b5-all .cartbar:hover { background: var(--ketchup-deep); }
.b5-all .cartbar:active { transform: translateX(-50%) scale(0.98); }
@keyframes b5-rise { from { transform: translate(-50%, 40px); opacity: 0; }
 }
.b5-all .sheet {width: min(560px, 100%); max-height: 94dvh; background: var(--white);border-radius: var(--r-lg) var(--r-lg) 0 0; display: flex; flex-direction: column;animation: b5-up 0.38s var(--ease-out);padding-bottom: env(safe-area-inset-bottom);}
@media (min-width: 720px) {.b5-all .sheet { border-radius: var(--r-lg); max-height: 90dvh; }
 }
@keyframes b5-up { from { transform: translateY(70px); opacity: 0.3; }
 }
.b5-all .sheet__head { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 18px 18px 10px; }
.b5-all .sheet__head h2 { font-size: 22px; }
.b5-all .x { width: 40px; height: 40px; border-radius: 50%; background: var(--smoke); display: grid; place-items: center; transition: background 0.15s; }
.b5-all .x:hover { background: var(--line); }
.b5-all .sheet__foot { padding: 12px 18px 18px; border-top: 1px solid var(--line); display: grid; gap: 10px; background: var(--white); }
.b5-all .empty { text-align: center; padding: 28px 18px 40px; color: var(--ink-2); font-weight: 500; display: grid; justify-items: center; gap: 8px; }
.b5-all .empty__icon { width: 76px; height: 76px; border-radius: 50%; background: var(--ketchup-soft); color: var(--ketchup); display: grid; place-items: center; }
.b5-all .pd { max-width: 1160px; margin: 0 auto; padding: 16px 16px 24px; }
.b5-all .crumbs { font-size: 14px; font-weight: 600; color: var(--ink-2); margin-bottom: 16px; display: flex; gap: 8px; }
.b5-all .crumbs a { text-decoration: none; }
.b5-all .crumbs a:hover { color: var(--ketchup); }
.b5-all .pd__grid { display: grid; grid-template-columns: 1.1fr 1fr; gap: 36px; align-items: start; }
.b5-all .pd__img { position: relative; aspect-ratio: 4 / 3; border-radius: var(--r-lg); overflow: hidden; background: var(--ink); }
.b5-all .pd__img img { object-fit: cover; animation: b5-zoomin 0.8s var(--ease-out); }
@keyframes b5-zoomin { from { transform: scale(1.08); }
 }
.b5-all .pd__info { display: grid; gap: 16px; }
.b5-all .pd__cat { margin: 0; font-weight: 700; color: var(--ketchup); display: flex; align-items: center; gap: 8px; }
.b5-all .pd__title { font-size: clamp(32px, 4.4cqw, 52px); }
.b5-all .pd__desc { margin: 0; font-size: 18px; color: var(--ink-2); max-width: 46ch; }
.b5-all .pd__sizes { border: 0; padding: 0; margin: 0; display: flex; gap: 10px; flex-wrap: wrap; }
.b5-all .pd__sizes legend { font-weight: 700; margin-bottom: 10px; padding: 0; }
.b5-all .pd__size {min-width: 104px; padding: 12px 16px; border-radius: var(--r-md); background: var(--smoke);display: grid; gap: 2px; text-align: left; box-shadow: inset 0 0 0 2px transparent;transition: box-shadow 0.15s, background 0.15s;}
.b5-all .pd__size b { font-family: var(--font-d); font-weight: 800; font-size: 18px; }
.b5-all .pd__size span { font-size: 13px; font-weight: 600; color: var(--ink-2); }
.b5-all .pd__size.on { background: var(--white); box-shadow: inset 0 0 0 2px var(--ink); }
.b5-all .pd__buy { display: flex; align-items: center; justify-content: space-between; gap: 14px; flex-wrap: wrap; padding: 16px 0; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
.b5-all .pd__price { font-family: var(--font-d); font-size: 30px; font-weight: 800; animation: b5-tick 0.25s var(--ease-out); }
.b5-all .pd__incart { display: flex; gap: 10px; align-items: center; }
.b5-all .pd__perks { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; color: var(--ink-2); font-weight: 500; }
.b5-all .pd__perks li { display: flex; align-items: center; gap: 10px; }
.b5-all .pd__perks svg { color: var(--ketchup); }
@container (max-width: 820px) {.b5-all .pd__grid { grid-template-columns: 1fr; gap: 20px; }
.b5-all .pd__buy .btn { flex: 1; }
.b5-all .pd__price { font-size: 24px; }
 }
@container (max-width: 640px) {.b5-all .topbar__inner { padding: 6px 12px; }
.b5-all .topbar__logo { height: 44px; }
.b5-all .topbar__zone { font-size: 13px; }
.b5-all .tabs { top: 56px; padding: 10px 0; }
.b5-all .hero { width: calc(100% - 24px); margin-top: 12px; }
.b5-all .hero__track { border-radius: 18px; }
.b5-all .menu, .b5-all .pd { padding-left: 12px; padding-right: 12px; }
.b5-all .grid { grid-template-columns: repeat(2, 1fr); gap: 22px 12px; }
.b5-all .card { gap: 10px; }
.b5-all .card__name { font-size: 15px; }
.b5-all .card__desc { font-size: 12.5px; }
.b5-all .price { font-size: 14px; }
.b5-all .add { width: 38px; height: 38px; }
.b5-all .card__foot { flex-wrap: wrap; row-gap: 8px; }
.b5-all .card .stepper { height: 38px; flex: 1 1 100%; justify-content: space-between; }
.b5-all .card .stepper button { width: 44px; }
.b5-all .size { min-width: 38px; height: 28px; font-size: 12px; padding: 0 8px; }
 }
@container (max-width: 360px) {.b5-all .topbar__zone { display: none; }
.b5-all .cartbtn--help { margin-left: auto; }
 }
.b5-all .cartbtn--help { margin-left: 0; background: rgba(255, 255, 255, 0.16); color: var(--white); }
.b5-all .cartbtn--help:hover { background: rgba(255, 255, 255, 0.26); }
.b5-all .contact__body { padding: 0 18px 22px; display: grid; gap: 10px; }
.b5-all .contact__row {display: flex; align-items: center; gap: 14px; width: 100%; text-align: left; text-decoration: none;padding: 12px 14px; border-radius: var(--r-md); background: var(--smoke);transition: background 0.15s, transform 0.15s var(--ease-out);}
.b5-all .contact__row:hover { background: var(--line); }
.b5-all .contact__row:active { transform: scale(0.98); }
.b5-all .contact__row span:last-child { display: grid; gap: 1px; }
.b5-all .contact__row b { font-weight: 700; font-size: 16px; }
.b5-all .contact__row small { font-size: 14px; color: var(--ink-2); font-weight: 500; }
.b5-all .contact__icon { width: 46px; height: 46px; border-radius: 50%; display: grid; place-items: center; background: var(--white); color: var(--ketchup); flex: none; }
.b5-all .contact__row--main { background: var(--ketchup); color: var(--white); }
.b5-all .contact__row--main:hover { background: var(--ketchup-deep); }
.b5-all .contact__row--main small { color: rgba(255, 255, 255, 0.85); }
.b5-all .contact__hours { margin: 4px 0 0; display: flex; align-items: center; gap: 8px; color: var(--ink-2); font-weight: 500; font-size: 14px; }
@container (max-width: 640px) {.b5-all .hero__dots button { width: 14px; height: 5px; }
.b5-all .hero__dots button.on { width: 28px; }
 }
.b5-all .card__promo {position: absolute; top: 8px; left: 8px; z-index: 1; display: inline-flex; align-items: center; gap: 4px;padding: 4px 9px 4px 7px; border-radius: var(--pill);background: var(--ketchup); color: var(--white);font-family: var(--font-d); font-weight: 800; font-size: 12px; line-height: 1; letter-spacing: 0.02em;box-shadow: 0 3px 10px rgb(0 0 0 / 0.35);}
.b5-all .card__promo svg { flex: none; }
.b5-all .slide img, .b5-all .card__img img, .b5-all .pd__img img { position: absolute; inset: 0; width: 100%; height: 100%; }
.b5-all .sheet__head h2 { margin: 0; }
.b5-all .topbar a, .b5-all .foot a { min-height: 24px; }
.b5-all .dock { display: none; }
@media (max-width: 820px) {.b5-all .cartbar { bottom: calc(max(14px, env(safe-area-inset-bottom) - 6px) + 74px); height: 56px; }
.b5-all .cartbar__count { min-width: 40px; height: 40px; }
.b5-all .dock {display: block; position: fixed; z-index: 41; left: 0; right: 0; margin: auto;bottom: max(14px, calc(env(safe-area-inset-bottom) - 6px)); width: min(400px, calc(100% - 28px));transform-origin: 50% 100%; transition: transform 0.45s var(--ease-out);}
.b5-all .dock--mini { transform: scale(0.88) translateY(4px); }
 }
@container (max-width: 820px) {.b5-all .topbar .cartbtn { display: none; }
.b5-all .foot { padding-bottom: 190px; }
 }
.b5-all .glass {position: relative; display: grid; grid-template-columns: repeat(4, 1fr); height: 66px; padding: 4px;border-radius: var(--pill); touch-action: none; user-select: none; -webkit-user-select: none;background: linear-gradient(180deg, rgba(255,255,255,0.5), rgba(255,255,255,0.26));-webkit-backdrop-filter: blur(12px) saturate(190%) brightness(1.08);backdrop-filter: blur(12px) saturate(190%) brightness(1.08);box-shadow:inset 0 0 0 0.5px rgba(255,255,255,0.85), inset 1.5px 1.5px 1px -1px #fff, inset -1.5px -1.5px 1px -1px rgba(255,255,255,0.9),inset 0 -10px 18px -12px rgba(255,255,255,0.8), 0 0 0 0.5px rgba(42,9,7,0.1), 0 12px 34px rgba(42,9,7,0.24), 0 1px 4px rgba(42,9,7,0.14);}
.b5-all .glass button {position: relative; z-index: 1; display: grid; justify-items: center; align-content: center; gap: 2px;border-radius: var(--pill); font-size: 12px; font-weight: 700; line-height: 1.2; color: var(--ink); transition: color 0.2s;text-shadow: 0 0 8px rgba(255,255,255,0.8);}
.b5-all .glass button.on { color: var(--ketchup); }
.b5-all .glass__lens {position: absolute; top: 4px; bottom: 4px; left: 4px; width: calc((100% - 8px) / 4);transition: transform 0.5s cubic-bezier(0.25, 1.35, 0.45, 1);}
.b5-all .glass__lens::before {content: ""; position: absolute; inset: 0; border-radius: var(--pill); background: rgba(42,9,7,0.08);box-shadow: inset 1px 1px 1px rgba(255,255,255,0.95), inset -1px -1px 1px rgba(255,255,255,0.7);transition: transform 0.3s var(--ease-spring), background 0.3s, box-shadow 0.3s;}
.b5-all .glass--drag .glass__lens { transition: none; }
.b5-all .glass--drag .glass__lens::before {transform: scale(1.14, 1.2); background: rgba(255,255,255,0.45);box-shadow: inset 1.5px 1.5px 2px #fff, inset -1.5px -1.5px 2px rgba(255,255,255,0.7), inset 0 0 12px rgba(255,184,28,0.3), 0 6px 16px rgba(42,9,7,0.25);}
.b5-all .glass__badge {position: absolute; top: 3px; left: calc(50% + 6px); min-width: 20px; height: 20px; padding: 0 5px; border-radius: var(--pill);background: var(--ketchup); color: #fff; font-size: 12px; font-weight: 700; line-height: 20px; text-align: center; text-shadow: none;animation: b5-pop 0.35s var(--ease-spring);}
.b5-all .slide img,.b5-all .card__img>img,.b5-all .pd__img>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;max-width:none}
.b5-all .topbar{padding-top:env(safe-area-inset-top)}
.b5-all .b5:not(.live) .topbar,.b5-all .b5:not(.live) .tabs{position:relative;top:0}
.b5-all .topbar,.b5-all .btn:not(.btn--ghost),.b5-all .add,.b5-all .stepper,.b5-all .stepper button,.b5-all .cartbar,.b5-all .topbar__zone,.b5-all .contact__row--main,.b5-all .card__promo,.b5-all .glass__badge{color:var(--on)}
.b5-all .contact__row--main small{color:inherit;opacity:.85}
.b5-all .cartbtn--help{color:var(--on);background:color-mix(in srgb,var(--on) 16%,transparent)}
.b5-all .glass button.on{color:var(--ketchup-text)}
.b5-all .pd__cat,.b5-all .foot__list a,.b5-all .card__name a:hover{color:var(--ketchup-text)}
.b5-all .home-link{display:flex;align-items:center;gap:10px;min-width:0}
.b5-all .home-link img.own{height:46px;width:auto;max-width:120px;border-radius:12px;object-fit:contain}
.b5-all .mark{font:800 clamp(17px,2.4cqw,23px)/1.05 var(--font-d);letter-spacing:-.02em;color:#fff;-webkit-text-stroke:7px var(--ink);paint-order:stroke fill;padding:4px;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow-wrap:anywhere}
.b5-all .foot .home-link img.own{height:64px;max-width:170px}
.b5-all .topbar__zone{white-space:nowrap}
.b5-all .card__name button{font:inherit;text-align:left;letter-spacing:inherit}.b5-all .card__name button:hover{color:var(--ketchup-text)}
.b5-all .card__img,.b5-all .slide{width:100%;text-align:left}
.b5-all .noimg{position:absolute;inset:0;display:grid;place-items:center;color:var(--cheddar);background:var(--ink)}
.b5-all .price s{display:block;font:500 13px/1.3 var(--font-b);color:var(--ink-2)}
.b5-all .crumbs button:hover{color:var(--ketchup-text)}
.b5-all .extras{border:0;padding:0;margin:0;display:grid;gap:8px}.b5-all .extras legend{font-weight:700;margin-bottom:10px;padding:0}
.b5-all .extras label{display:flex;align-items:center;gap:12px;min-height:50px;padding:0 16px;border-radius:var(--r-sm);background:var(--smoke);font-weight:600;cursor:pointer}.b5-all .extras input{width:20px;height:20px;accent-color:var(--ketchup)}.b5-all .extras b{margin-left:auto}
.b5-all .menu__none{padding:70px 0}
.b5-all dialog.sheet{border:0;padding:0;color:inherit;margin:auto;overflow:hidden auto;max-width:none}
.b5-all dialog.sheet::backdrop{background:rgba(42,9,7,.5)}
.b5-all .hist{padding:0 18px 18px;display:grid;gap:12px;overflow-y:auto}
.b5-all .hist article{background:var(--smoke);border-radius:var(--r-md);padding:14px 16px;display:grid;gap:6px;font-size:14.5px}
.b5-all .hist article>div{display:flex;justify-content:space-between;gap:12px}.b5-all .hist b{font-weight:700}.b5-all .hist small{color:var(--ink-2);font-size:13.5px}
.b5-all .hist .sum{border-top:1px dashed #dcd2d0;padding-top:8px;font-weight:700}
.b5-all .hist .btn{height:46px;margin-top:4px;font-size:15px}
.b5-all .contact__row span:last-child{min-width:0;overflow-wrap:anywhere}
.b5-all .slide{container-type:inline-size}
.b5-all .bn{position:absolute;inset:0;overflow:hidden;background:var(--bg);color:var(--fg);font-family:var(--font-b)}
.b5-all .bn::before{content:attr(data-mark);position:absolute;right:-3cqw;bottom:-11cqw;font:800 30cqw/1 var(--font-d);letter-spacing:-.05em;color:var(--ghost);white-space:nowrap}
.b5-all .bn.ink{--bg:var(--ink);--fg:#fff;--edge:var(--ketchup);--ghost:color-mix(in srgb,var(--ketchup) 20%,var(--ink));--hot:var(--cheddar)}
.b5-all .bn.red{--bg:var(--ketchup);--fg:var(--on);--edge:var(--ink);--ghost:color-mix(in srgb,var(--on) 9%,var(--ketchup));--hot:var(--on)}
.b5-all .bn.yel{--bg:var(--cheddar);--fg:var(--ink);--edge:var(--ink);--ghost:color-mix(in srgb,#fff 22%,var(--cheddar));--hot:var(--ink)}
.b5-all .bn__t{position:absolute;left:5cqw;top:50%;transform:translateY(-50%);width:44cqw;display:grid;justify-items:start;gap:2.2cqw;z-index:1}
.b5-all .bn__t b{font:800 var(--size,6.6cqw)/1.02 var(--font-d);letter-spacing:-.02em;color:#fff;-webkit-text-stroke:2.2cqw var(--edge);paint-order:stroke fill;overflow-wrap:break-word;max-width:100%;padding:.6cqw}
.b5-all .bn__t p{margin:0;max-width:38cqw;font-size:2.45cqw;line-height:1.35;font-weight:500;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}.b5-all .bn__t em{font-style:normal;font-weight:700;color:var(--hot);font-size:2.6cqw;max-width:33cqw}
.b5-all .bn__t span{background:#fff;color:var(--ink-text,#2a0907);font-weight:700;font-size:2.2cqw;padding:1.35cqw 2.7cqw;border-radius:99px;box-shadow:0 .5cqw 0 rgb(0 0 0/.25)}
.b5-all .bn__p{position:absolute;right:4cqw;top:50%;width:41cqw;aspect-ratio:1.42;transform:translateY(-50%) rotate(-3.5deg);border:1cqw solid #fff;border-radius:3cqw;overflow:hidden;background:var(--ink);box-shadow:0 1.4cqw 3cqw rgb(0 0 0/.35)}
.b5-all .bn.yel .bn__p{transform:translateY(-50%) rotate(4deg)}
.b5-all .bn__p img{position:static!important;width:100%;height:100%;object-fit:cover}
.b5-all .bn__b{position:absolute;right:36.5cqw;bottom:4cqw;width:16.5cqw;height:16.5cqw;display:grid;place-items:center;text-align:center;font:800 2.35cqw/1.15 var(--font-d);transform:rotate(-7deg);color:var(--bfg);z-index:2}
.b5-all .bn__b svg{position:absolute;inset:0;width:100%;height:100%}.b5-all .bn__b i{position:relative;font-style:normal;padding:0 2.4cqw}
@container (max-width:640px){.b5-all .bn__t p{font-size:3.1cqw;-webkit-line-clamp:2}.b5-all .bn__t em{font-size:3.1cqw}.b5-all .bn__t span{font-size:2.9cqw}.b5-all .bn__b{font-size:2.6cqw;width:18cqw;height:18cqw}.b5-all .topbar__zone{font-size:12.5px}.b5-all .foot{padding-bottom:40px}}
@container (min-width:641px){.b5-all .foot{padding-bottom:40px}}
@container (max-width:820px){.b5-all .topbar .cartbtn{display:none}.b5-all .topbar .cartbtn.keep{display:grid}}
@media (max-width:820px){.b5-all .live .foot{padding-bottom:190px}body:has(.b5-all .live) .ss-toasts{bottom:auto;top:calc(8px + env(safe-area-inset-top,0px))}}
@media (min-width:821px){.b5-all .live .foot{padding-bottom:130px}body:has(.b5-all .live) .ss-toasts{bottom:auto;top:84px}}
@media (max-width:719px){.b5-all dialog.sheet{margin:auto auto 0;max-height:94dvh}}
@media (min-width:720px){.b5-all dialog.sheet{border-radius:var(--r-lg);max-height:90dvh}}
@container (max-width:370px){.b5-all .card .price{font-size:12.5px}.b5-all .card .add{width:36px;height:36px}.b5-all .card__foot{gap:4px}}
@media (max-width:359px){.b5-all .cartbar{font-size:14px;white-space:nowrap;gap:8px;padding-right:16px}.b5-all .glass button{font-size:11px}}
@media (prefers-reduced-motion:reduce){.b5-all *,.b5-all ::before,.b5-all ::after{animation:none!important;transition:none!important}}
`;
