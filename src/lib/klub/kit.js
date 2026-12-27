/* eslint-disable */
// @ts-nocheck
// BeZone Gaming sayti va admin panelining umumiy qismi: belgilar, varaqlar, g'ildirak, shisha panel, matnlar. Asl saytning o'z kodi;
// farqi: hamma narsa o'z qutisi (env.root) ichida yashaydi, matnlar egasining klubiga moslanadi.
import { local, dayStart, hourOf, money, seatName, H, D } from './pricing';

// Saytdagi barcha matn shu yerda. Narx, soat va joy soni yozilmaydi: ular katalogdan olinadi, shuning uchun admin o‘zgartirsa matn ham mos turadi.
const packs = z => Object.keys(z.packs || {});
export const TEXTS = {
  uz: {
    home: 'Asosiy', prices: 'Narxlar', games: 'O‘yinlar', tickets: 'Chiptalar', book: 'Bron', lang: 'Русский', call: 'Bog‘lanish', close: 'Yopish', back: 'Orqaga',
    sum: 'so‘m', hr: 'soat', night: 'Tungi', from: m => `soatiga ${m} so‘mdan`,
    h1: 'Joyingizni oldindan band qiling', lead: 'Zaldan o‘zingizga yoqqan kompyuterni tanlang, vaqtini belgilang va kelib o‘ynang. Toshkentda 2 ta filial, kecha-yu kunduz ochiq.',
    pick: 'Joy band qilish', seeprices: 'Narxlarni ko‘rish', open: 'Onlayn bron uchun bo‘sh', openN: (b, n) => `${b} ${n} ta`, walk: 'Zallarni aylanib chiqing',
    stop: {
      middle: z => `Klubning eng katta zali.${z.day ? ` Soat ${z.day.from}:00 dan ${z.day.to}:00 gacha arzonroq.` : ''}`,
      vip1: z => `Ikkita alohida zal, har birida ${z.seats} tadan joy.${z.hz ? ` Monitorlari ${z.hz} Hz.` : ''}`,
      top: z => packs(z).length ? `Uzoq o‘ynaydiganlar uchun: ${packs(z).join(' va ')} soatlik paketlar${z.night ? ' hamda tungi paket' : ''} bor.` : 'Uzoq o‘ynaydiganlar uchun qulay zal.',
      pro: () => 'Jamoaviy mashg‘ulot uchun: joylar 5 tadan yonma-yon.',
      ps5: z => `Katta ekran, charm divan va ${z.seats} ta konsol. Do‘stlar bilan futbol va jang o‘yinlari uchun.`,
      kino: () => 'Katta ekranli alohida xona. Konsolda o‘ynang yoki film tomosha qiling.',
    },
    askspec: 'Xarakteristikasini admindan so‘rang', bookzone: z => `Joy band qilish: ${z}`, forroom: 'butun xona uchun', forcons: 'bitta konsol uchun',
    gamesT: 'Klubdagi o‘yinlar', allgames: 'Hamma o‘yinlar', news: 'E’lonlar', moreT: 'Klubda yana nimalar bor',
    more: [['cup', 'Bar', 'Ichimlik va gazaklar. Buyurtmani chiptangizdan ham berasiz.'], ['mic', 'Striming xonasi', 'Jonli efir uchun alohida xona.'], ['dice', 'Stol o‘yinlari', 'Ekrandan dam olish uchun alohida joy.'], ['cake', 'Tug‘ilgan kun', 'Bayramingizni klubda o‘tkazing. Narxini admin aytadi.'], ['keyboard', 'O‘z qurilmangiz', 'O‘z sichqoncha va klaviaturangizni olib kelishingiz mumkin.'], ['hanger', 'Garderob', 'Ustki kiyim va sumkangizni topshirib qo‘yasiz.']], askadmin: 'Admindan so‘rash',
    brT: 'Ikki filial, 24/7', br24: 'Har kuni 24 soat ochiq', route: 'Xaritada ochish', brbook: 'Shu filialda band qilish', pcs: 'ta kompyuter',
    appT: 'Saytni ilova qilib o‘rnating', appP: 'App Store yoki Google Play kerak emas. Bosh ekranga qo‘shsangiz, to‘liq ekranda ochiladi va chiptangiz internetsiz ham ko‘rinadi.', install: 'O‘rnatish', installed: 'Ilova o‘rnatilgan', iosT: 'iPhone’ga o‘rnatish', ios: ['Safari’da pastdagi «Ulashish» tugmasini bosing', '«Bosh ekranga qo‘shish» qatorini tanlang', '«Qo‘shish» tugmasini bosing. Tayyor!'], andT: 'Telefonga o‘rnatish', and: ['Brauzerning ⋮ menyusini oching', '«Bosh ekranga qo‘shish» yoki «Ilovani o‘rnatish» ni tanlang', 'Tasdiqlang. Tayyor!'],
    faqT: 'Ko‘p so‘raladigan savollar', faq: [
      ['Qanday to‘layman?', 'Klubning o‘zida, naqd pul yoki karta bilan. Joy band qilayotganda pul olinmaydi.'],
      ['Bronni bekor qilish mumkinmi?', 'Ha. «Chiptalar» bo‘limida «Bekor qilish» tugmasini bosing, joy shu zahoti bo‘shaydi.'],
      ['Naushnik yoki kompyuter ishlamasa-chi?', 'Joyingizdan turmang. Chiptangizdagi «Adminni chaqirish» bo‘limida muammoni tanlang: admin joy raqamingizni ko‘radi va oldingizga keladi.'],
      ['O‘z akkauntim bo‘lmasa-chi?', 'Klub akkauntlari bor, admindan so‘rang.'],
      ['Qanday qilib arzonroq o‘ynayman?', '«Narxlar» bo‘limida kelish vaqti va soatni belgilang. Sayt paketlarni o‘zi hisoblab, eng arzon zonani ko‘rsatadi.']],
    footer: 'Toshkentdagi kompyuter klubi',
    prT: 'Necha soat o‘ynaysiz?', prP: 'Vaqtni belgilang, eng arzon paketni sayt o‘zi hisoblaydi.', arrive: 'Kelish vaqti', hours: 'Necha soat', people: 'Necha kishi', cheapest: 'Eng arzoni', board: 'Narxlar jadvali', dayp: (a, b) => `${a}:00–${b}:00`, per1: 'Narxlar bir kishi uchun. PlayStation 5 va kinozal narxi butun konsol yoki xona uchun.', tapbook: 'Band qilish uchun zonani tanlang.',
    lHour: (n, p) => `${n} soat × ${p}`, lDay: (n, p) => `${n} soat × ${p}, kunduzgi narx`, lPack: (h, n) => n > 1 ? `${h} soatlik paket, ${n} marta` : `${h} soatlik paket`, lNight: 'Tungi paket', saves: s => `${s} so‘m tejaysiz`,
    gT: 'Bugun nima o‘ynaymiz?', search: 'O‘yin nomi', all: 'Hammasi', kinds: { shuter: 'Shuter', moba: 'MOBA', br: 'Battle royale', sport: 'Sport', jang: 'Jang', ochiq: 'Ochiq dunyo' }, nogame: 'Bunday o‘yin ro‘yxatda yo‘q', nogameP: 'Klubda bor-yo‘qligini admindan so‘rang.', asktg: 'Telegram’da so‘rash', gameq: g => `Salom! Klubda ${g} o‘yini bormi?`, team: n => n === 1 ? 'Yakka o‘yin' : `${n} kishilik jamoa`, versus: 'Bitta ekranda ikki kishi', best: 'Tavsiyamiz', gbook: n => n > 1 ? `${n} ta yonma-yon joy topish` : 'Joy tanlash', legal: 'O‘yin nomlari va logotiplari o‘z egalariga tegishli.',
    why: { fast: z => z.hz > 144 ? `Tezkor o‘yin: ${z.hz} Hz monitorda harakat silliqroq ko‘rinadi.` : 'Tezkor o‘yin uchun kuchli kompyuter kerak.', calm: () => 'Bu o‘yin uchun shu zaldagi kompyuterlar yetarli.', open: () => 'Grafikasi og‘ir o‘yin, kuchliroq videokarta kerak.', sofa: () => 'Divanda, katta ekran oldida ikki kishi o‘ynashga qulay.' },
    bT: 'Joy band qilish', branch: 'Filial', zone: 'Zona', time: 'Vaqt', seats: 'Joy', ok: 'Tasdiq', step: (a, b) => `${a}-qadam, jami ${b} ta`,
    w: { zona: 'Zonani tanlang', vaqt: 'Qachon kelasiz?', joy: 'Joyingizni tanlang', tasdiq: 'Tekshiring va tasdiqlang' },
    freenow: n => n ? `Hozir ${n} ta bo‘sh` : 'Hozir bo‘sh joy yo‘q', freeroom: n => n ? 'Hozir bo‘sh' : 'Hozir band', soonest: h => `Eng yaqin: ${h}`, tonight: 'Shu tun', until: h => `${h} gacha`, nightw: 'Tungi',
    today: 'Bugun', tomorrow: 'Ertaga', wd: ['Yak', 'Dush', 'Sesh', 'Chor', 'Pay', 'Jum', 'Shan'], mo: ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'], date: (d, m) => `${d}-${m}`, hs: h => `${h} soat`, day: 'Kun', start: 'Boshlanish vaqti', dur: 'Davomiyligi',
    more1: (h, p) => `Yana ${h} soat atigi ${p} so‘m`, more1b: 'Qo‘shish',
    free: 'bo‘sh', busy: 'band', chosen: 'siz tanlagan', left: n => n ? `${n} ta joy bo‘sh` : 'Bo‘sh joy yo‘q', count: 'Nechta joy kerak', find: 'Yonma-yon topish', nofind: n => `Bu vaqtda ${n} ta bo‘sh joy yo‘q`, full: 'Bu vaqtda bo‘sh joy yo‘q', fullP: 'Boshqa vaqtni yoki zonani tanlang.', near: (h, n) => `${h}, ${n} ta joy`, max: 'Bitta bronda ko‘pi bilan 10 ta joy bo‘ladi', noneSel: 'Xaritadan joyni bosing', screen: 'Ekran', seat: 'Joy', seatw: n => `${n}-joy`, chgtime: 'Vaqtni o‘zgartirish',
    next: { zona: 'Vaqtni tanlash', vaqt: 'Joyni tanlash', joy: 'Davom etish', tasdiq: 'Band qilish' }, total: 'Jami', name: 'Ismingiz', phone: 'Telefon raqamingiz', note: 'Izoh, ixtiyoriy', noteph: 'Masalan: 10 daqiqa kechikaman', headset: 'Naushnik tekshirilsin', headsetp: 'Admin kelishingizdan oldin tekshirib qo‘yadi', adult: '18 yoshdaman yoki ota-onam bilan kelaman', adultp: 'Soat 22:00 dan 06:00 gacha bo‘lgan bronlar uchun', payat: 'To‘lov klubda, naqd yoki karta bilan. Hozir pul olinmaydi.', sending: 'Yuborilmoqda…',
    e: { name: 'Ismingizni yozing', phone: 'Telefon raqamini to‘liq yozing: +998 va yana 9 ta raqam', time: 'Bu vaqt o‘tib ketdi, boshqasini tanlang', taken: s => `${s}: bu joyni hozirgina band qilishdi. Boshqasini tanlang`, many: 'Bu raqamda 4 ta faol bron bor. Avval bittasini bekor qiling', slow: 'Juda ko‘p urinish bo‘ldi. Birozdan keyin qayta urining', net: 'Server bilan aloqa yo‘q', state: 'Bu bronni endi o‘zgartirib bo‘lmaydi', adult: 'Tungi bron uchun yoshingizni tasdiqlang', other: 'Xatolik yuz berdi. Qayta urinib ko‘ring' }, viatg: 'Telegram orqali yuborish', offline: 'Joylar holatini olib bo‘lmadi. Internetni tekshiring: ma’lumot 20 soniyada yangilanadi.',
    tT: 'Chiptalarim', none: 'Hali bron yo‘q', noneP: 'Joy band qilsangiz, QR-kodli chiptangiz shu yerda turadi.', st: { new: 'Admin tasdig‘i kutilmoqda', ok: 'Tasdiqlandi', in: 'Klubdasiz', done: 'Yakunlandi', no: 'Bekor qilingan', miss: 'Kelmadingiz', exp: 'Vaqti o‘tdi' }, line: ['Yuborildi', 'Tasdiqlandi', 'Klubda', 'Yakunlandi'],
    startsin: 'Boshlanishiga', endsin: 'Tugashiga', dys: 'kun', hh: 'soat', mm: 'daq', showqr: 'Kelganda adminga ko‘rsating', sendtg: 'Telegram’da yuborish', cal: 'Taqvimga qo‘shish', share: 'Ulashish', cancel: 'Bekor qilish', cancelQ: 'Bron bekor qilinsinmi?', cancelP: 'Joy darhol boshqalar uchun ochiladi.', yescancel: 'Ha, bekor qilinsin', keep: 'Yo‘q, qolsin', cancelled: 'Bron bekor qilindi', past: 'Oldingi bronlar', again: 'Yana band qilish', guest: 'Mehmon',
    svcT: 'Adminni chaqirish', svcP: 'Joyingizdan turmang, admin oldingizga keladi.', svc: { headset: 'Naushnik kerak', pc: 'Kompyuter qotib qoldi', bar: 'Bardan buyurtma', time: 'Vaqtni uzaytirish', admin: 'Boshqa savol' }, called: 'Adminga xabar bordi', done: 'Bron yuborildi', copied: 'Nusxa olindi', msg: (c, z, s, w, p) => `Salom! ${c ? `Bron ${c}` : 'Joy band qilmoqchiman'}: ${z}, ${s}, ${w}. Jami ${p} so‘m.`, askmsg: 'Salom! Savolim bor: ',
  },
  ru: {
    home: 'Главная', prices: 'Цены', games: 'Игры', tickets: 'Билеты', book: 'Бронь', lang: 'O‘zbekcha', call: 'Связаться', close: 'Закрыть', back: 'Назад',
    sum: 'сум', hr: 'час', night: 'Ночь', from: m => `от ${m} сум в час`,
    h1: 'Займите своё место заранее', lead: 'Выберите компьютер на схеме зала, укажите время и приходите играть. 2 филиала в Ташкенте, открыто круглосуточно.',
    pick: 'Забронировать место', seeprices: 'Посмотреть цены', open: 'Свободно для онлайн-брони', openN: (b, n) => `${b} ${n}`, walk: 'Пройдитесь по залам',
    stop: {
      middle: z => `Самый большой зал клуба.${z.day ? ` С ${z.day.from}:00 до ${z.day.to}:00 дешевле.` : ''}`,
      vip1: z => `Два отдельных зала, по ${z.seats} мест в каждом.${z.hz ? ` Мониторы ${z.hz} Гц.` : ''}`,
      top: z => packs(z).length ? `Для долгой игры: есть пакеты на ${packs(z).join(' и ')} ч${z.night ? ' и ночной пакет' : ''}.` : 'Удобный зал для долгой игры.',
      pro: () => 'Для командных тренировок: места рядом, по 5 в ряд.',
      ps5: z => `Большой экран, кожаный диван и консоли: ${z.seats}. Для футбола и файтингов с друзьями.`,
      kino: () => 'Отдельная комната с большим экраном. Играйте на консоли или смотрите фильм.',
    },
    askspec: 'Характеристики уточните у админа', bookzone: z => `Забронировать место: ${z}`, forroom: 'за всю комнату', forcons: 'за одну консоль',
    gamesT: 'Игры в клубе', allgames: 'Все игры', news: 'Объявления', moreT: 'Что ещё есть в клубе',
    more: [['cup', 'Бар', 'Напитки и закуски. Заказать можно и из своего билета.'], ['mic', 'Комната для стримов', 'Отдельная комната для прямых эфиров.'], ['dice', 'Настольные игры', 'Отдельное место, чтобы отдохнуть от экрана.'], ['cake', 'День рождения', 'Отметьте праздник в клубе. Цену назовёт админ.'], ['keyboard', 'Свои девайсы', 'Можно принести свою мышь и клавиатуру.'], ['hanger', 'Гардероб', 'Верхнюю одежду и сумку можно сдать.']], askadmin: 'Спросить админа',
    brT: 'Два филиала, 24/7', br24: 'Открыто каждый день, 24 часа', route: 'Открыть на карте', brbook: 'Забронировать в этом филиале', pcs: 'компьютеров',
    appT: 'Установите сайт как приложение', appP: 'App Store и Google Play не нужны. Добавьте на главный экран: сайт откроется на весь экран, а билет будет виден даже без интернета.', install: 'Установить', installed: 'Приложение установлено', iosT: 'Установка на iPhone', ios: ['В Safari нажмите «Поделиться» внизу', 'Выберите «На экран „Домой“»', 'Нажмите «Добавить». Готово!'], andT: 'Установка на телефон', and: ['Откройте меню браузера ⋮', 'Выберите «Добавить на главный экран» или «Установить приложение»', 'Подтвердите. Готово!'],
    faqT: 'Частые вопросы', faq: [
      ['Как оплатить?', 'В клубе, наличными или картой. При бронировании деньги не списываются.'],
      ['Можно ли отменить бронь?', 'Да. В разделе «Билеты» нажмите «Отменить», и место сразу освободится.'],
      ['Что делать, если не работает гарнитура или компьютер?', 'Не вставайте с места. В билете, в разделе «Позвать админа», выберите проблему: админ увидит номер вашего места и подойдёт.'],
      ['А если у меня нет своего аккаунта?', 'Есть клубные аккаунты, спросите админа.'],
      ['Как играть дешевле?', 'В разделе «Цены» укажите время прихода и число часов. Сайт сам посчитает пакеты и покажет самую дешёвую зону.']],
    footer: 'Компьютерный клуб в Ташкенте',
    prT: 'Сколько часов играем?', prP: 'Укажите время, а самый выгодный пакет сайт посчитает сам.', arrive: 'Время прихода', hours: 'Сколько часов', people: 'Сколько человек', cheapest: 'Дешевле всего', board: 'Таблица цен', dayp: (a, b) => `${a}:00–${b}:00`, per1: 'Цены за одного человека. PlayStation 5 и кинозал: за консоль или комнату целиком.', tapbook: 'Чтобы забронировать, выберите зону.',
    lHour: (n, p) => `${n} ч × ${p}`, lDay: (n, p) => `${n} ч × ${p}, дневная цена`, lPack: (h, n) => n > 1 ? `Пакет ${h} ч, ${n} раза` : `Пакет ${h} ч`, lNight: 'Ночной пакет', saves: s => `Экономия ${s} сум`,
    gT: 'Во что играем сегодня?', search: 'Название игры', all: 'Все', kinds: { shuter: 'Шутер', moba: 'MOBA', br: 'Королевская битва', sport: 'Спорт', jang: 'Файтинг', ochiq: 'Открытый мир' }, nogame: 'Такой игры нет в списке', nogameP: 'Уточните у админа, есть ли она в клубе.', asktg: 'Спросить в Telegram', gameq: g => `Здравствуйте! Есть ли в клубе игра ${g}?`, team: n => n === 1 ? 'Одиночная игра' : `Команда из ${n}`, versus: 'Вдвоём за одним экраном', best: 'Советуем', gbook: n => n > 1 ? `Найти места рядом: ${n}` : 'Выбрать место', legal: 'Названия и логотипы игр принадлежат их владельцам.',
    why: { fast: z => z.hz > 144 ? `Быстрая игра: на мониторе ${z.hz} Гц движение плавнее.` : 'Для быстрой игры нужен мощный компьютер.', calm: () => 'Для этой игры хватит компьютеров этого зала.', open: () => 'Тяжёлая графика, нужна видеокарта посильнее.', sofa: () => 'Удобно играть вдвоём на диване перед большим экраном.' },
    bT: 'Бронирование', branch: 'Филиал', zone: 'Зона', time: 'Время', seats: 'Место', ok: 'Итог', step: (a, b) => `Шаг ${a} из ${b}`,
    w: { zona: 'Выберите зону', vaqt: 'Когда придёте?', joy: 'Выберите место', tasdiq: 'Проверьте и подтвердите' },
    freenow: n => n ? `Сейчас свободно: ${n}` : 'Сейчас мест нет', freeroom: n => n ? 'Сейчас свободно' : 'Сейчас занято', soonest: h => `Ближайшее: ${h}`, tonight: 'Этой ночью', until: h => `до ${h}`, nightw: 'Ночь',
    today: 'Сегодня', tomorrow: 'Завтра', wd: ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'], mo: ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'], date: (d, m) => `${d} ${m}`, hs: h => `${h} ч`, day: 'День', start: 'Время начала', dur: 'Длительность',
    more1: (h, p) => `Ещё ${h} ч всего за ${p} сум`, more1b: 'Добавить',
    free: 'свободно', busy: 'занято', chosen: 'ваш выбор', left: n => n ? `Свободно мест: ${n}` : 'Свободных мест нет', count: 'Сколько мест нужно', find: 'Найти рядом', nofind: n => `На это время нет ${n} свободных мест`, full: 'На это время мест нет', fullP: 'Выберите другое время или зону.', near: (h, n) => `${h}, мест: ${n}`, max: 'В одной брони не больше 10 мест', noneSel: 'Нажмите на место на схеме', screen: 'Экран', seat: 'Место', seatw: n => `Место ${n}`, chgtime: 'Изменить время',
    next: { zona: 'Выбрать время', vaqt: 'Выбрать место', joy: 'Продолжить', tasdiq: 'Забронировать' }, total: 'Итого', name: 'Ваше имя', phone: 'Номер телефона', note: 'Комментарий, по желанию', noteph: 'Например: опоздаю на 10 минут', headset: 'Проверить гарнитуру', headsetp: 'Админ проверит её до вашего прихода', adult: 'Мне есть 18 или я приду с родителями', adultp: 'Для брони с 22:00 до 06:00', payat: 'Оплата в клубе, наличными или картой. Сейчас деньги не списываются.', sending: 'Отправляем…',
    e: { name: 'Напишите имя', phone: 'Введите номер полностью: +998 и ещё 9 цифр', time: 'Это время уже прошло, выберите другое', taken: s => `${s}: это место только что заняли. Выберите другое`, many: 'На этот номер уже есть 4 активные брони. Сначала отмените одну', slow: 'Слишком много попыток. Попробуйте чуть позже', net: 'Нет связи с сервером', state: 'Эту бронь уже нельзя изменить', adult: 'Для ночной брони подтвердите возраст', other: 'Произошла ошибка. Попробуйте ещё раз' }, viatg: 'Отправить через Telegram', offline: 'Не удалось получить занятость мест. Проверьте интернет: данные обновляются каждые 20 секунд.',
    tT: 'Мои билеты', none: 'Броней пока нет', noneP: 'Забронируйте место, и здесь появится билет с QR-кодом.', st: { new: 'Ждёт подтверждения админа', ok: 'Подтверждено', in: 'Вы в клубе', done: 'Завершено', no: 'Отменено', miss: 'Вы не пришли', exp: 'Время прошло' }, line: ['Отправлено', 'Подтверждено', 'В клубе', 'Завершено'],
    startsin: 'До начала', endsin: 'До конца', dys: 'дн.', hh: 'ч', mm: 'мин', showqr: 'Покажите админу, когда придёте', sendtg: 'Отправить в Telegram', cal: 'Добавить в календарь', share: 'Поделиться', cancel: 'Отменить', cancelQ: 'Отменить бронь?', cancelP: 'Место сразу станет доступно другим.', yescancel: 'Да, отменить', keep: 'Нет, оставить', cancelled: 'Бронь отменена', past: 'Прошлые брони', again: 'Забронировать снова', guest: 'Гость',
    svcT: 'Позвать админа', svcP: 'Не вставайте с места, админ подойдёт к вам.', svc: { headset: 'Нужна гарнитура', pc: 'Завис компьютер', bar: 'Заказ из бара', time: 'Продлить время', admin: 'Другой вопрос' }, called: 'Админ получил сообщение', done: 'Бронь отправлена', copied: 'Скопировано', msg: (c, z, s, w, p) => `Здравствуйте! ${c ? `Бронь ${c}` : 'Хочу забронировать'}: ${z}, ${s}, ${w}. Итого ${p} сум.`, askmsg: 'Здравствуйте! Есть вопрос: ',
  },
};
// O‘yinlar ro‘yxati. Klubda qaysilari borligini Admin > Sozlamalar > O‘yinlar bo‘limida belgilaysiz.
// logo: public/img/games ichidagi fayl. w: kartadagi logo kengligi, %. bg: karta ranglari. ghost: orqa fondagi belgi va rangi.
export const GAMES = [
  { id: 'cs2', name: 'Counter-Strike 2', kind: 'shuter', team: 5, zone: 'vip1', why: 'fast', logo: 'cs2.svg', w: 76, bg: ['#ffc24a', '#e07a10'], ghost: ['g-cs2.svg', '#7a3300'] },
  { id: 'dota2', name: 'Dota 2', kind: 'moba', team: 5, zone: 'middle', why: 'calm', logo: 'dota2.svg', w: 42, bg: ['#d9402b', '#5c0d0a'], ghost: ['dota2.svg', '#ff9a7a'] },
  { id: 'pubg', name: 'PUBG', kind: 'br', team: 4, zone: 'vip2', why: 'fast', logo: 'pubg.svg', w: 44, bg: ['#3b3a3f', '#121114'], ghost: ['pubg.svg', '#f7b500'] },
  { id: 'valorant', name: 'Valorant', kind: 'shuter', team: 5, zone: 'pro', why: 'fast', logo: 'valorant.svg', w: 60, bg: ['#ff5563', '#c0193a'], ghost: ['g-valorant.svg', '#5a0018'] },
  { id: 'fortnite', name: 'Fortnite', kind: 'br', team: 4, zone: 'middle', why: 'calm', logo: 'fortnite.svg', w: 72, bg: ['#36a5ff', '#5a22d8'], ghost: ['g-fortnite.svg', '#d7c4ff'] },
  { id: 'gta', name: 'GTA V', kind: 'ochiq', team: 1, zone: 'pro', why: 'open', logo: 'gta.svg', w: 58, bg: ['#4b9a52', '#0d3320'], ghost: ['gta.svg', '#b8f0a0'] },
  { id: 'fc', name: 'EA Sports FC', kind: 'sport', team: 2, zone: 'ps5', why: 'sofa', logo: 'fc.svg', w: 64, bg: ['#17472f', '#04120b'], ghost: ['fc.svg', '#21f58b'] },
  { id: 'lol', name: 'League of Legends', kind: 'moba', team: 5, zone: 'middle', why: 'calm', logo: 'lol.svg', w: 40, bg: ['#12506a', '#051825'], ghost: ['lol.svg', '#d9b45b'] },
  { id: 'mc', name: 'Minecraft', kind: 'ochiq', team: 1, zone: 'middle', why: 'calm', logo: 'mc.svg', w: 80, bg: ['#7cc651', '#2c6a24'], ghost: ['g-mc.svg', '#123c0c'] },
  { id: 'apex', name: 'Apex Legends', kind: 'br', team: 3, zone: 'vip1', why: 'fast', logo: 'apex.svg', w: 50, bg: ['#e2382c', '#6d0d12'], ghost: ['apex.svg', '#ffb199'] },
  { id: 'tekken', name: 'Tekken 8', kind: 'jang', team: 2, zone: 'ps5', why: 'sofa', logo: 'tekken.webp', w: 80, bg: ['#3a1a6b', '#0c0618'], ghost: ['tekken.webp', '#ff3d6e'] },
];

