/** Look of the "Pablo" design. The page is measured by its container, so previews work too; the dialog and the phone menu lie over the window itself. */
const FONT = "font-family:Geologica,system-ui,sans-serif;letter-spacing:normal;text-align:left;color:var(--ink)";
export const PABLO_CSS = `
@font-face{font-family:Geologica;src:url(/pablo/geologica-latin-wght-normal.woff2) format("woff2");font-weight:100 900;font-display:swap}
@font-face{font-family:Geologica;src:url(/pablo/geologica-latin-ext-wght-normal.woff2) format("woff2");font-weight:100 900;font-display:swap;unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+1E00-1E9F}
@font-face{font-family:Geologica;src:url(/pablo/geologica-cyrillic-wght-normal.woff2) format("woff2");font-weight:100 900;font-display:swap;unicode-range:U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116}
.pb-all{--ink:#000;--muted:#595959;--line:color-mix(in srgb,var(--brand) 22%,#fff);--soft:color-mix(in srgb,var(--brand) 13%,#fff);--soft2:color-mix(in srgb,var(--brand) 25%,#fff);--deep:color-mix(in srgb,var(--brand) 86%,#a03000);--accent:color-mix(in srgb,var(--brand) 58%,#5a1200)}
.pb{container-type:inline-size;position:relative;width:100%;${FONT};font-size:16px;line-height:1.4}
.pb.live{min-height:calc(100vh / var(--ui,1))}
.pb *,.pb-dlg *,.pb-dock *{box-sizing:border-box}
.pb :is(h1,h2,h3,p,ul,li),.pb-dlg :is(h2,p){margin:0;padding:0;list-style:none}
.pb :is(h1,h2),.pb-dlg h2{line-height:1.2;letter-spacing:-.01em;text-wrap:balance;overflow-wrap:anywhere;font-weight:600}
.pb :is(button,input,textarea),.pb-dlg :is(button,input,textarea){font:inherit;color:inherit}
.pb button,.pb-dlg button{border:0;background:none;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent}
.pb a,.pb-dlg a{color:inherit;text-decoration:none}
.pb img,.pb-dlg img{display:block;max-width:100%}
:is(.pb,.pb-dlg,.pb-dock) :focus-visible{outline:2px solid var(--accent);outline-offset:2px}
:is(.pb,.pb-dlg) .ic{width:22px;height:22px;flex:none;stroke-width:1.8}
.pb .in{--bg:var(--soft);--head:96px;background:var(--bg);min-height:inherit;display:flex;flex-direction:column}
.pb main{flex:1}
.pb .wrap{max-width:1440px;margin:auto;padding-inline:40px;width:100%}
.pb .top{position:sticky;top:0;z-index:20;background:#fff}
.pb .top .wrap{height:var(--head);display:flex;align-items:center;gap:16px}
.pb .logo{display:flex;align-items:center;gap:10px;font-size:24px;font-weight:600;min-width:0}
.pb .logo img,.pb .logo i{width:48px;height:48px;border-radius:12px;object-fit:cover;flex:none}
.pb .logo i{display:grid;place-items:center;background:var(--brand);color:var(--on);font-style:normal}
.pb .logo b{font-weight:600;max-width:240px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
:is(.pb,.pb-dlg) .seg{display:flex;background:var(--soft);border-radius:16px;padding:4px}
:is(.pb,.pb-dlg) .seg button{flex:1;height:40px;padding:0 18px;border-radius:12px;color:var(--muted);white-space:nowrap;transition:background .2s;text-align:center}
:is(.pb,.pb-dlg) .seg [aria-pressed=true]{background:var(--brand);color:var(--on)}
.pb .pill{height:48px;padding:0 18px;border-radius:16px;background:var(--soft);display:inline-flex;align-items:center;justify-content:center;gap:10px;white-space:nowrap;transition:background .2s}
.pb .pill:hover{background:var(--soft2)}
.pb .pill.main{background:var(--brand);color:var(--on);font-weight:500;font-variant-numeric:tabular-nums}.pb .pill.main:hover{background:var(--deep)}
.pb .pill.sq{width:48px;padding:0;flex:none}
.pb .addr{max-width:300px;min-width:0;font-weight:500}.pb .addr span{overflow:hidden;text-overflow:ellipsis}
.pb .sp{flex:1}
.pb .where{display:none}
.pb .search{flex:1;height:48px;min-width:0;padding:0 18px;border:0;border-radius:16px;background:var(--soft);font-size:16px;outline:0}
.pb .search:focus{outline:2px solid var(--brand)}
.pb .cats{position:sticky;top:var(--head);z-index:15;background:var(--bg);padding:20px 0 12px;margin-top:20px}
.pb .cats .wrap{display:flex;gap:12px;overflow-x:auto;scrollbar-width:none;padding-block:4px}
.pb .cats .wrap::-webkit-scrollbar{display:none}
.pb .cat{flex:none;height:56px;padding:0 18px 0 14px;border-radius:16px;background:#fff;display:flex;align-items:center;gap:10px;font-weight:500;transition:background .2s}
.pb .cat img{width:36px;height:36px;object-fit:contain;mix-blend-mode:multiply}.pb .cat img.own{object-fit:cover;border-radius:9px;mix-blend-mode:normal}
.pb .cat:hover{background:var(--soft2)}
.pb .cat[aria-current=true],.pb .cat[aria-pressed=true]{background:var(--brand);color:var(--on)}
.pb .dark .cat:is([aria-current=true],[aria-pressed=true]) img{mix-blend-mode:normal;border-radius:9px;background:#fff}
.pb section.c{scroll-margin-top:calc(var(--head) + 100px);padding-top:36px}
.pb section.c h2{font-size:36px;margin-bottom:18px}
.pb .grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:36px 24px}
.pb .card{position:relative;display:flex;flex-direction:column}
:is(.pb,.pb-dlg) .pic{position:relative;aspect-ratio:1;border-radius:32px;background:#fff;overflow:hidden}
:is(.pb,.pb-dlg) .pic>img{width:100%;height:100%;object-fit:contain;transition:scale .45s cubic-bezier(.2,.8,.3,1)}
:is(.pb,.pb-dlg) .pic>img.own{object-fit:cover}
:is(.pb,.pb-dlg) .pic.no{display:grid;place-items:center;color:color-mix(in srgb,var(--brand) 60%,#fff)}
:is(.pb,.pb-dlg) .pic.no>img{width:42%;height:auto;aspect-ratio:1;object-fit:cover;border-radius:22%}
:is(.pb,.pb-dlg) .pic.no>.ic{width:34%;height:34%;stroke-width:1.1}
@media (hover:hover){.pb .card:hover .pic>img{scale:1.05}}
.pb .shot{position:relative;margin-bottom:12px}
.pb .open{display:block;width:100%;text-align:left}
.pb .open::after{content:"";position:absolute;inset:0;z-index:1}
.pb .price{display:block;font-size:20px;font-weight:600;font-variant-numeric:tabular-nums}
.pb .price s,.pb-dlg s{font-size:.75em;font-weight:400;color:var(--muted);margin-left:8px;white-space:nowrap}
.pb .name{display:block;font-size:16px;margin-top:2px;overflow-wrap:anywhere}
:is(.pb,.pb-dlg) .g{display:block;font-size:14px;color:var(--muted);margin-top:3px}
.pb .fav,.pb .add{position:absolute;z-index:2;background:#fff;box-shadow:0 2px 10px rgb(0 0 0/.13);display:grid;place-items:center;border-radius:99px}
.pb .fav{top:10px;right:10px;width:36px;height:36px;color:var(--accent)}.pb .fav .ic{width:19px;height:19px}
.pb .fav::after{content:"";position:absolute;inset:-5px}
.pb .fav[aria-pressed=true]{color:var(--brand)}.pb .fav[aria-pressed=true] .ic{fill:currentColor}
.pb .add{right:8px;bottom:8px;width:48px;height:48px;transition:background .2s}
.pb .add:hover{background:var(--brand);color:var(--on)}
.pb .add>em{position:absolute;top:-4px;right:-4px;min-width:21px;height:21px;padding:0 6px;border-radius:11px;background:var(--accent);color:#fff;font:600 12px/21px Geologica,sans-serif}
:is(.pb,.pb-dlg) .step{display:inline-flex;align-items:center;font-weight:600;font-variant-numeric:tabular-nums;background:var(--brand);color:var(--on);border-radius:99px}
:is(.pb,.pb-dlg) .step button{width:44px;height:48px;display:grid;place-items:center}
:is(.pb,.pb-dlg) .step b{min-width:22px;text-align:center;font-weight:600}
.pb .step.add{display:inline-flex;width:auto}
.pb .page{padding-block:40px 24px}.pb .page h1{font-size:36px;margin-bottom:24px}
.pb .cols{display:grid;grid-template-columns:minmax(0,1fr) 400px;gap:24px;align-items:start}
.pb .box{background:#fff;border-radius:28px;padding:24px}.pb .box+.box{margin-top:16px}.pb .cols>.box{margin-top:0}
.pb .box h2{font-size:20px;margin-bottom:16px}
.pb .order{max-width:720px}
.pb .row{display:flex;justify-content:space-between;gap:16px;padding:7px 0}.pb .row span:last-child{white-space:nowrap}
.pb .row small{display:block;color:var(--muted);font-size:14px}
.pb .row.t{font-size:20px;font-weight:600;border-top:1px solid var(--line);margin:8px 0 12px;padding-top:16px}
:is(.pb,.pb-dlg) .btn{width:100%;min-height:56px;padding:0 20px;border-radius:18px;background:var(--brand);color:var(--on);font-weight:600;display:flex;align-items:center;justify-content:center;gap:10px;transition:background .2s}
:is(.pb,.pb-dlg) .btn:hover{background:var(--deep)}.pb .btn.alt{background:var(--soft);color:inherit}.pb .btn.alt:hover{background:var(--soft2)}
:is(.pb,.pb-dlg) label.f{display:block;font-size:14px;color:var(--muted);margin-bottom:14px}
:is(.pb,.pb-dlg) .f :is(input,textarea){display:block;width:100%;margin-top:6px;padding:14px 16px;border:1px solid transparent;border-radius:16px;background:var(--soft);color:#000;font-size:16px;resize:vertical;outline:0}
:is(.pb,.pb-dlg) .f :is(input,textarea):focus{border-color:var(--accent)}
.pb .empty{text-align:center;padding:64px 20px;max-width:420px;margin:auto}
.pb .empty .ic{width:56px;height:56px;color:var(--accent);stroke-width:1.3;margin:auto}
.pb .empty h2{font-size:24px;margin:16px 0 8px}.pb .empty p{color:var(--muted);margin-bottom:24px}
:is(.pb,.pb-dlg) .info{display:flex;gap:14px;align-items:flex-start;padding:12px 0;overflow-wrap:anywhere}
:is(.pb,.pb-dlg) .info .ic{color:var(--accent);margin-top:1px}
:is(.pb,.pb-dlg) .info small{display:block;color:var(--muted);font-size:14px}
.pb .foot{background:#fff;margin-top:64px;padding:36px 0}
.pb .foot .wrap{display:flex;flex-wrap:wrap;gap:20px 48px;align-items:center}
.pb .foot p{color:var(--muted);font-size:14px;width:100%}
.pb .foot a:hover{text-decoration:underline}
@container (max-width:1180px){.pb .grid{grid-template-columns:repeat(3,minmax(0,1fr))}.pb .addr{max-width:200px}.pb .top .logo b{display:none}}
@container (max-width:1023px){.pb .wrap{padding-inline:24px}.pb .cols{grid-template-columns:minmax(0,1fr)}.pb .d2{display:none}}
@container (max-width:767px){
.pb .in{--head:64px;--bg:#fff}
.pb .wrap{padding-inline:16px}.pb .d,.pb .d2{display:none}
.pb .top .wrap{gap:4px}.pb .logo :is(img,i){width:40px;height:40px;border-radius:10px}
.pb .where{display:flex;flex:1;min-width:0;min-height:44px;padding:0 0 0 10px;flex-direction:column;align-items:flex-start;justify-content:center;text-align:left;font-size:13px;line-height:1.35}
.pb .where :is(b,span){max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pb .where b{font-size:15px;font-weight:600}.pb .where span{color:var(--muted)}
.pb .pill.sq{width:44px;height:44px;background:none}
.pb .top .wrap.srch{gap:8px}
.pb .cats{margin-top:0;padding:6px 0 8px}.pb .cats .wrap{gap:8px}
.pb .cat{height:44px;padding:0 14px 0 10px;border-radius:14px;background:var(--soft);font-size:14px;gap:8px}.pb .cat img{width:28px;height:28px}
.pb section.c{padding-top:24px;scroll-margin-top:122px}.pb section.c h2{font-size:21px;margin-bottom:12px}
.pb .grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:24px 12px}
.pb .pic{border-radius:24px;box-shadow:inset 0 0 0 1px var(--soft2)}.pb .pic>img:not(.own){mix-blend-mode:multiply}.pb .pic.no>img{mix-blend-mode:normal}
.pb .shot{margin-bottom:10px}
.pb .price{font-size:17px}.pb .price s{display:block;margin:0}.pb .name{font-size:15px}.pb .g{font-size:13px}
.pb .add{width:44px;height:44px}.pb .step.add button{width:38px;height:44px}
.pb .page{padding-block:20px 8px}.pb .page h1{font-size:26px;margin-bottom:16px}
.pb .box{background:var(--soft);padding:18px;border-radius:24px}
.pb .box :is(.f :is(input,textarea),.btn.alt){background:#fff}
.pb .foot{margin-top:32px;padding:24px 0;background:var(--soft)}.pb .foot .wrap{flex-direction:column;align-items:flex-start;gap:12px}
.pb.live .foot{padding-bottom:calc(108px + env(safe-area-inset-bottom,0px))}
}
.pb-dlg{${FONT};border:0;padding:0;margin:auto;border-radius:32px;width:min(920px,calc(100vw / var(--ui,1) - 48px));max-width:none;max-height:calc(100dvh / var(--ui,1) - 48px);background:#fff;overflow:auto;font-size:16px;line-height:1.4}
.pb-dlg.sm{width:min(480px,calc(100vw / var(--ui,1) - 48px))}
.pb-dlg::backdrop{background:rgb(30 16 0/.5)}
.pb-dlg[open]{animation:pb-pop .3s cubic-bezier(.2,.9,.3,1)}
@keyframes pb-pop{from{opacity:0;translate:0 24px}}
.pb-dlg .x{position:absolute;z-index:3;top:16px;right:16px;width:44px;height:44px;border-radius:99px;background:var(--soft);display:grid;place-items:center}
.pb-dlg .pd{display:grid;grid-template-columns:1fr 1fr}
.pb-dlg .pd .pic{border-radius:0}
.pb-dlg .txt{padding:64px 36px 32px 20px;display:flex;flex-direction:column;min-width:0}
.pb-dlg .pd h2{font-size:28px}.pb-dlg .pd p{color:var(--muted);margin:12px 0}
.pb-dlg fieldset{border:0;margin:14px 0 0;padding:0;display:grid;gap:8px}
.pb-dlg legend{font-weight:600;margin-bottom:8px;padding:0}
.pb-dlg .opt{display:flex;align-items:center;gap:12px;min-height:48px;padding:8px 16px;border-radius:16px;background:var(--soft);cursor:pointer}
.pb-dlg .opt:has(:checked){background:var(--soft2)}
.pb-dlg .opt span{flex:1}.pb-dlg .opt input{width:20px;height:20px;accent-color:var(--accent)}
.pb-dlg .buy{margin-top:auto;padding-top:20px;display:flex;gap:12px;position:sticky;bottom:0;background:#fff}
.pb-dlg .buy .step{background:var(--soft);color:inherit;border-radius:18px}.pb-dlg .buy .step button{height:56px}
.pb-dlg .buy .btn{flex-direction:column;gap:0;line-height:1.3;white-space:nowrap}
.pb-dlg form{padding:28px}.pb-dlg.sm h2{font-size:22px;margin:0 48px 20px 0}.pb-dlg form>.seg{margin-bottom:16px}
.pb-dock{display:none}
@media (max-width:767px){
.pb-dlg,.pb-dlg.sm{width:100%;margin:auto 0 0;border-radius:32px 32px 0 0;max-height:92dvh}
.pb-dlg[open]{animation-name:pb-up}
@keyframes pb-up{from{translate:0 100%}}
.pb-dlg .pd{grid-template-columns:minmax(0,1fr)}.pb-dlg .pd .pic{height:44dvh;width:100%;aspect-ratio:auto}.pb-dlg .pd .pic.no{height:26dvh}
.pb-dlg .pd .pic.no>img{width:auto;height:60%}
.pb-dlg .txt{padding:8px 20px 0}.pb-dlg .buy{padding-bottom:calc(20px + env(safe-area-inset-bottom,0px))}.pb-dlg .pd h2{font-size:22px}
.pb-dlg form{padding-bottom:calc(24px + env(safe-area-inset-bottom,0px))}
.pb-dock{${FONT};position:fixed;z-index:30;left:16px;right:16px;bottom:calc(14px + env(safe-area-inset-bottom,0px));max-width:440px;margin:auto;height:64px;padding:4px;display:grid;grid-template-columns:repeat(4,1fr);border-radius:32px;isolation:isolate;touch-action:pan-y;user-select:none;-webkit-user-select:none;box-shadow:0 10px 30px rgb(0 0 0/.16),0 1px 3px rgb(0 0 0/.1)}
.pb-dock::before{content:"";position:absolute;inset:0;z-index:-2;border-radius:inherit;background:rgb(255 255 255/.5);-webkit-backdrop-filter:blur(14px) saturate(190%);backdrop-filter:blur(14px) saturate(190%);box-shadow:inset 0 0 0 .5px rgb(255 255 255/.7),inset 1.5px 1.5px 1px -1px #fff,inset -1.5px -1.5px 1px -1px rgb(255 255 255/.9),inset 0 -6px 12px -8px rgb(0 0 0/.14)}
.pb-dock.bend::before{backdrop-filter:url(#pb-lens) blur(5px) saturate(190%)}
.pb-dock i{position:absolute;z-index:-1;inset:4px auto 4px 4px;width:calc((100% - 8px) / 4);border-radius:28px;background:rgb(0 0 0/.075);transition:transform .45s cubic-bezier(.3,1.35,.5,1),scale .25s,background .25s,box-shadow .25s}
.pb-dock.drag i{transition:scale .25s,background .25s,box-shadow .25s;scale:1.08 1.16;background:rgb(255 255 255/.35);box-shadow:inset 0 0 0 .5px #fff,inset 2px 2px 2px -1px #fff,0 6px 16px rgb(0 0 0/.16)}
.pb-dock button{position:relative;border:0;background:none;padding:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;border-radius:28px;color:#1a1a1c;font:600 11.5px/1 Geologica,sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent}
.pb-dock button[aria-current]{color:var(--accent)}
.pb-dock .ic{width:24px;height:24px;stroke-width:1.8}
.pb-dock b{position:absolute;top:4px;left:calc(50% + 6px);min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:var(--accent);color:#fff;font:600 11px/18px Geologica,sans-serif;text-align:center}
}
@media (max-width:767px){body:has(.pb-dock) .ss-toasts{bottom:auto;top:calc(8px + env(safe-area-inset-top,0px))}}
@media (max-width:359px){.pb-dock button{font-size:10px}}
@media (prefers-reduced-transparency:reduce){.pb-dock::before{background:#fff}}
@media (prefers-reduced-motion:reduce){.pb *,.pb-dlg,.pb-dock *{animation:none!important;transition:none!important}}
`;
