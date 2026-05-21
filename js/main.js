/* 
LAGOM CAFÉ – Main JavaScript
Features: i18n (RU/KZ), nav scroll, menu tabs, lightbox,
scroll reveal, mobile menu
*/

'use strict';

/*  1. TRANSLATIONS  */

const TRANSLATIONS = {
  ru: {
    /* Nav */
    nav_about:   'О нас',
    nav_menu:    'Меню',
    nav_address: 'Адрес',
    nav_gallery: 'Галерея',

    /* Hero */
    hero_eyebrow: 'Добро пожаловать',
    hero_quote:   '«Не слишком много, не слишком мало – ровно столько, сколько нужно»',

    /* About */
    about_label:  'О нас',
    about_title:  'Кафе, где <em>баланс</em> – это философия',
    about_p1:     'Lagom – это место, где каждая деталь продумана с заботой. Мы черпаем вдохновение из шведской концепции «лагом» – состояния идеального равновесия, когда ничего нет лишнего и ничего не упущено.',
    about_p2:     'Наше меню создавалось с той же философией: отборные зёрна, натуральные ингредиенты, домашняя выпечка. Здесь можно замедлиться, насладиться моментом и найти свой баланс.',
    hours_title:  'Часы работы',
    hours_mon:    'Пн – Пт',
    hours_sat:    'Суббота',
    hours_sun:    'Воскресенье',
    hours_time1:  '8:00 – 22:00',
    hours_time2:  '9:00 – 23:00',
    hours_time3:  '10:00 – 21:00',

    /* Menu */
    menu_label:  'Меню',
    menu_title:  'Всё самое <em>вкусное</em>',
    cat_coffee:  'Кофе',
    cat_tea:     'Чай',
    cat_dessert: 'Десерты',
    cat_drinks:  'Напитки',

    /* Coffee items */
    espresso_desc:    'Классический ристретто из зерён Single Origin',
    americano_desc:   'Мягкий, насыщенный, с тонкой горчинкой',
    cappuccino_desc:  'Идеальный баланс эспрессо и молочной пены',
    latte_desc:       'Нежный, бархатистый, с рисунком латте-арт',
    flat_desc:        'Двойной эспрессо и бархатное молоко',
    cortado_desc:     'Равные части эспрессо и тёплого молока',

    /* Tea items */
    matcha_desc:      'Церемониальный маття из Удзи, Япония',
    jasmine_desc:     'Жасминовый улун с нежным ароматом',
    chamomile_desc:   'Расслабляющий травяной сбор с мёдом',
    ginger_desc:      'Имбирь, лимон, мёд – классическое трио',
    oolong_desc:      'Тайваньский улун с цветочными нотами',
    mint_desc:        'Освежающая мята со щепоткой морской соли',

    /* Dessert items */
    croissant_desc:   'Слоёный круассан с маслом Бретань',
    cheesecake_desc:  'Нью-Йоркский чизкейк с ягодным кули',
    mochi_desc:       'Японские рисовые пирожные моти',
    tiramisu_desc:    'Классический тирамису со свежим маскарпоне',
    eclair_desc:      'Эклер с кремом патисьер и глазурью',
    tart_desc:        'Тарталетка с лимонным кёрдом и меренгой',

    /* Drinks items */
    lemonade_desc:    'Свежевыжатый лимонад с лавандой',
    smoothie_desc:    'Манго, банан, кокосовое молоко',
    sparkling_desc:   'Газированная вода с фруктовым сиропом',
    coldbrew_desc:    'Холодный brew 18 часов настаивания',
    milkshake_desc:   'Молочный шейк на основе ванильного мороженого',
    ayran_desc:       'Домашний айран из фермерского йогурта',

    /* Address */
    address_label:    'Адрес',
    address_title:    'Найдите <em>нас</em>',
    address_street:   'Г.Уральск',
    address_phone:    '+7 (000) 000-00-00',
    address_email:    'hello@lagom.kz',
    addr_street_lbl:  'Адрес',
    addr_phone_lbl:   'Телефон',
    addr_email_lbl:   'Email',

    /* Gallery */
    gallery_label: 'Галерея',
    gallery_title: 'Атмосфера <em>Lagom</em>',

    /* Footer */
    footer_tagline:  'Философия баланса в каждой чашке',
    footer_nav_lbl:  'Навигация',
    footer_contact_lbl: 'Контакты',
    footer_copy:     '© 2025 Lagom Café. Все права защищены.<br>Сайт сделан исключительно для демонстрационных целей. Любое сходство с реальными заведениями или контактами является случайным.',
  },

  kz: {
    /* Nav */
    nav_about:   'Біз туралы',
    nav_menu:    'Мәзір',
    nav_address: 'Мекенжай',
    nav_gallery: 'Галерея',

    /* Hero */
    hero_eyebrow: 'Қош келдіңіз',
    hero_quote:   '«Тым көп те, тым аз да емес – дәл керектісі»',

    /* About */
    about_label:  'Біз туралы',
    about_title:  '<em>Тепе-теңдік</em> философиясы бар кафе',
    about_p1:     'Lagom – әрбір бөлшегі мұқият ойластырылған орын. Біз швед «лагом» тұжырымдамасынан шабыт аламыз – артық та, кем де емес, тек дұрыс мөлшердегі тепе-теңдік жағдайы.',
    about_p2:     'Біздің мәзіріміз де осы философиямен жасалды: таңдаулы кофе дәндері, табиғи ингредиенттер, үй бауырсақтары. Мұнда жайлап отырып, сәтті сезінуге және өзіңіздің теңгеріміңізді табуға болады.',
    hours_title:  'Жұмыс уақыты',
    hours_mon:    'Дс – Жм',
    hours_sat:    'Сенбі',
    hours_sun:    'Жексенбі',
    hours_time1:  '8:00 – 22:00',
    hours_time2:  '9:00 – 23:00',
    hours_time3:  '10:00 – 21:00',

    /* Menu */
    menu_label:  'Мәзір',
    menu_title:  'Ең <em>дәмді</em> нәрселер',
    cat_coffee:  'Кофе',
    cat_tea:     'Шай',
    cat_dessert: 'Десерттер',
    cat_drinks:  'Сусындар',

    /* Coffee items */
    espresso_desc:    'Single Origin дәндерінен классикалық ристретто',
    americano_desc:   'Жұмсақ, қаныққан, нәзік ащылықпен',
    cappuccino_desc:  'Эспрессо мен сүт көбігінің тамаша үйлесімі',
    latte_desc:       'Нәзік, жібектей, латте-арт суретімен',
    flat_desc:        'Қос эспрессо және жібек сүт',
    cortado_desc:     'Тең бөліктегі эспрессо мен жылы сүт',

    /* Tea items */
    matcha_desc:      'Жапониядан, Удзи церемониялық маття',
    jasmine_desc:     'Нәзік хош иісі бар жасмин улуны',
    chamomile_desc:   'Балмен демалдыратын шөп жинағы',
    ginger_desc:      'Зімбір, лимон, бал – классикалық үштік',
    oolong_desc:      'Гүлді нотасы бар Тайвань улуны',
    mint_desc:        'Теңіз тұзының бір шымшымымен жаңартатын жалбыз',

    /* Dessert items */
    croissant_desc:   'Бретань майымен парақшалы круассан',
    cheesecake_desc:  'Жидек кулисімен Нью-Йорк чизкейкі',
    mochi_desc:       'Жапондық күріш моти пирожныйлары',
    tiramisu_desc:    'Жаңа маскарпонемен классикалық тирамису',
    eclair_desc:      'Крем патисьер және глазурьмен эклер',
    tart_desc:        'Лимон кёрд және безе тарталеткасы',

    /* Drinks items */
    lemonade_desc:    'Лавандамен жаңа сыққан лимонад',
    smoothie_desc:    'Манго, банан, кокос сүті',
    sparkling_desc:   'Жеміс сиропымен газдалған су',
    coldbrew_desc:    '18 сағат демделген суық brew',
    milkshake_desc:   'Ваниль балмұздақ негізіндегі сүтті шейк',
    ayran_desc:       'Фермерлік йогурттан үй айраны',

    /* Address */
    address_label:    'Мекенжай',
    address_title:    'Бізді <em>табыңыз</em>',
    address_street:   'Орал қаласы',
    address_phone:    '+7 (000) 000-00-00',
    address_email:    'hello@lagom.kz',
    addr_street_lbl:  'Мекенжай',
    addr_phone_lbl:   'Телефон',
    addr_email_lbl:   'Email',

    /* Gallery */
    gallery_label: 'Галерея',
    gallery_title: '<em>Lagom</em> атмосферасы',

    /* Footer */
    footer_tagline:  'Әр кесе шыныда тепе-теңдік философиясы',
    footer_nav_lbl:  'Навигация',
    footer_contact_lbl: 'Байланыс',
    footer_copy:     '© 2025 Lagom Café. Барлық құқықтар қорғалған.<br>Сайт тек демонстрациялық мақсаттар үшін жасалған. Кез келген ұқсастық нақты мекемелермен немесе байланыстармен кездейсоқ болып табылады.',
  }
};