export function makeKit(env) {
let lang = env.lang === 'ru' ? 'ru' : 'uz';
const L = env.words ? { uz: { ...TEXTS.uz, ...env.words.uz }, ru: { ...TEXTS.ru, ...env.words.ru } } : TEXTS;
const getLang = () => lang;
const setLang = l => { lang = l; env.setLang?.(l); };
const t = (k, ...a) => { const v = k.split('.').reduce((o, p) => o?.[p], L[lang]); return typeof v === 'function' ? v(...a) : v ?? k; };
const tr = o => o?.[lang] || o?.uz || '';
const api = env.api;
const $ = (s, r = env.root) => r.querySelector(s), $$ = (s, r = env.root) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const calm = matchMedia('(prefers-reduced-motion:reduce)');
const buzz = (p = 8) => { try { navigator.vibrate?.(p); } catch {} };

const I = {
  home: 'M4 11l8-7 8 7v8a1.5 1.5 0 0 1-1.500 1.500H15v-6H9v6H5.500A1.500 1.500 0 0 1 4 19z', tag: 'M4 4h8l8.500 8.500-8 8L4 12zM8.500 8.500h.01', pad: 'M7.500 7h9a5 5 0 0 1 5 5.500l-.4 3.500a2.600 2.600 0 0 1-4.600 1.200L15 15.500H9l-1.500 1.700A2.600 2.600 0 0 1 2.900 16l-.4-3.500A5 5 0 0 1 7.500 7zM8 9.800v3.400M6.300 11.500h3.400M15.500 10.500h.01M17.500 12.800h.01', ticket: 'M4 6h16v4a2 2 0 0 0 0 4v4H4v-4a2 2 0 0 0 0-4zM14 6.500v2M14 11v2M14 15.500v2',
  seat: 'M8 3.500h8l1 9H7zM5 10.500v5h14v-5M12 15.500v3M7.500 20.500c1-1.500 2.500-2 4.500-2s3.500.5 4.500 2', phone: 'M5 4h4l1.500 4.500L8 10a12 12 0 0 0 6 6l1.500-2.500L20 15v4a1.500 1.500 0 0 1-1.500 1.500A15 15 0 0 1 3.500 5.500 1.500 1.500 0 0 1 5 4z', x: 'M6 6l12 12M18 6L6 18', pin: 'M12 21c5-5.500 7-8.500 7-11.500a7 7 0 0 0-14 0C5 12.500 7 15.500 12 21zM12 12a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z', search: 'M10.500 17a6.500 6.500 0 1 0 0-13 6.500 6.500 0 0 0 0 13zM15.500 15.500L20.500 20.500', share: 'M12 15V3.500M8 7l4-3.500L16 7M6 11H5v9.500h14V11h-1', cal: 'M4 6h16v14H4zM4 10.500h16M8 3.500V7M16 3.500V7', tg: 'M3 11.500L21 4l-3 16-6-4.500L9 19l-.5-5.500L17 7.500 6.500 13z', cup: 'M6 8h12l-1.500 12.500h-9zM5 8l1-3h12l1 3M12 5l1.500-3.500', mic: 'M12 14.500a3.500 3.500 0 0 0 3.500-3.500V6.500a3.500 3.500 0 0 0-7 0V11a3.500 3.500 0 0 0 3.500 3.500zM5.500 11a6.500 6.500 0 0 0 13 0M12 17.500v3.500', dice: 'M4 4h16v16H4zM8.500 8.500h.01M15.500 15.500h.01M12 12h.01M15.500 8.500h.01M8.500 15.500h.01', cake: 'M4 20.500h16v-8H4zM4 16c2 1.500 3.500 1.500 5.300 0 1.800 1.500 3.600 1.500 5.400 0 1.800 1.500 3.300 1.500 5.300 0M12 12.500V8M12 5.500c1.500-1 0-3 0-3s-1.500 2 0 3z', keyboard: 'M3 7h18v10H3zM7 10.500h.01M10.300 10.500h.01M13.700 10.500h.01M17 10.500h.01M8 14h8', hanger: 'M12 9.500V8a2.200 2.200 0 1 0-2.200-2.200M12 9.500l9 7.500H3z',
  headset: 'M4.500 15v-3a7.500 7.500 0 0 1 15 0v3M4.500 13.500h3v6h-1.500a1.500 1.500 0 0 1-1.500-1.500zM19.500 13.500h-3v6H18a1.500 1.500 0 0 0 1.500-1.500zM18 19.500c0 1.500-2 2-4.500 2', pc: 'M3.500 5h17v11h-17zM9 20h6M12 16v4', clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3.500 2', bell: 'M6 17V11a6 6 0 0 1 12 0v6l1.500 1.500h-15zM10 21h4', plus: 'M12 5v14M5 12h14', minus: 'M5 12h14', down: 'M12 4v14M6 12.500l6 6 6-6', check: 'M5 12.500l4.500 4.500L19 7.500', left: 'M14.500 5l-7 7 7 7', right: 'M9.500 5l7 7-7 7', chart: 'M4 20.500h16M7 17v-6M12 17V5M17 17V9', users: 'M9 11.500a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM2.500 20c.5-4 3-6 6.500-6s6 2 6.500 6M16 4.900a3.500 3.500 0 0 1 0 6.200M18 14.600c2 .8 3.200 2.700 3.500 5.400', gear: 'M12 15.500a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M5.300 18.700l2.100-2.100M16.600 7.400l2.100-2.100', dots: 'M5 12h.01M12 12h.01M19 12h.01', sound: 'M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11', mute: 'M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5', cash: 'M3 6.500h18v11H3zM12 14.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5zM6 12h.01M18 12h.01', card: 'M3 6h18v12.500H3zM3 10.500h18M6.500 15h4', move: 'M4 8.500h14M14.500 5L18 8.500 14.500 12M20 15.500H6M9.500 12L6 15.500 9.500 19', undo: 'M8.500 5L4 9.500 8.500 14M4 9.500h10a5.500 5.500 0 0 1 0 11H9', out: 'M14 4H5v16h9M10 12h11M17.500 8.500L21 12l-3.500 3.500', list: 'M9 6h11M9 12h11M9 18h11M4.500 6h.01M4.500 12h.01M4.500 18h.01', ig: 'M7.500 3.500h9a4 4 0 0 1 4 4v9a4 4 0 0 1-4 4h-9a4 4 0 0 1-4-4v-9a4 4 0 0 1 4-4zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17 7h.01',
};
const icon = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${I[n] || I.x}"/></svg>`;

/* ---------- xabarcha va varaq ---------- */
let toastT;
function toast(msg, ic = 'check') {
  let el = $('#toast'); el.innerHTML = icon(ic) + `<span>${esc(msg)}</span>`; el.classList.add('on');
  clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), 3200);
}
function sheet(html, { onOpen, label } = {}) {
  const d = document.createElement('dialog'); d.className = 'sheet'; d.setAttribute('aria-label', label || '');
  d.innerHTML = `<div class="grab" aria-hidden="true"></div><button class="round shut" type="button" aria-label="${t('close')}">${icon('x')}</button><div class="in">${html}</div>`;
  env.out.append(d); d.showModal(); document.documentElement.classList.add('kl-lock');
  let gone = false;
  const close = () => new Promise(ok => {
    if (gone) return ok(); gone = true; document.documentElement.classList.remove('kl-lock');
    d.style.transform = ''; d.classList.add('out'); setTimeout(() => { d.close(); d.remove(); ok(); }, calm.matches ? 0 : 260);
  });
  d.addEventListener('cancel', e => { e.preventDefault(); close(); });
  d.addEventListener('click', e => { if (e.target === d || e.target.closest('.shut')) close(); });
  // barmoq bilan pastga tortib yopish
  let y0 = null, y = 0, t0 = 0;
  const g = $('.grab', d);
  g.addEventListener('pointerdown', e => { y0 = e.clientY; t0 = e.timeStamp; g.setPointerCapture(e.pointerId); d.style.transition = 'none'; });
  g.addEventListener('pointermove', e => { if (y0 === null) return; y = Math.max(-14, e.clientY - y0); d.style.transform = `translateY(${y}px)`; });
  const up = e => { if (y0 === null) return; const v = y / Math.max(1, e.timeStamp - t0); y0 = null; d.style.transition = ''; y > 120 || v > .6 ? close() : d.style.transform = ''; y = 0; };
  g.addEventListener('pointerup', up); g.addEventListener('pointercancel', up);
  onOpen?.(d, close); return { el: d, close };
}

