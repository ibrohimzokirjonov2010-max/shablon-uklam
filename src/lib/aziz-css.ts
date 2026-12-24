/** Look of the "Zumrad" design: the stylesheet of the Aziz Parfums site, with the page width read from the container so previews work too. */
export const AZIZ_CSS = ".az{--ink:#10231d;--soft:#5b6b65;--line:#dde4e1;--mist:#f2f5f3;--green:#0b3a2f;--deep:#06251e;--champ:#ecdcb8;--display:\"Cormorant\",Georgia,serif;--sh:9px;--p:0;--arc:0;--out:0;--in:0;--fly:0;--white:0;container-type:inline-size;position:relative;width:100%;color:var(--ink);font:16px/1.55 Manrope,system-ui,sans-serif;letter-spacing:normal;text-align:left;background:#fff}\n" +
  ".az.live{--sh:calc(1vh / var(--ui,1))}\n" +
  "@supports (height:1svh){.az.live{--sh:calc(1svh / var(--ui,1))}}\n" +
  ".az *{box-sizing:border-box;min-width:0}\n" +
  ".az h1,.az h2,.az h3,.az p,.az ul,.az fieldset{border:0;margin:0;padding:0}\n" +
  ".az ul{list-style:none}\n" +
  ".az h1,.az h2,.az h3,.az .logo{font-family:var(--display);text-wrap:balance;font-weight:600;line-height:1.06;overflow-wrap:anywhere}\n" +
  ".az h1{font-size:clamp(38px,5cqw,60px)}\n" +
  ".az h2{font-size:clamp(31px,3.6cqw,46px)}\n" +
  ".az h3{font-size:23px}\n" +
  ".az a{color:inherit;text-decoration:none}\n" +
  ".az img{max-width:100%;height:auto;display:block}\n" +
  ".az button,.az input,.az select{font:inherit;color:inherit}\n" +
  ".az button{cursor:pointer;background:0 0;border:0;padding:0;text-align:inherit}\n" +
  ".az :focus-visible{outline-offset:3px;outline:2px solid #2b8a6c}\n" +
  ".az small{color:var(--soft);font-size:14px}\n" +
  ".az .ic{flex:none;width:22px;height:22px}\n" +
  ".az .btn{background:var(--green);color:#fff;border-radius:26px;justify-content:center;align-items:center;min-height:52px;padding:0 28px;font-weight:600;transition:background .2s,transform .2s;display:inline-flex}\n" +
  ".az .btn:hover{background:#125443}\n" +
  ".az .btn:active{transform:scale(.98)}\n" +
  ".az .btn.light{color:var(--green);background:#fff}\n" +
  ".az .text{text-underline-offset:5px;min-height:44px;font-weight:600;text-decoration:underline;text-decoration-thickness:1px}\n" +
  ".az .top{z-index:20;border-bottom:1px solid var(--line);background:#fffffff2;align-items:center;gap:36px;padding:14px max(4cqw,16px);display:flex;position:sticky;top:0}\n" +
  ".az .top.over{color:#fff;background:0 0;border:0;position:absolute;inset:0 0 auto}\n" +
  ".az .logo{white-space:nowrap;font-size:27px;overflow:hidden;text-overflow:ellipsis;display:flex;align-items:center;gap:10px}\n" +
  ".az .logo img{height:38px;width:auto;border-radius:6px}\n" +
  ".az .top nav{gap:26px;font-size:15px;display:flex}\n" +
  ".az .top nav button{padding:10px 0;white-space:nowrap}\n" +
  ".az .top nav button:hover{text-underline-offset:6px;text-decoration:underline}\n" +
  ".az .tools{align-items:center;gap:4px;margin-left:auto;display:flex}\n" +
  ".az .tool{place-items:center;min-width:44px;height:44px;display:grid;position:relative}\n" +
  ".az .tool b{background:var(--champ);min-width:18px;color:var(--deep);text-align:center;border-radius:9px;padding:0 5px;font-size:12px;line-height:18px;position:absolute;top:2px;right:0}\n" +
  ".az .dock{display:none}\n" +
  ".az .hero{background:var(--green);position:relative}\n" +
  ".az .stage{background:radial-gradient(circle at 72% 42%,#2a7a63 0,#14503f 26%,var(--green) 52%,var(--deep) 100%);color:#fff;height:calc(var(--sh)*100);min-height:560px;position:relative;overflow:hidden}\n" +
  ".az .hero.moves{height:calc(var(--sh)*280)}\n" +
  ".az .hero.moves .stage{position:sticky;top:0}\n" +
  ".az .floor{clip-path:circle(calc(var(--white)*150%) at 50% 112%);background:#fff;position:absolute;inset:0}\n" +
  ".az .intro{z-index:3;width:min(46cqw,620px);transform:translateY(calc(-50% - var(--out)*14*var(--sh)));opacity:calc(1 - var(--out));gap:22px;display:grid;position:absolute;top:50%;left:max(5cqw,16px)}\n" +
  ".az .intro h1{font-size:clamp(42px,6cqw,84px);line-height:1}\n" +
  ".az .intro p{color:#e0ece7;max-width:44ch;font-size:18px}\n" +
  ".az .landing{visibility:hidden}\n" +
  ".az .stage[data-landed=true] .intro{visibility:hidden}\n" +
  ".az .stage[data-landed=true] .landing{visibility:visible}\n" +
  ".az .find{max-width:520px;height:58px;color:var(--ink);background:#fff;border-radius:29px;align-items:center;gap:10px;padding:0 6px 0 20px;display:flex}\n" +
  ".az .find input{background:0 0;border:0;outline:0;flex:1;height:100%;font-size:16px}\n" +
  ".az .find:focus-within{box-shadow:0 0 0 3px #8fd0b9}\n" +
  ".az .find button{background:var(--champ);height:46px;color:var(--deep);border-radius:23px;padding:0 22px;font-weight:600}\n" +
  ".az .flacon{z-index:2;height:min(calc(var(--sh)*64),660px);transform:translate(-50%,-50%) translate(calc(var(--p)*-44cqw),calc(var(--arc)*-9*var(--sh) + var(--p)*2*var(--sh))) rotate(calc(var(--p)*-360deg));will-change:transform;position:absolute;top:52%;left:73%}\n" +
  ".az .falls{height:100%}\n" +
  ".az.live .falls{animation:1.25s cubic-bezier(.3,1.25,.5,1) both az-fall}\n" +
  ".az .falls img{width:auto;max-width:none;height:100%}\n" +
  ".az .falls img.photo{border-radius:14px}\n" +
  "@keyframes az-fall{0%{transform:translateY(-120vh) rotate(38deg)}}\n" +
  ".az .petal{z-index:1;aspect-ratio:1;width:clamp(96px,13cqw,190px);opacity:min(1,calc(var(--fly)*4));transform:translate(calc(var(--x)*var(--fly) - var(--p)*20cqw),calc(var(--y)*var(--fly))) rotate(calc(var(--fly)*60deg - 60deg)) scale(max(0,calc(.3 + var(--fly)*.7 - var(--in)*1.1)));border-radius:50%;margin:calc(clamp(96px,13cqw,190px)/-2);position:absolute;top:52%;left:73%;overflow:hidden}\n" +
  ".az .petal img{object-fit:cover;width:100%;height:100%}\n" +
  ".az .p0{--x:-16cqw;--y:calc(var(--sh)*-27)}\n" +
  ".az .p1{--x:17cqw;--y:calc(var(--sh)*-20)}\n" +
  ".az .p2{--x:12cqw;--y:calc(var(--sh)*29)}\n" +
  ".az .landing{z-index:3;transform:translateY(calc(-50% + (1 - var(--in))*6*var(--sh)));opacity:var(--in);color:var(--ink);justify-items:start;gap:14px;display:grid;position:absolute;top:50%;left:54%;right:max(5cqw,16px)}\n" +
  ".az .landing h2{font-size:clamp(38px,5cqw,68px)}\n" +
  ".az .landing small{font-size:17px}\n" +
  ".az .landing strong{font-size:26px}\n" +
  ".az .hint{color:#c6d8d1;opacity:calc(1 - var(--out)*2);font-size:14px;position:absolute;bottom:26px;left:max(5cqw,16px)}\n" +
  ".az .band,.az .page{max-width:1480px;margin:auto;padding:clamp(44px,6cqw,88px) max(4cqw,16px)}\n" +
  ".az .page{min-height:calc(var(--sh)*70);padding-top:clamp(28px,4cqw,52px)}\n" +
  ".az .band>h2,.az .head{margin-bottom:clamp(22px,3cqw,40px)}\n" +
  ".az .head{flex-wrap:wrap;justify-content:space-between;align-items:end;gap:16px;display:flex}\n" +
  ".az .who{grid-template-columns:repeat(auto-fit,minmax(0,1fr));grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:16px;display:grid}\n" +
  ".az .who button{background:#dfe6ef;border-radius:8px;height:clamp(300px,34cqw,480px);padding:28px;position:relative;overflow:hidden;display:flex;align-items:flex-start}\n" +
  ".az .who .t1{background:#f8e3dc}\n" +
  ".az .who .t2{background:#f2e6c6}\n" +
  ".az .who .t3{background:#dfece4}\n" +
  ".az .who h3{font-size:clamp(25px,2.7cqw,38px)}\n" +
  ".az .who img{width:auto;max-width:none;height:76%;transition:transform .6s cubic-bezier(.2,.8,.2,1);position:absolute;bottom:-7%;left:50%;translate:-50%}\n" +
  ".az .who button:hover img{transform:translateY(-5%)}\n" +
  ".az .grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:36px 18px;display:grid}\n" +
  ".az .card{position:relative}\n" +
  ".az .card>button:first-child{display:block;width:100%;vertical-align:top}\n" +
  ".az .frame{--c:120 110 90;background:radial-gradient(circle at 50% 38%,#fff 0,rgb(var(--c)/.1) 62%,rgb(var(--c)/.2) 100%),#fff;border-radius:8px;grid-template:minmax(0,100%)/minmax(0,100%);place-items:center;display:grid;overflow:hidden}\n" +
  ".az .card .frame{aspect-ratio:4/5;box-shadow:inset 0 0 0 1px rgb(var(--c)/.16);margin-bottom:14px}\n" +
  ".az .card .frame img{object-fit:contain;filter:drop-shadow(0 16px 14px #10231d33);width:auto;max-width:74%;height:auto;max-height:76%;transition:transform .6s cubic-bezier(.2,.8,.2,1)}\n" +
  ".az .card:hover .frame img{transform:translateY(-8px) scale(1.03)}\n" +
  ".az .frame img.photo,.az .card .frame img.photo{object-fit:cover;filter:none;width:100%;max-width:none;height:100%;max-height:none}\n" +
  ".az .frame b{font:600 64px/1 var(--display);color:rgb(var(--c)/.6)}\n" +
  ".az .card h3{margin:2px 0 4px}\n" +
  ".az .card p{color:var(--soft);font-size:14px}\n" +
  ".az .card strong{margin-top:6px;font-size:17px;display:block;font-variant-numeric:tabular-nums}\n" +
  ".az .card s,.az .buy s{color:var(--soft);font-size:15px;font-weight:400;margin-left:8px}\n" +
  ".az .fav{background:#ffffffd9;border-radius:50%;place-items:center;width:44px;height:44px;transition:transform .2s;display:grid}\n" +
  ".az .fav:active{transform:scale(.85)}\n" +
  ".az .fav[aria-pressed=true]{color:#a3213c}\n" +
  ".az .fav[aria-pressed=true] .ic{fill:currentColor}\n" +
  ".az .card .fav{position:absolute;top:8px;right:8px}\n" +
  ".az .dirs{grid-template-columns:repeat(5,minmax(0,1fr));gap:12px;display:grid}\n" +
  ".az .dirs button{border-radius:8px;position:relative;overflow:hidden;display:grid}\n" +
  ".az .dirs img{aspect-ratio:3/4;object-fit:cover;width:100%;transition:transform .8s;background:#2a5b4c}\n" +
  ".az .dirs button:hover img{transform:scale(1.05)}\n" +
  ".az .dirs span{color:#fff;font:600 23px/1.1 var(--display);background:linear-gradient(#0000,#0009);padding:60px 16px 16px;position:absolute;inset:auto 0 0}\n" +
  ".az .decant{background:var(--green);color:#fff;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);align-items:center;gap:4cqw;padding:clamp(44px,7cqw,100px) max(7cqw,16px);display:grid}\n" +
  ".az .decant>div{justify-items:start;gap:18px;display:grid}\n" +
  ".az .decant p{color:#dcebe5;max-width:56ch}\n" +
  ".az .decant>img{width:auto;height:clamp(300px,42cqw,560px);margin:auto}\n" +
  ".az .decant ul{gap:10px;width:100%;margin-bottom:10px;display:grid}\n" +
  ".az .decant li{grid-template-columns:64px minmax(0,1fr) 170px;align-items:center;gap:12px;display:grid}\n" +
  ".az .decant i{background:var(--champ);border-radius:6px;height:12px;display:block}\n" +
  ".az footer{background:var(--deep);color:#fff;padding:clamp(44px,6cqw,84px) max(4cqw,16px) 36px;overflow:hidden}\n" +
  ".az footer small{color:#a9c2b9;display:block}\n" +
  ".az .links{grid-template-columns:repeat(3,minmax(0,1fr));gap:26px 20px;margin:34px 0 54px;font-size:19px;display:grid;overflow-wrap:anywhere}\n" +
  ".az .links a:hover{text-underline-offset:5px;text-decoration:underline}\n" +
  ".az .end{font:600 clamp(48px,13cqw,210px)/.9 var(--display);color:#14503f;white-space:nowrap}\n" +
  ".az .find.big{background:var(--mist);max-width:none;margin:24px 0 18px}\n" +
  ".az .filters{border-bottom:1px solid var(--line);padding-bottom:18px}\n" +
  ".az .filters summary{cursor:pointer;min-height:44px;font-weight:600;line-height:44px}\n" +
  ".az .groups{flex-wrap:wrap;gap:16px 40px;display:flex}\n" +
  ".az .groups fieldset{flex-wrap:wrap;gap:8px;display:flex}\n" +
  ".az legend{color:var(--soft);margin-bottom:8px;padding:0;font-size:14px}\n" +
  ".az .chip{border:1px solid var(--line);border-radius:22px;min-height:44px;padding:0 17px;font-size:15px}\n" +
  ".az .chip:hover{border-color:var(--green)}\n" +
  ".az .chip[aria-pressed=true]{background:var(--green);border-color:var(--green);color:#fff}\n" +
  ".az .count{justify-content:space-between;align-items:center;gap:12px;margin:14px 0 22px;display:flex}\n" +
  ".az .count select{border:1px solid var(--line);background:#fff;border-radius:8px;height:44px;padding:0 12px}\n" +
  ".az .empty{text-align:center;justify-items:center;gap:18px;max-width:560px;margin:calc(var(--sh)*6) auto;display:grid}\n" +
  ".az .product{grid-template-columns:minmax(0,1.08fr) minmax(0,1fr);align-items:start;gap:clamp(24px,5cqw,80px);display:grid}\n" +
  ".az .gallery{position:sticky;top:96px}\n" +
  ".az .gallery .frame{height:min(calc(var(--sh)*74),760px)}\n" +
  ".az .gallery .frame img{filter:drop-shadow(0 30px 26px #10231d3d);width:auto;max-width:76%;height:auto;max-height:84%}\n" +
  ".az .gallery .frame img.photo{filter:none;width:100%;max-width:none;height:100%;max-height:none}\n" +
  ".az .thumbs{gap:10px;margin-top:12px;display:flex;flex-wrap:wrap}\n" +
  ".az .thumbs button{border:1px solid var(--line);border-radius:8px;place-items:center;width:72px;height:84px;display:grid;overflow:hidden}\n" +
  ".az .thumbs button[aria-pressed=true]{border:2px solid var(--green)}\n" +
  ".az .thumbs img{object-fit:contain;width:100%;height:100%}\n" +
  ".az .thumbs img.photo{object-fit:cover}\n" +
  ".az .brand{font-size:17px;color:var(--soft)}\n" +
  ".az .facts{color:var(--soft);flex-wrap:wrap;gap:4px 18px;margin:14px 0 20px;font-size:15px;display:flex}\n" +
  ".az .buy{gap:18px;padding-bottom:34px;display:grid}\n" +
  ".az .price{font-variant-numeric:tabular-nums;font-size:32px;font-weight:600}\n" +
  ".az .sizes{grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;display:grid}\n" +
  ".az .sizes legend{grid-column:1/-1}\n" +
  ".az .sizes label{border:1px solid var(--line);cursor:pointer;border-radius:8px;align-content:start;gap:2px;padding:14px;font-size:15px;display:grid;position:relative}\n" +
  ".az .sizes b{font-size:19px}\n" +
  ".az .sizes input{opacity:0;position:absolute}\n" +
  ".az .sizes label.on{border-color:var(--green);box-shadow:inset 0 0 0 1px var(--green);background:var(--mist)}\n" +
  ".az .sizes label:focus-within{outline-offset:3px;outline:2px solid #2b8a6c}\n" +
  ".az .sizes em{color:#14684f;font-style:normal;font-weight:600;display:block}\n" +
  ".az .gift{cursor:pointer;background:#f8f1e0;border-radius:8px;align-items:center;gap:14px;padding:14px 16px;display:flex}\n" +
  ".az .gift span{flex:1}\n" +
  ".az .gift small{display:block}\n" +
  ".az .gift input{accent-color:var(--green);width:24px;height:24px}\n" +
  ".az .act{align-items:center;gap:10px;display:flex}\n" +
  ".az .act .btn{flex:1;padding:0 14px}\n" +
  ".az .act .fav{border:1px solid var(--line);width:52px;height:52px;flex:none}\n" +
  ".az .qty{border:1px solid var(--line);border-radius:26px;align-items:center;display:inline-flex}\n" +
  ".az .qty button{width:44px;height:48px;font-size:20px;text-align:center}\n" +
  ".az .qty button:disabled{opacity:.35}\n" +
  ".az .qty output{text-align:center;min-width:22px;font-weight:600}\n" +
  ".az .info h2{border-top:1px solid var(--line);margin-bottom:16px;padding-top:28px;font-size:32px}\n" +
  ".az .notes{flex-wrap:wrap;gap:8px;display:flex}\n" +
  ".az .notes li{background:var(--mist);border-radius:18px;padding:7px 15px;font-size:15px}\n" +
  ".az .sim{margin:clamp(48px,7cqw,96px) 0 28px}\n" +
  ".az .back{display:inline-flex;align-items:center;gap:8px;min-height:44px;margin-bottom:14px;font-weight:600}\n" +
  ".az .edit{cursor:text;outline-offset:4px}\n" +
  ".az .edit:hover{outline:1.5px dashed #6fb49e}\n" +
  ".az .edit:focus{outline:2px solid #0060ff}\n" +
  "@container (max-width:1080px){\n" +
  ".az .grid{grid-template-columns:repeat(3,minmax(0,1fr))}\n" +
  ".az .top nav button:nth-child(n+3){display:none}\n" +
  "}\n" +
  "@container (max-width:760px){\n" +
  ".az .top nav,.az .top .tool{display:none}\n" +
  ".az .logo{font-size:26px}\n" +
  ".az .dock{display:block}\n" +
  ".az footer{padding-bottom:110px}\n" +
  ".az .links{grid-template-columns:1fr 1fr;font-size:16px}\n" +
  ".az .grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:28px 12px}\n" +
  ".az .card h3{font-size:21px}\n" +
  ".az .hero.moves{height:calc(var(--sh)*240)}\n" +
  ".az .stage{background:radial-gradient(circle at 50% 68%,#2a7a63 0,#14503f 30%,var(--green) 60%,var(--deep) 100%)}\n" +
  ".az .intro{width:auto;transform:translateY(calc(var(--out)*-10*var(--sh)));gap:14px;top:78px;right:16px}\n" +
  ".az .intro h1{font-size:clamp(38px,11.5cqw,56px)}\n" +
  ".az .intro p{font-size:16px}\n" +
  ".az .find button{padding:0 16px}\n" +
  ".az .flacon{height:min(calc(var(--sh)*40),400px);transform:translate(-50%,-50%) translateY(calc(var(--p)*-38*var(--sh) - var(--arc)*5*var(--sh))) rotate(calc(var(--p)*-360deg));top:66.5%;left:50%}\n" +
  ".az .petal{transform:translate(calc(var(--x)*var(--fly)),calc(var(--y)*var(--fly) - var(--p)*22*var(--sh))) scale(max(0,calc(.3 + var(--fly)*.7 - var(--in)*1.1)));top:66%;left:50%}\n" +
  ".az .p0{--x:-32cqw;--y:calc(var(--sh)*-16)}\n" +
  ".az .p1{--x:32cqw;--y:calc(var(--sh)*-8)}\n" +
  ".az .p2{--x:-26cqw;--y:calc(var(--sh)*18)}\n" +
  ".az .landing{transform:translateY(calc((1 - var(--in))*6*var(--sh)));gap:8px;top:auto;bottom:104px;left:16px}\n" +
  ".az .hint{display:none}\n" +
  ".az .who{gap:8px}\n" +
  ".az .who button{height:230px;padding:14px 12px}\n" +
  ".az .who h3{font-size:20px}\n" +
  ".az .who img{height:62%}\n" +
  ".az .dirs{grid-template-columns:1fr 1fr}\n" +
  ".az .dirs img{aspect-ratio:1}\n" +
  ".az .dirs button:last-child:nth-child(odd){grid-column:1/-1}\n" +
  ".az .dirs button:last-child:nth-child(odd) img{aspect-ratio:2}\n" +
  ".az .decant{grid-template-columns:minmax(0,1fr)}\n" +
  ".az .decant li{grid-template-columns:52px minmax(0,1fr)}\n" +
  ".az .decant li span:last-child{grid-column:2;margin-top:-8px;font-size:14px}\n" +
  ".az .product{grid-template-columns:minmax(0,1fr)}\n" +
  ".az .gallery{position:static}\n" +
  ".az .gallery .frame{height:min(calc(var(--sh)*56),460px)}\n" +
  ".az .sizes{gap:8px}\n" +
  ".az .sizes label{padding:12px 10px;font-size:14px}\n" +
  ".az .sizes small{font-size:13px}\n" +
  ".az .links a,.az .links div{min-height:44px}\n" +
  "}\n" +
  ".az-dock{z-index:30;position:fixed;left:50%;bottom:calc(12px + env(safe-area-inset-bottom,0px));translate:-50%;width:min(94vw,400px);padding:5px;border-radius:34px;color:#10231d;font-family:Manrope,system-ui,sans-serif;-webkit-backdrop-filter:blur(14px) saturate(1.8);backdrop-filter:blur(14px) saturate(1.8);background:linear-gradient(#ffffffc8,#ffffff9c);box-shadow:inset 0 1px 1px #fff,inset 0 -1px 2px #ffffffb0,inset 0 0 0 1px #ffffff70,0 10px 34px #06251e38,0 1px 3px #06251e30}\n" +
  ".az-dock div{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));position:relative}\n" +
  ".az-dock button{position:relative;z-index:1;display:grid;justify-items:center;align-content:center;gap:1px;height:56px;border:0;background:none;color:inherit;font-size:12px;font-weight:600;line-height:1.2;letter-spacing:-.02em;white-space:nowrap;cursor:pointer}\n" +
  ".az-dock button[aria-current]{color:#0b3a2f}\n" +
  ".az-dock i{position:absolute;inset:0 auto 0 0;width:25%;border-radius:29px;background:linear-gradient(#ffffffe6,#ffffff90);box-shadow:0 3px 10px #06251e24,inset 0 1px 2px #fff;transition:transform .45s cubic-bezier(.3,1.3,.5,1)}\n" +
  ".az-dock span{position:relative;padding:0 10px}\n" +
  ".az-dock b{position:absolute;top:-4px;right:0;min-width:18px;padding:0 5px;border-radius:9px;background:#0b3a2f;color:#fff;font-size:12px;line-height:18px;text-align:center}\n" +
  ".az-dock .ic{width:22px;height:22px}\n" +
  "@media (min-width:761px){.az-dock{display:none}}\n" +
  "@media (prefers-reduced-motion:reduce){.az *{animation:none!important;transition:none!important}.az-dock i{transition:none}}";