/*  2. STATE ── */
let currentLang = 'ru';

/*  3. I18N  */

function applyTranslations(lang) {
  const t = TRANSLATIONS[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) el.innerHTML = t[key];
  });

  // Update lang buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
  });

  document.documentElement.lang = lang;
}

function switchLang(lang) {
  if (lang === currentLang) return;
  currentLang = lang;
  applyTranslations(lang);
}

/*  4. NAV SCROLL  */

function initNavScroll() {
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/*  5. MOBILE MENU ── */

function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  hamburger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      hamburger.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

/*  6. MENU TABS ─ */

function initMenuTabs() {
  const tabBtns  = document.querySelectorAll('.tab-btn');
  const panels   = document.querySelectorAll('.menu__panel');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-tab');

      tabBtns.forEach(b => b.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      document.getElementById('tab-' + target)?.classList.add('active');
    });
  });
}

/*  7. LIGHTBOX ── */

function initLightbox() {
  const lightbox  = document.getElementById('lightbox');
  const lbImg     = document.getElementById('lightboxImg');
  const lbClose   = document.getElementById('lightboxClose');

  document.querySelectorAll('.gallery__item').forEach(item => {
    item.addEventListener('click', () => {
      const src = item.querySelector('img').src;
      lbImg.src = src;
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  const close = () => {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    lbImg.src = '';
  };

  lbClose.addEventListener('click', close);
  lightbox.addEventListener('click', e => { if (e.target === lightbox) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
}

/*  8. SCROLL REVEAL  */

function initScrollReveal() {
  const items = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  items.forEach(el => observer.observe(el));
}

/*  9. HERO ENTRANCE  */

function initHero() {
  const heroBg = document.querySelector('.hero__bg');
  const heroContent = document.querySelector('.hero__content');

  // Trigger bg scale animation
  requestAnimationFrame(() => {
    heroBg?.classList.add('loaded');
    setTimeout(() => heroContent?.classList.add('visible'), 200);
  });
}

/*  10. LANG BUTTONS (all instances) ── */

function initLangButtons() {
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      switchLang(btn.getAttribute('data-lang'));
    });
  });
}

/*  11. INIT ── */

document.addEventListener('DOMContentLoaded', () => {
  initNavScroll();
  initMobileMenu();
  initMenuTabs();
  initLightbox();
  initScrollReveal();
  initHero();
  initLangButtons();
  applyTranslations('ru');
});
