/* eslint-disable */
// @ts-nocheck
// Almaz Silver saytining sahifalari o'z ko'rinishida; do'konga tegishli joylari `e` dan to'ldiriladi (components/almaz-site.tsx).
export const almazPage = e => `<svg width="0" height="0" class="yashirin" aria-hidden="true" focusable="false">
  <defs id="linzalar"></defs>
  <symbol id="i-uy" viewBox="0 0 26 26"><path d="M4 12.2 13 4.6l9 7.6M6.2 10.6v9.2c0 .9.7 1.6 1.6 1.6h10.4c.9 0 1.6-.7 1.6-1.6v-9.2M10.6 21.2v-5.4c0-.6.5-1 1-1h2.8c.6 0 1 .4 1 1v5.4"/></symbol>
  <symbol id="i-katalog" viewBox="0 0 26 26"><rect x="4.4" y="4.4" width="7.2" height="7.2" rx="2.1"/><rect x="14.4" y="4.4" width="7.2" height="7.2" rx="2.1"/><rect x="4.4" y="14.4" width="7.2" height="7.2" rx="2.1"/><rect x="14.4" y="14.4" width="7.2" height="7.2" rx="2.1"/></symbol>
  <symbol id="i-yozuv" viewBox="0 0 26 26"><path d="m16.9 5.1 4 4L10.4 19.6l-5.2 1.2 1.2-5.2zM14.4 7.6l4 4M15 21h6.4"/></symbol>
  <symbol id="i-savat" viewBox="0 0 26 26"><path d="M6.2 9h13.6l1 10.6a1.9 1.9 0 0 1-1.9 2H7.1a1.9 1.9 0 0 1-1.9-2zM9.2 11.6V8a3.8 3.8 0 0 1 7.6 0v3.6"/></symbol>
  <symbol id="i-dokon" viewBox="0 0 26 26"><path d="M13 22s7.2-6 7.2-11.4a7.2 7.2 0 0 0-14.4 0C5.8 16 13 22 13 22z"/><circle cx="13" cy="10.700" r="2.700"/></symbol>
  <symbol id="i-qidir" viewBox="0 0 26 26"><circle cx="11.400" cy="11.400" r="6.600"/><path d="m16.4 16.4 5 5"/></symbol>
  <symbol id="i-yop" viewBox="0 0 26 26"><path d="m7 7 12 12M19 7 7 19"/></symbol>
  <symbol id="i-tel" viewBox="0 0 26 26"><path d="M8.3 4.6 5.9 5.7c-1 .5-1.5 1.5-1.3 2.6 1.3 6.9 6.2 11.8 13.1 13.1 1.1.2 2.1-.3 2.6-1.3l1.1-2.4a1.3 1.3 0 0 0-.6-1.7l-3.5-1.7a1.3 1.3 0 0 0-1.6.4l-1.2 1.5a13 13 0 0 1-4.7-4.7l1.5-1.2c.5-.4.6-1 .4-1.6L10 5.2a1.3 1.3 0 0 0-1.7-.6z"/></symbol>
  <symbol id="i-insta" viewBox="0 0 26 26"><rect x="4.500" y="4.500" width="17" height="17" rx="5"/><circle cx="13" cy="13" r="4"/><path d="M17.8 8.2h.01"/></symbol>
  <symbol id="i-sms" viewBox="0 0 26 26"><path d="M13 5c-5 0-9 3.3-9 7.5 0 2.4 1.3 4.5 3.4 5.9-.1 1.2-.7 2.3-1.5 3.2 1.8-.1 3.4-.7 4.7-1.8.8.1 1.6.2 2.4.2 5 0 9-3.3 9-7.5S18 5 13 5z"/></symbol>
  <symbol id="i-tg" viewBox="0 0 26 26"><path d="M22 5 3.6 12.2l6 2.2L18 8.6l-6.4 7v5.2l3-3.4 4.4 3.2z"/></symbol>
  <symbol id="i-chiziq" viewBox="0 0 26 26"><path d="m16.8 3.9 5.3 5.3L9.2 22.1l-5.3-5.3zM13.6 7.1l2 2M10.4 10.3l2.8 2.8M7.2 13.5l2 2"/></symbol>
  <symbol id="i-ong" viewBox="0 0 26 26"><path d="m10 6 7 7-7 7"/></symbol>
  <symbol id="i-tugma" viewBox="0 0 26 26"><path d="M13 5v11M8.6 11.8 13 16.2l4.4-4.4M5.5 20.8h15"/></symbol>
</svg>

<header class="tepa">
  <a class="belgi" href="#bosh" aria-label="${e.nom}">${e.belgi}</a>
  <a class="shisha dumaloq" data-linza href="#" data-tel aria-label="Do‘konga qo‘ng‘iroq qilish" ${e.tel ? "" : "hidden"}><svg><use href="#i-tel"/></svg><span data-d="telefon">+998 77 444 44 13</span></a>
</header>

<main id="asosiy">
  <section class="sahifa" id="v-bosh" data-nom="Bosh sahifa">
    <div class="kirish">
      <picture class="kirish-rasm">
        <source media="(min-width: 700px)" srcset="/almaz/hero-d.webp" width="1920" height="1080">
        <img src="/almaz/hero-m.webp" width="1000" height="1500" alt="Olti tirnoqli moissanite toshli kumush uzuk" fetchpriority="high">
      </picture>
      <div class="kirish-matn">
        <h1 data-say="k1">${e.k1}</h1>
        <p data-say="k2">${e.k2}</p>
        <div class="tugmalar">
          <a class="tugma" href="#katalog">Katalogni ko‘rish</a>
          ${e.yozuv ? `<a class="tugma shisha" href="#ism">Ism yozdirish</a>` : e.tel ? `<a class="tugma shisha" data-tel href="#">Qo‘ng‘iroq qilish</a>` : ""}
        </div>
      </div>
    </div>

    <div class="bolim" ${e.turkum ? "" : "hidden"}>
      <h2>Nima qidiryapsiz?</h2>
      <div class="turkumlar" id="turkumlar"></div>
    </div>

    <div class="yozdir" ${e.yozuv ? "" : "hidden"}>
      <img src="/almaz/named.webp" width="800" height="1000" loading="lazy" alt="Mohira ismi yozilgan keng kumush uzuk">
      <div>
        <h2>Ismingiz uzukda qanday chiqishini ko‘ring</h2>
        <p>Yozing, shriftini tanlang va uzukni barmog‘ingiz bilan aylantiring. Yoqsa, shu ko‘rinishda buyurtma berasiz.</p>
        <form id="tez-ism" class="tez">
          <label class="yashirin" for="tez-matn">Uzukka yoziladigan ism</label>
          <input id="tez-matn" class="maydon" type="text" placeholder="Masalan, Mohira" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="go">
          <button class="tugma">3D ko‘rish</button>
        </form>
      </div>
    </div>

    <div class="kumush" ${e.moissanite === null ? "hidden" : ""}>
      <div class="bolim ikki">
        <div>
          <h2>Moissanite va olmos</h2>
          <p>Moissanite laboratoriyada o‘stiriladigan tosh. Yorug‘likni olmosdan kuchliroq sindiradi, shuning uchun jilosi rangliroq. Qattiqligi olmosga yaqin, har kuni taqishga chidaydi.</p>
          <a class="tugma toq" href="#katalog${e.moissanite ? "-" + e.moissanite : ""}">${e.asl ? "Moissanite uzuklar" : "Moissanite taqinchoqlar"}</a>
        </div>
        <dl class="solishtir">
          <div><dt>Yorug‘likni sindirishi</dt>
            <dd><i style="--k:100%"></i><b>2,65</b> moissanite</dd><dd><i style="--k:91%"></i><b>2,42</b> olmos</dd></div>
          <div><dt>Rangli jilosi (dispersiya)</dt>
            <dd><i style="--k:100%"></i><b>0,104</b> moissanite</dd><dd><i style="--k:42%"></i><b>0,044</b> olmos</dd></div>
          <div><dt>Qattiqligi, Moos shkalasi</dt>
            <dd><i style="--k:92.5%"></i><b>9,25</b> moissanite</dd><dd><i style="--k:100%"></i><b>10</b> olmos</dd></div>
        </dl>
      </div>
    </div>

    <div class="bolim">
      <div class="sarlavha-qator"><h2>Katalogdan</h2><a class="havola" href="#katalog">Hammasi <svg><use href="#i-ong"/></svg></a></div>
      <div class="lenta" id="lenta" tabindex="0" role="group" aria-label="Katalogdan tanlangan mahsulotlar"></div>
    </div>

    <div class="bolim yetkaz">
      <h2>${e.yetSarlavha}</h2>
      <ul>
        ${e.yetkazish}
      </ul>
    </div>

    <footer class="oyoq">
      <b>${e.nom}</b>
      ${e.manzil ? `<span>${e.asl ? "Toshkent, " : ""}<span data-d="manzil"></span></span>` : ""}
      ${e.tel ? `<a data-tel href="#" data-d="telefon"></a>` : ""}
      ${e.kanal ? `<a target="_blank" rel="noopener" href="https://www.instagram.com/${e.kanal}/">Instagram</a>` : ""}${e.tg ? `<a target="_blank" rel="noopener" href="https://t.me/${e.tg}">Telegram</a>` : ""}
    </footer>
  </section>
  <section class="sahifa ichki" id="v-katalog" data-nom="Katalog" hidden>
    <h1 tabindex="-1">Katalog</h1>
    <div class="qidiruv shisha">
      <svg><use href="#i-qidir"/></svg>
      <label class="yashirin" for="qidir">Mahsulot qidirish</label>
      <input id="qidir" type="search" placeholder="${e.qidir}" autocomplete="off" enterkeyhint="search">
    </div>
    <div class="chiplar" id="chiplar" role="group" aria-label="Turkumlar"></div>
    <div class="tor" id="tor" aria-live="polite"></div>
    <p class="izoh">${e.asl ? "Rasmlar 3D namuna. Aniq model, narx va mavjud o‘lchamni buyurtma paytida tasdiqlaymiz." : ""}</p>
  </section>
  <section class="sahifa ichki ism" id="v-ism" data-nom="Ism yozish" hidden>
    <h1 tabindex="-1">Ism yozish</h1>
    <div class="ustaxona">
      <div class="sahna">
        <canvas id="uzuk3d" aria-label="Yozuvli uzukning 3D ko‘rinishi. Aylantirish uchun suring."></canvas>
        <img id="uzuk-zaxira" src="/almaz/named.webp" alt="" hidden>
      </div>
      <form class="sozlama shisha" id="ism-forma">
        <div class="qator">
          <label for="ism-matn">Yozuv</label><output id="ism-qoldi"></output>
          <input id="ism-matn" class="maydon" type="text" value="Mohira" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="done">
          <div class="belgilar" role="group" aria-label="Belgi qo‘shish"><button type="button" data-belgi="♥" aria-label="Yurak belgisi">♥</button><button type="button" data-belgi="∞" aria-label="Cheksizlik belgisi">∞</button><button type="button" data-belgi="&amp;" aria-label="Va belgisi">&amp;</button></div>
        </div>
        <fieldset class="qator"><legend>Shrift</legend><div class="segment shriftlar" id="ism-shrift"></div></fieldset>
        <fieldset class="qator"><legend>Kengligi</legend><div class="segment" id="ism-kenglik"></div></fieldset>
        <div class="qator"><div class="sarlavha-qator"><label for="ism-olcham">O‘lcham</label><button type="button" class="havola" data-olchov>O‘lchamni bilib olish</button></div>
          <select id="ism-olcham" class="maydon"></select></div>
        <button class="tugma keng">Savatga qo‘shish</button>
        <p class="izoh">3D ko‘rinish namuna. Yozuvni ishlashdan oldin siz bilan tasdiqlaymiz.</p>
      </form>
    </div>
  </section>
  <section class="sahifa ichki" id="v-savat" data-nom="Savat" hidden>
    <h1 tabindex="-1">Savat</h1>
    <div class="bosh-savat" id="savat-bosh">
      <img src="/almaz/plain.webp" width="800" height="1000" loading="lazy" alt="">
      <p>Savat hozircha bo‘sh.</p>
      <a class="tugma" href="#katalog">Katalogni ko‘rish</a>
    </div>
    <div class="savat" id="savat-tola" hidden>
      <ul id="savat-royxat"></ul>
      <form class="sozlama shisha" id="buyurtma" novalidate>
        <div class="qator"><label for="b-ism">Ismingiz</label><input id="b-ism" class="maydon" type="text" autocomplete="name" enterkeyhint="next"><p class="xato" id="x-ism" hidden>Ismingizni yozing.</p></div>
        <div class="qator"><label for="b-tel">Telefon</label><input id="b-tel" class="maydon" type="tel" inputmode="tel" autocomplete="tel" placeholder="+998 90 123 45 67" enterkeyhint="next"><p class="xato" id="x-tel" hidden>Raqamni to‘liq yozing: +998 va 9 ta raqam.</p></div>
        <fieldset class="qator"><legend>Yetkazish</legend><div class="segment tik" id="b-yetkaz"></div></fieldset>
        <div class="qator" id="b-hudud-q" hidden><label for="b-hudud">Hudud</label><select id="b-hudud" class="maydon"></select><p class="xato" id="x-hudud" hidden>Hududni tanlang.</p></div>
        <div class="qator" id="b-manzil-q"><label for="b-manzil">Manzil</label><input id="b-manzil" class="maydon" type="text" autocomplete="street-address" maxlength="140" enterkeyhint="next"><p class="xato" id="x-manzil" hidden>Manzilni yozing.</p></div>
        <fieldset class="qator" id="b-tolov-q" hidden><legend>To‘lov</legend><div class="segment tik" id="b-tolov"></div></fieldset>
        <div class="qator"><label for="b-izoh">Izoh</label><textarea id="b-izoh" class="maydon" rows="2" maxlength="200" placeholder="Bilak uzunligi, ikkinchi uzuk o‘lchami…"></textarea></div>
        <div class="qator" id="b-kod-q" hidden><label for="b-kod">Promokod, bo‘lsa</label><div class="tez"><input id="b-kod" class="maydon" type="text" autocomplete="off" autocapitalize="characters"><button type="button" class="tugma ikkinchi" id="b-qolla">Qo‘llash</button></div><p class="xato" id="x-kod" hidden></p></div>
        <div class="jami" id="jami"></div><p class="xato" id="x-umum" role="alert" hidden></p>
        <button class="tugma keng">Buyurtmani yuborish</button>
      </form>
    </div>
  </section>
  <section class="sahifa ichki" id="v-dokon" data-nom="Do‘kon" hidden>
    <h1 tabindex="-1">Do‘kon</h1>
    <div class="aloqa">
      <div class="aloqa-asosiy">
        ${e.manzil ? `<p class="yirik"><span data-d="manzil"></span></p>` : ""}
        <p id="ish-vaqti" hidden></p>
        ${e.tel ? `<p><a class="yirik raqam" data-tel href="#" data-d="telefon"></a></p>` : ""}
        <div class="tugmalar">${e.manzil ? `<a class="tugma" id="xarita" href="#" target="_blank" rel="noopener">Xaritada ochish</a>` : ""}${e.tel ? `<a class="tugma shisha" data-tel href="#">Qo‘ng‘iroq qilish</a>` : ""}</div>
      </div>
      <ul class="royxat">
        <li ${e.insta ? "" : "hidden"}><a id="dm" target="_blank" rel="noopener" href="https://ig.me/m/almaz.zakaz"><svg><use href="#i-sms"/></svg><span><b>Instagramda yozish</b>Buyurtma va savollar uchun</span><svg class="ong"><use href="#i-ong"/></svg></a></li>
        <li id="tg-qator" hidden><a id="tg" target="_blank" rel="noopener" href="#"><svg><use href="#i-tg"/></svg><span><b>Telegram</b>Tezkor javob</span><svg class="ong"><use href="#i-ong"/></svg></a></li>
        <li ${e.insta ? "" : "hidden"}><a id="fikr" target="_blank" rel="noopener" href="https://www.instagram.com/almaz.zakaz/"><svg><use href="#i-insta"/></svg><span>${e.asl ? "<b>Mijozlar fikri va videolar</b>Instagramdagi saqlangan storislar" : "<b>Instagram sahifamiz</b>Yangi modellar va suratlar"}</span><svg class="ong"><use href="#i-ong"/></svg></a></li>
        <li ${e.uzuk ? "" : "hidden"}><button data-olchov><svg><use href="#i-chiziq"/></svg><span><b>Uzuk o‘lchamini bilib olish</b>Ip va chizg‘ich kifoya</span><svg class="ong"><use href="#i-ong"/></svg></button></li>
        <li id="ornat-qator" ${e.jonli ? "" : "hidden"}><button id="ornat"><svg><use href="#i-tugma"/></svg><span><b>Telefonga ilova qilib o‘rnatish</b>Bosh ekrandan bir bosishda ochiladi</span><svg class="ong"><use href="#i-ong"/></svg></button></li>
      </ul>
    </div>
    <div class="parvarish" ${e.kumush ? "" : "hidden"}>
      <h2>Kumush yaltirab turishi uchun</h2>
      <ul>
        <li><b>Quruq saqlang.</b> Dush, hovuz va dengizdan oldin yechib qo‘ying.</li>
        <li><b>Atirdan keyin taqing.</b> Atir va krem kumushni tezroq qoraytiradi.</li>
        <li><b>Yumshoq mato bilan arting.</b> Qoraygan joy odatda shu bilan ketadi.</li>
        <li><b>Alohida soling.</b> Yopiq xaltachada havo kam tegadi, tirnalmaydi.</li>
      </ul>
    </div>
  </section>
</main>

<nav class="panel shisha" id="panel" data-linza aria-label="Asosiy menyu">
  <span class="tomchi" aria-hidden="true"></span>
  <a href="#bosh" draggable="false"><svg><use href="#i-uy"/></svg><span>Asosiy</span></a>
  <a href="#katalog" draggable="false"><svg><use href="#i-katalog"/></svg><span>Katalog</span></a>
  <a href="#ism" draggable="false" ${e.yozuv ? "" : "hidden"}><svg><use href="#i-yozuv"/></svg><span>Ism yozish</span></a>
  <a href="#savat" draggable="false"><svg><use href="#i-savat"/></svg><span>Savat</span><em id="nishon" hidden></em></a>
  <a href="#dokon" draggable="false"><svg><use href="#i-dokon"/></svg><span>Do‘kon</span></a>
</nav>
<dialog tabindex="-1" class="varaq mahsulot" id="d-mahsulot" aria-labelledby="m-nom">
  <div class="varaq-ich">
    <div class="m-rasm" data-ushla><img id="m-rasm" src="data:," alt="" draggable="false"><div class="m-suratlar" id="m-suratlar" hidden></div></div>
    <form class="m-matn" id="m-forma">
      <h2 id="m-nom"></h2>
      <p class="m-narx" id="m-narx"></p>
      <p id="m-tavsif"></p>
      <p class="m-proba" id="m-proba"></p>
      <fieldset class="qator" id="m-rang-q" hidden><legend>Rang</legend><div class="olchamlar" id="m-rang"></div></fieldset>
      <fieldset class="qator" id="m-olcham-q"><legend id="m-olcham-nom">O‘lcham</legend><div class="olchamlar" id="m-olcham"></div><button type="button" class="havola" id="m-bilmay" data-olchov>O‘lchamni bilmayman</button></fieldset>
      <div class="qator" id="m-yozuv-q"><label for="m-yozuv">Yozuv (ixtiyoriy)</label><input id="m-yozuv" class="maydon" type="text" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="done"></div>
      <button class="tugma keng" id="m-qosh">Savatga qo‘shish</button>
    </form>
  </div>
  <button class="yop shisha dumaloq" data-yop aria-label="Yopish"><svg><use href="#i-yop"/></svg></button>
</dialog>

<dialog tabindex="-1" class="varaq kichik" id="d-olchov" aria-labelledby="o-nom">
  <div class="varaq-ich">
    <div class="tutqich" data-ushla></div>
    <h2 id="o-nom">Uzuk o‘lchamini bilib olish</h2>
    <ol><li>Barmog‘ingiz asosini ip bilan bir marta o‘rang.</li><li>Ip uchi yetgan joyni belgilang.</li><li>Ipni chizg‘ichga qo‘yib, uzunligini shu yerda tanlang.</li></ol>
    <div class="olchov">
      <svg viewBox="0 0 200 200" aria-hidden="true"><circle id="o-doira" cx="100" cy="100" r="70"/></svg>
      <p><output id="o-natija">17</output><span>o‘lcham</span></p>
    </div>
    <label for="o-mm">Ip uzunligi: <b id="o-mm-k">53 mm</b></label>
    <input id="o-mm" type="range" min="47" max="69" step="0.5" value="53.5">
    <p class="izoh">Barmoq kechqurun biroz yo‘g‘onlashadi, shu paytda o‘lchash aniqroq. Ikki o‘lcham orasida qolsangiz, kattasini oling.</p>
    <button class="tugma keng" id="o-tanla" type="button">Shu o‘lchamni tanlash</button>
  </div>
  <button class="yop shisha dumaloq" data-yop aria-label="Yopish"><svg><use href="#i-yop"/></svg></button>
</dialog>

<dialog tabindex="-1" class="varaq kichik" id="d-yuborish" aria-labelledby="y-nom">
  <div class="varaq-ich">
    <div class="tutqich" data-ushla></div>
    <h2 id="y-nom"></h2>
    <p id="y-izoh"></p>
    <pre id="y-matn"></pre>
    <a class="tugma keng" id="y-insta" target="_blank" rel="noopener" href="#">Nusxa olib, Instagramga o‘tish</a>
    <a class="tugma keng ikkinchi" id="y-tg" target="_blank" rel="noopener" href="#" hidden>Telegramda yuborish</a>
    <a class="tugma keng ikkinchi" id="y-sms" href="#">SMS orqali yuborish</a>
    <p class="izoh" id="y-holat" role="status">Instagramda suhbat ochilgach, matnni xabar maydoniga qo‘ying.</p>
  </div>
  <button class="yop shisha dumaloq" data-yop aria-label="Yopish"><svg><use href="#i-yop"/></svg></button>
</dialog>

<dialog tabindex="-1" class="varaq kichik" id="d-ornat" aria-labelledby="r-nom">
  <div class="varaq-ich">
    <div class="tutqich" data-ushla></div>
    <h2 id="r-nom">Ilova qilib o‘rnatish</h2>
    <ol id="r-qadam"></ol>
  </div>
  <button class="yop shisha dumaloq" data-yop aria-label="Yopish"><svg><use href="#i-yop"/></svg></button>
</dialog>

<div class="xabar shisha" id="xabar" role="status" hidden></div>`;