/* ---------- iOS uslubidagi g‘ildirak ---------- */
function wheel(el, label, onPick) {
  const ROW = 38; let items = [], cur = 0, timer, lock = false, held = false; // lock: g‘ildirakni dastur aylantiryapti, held: barmoq ustida
  el.classList.add('wheel'); el.tabIndex = 0; el.setAttribute('role', 'listbox'); el.setAttribute('aria-label', label);
  const paint = () => {
    const pos = el.scrollTop / ROW;
    [...el.children].forEach((li, i) => { const d = i - pos, a = Math.max(-3, Math.min(3, d)); if (Math.abs(d) > 4) return; li.style.transform = `rotateX(${a * -20}deg) scale(${1 - Math.abs(a) * .045})`; li.style.opacity = 1 - Math.min(.82, Math.abs(a) * .32); });
  };
  const mark = () => { [...el.children].forEach((li, i) => li.setAttribute('aria-selected', i === cur)); el.setAttribute('aria-activedescendant', el.id + '-' + cur); };
  const settle = () => {
    if (held) return; const i = Math.max(0, Math.min(items.length - 1, Math.round(el.scrollTop / ROW)));
    if (lock) { lock = false; if (i !== cur) { lock = true; to(cur); } return; } // yo‘lda to‘xtab qolsa ham noto‘g‘ri qiymat tanlanmaydi
    if (i !== cur) { cur = i; mark(); onPick(items[i].v); }
  };
  const mine = () => { lock = false; };
  el.addEventListener('touchstart', () => { held = true; lock = false; }, { passive: true }); el.addEventListener('pointerdown', mine); el.addEventListener('wheel', mine, { passive: true });
  for (const ev of ['touchend', 'touchcancel']) el.addEventListener(ev, e => { held = e.touches.length > 0; clearTimeout(timer); timer = setTimeout(settle, 140); }, { passive: true });
  let tickAt = 0;
  el.addEventListener('scroll', () => { requestAnimationFrame(paint); const i = Math.round(el.scrollTop / ROW); if (i !== tickAt) { tickAt = i; if (!lock) buzz(4); } clearTimeout(timer); timer = setTimeout(settle, 140); }, { passive: true });
  const to = (i, smooth) => { el.scrollTo({ top: i * ROW, behavior: smooth && !calm.matches ? 'smooth' : 'instant' }); };
  el.addEventListener('click', e => { const li = e.target.closest('li'), n = li ? [...el.children].indexOf(li) : -1; if (n < 0 || n === cur) return; cur = n; mark(); lock = true; to(n, true); onPick(items[n].v); });
  el.addEventListener('keydown', e => {
    const d = { ArrowDown: 1, ArrowUp: -1, PageDown: 4, PageUp: -4, Home: -999, End: 999 }[e.key]; if (!d) return; e.preventDefault();
    const n = Math.max(0, Math.min(items.length - 1, cur + d)); if (n === cur) return; cur = n; mark(); lock = true; to(n); paint(); onPick(items[n].v);
  });
  return {
    set(list, v) {
      const same = list.length === items.length && list.every((x, i) => x.v === items[i].v && x.t === items[i].t); items = list;
      if (!same) el.innerHTML = list.map((x, i) => `<li role="option" id="${el.id}-${i}">${esc(x.t)}</li>`).join('');
      const i = Math.max(0, list.findIndex(x => x.v === v)); cur = i; mark();
      if (Math.round(el.scrollTop / ROW) !== i) { lock = true; to(i, same); } requestAnimationFrame(paint);
    },
  };
}

