/* Mini App landing page. Plain JS, no build step. */
(function () {
  'use strict';

  // ---- Settings: the only two things you normally need to change ----------
  // The app's name as shown on the page.
  var APP_NAME = 'Mini App';
  // The Telegram bot, e.g. '@your_bot' or 'https://t.me/your_bot'.
  // While this is empty, the "Open in Telegram" buttons scroll to "How to start".
  var BOT_LINK = '@OptomAgentBot';
  // -------------------------------------------------------------------------

  var LANGS = ['uz', 'ru', 'tg'];
  var DEFAULT_LANG = 'uz';
  var STORE_KEY = 'landing-lang';

  var T = {
    uz: {
      title: APP_NAME + ' — doʻkonlar uchun Telegram ilova',
      desc: 'Rasmli katalog, sizning narxlaringiz va qoldiqlar, soʻm va dollardagi qarz, xaridlar tarixi va akt sverka — barchasi Telegram ichida.',
      skip: 'Asosiy qismga oʻtish',
      navFeatures: 'Imkoniyatlar',
      navStart: 'Qanday boshlash',
      navFaq: 'Savollar',
      eyebrow: 'Telegram Mini App',
      heroTitle: 'Doʻkoningiz uchun ulgurji savdo — Telegram ichida',
      heroLead: 'Katalog, sizning narxlaringiz, qoldiqlar, qarz va akt sverka — barchasi bitta ilovada. Hech narsa oʻrnatish shart emas.',
      heroFor: 'Kompaniyamiz mijozlari — doʻkonlar uchun.',
      ctaOpen: 'Telegramda ochish',
      ctaHow: 'Qanday boshlash kerak',
      mSearch: 'Qidirish',
      mAll: 'Hammasi',
      mStock: 'Omborda',
      tabCatalog: 'Katalog',
      tabDebt: 'Qarz',
      tabPurchases: 'Xaridlar',
      tabStatement: 'Akt sverka',
      featTitle: 'Ilovada nimalar bor',
      featSub: 'Menejerga qoʻngʻiroq qilmasdan, kerakli maʼlumot doim qoʻl ostingizda.',
      f1t: 'Rasmli katalog',
      f1d: 'Tovarlarni rasmlari bilan koʻring, nomi, kodi yoki artikuli boʻyicha qidiring va guruhlar boʻyicha saralang.',
      f2t: 'Sizning narxlaringiz va qoldiqlar',
      f2d: 'Har bir tovar uchun aynan sizga belgilangan narx va uning omborda bor-yoʻqligi koʻrinadi.',
      f3t: 'Qarz soʻm va dollarda',
      f3d: 'Joriy qarzingiz yoki oldindan toʻlovingiz UZS va USD da alohida, soʻnggi harakatlar bilan birga.',
      f4t: 'Xaridlar tarixi',
      f4d: 'Barcha nakladnoylaringiz: sanasi, summasi va har bir nakladnoyning tarkibi.',
      f5t: 'Istalgan davr uchun akt sverka',
      f5d: 'Davrni tanlang — boshidagi va oxiridagi qoldiq, xaridlar va toʻlovlar darhol ekranda.',
      f6t: 'Buyurtma berish',
      f6d: 'Tez orada buyurtmani toʻgʻridan-toʻgʻri katalogdan berish mumkin boʻladi.',
      soon: 'Tez orada',
      howTitle: 'Qanday boshlash kerak',
      howSub: 'Uch oddiy qadam — va maʼlumotlaringiz telefoningizda.',
      s1t: 'Ilovani oching',
      s1d: 'Telegramda botimizga kiring va ilovani oching.',
      s2t: 'ID raqamingizni yuboring',
      s2d: 'Ilova sizning Telegram ID raqamingizni koʻrsatadi. Uni menejeringizga yuboring.',
      s3t: 'Tayyor!',
      s3d: 'Menejer akkauntingizni ulaydi. Ilovani qayta oching — katalog, qarz va xaridlaringiz shu yerda.',
      noBot: 'Bot havolasini menejeringizdan soʻrang.',
      faqTitle: 'Koʻp beriladigan savollar',
      q1: 'Biror narsa oʻrnatish kerakmi?',
      a1: 'Yoʻq. Ilova Telegram ichida ishlaydi — telefonda, planshetda yoki kompyuterda.',
      q2: 'Nega «Akkauntingiz hali ulanmagan» deb chiqyapti?',
      a2: 'Demak, menejer sizni hali ulamagan. Ekrandagi ID raqamni menejeringizga yuboring — ulangandan keyin maʼlumotlaringiz koʻrinadi.',
      q3: 'Maʼlumotlarimni kim koʻradi?',
      a3: 'Har bir mijoz faqat oʻz narxlari, qarzi va xaridlarini koʻradi. Kirish Telegram akkauntingiz orqali tasdiqlanadi.',
      q4: 'Ilova orqali buyurtma bera olamanmi?',
      a4: 'Hozircha yoʻq — bu imkoniyat tez orada qoʻshiladi. Hozircha buyurtmani avvalgidek menejeringiz orqali bering.',
      q5: 'Ilova qaysi tillarda ishlaydi?',
      a5: 'Oʻzbek, rus va ingliz tillarida. Tilni ilovaning yuqori qismida almashtirish mumkin.',
      q6: 'Maʼlumotlar qayerdan olinadi?',
      a6: 'Narxlar, qoldiqlar, qarz va nakladnoylar toʻgʻridan-toʻgʻri kompaniyaning hisob tizimidan olinadi.',
      finalTitle: 'Doʻkoningiz uchun hammasi — bir joyda',
      finalSub: 'Ilovani oching va ID raqamingizni menejerga yuboring.',
      footNote: 'Ulgurji mijozlar uchun Telegram ilova.'
    },
    ru: {
      title: APP_NAME + ' — Telegram-приложение для магазинов',
      desc: 'Каталог с фото, ваши цены и остатки, долг в сумах и долларах, история покупок и акт сверки — всё внутри Telegram.',
      skip: 'Перейти к содержанию',
      navFeatures: 'Возможности',
      navStart: 'Как начать',
      navFaq: 'Вопросы',
      eyebrow: 'Telegram Mini App',
      heroTitle: 'Оптовые закупки для вашего магазина — прямо в Telegram',
      heroLead: 'Каталог, ваши цены, остатки, долг и акт сверки — всё в одном приложении. Ничего устанавливать не нужно.',
      heroFor: 'Для клиентов нашей компании — магазинов.',
      ctaOpen: 'Открыть в Telegram',
      ctaHow: 'Как начать',
      mSearch: 'Поиск',
      mAll: 'Все',
      mStock: 'В наличии',
      tabCatalog: 'Каталог',
      tabDebt: 'Долг',
      tabPurchases: 'Покупки',
      tabStatement: 'Акт сверки',
      featTitle: 'Что есть в приложении',
      featSub: 'Нужная информация всегда под рукой — без звонков менеджеру.',
      f1t: 'Каталог с фото',
      f1d: 'Смотрите товары с фотографиями, ищите по названию, коду или артикулу и фильтруйте по группам.',
      f2t: 'Ваши цены и наличие',
      f2d: 'Для каждого товара видна именно ваша цена и есть ли он на складе.',
      f3t: 'Долг в сумах и долларах',
      f3d: 'Текущий долг или предоплата — отдельно в UZS и USD, вместе с последними операциями.',
      f4t: 'История покупок',
      f4d: 'Все ваши накладные: дата, сумма и состав каждой накладной.',
      f5t: 'Акт сверки за любой период',
      f5d: 'Выберите период — сальдо на начало и конец, покупки и оплаты сразу на экране.',
      f6t: 'Заказы',
      f6d: 'Скоро можно будет оформлять заказ прямо из каталога.',
      soon: 'Скоро',
      howTitle: 'Как начать',
      howSub: 'Три простых шага — и ваши данные у вас в телефоне.',
      s1t: 'Откройте приложение',
      s1d: 'Зайдите в нашего бота в Telegram и откройте приложение.',
      s2t: 'Отправьте свой ID',
      s2d: 'Приложение покажет ваш Telegram ID. Отправьте его своему менеджеру.',
      s3t: 'Готово!',
      s3d: 'Менеджер подключит ваш аккаунт. Откройте приложение снова — каталог, долг и покупки уже на месте.',
      noBot: 'Ссылку на бота спросите у своего менеджера.',
      faqTitle: 'Частые вопросы',
      q1: 'Нужно что-то устанавливать?',
      a1: 'Нет. Приложение работает внутри Telegram — на телефоне, планшете или компьютере.',
      q2: 'Почему пишет «Аккаунт ещё не подключён»?',
      a2: 'Значит, менеджер ещё не подключил вас. Отправьте ему ID с экрана — после подключения появятся ваши данные.',
      q3: 'Кто видит мои данные?',
      a3: 'Каждый клиент видит только свои цены, долг и покупки. Вход подтверждается через ваш аккаунт Telegram.',
      q4: 'Можно ли сделать заказ через приложение?',
      a4: 'Пока нет — эта возможность скоро появится. А пока заказывайте, как и раньше, через менеджера.',
      q5: 'На каких языках работает приложение?',
      a5: 'На узбекском, русском и английском. Язык можно сменить в верхней части приложения.',
      q6: 'Откуда берутся данные?',
      a6: 'Цены, остатки, долг и накладные берутся напрямую из учётной системы компании.',
      finalTitle: 'Всё для вашего магазина — в одном месте',
      finalSub: 'Откройте приложение и отправьте свой ID менеджеру.',
      footNote: 'Telegram-приложение для оптовых клиентов.'
    },
    tg: {
      title: APP_NAME + ' — барномаи Telegram барои мағозаҳо',
      desc: 'Каталог бо акс, нархҳо ва мавҷудии мол барои шумо, қарз бо сӯм ва доллар, таърихи харидҳо ва санади муқоиса — ҳама дар дохили Telegram.',
      skip: 'Гузариш ба мундариҷа',
      navFeatures: 'Имкониятҳо',
      navStart: 'Чӣ тавр оғоз кард',
      navFaq: 'Саволҳо',
      eyebrow: 'Telegram Mini App',
      heroTitle: 'Харидҳои яклухт барои мағозаи шумо — бевосита дар Telegram',
      heroLead: 'Каталог, нархҳои шумо, мавҷудии мол, қарз ва санади муқоиса — ҳама дар як барнома. Ҳеҷ чизро насб кардан лозим нест.',
      heroFor: 'Барои мизоҷони ширкати мо — мағозаҳо.',
      ctaOpen: 'Дар Telegram кушодан',
      ctaHow: 'Чӣ тавр оғоз кард',
      mSearch: 'Ҷустуҷӯ',
      mAll: 'Ҳама',
      mStock: 'Дар анбор',
      tabCatalog: 'Каталог',
      tabDebt: 'Қарз',
      tabPurchases: 'Харидҳо',
      tabStatement: 'Санади муқоиса',
      featTitle: 'Дар барнома чӣ ҳаст',
      featSub: 'Маълумоти лозимӣ ҳамеша дар даст аст — бе занг задан ба менеҷер.',
      f1t: 'Каталог бо акс',
      f1d: 'Молҳоро бо акс бинед, аз рӯи ном, рамз ё артикул ҷустуҷӯ кунед ва аз рӯи гурӯҳҳо ҷудо кунед.',
      f2t: 'Нархҳои шумо ва мавҷудии мол',
      f2d: 'Барои ҳар як мол маҳз нархи шумо ва мавҷуд будани он дар анбор намоён аст.',
      f3t: 'Қарз бо сӯм ва доллар',
      f3d: 'Қарз ё пешпардохти ҷорӣ ба таври алоҳида бо UZS ва USD, якҷоя бо амалиётҳои охирин.',
      f4t: 'Таърихи харидҳо',
      f4d: 'Ҳамаи борхатҳои шумо: сана, маблағ ва таркиби ҳар як борхат.',
      f5t: 'Санади муқоиса барои ҳар давра',
      f5d: 'Давраро интихоб кунед — бақия дар аввал ва охири давра, харидҳо ва пардохтҳо фавран дар экран.',
      f6t: 'Фармоишҳо',
      f6d: 'Ба наздикӣ фармоишро бевосита аз каталог додан мумкин мешавад.',
      soon: 'Ба наздикӣ',
      howTitle: 'Чӣ тавр оғоз кард',
      howSub: 'Се қадами оддӣ — ва маълумоти шумо дар телефонатон.',
      s1t: 'Барномаро кушоед',
      s1d: 'Ба боти мо дар Telegram ворид шавед ва барномаро кушоед.',
      s2t: 'ID-и худро фиристед',
      s2d: 'Барнома ID-и Telegram-и шуморо нишон медиҳад. Онро ба менеҷери худ фиристед.',
      s3t: 'Тайёр!',
      s3d: 'Менеҷер ҳисоби шуморо пайваст мекунад. Барномаро аз нав кушоед — каталог, қарз ва харидҳои шумо дар ҷояшон.',
      noBot: 'Истиноди ботро аз менеҷери худ пурсед.',
      faqTitle: 'Саволҳои маъмул',
      q1: 'Оё чизе насб кардан лозим аст?',
      a1: 'Не. Барнома дар дохили Telegram кор мекунад — дар телефон, планшет ё компютер.',
      q2: 'Чаро «Ҳисоб ҳоло пайваст нашудааст» менависад?',
      a2: 'Яъне менеҷер ҳоло шуморо пайваст накардааст. ID-ро аз экран ба ӯ фиристед — пас аз пайвастшавӣ маълумоти шумо пайдо мешавад.',
      q3: 'Маълумоти маро кӣ мебинад?',
      a3: 'Ҳар як мизоҷ танҳо нархҳо, қарз ва харидҳои худро мебинад. Воридшавӣ тавассути ҳисоби Telegram-и шумо тасдиқ карда мешавад.',
      q4: 'Оё тавассути барнома фармоиш додан мумкин аст?',
      a4: 'Ҳоло не — ин имконият ба наздикӣ илова мешавад. То он вақт фармоишро мисли пештара тавассути менеҷер диҳед.',
      q5: 'Барнома бо кадом забонҳо кор мекунад?',
      a5: 'Бо забонҳои ӯзбекӣ, русӣ ва англисӣ. Забонро дар қисми болоии барнома иваз кардан мумкин аст.',
      q6: 'Маълумот аз куҷо гирифта мешавад?',
      a6: 'Нархҳо, мавҷудии мол, қарз ва борхатҳо бевосита аз низоми баҳисобгирии ширкат гирифта мешаванд.',
      finalTitle: 'Ҳама чиз барои мағозаи шумо — дар як ҷо',
      finalSub: 'Барномаро кушоед ва ID-и худро ба менеҷер фиристед.',
      footNote: 'Барномаи Telegram барои мизоҷони яклухт.'
    }
  };

  function botUrl() {
    var b = (BOT_LINK || '').trim();
    if (!b) return '';
    if (/^https?:\/\//i.test(b)) return b;
    return 'https://t.me/' + b.replace(/^@/, '');
  }

  function readStored() {
    try { return localStorage.getItem(STORE_KEY); } catch (e) { return null; }
  }
  function store(lang) {
    try { localStorage.setItem(STORE_KEY, lang); } catch (e) { /* private mode */ }
  }

  function initialLang() {
    var q = null;
    try { q = new URLSearchParams(location.search).get('lang'); } catch (e) { /* old browser */ }
    if (q && LANGS.indexOf(q) >= 0) { store(q); return q; }
    var s = readStored();
    return s && LANGS.indexOf(s) >= 0 ? s : DEFAULT_LANG;
  }

  function setMeta(selector, value) {
    var el = document.querySelector(selector);
    if (el) el.setAttribute('content', value);
  }

  function apply(lang) {
    var t = T[lang];
    document.documentElement.lang = lang;
    document.title = t.title;
    setMeta('meta[name="description"]', t.desc);
    setMeta('meta[property="og:title"]', t.title);
    setMeta('meta[property="og:description"]', t.desc);

    var nodes = document.querySelectorAll('[data-i]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-i');
      if (t[key] != null) nodes[i].textContent = t[key];
    }
    var btns = document.querySelectorAll('[data-lang]');
    for (var j = 0; j < btns.length; j++) {
      btns[j].setAttribute('aria-pressed', String(btns[j].getAttribute('data-lang') === lang));
    }
  }

  function setLang(lang) {
    if (LANGS.indexOf(lang) < 0) return;
    store(lang);
    apply(lang);
    // Keep a shared link in the same language if it already carries ?lang=
    try {
      var u = new URL(location.href);
      if (u.searchParams.has('lang')) {
        u.searchParams.set('lang', lang);
        history.replaceState(null, '', u.toString());
      }
    } catch (e) { /* old browser */ }
  }

  // Name, year and bot link
  var names = document.querySelectorAll('.js-name');
  for (var n = 0; n < names.length; n++) names[n].textContent = APP_NAME;
  var year = document.querySelector('.js-year');
  if (year) year.textContent = String(new Date().getFullYear());

  var url = botUrl();
  var opens = document.querySelectorAll('.js-open');
  for (var k = 0; k < opens.length; k++) {
    if (url) {
      opens[k].href = url;
      opens[k].target = '_blank';
      opens[k].rel = 'noopener';
    } else {
      opens[k].href = '#start';
    }
  }
  var nobot = document.querySelector('.js-nobot');
  if (nobot) nobot.hidden = !!url;

  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-lang]');
    if (b) setLang(b.getAttribute('data-lang'));
  });

  apply(initialLang());
})();