/* ---------- Liquid Glass: chetlarda haqiqiy sinish (Chromium), qolganida blur ---------- */
const canBend = /Chrome\//.test(navigator.userAgent) && CSS.supports('backdrop-filter', 'blur(1px)') && !calm.matches;
let lensN = 0;
function lens(el, { bezel = 18, power = 46, blur = 2.500 } = {}) {
  if (!canBend) return;
  const id = 'kl-lens' + env.no + '-' + ++lensN, svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'defs'); svg.setAttribute('aria-hidden', 'true'); env.out.append(svg);
  let pw = 0, ph = 0;
  const make = () => {
    const w = Math.round(el.offsetWidth), h = Math.round(el.offsetHeight); if (!w || !h || (w === pw && h === ph)) return; pw = w; ph = h;
    const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'), im = g.createImageData(w, h), R = Math.min(h / 2, w / 2, parseFloat(getComputedStyle(el).borderTopLeftRadius) || h / 2);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const qx = Math.abs(x + .5 - w / 2) - (w / 2 - R), qy = Math.abs(y + .5 - h / 2) - (h / 2 - R), ax = Math.max(qx, 0), ay = Math.max(qy, 0), l = Math.hypot(ax, ay), d = R - l - Math.min(Math.max(qx, qy), 0);
      let nx, ny; if (l > .001) { nx = ax / l; ny = ay / l; } else if (qx > qy) { nx = 1; ny = 0; } else { nx = 0; ny = 1; }
      const k = Math.max(0, 1 - d / bezel), m = 1 - Math.sqrt(Math.max(0, 1 - k * k)), i = (y * w + x) * 4;
      im.data[i] = 128 - nx * Math.sign(x + .5 - w / 2) * m * 127; im.data[i + 1] = 128 - ny * Math.sign(y + .5 - h / 2) * m * 127; im.data[i + 2] = 128; im.data[i + 3] = 255;
    }
    g.putImageData(im, 0, 0);
    svg.innerHTML = `<filter id="${id}" x="0" y="0" width="${w}" height="${h}" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feImage href="${c.toDataURL()}" x="0" y="0" width="${w}" height="${h}" result="m"/><feGaussianBlur in="SourceGraphic" stdDeviation="${blur}" result="b"/>
      <feDisplacementMap in="b" in2="m" scale="${power}" xChannelSelector="R" yChannelSelector="G" result="r"/><feDisplacementMap in="b" in2="m" scale="${power * .86}" xChannelSelector="R" yChannelSelector="G" result="c"/>
      <feColorMatrix in="r" values="1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0" result="r1"/><feColorMatrix in="c" values="0 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 1 0" result="c1"/><feBlend in="r1" in2="c1" mode="screen"/></filter>`;
    el.style.backdropFilter = `url(#${id}) saturate(1.5)`;
  };
  const ro = new ResizeObserver(make); ro.observe(el); env.off(() => ro.disconnect()); make();
}

/* ---------- suyuq ko‘rsatkichli panel ---------- */
function tabbar(nav, onGo) {
  const blob = $('.blob', nav), tabs = $$('a', nav); let x = 0, w = 0, tx = 0, tw = 0, v = 0, raf = 0, last = 0, drag = null;
  const box = a => [a.offsetLeft, a.offsetWidth];
  const draw = () => { const s = Math.min(.32, Math.abs(v) / 4200); blob.style.width = w + 'px'; blob.style.transform = `translateX(${x}px) scale(${1 + s},${1 - s * .6})`; };
  const step = now => {
    const dt = Math.max(0, Math.min(.032, (now - last) / 1000)); last = now;
    v += ((tx - x) * 330 - v * 25) * dt; x += v * dt; w += (tw - w) * Math.min(1, dt * 16); draw();
    if (Math.abs(tx - x) < .2 && Math.abs(v) < 4 && Math.abs(tw - w) < .3) { x = tx; w = tw; v = 0; draw(); raf = 0; } else raf = requestAnimationFrame(step);
  };
  const go = (a, now) => { [tx, tw] = box(a); if (now || calm.matches || !w) { x = tx; w = tw; v = 0; draw(); } else if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); } };
  const near = px => tabs.reduce((b, a) => Math.abs(a.offsetLeft + a.offsetWidth / 2 - px) < Math.abs(b.offsetLeft + b.offsetWidth / 2 - px) ? a : b);
  let skip = false;
  nav.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') return; drag = { x0: e.clientX, id: e.pointerId, on: false }; });
  nav.addEventListener('pointermove', e => {
    if (!drag) return; if (!drag.on && Math.abs(e.clientX - drag.x0) > 9) { drag.on = true; nav.setPointerCapture(drag.id); nav.classList.add('hold'); } if (!drag.on) return;
    const px = (e.clientX - nav.getBoundingClientRect().left) * (nav.offsetWidth / nav.getBoundingClientRect().width || 1), a = near(px); if (a !== drag.a) { drag.a = a; buzz(5); tabs.forEach(b => b.classList.toggle('on', b === a)); }
    tw = a.offsetWidth; tx = Math.max(4, Math.min(nav.clientWidth - tw - 4, px - tw / 2)); if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); }
  });
  const up = () => { if (drag?.on) { nav.classList.remove('hold'); skip = true; setTimeout(() => skip = false, 60); if (drag.a) onGo(drag.a.getAttribute('href')); } drag = null; };
  nav.addEventListener('pointerup', up); nav.addEventListener('pointercancel', up);
  nav.addEventListener('click', e => { if (skip) e.preventDefault(); });
  let curA = null; const ro = new ResizeObserver(() => curA && go(curA, true)); ro.observe(nav); env.off(() => { ro.disconnect(); cancelAnimationFrame(raf); });
  return href => { curA = tabs.find(a => a.getAttribute('href') === href) || null; tabs.forEach(a => { a.classList.toggle('on', a === curA); a === curA ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); }); nav.classList.toggle('off', !curA); if (curA) go(curA); };
}

/* ---------- raqam sanab o‘zgarishi ---------- */
function count(el, to, fmt) {
  const from = +el.dataset.n || 0; el.dataset.n = to; if (from === to || calm.matches) { el.textContent = fmt(to); return; }
  const t0 = performance.now(), run = now => { if (+el.dataset.n !== to) return; const k = Math.min(1, (now - t0) / 380), e = 1 - (1 - k) ** 3; el.textContent = fmt(from + (to - from) * e); if (k < 1) requestAnimationFrame(run); }; requestAnimationFrame(run);
}
const stepper = (id, label, v, min, max) => `<div class="step"><span id="${id}-l">${label}</span><div class="ctl" role="group" aria-labelledby="${id}-l"><button type="button" class="round" data-step="${id}" data-d="-1" aria-label="−" ${v <= min ? 'disabled' : ''}>${icon('minus')}</button><output id="${id}">${v}</output><button type="button" class="round" data-step="${id}" data-d="1" aria-label="+" ${v >= max ? 'disabled' : ''}>${icon('plus')}</button></div></div>`;
const seg = (id, label, opts, v) => `<div class="seg" role="radiogroup" aria-label="${label}" id="${id}">${opts.map(o => `<button type="button" role="radio" aria-checked="${o.v === v}" data-v="${esc(o.v)}">${esc(o.t)}</button>`).join('')}</div>`;

const errText = e => { const k = e.code, v = t('e.' + k); return k === 'taken' ? t('e.taken', (e.data?.seats || []).join(', ')) : v === 'e.' + k ? t('e.other') : v; };
// Vaqt, narx va joylarni matnga aylantirish: sahifalar va admin bir xil ko‘rsatsin.

const pad = n => String(n).padStart(2, '0');
const hm = ms => { const h = hourOf(ms), m = Math.floor(h * 60 + 1e-6); return pad(Math.floor(m / 60)) + ':' + pad(m % 60); };
function dayText(ms, short) {
  const d0 = dayStart(Date.now()), d = dayStart(ms), x = local(ms);
  return !short && d === d0 ? t('today') : !short && d === d0 + D ? t('tomorrow') : `${t('wd')[x.getUTCDay()]}, ${t('date', x.getUTCDate(), t('mo')[x.getUTCMonth()])}`;
}
const whenText = (s, e) => `${dayText(s, true)}, ${hm(s)}–${hm(e)}`;
const zoneName = z => z ? tr(z.title) || z.name : '';
/** Joylar: 83, 84. Kinozalda raqam yo‘q. */
const seatList = (z, seats) => z?.kind === 'kino' ? zoneName(z) : [...seats].sort((a, b) => a - b).map(s => seatName(z || { kind: 'pc' }, s)).join(', ');
/** «Joy 83, 84», «PS1», «Kinozal» */
const seatText = (z, seats) => (z?.kind === 'pc' ? t('seat') + ' ' : '') + seatList(z, seats);
/** Hisob qatori: «3 soatlik paket», «2 soat × 14 000, kunduzgi narx» */
const lineText = l => l.t === 'night' ? t('lNight') : l.t === 'pack' ? t('lPack', l.h, l.n) : t(l.t === 'day' ? 'lDay' : 'lHour', l.n, money(l.p));
const tel = p => p.replace(/(\+998)(\d\d)(\d{3})(\d\d)(\d\d)/, '$1 $2 $3-$4-$5');
/** Yozib borilayotgan raqamni +998 90 123 45 67 ko‘rinishiga keltiradi. */
const phoneMask = v => { let d = v.replace(/\D/g, ''); d = d.startsWith('998') ? d.slice(3) : '998'.startsWith(d) ? '' : d; d = d.slice(0, 9); return '+998 ' + [d.slice(0, 2), d.slice(2, 5), d.slice(5, 7), d.slice(7, 9)].filter(Boolean).join(' '); };
const leftText = ms => { const m = Math.max(0, Math.ceil(ms / 60e3)), d = Math.floor(m / 1440), h = Math.floor(m % 1440 / 60); return [d ? `${d} ${t('dys')}` : '', h ? `${h} ${t('hh')}` : '', d || (h && !(m % 60)) ? '' : `${m % 60} ${t('mm')}`].filter(Boolean).join(' '); };
/** Karta rasmi: orqa fonda katta belgi, o‘rtada rasmiy logo. */
const tile = g => `<span class="tile" style="--a:${g.bg[0]};--b:${g.bg[1]};--g:${g.ghost[1]};--w:${g.w}%;--m:url(/klub/games/${g.ghost[0]})" data-id="${g.id}"><i aria-hidden="true"></i><img src="/klub/games/${g.logo}" alt="" loading="lazy" draggable="false"></span>`;
return { $, $$, esc, calm, buzz, icon, toast, sheet, wheel, lens, tabbar, count, stepper, seg, errText, api, t, tr, getLang, setLang, hm, dayText, whenText, zoneName, seatList, seatText, lineText, tel, phoneMask, leftText, tile, GAMES };
}
