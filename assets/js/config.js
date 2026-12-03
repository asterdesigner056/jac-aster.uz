/* ==========================================================================
   JAC ASTER САМАРКАНД — ГЛАВНЫЙ ФАЙЛ НАСТРОЕК САЙТА
   --------------------------------------------------------------------------
   Здесь собрано ВСЁ, что вы будете менять регулярно:
     1. Контакты салона (телефон, адрес, соцсети, карта, часы работы)
     2. Настройки отправки заявок (API)
     3. Цены и комплектации
     4. Характеристики, оснащение, цвета и фотографии моделей
   Тексты интерфейса (кнопки, заголовки) — в файле assets/js/i18n.js

   ПРАВИЛА:
   • Тексты на двух языках пишутся так:  { ru: 'Текст', uz: 'Matn' }
   • Цены пишутся числом БЕЗ пробелов:   444675000
   • Пути к фото — относительно корня сайта: 'assets/img/t8/a1.webp?v=2'
   • После правок просто обновите страницу (Ctrl+F5).
   ========================================================================== */

window.SITE = {
  /* ---------- 1. КОНТАКТЫ САЛОНА ---------- */
  dealerName: 'JAC ASTER Samarqand',
  siteUrl: 'https://jac-aster.uz',            // адрес сайта (для SEO, без / в конце)

  // Телефон: phone — для ссылки tel: (только цифры и +), phoneDisplay — как показывать
  phone: '+998555163355',
  phoneDisplay: '+998 55 516 33 55',

  address: {
    ru: 'г. Самарканд, массив Чопон Ота, 50A',
    uz: 'Samarqand sh., Chopon Ota massivi, 50A'
  },
  /* Полный адрес — для подвала сайта */
  addressFull: {
    ru: 'Узбекистан, Самаркандская область, г.\u00a0Самарканд, массив Чопон\u00a0Ота,\u00a050A',
    uz: 'Oʻzbekiston, Samarqand viloyati, Samarqand\u00a0sh., Chopon Ota massivi,\u00a050A'
  },

  // ⚠️ ПРОВЕРЬТЕ часы работы — указаны примерные
  hours: {
    ru: 'Ежедневно, без выходных: 09:00 – 20:00',
    uz: 'Har kuni, dam olish kunlarisiz: 09:00 – 20:00'
  },

  instagram: 'https://www.instagram.com/jac_samarqand_aster/',
  telegram:  'https://t.me/jacsamarqandaster',

  // Ссылка «Построить маршрут» и карта на сайте (Google Maps)
  mapUrl:   'https://www.google.com/maps?cid=15704357459477627412',
  // Карта на сайте: q=широта,долгота (координаты салона), z=масштаб 1–20
  mapEmbed: 'https://maps.google.com/maps?q=39.674284,67.028428+(JAC+ASTER)&z=16&output=embed&hl=ru',

  /* ---------- 2. ОТПРАВКА ЗАЯВОК (CRM Oktell) ---------- */
  api: {
    url: 'https://oktell.aster.uz:8443/aster/website-lead',
    marka: 'jac',              // поле "marka"
    website: 'jac-aster.uz',   // поле "website"
    city: 'samarqand'          // поле "city" (как на других сайтах: qarshi, bukhara…)
  }
};

/* ==========================================================================
   МОДЕЛИ
   --------------------------------------------------------------------------
   Порядок в массиве = порядок карточек на сайте.
   id       — короткий код = имя страницы модели (js8.html, t8.html, m4.html, m3.html)
   apiModel — что уйдёт в CRM в поле "model"
   ========================================================================== */

window.MODELS = [
  /* ======================= JAC JS8 ======================= */
  {
    id: 'js8',
    name: 'JAC JS8',
    apiModel: 'JS8',
    bodyType: { ru: 'Кроссовер · 7 мест', uz: 'Krossover · 7 oʻrindiq' },
    slogan:   { ru: 'Семь мест. Ноль компромиссов', uz: 'Yetti oʻrindiq. Murosasiz' },

    /* --- ЦЕНЫ И КОМПЛЕКТАЦИИ ---
       special — цена при прямой покупке (сум). Именно она показывается на сайте.
       retail  — розничная цена (сум), на сайте НЕ показывается (только для справки).
       Если цены нет — поставьте null в оба поля (будет «Цена по запросу») */
    trims: [
      {
        name: 'Flagship+',
        retail: 332800000,
        special: 313950000,
        note: { ru: '7 мест · 1.5T 180 л.с. · 7DCT · панорамная крыша', uz: '7 oʻrindiq · 1.5T 180 o.k. · 7DCT · panoramali tom' }
      }
    ],

    // Цифры-акценты под заголовком модели (анимируются при прокрутке)
    stats: [
      { value: 180, unit: { ru: 'л.с.', uz: 'o.k.' }, label: { ru: 'мощность', uz: 'quvvat' } },
      { value: 300, unit: { ru: 'Н·м', uz: 'N·m' },   label: { ru: 'крутящий момент', uz: 'aylantiruvchi moment' } },
      { value: 7,   unit: { ru: 'мест', uz: 'oʻrin' }, label: { ru: 'в салоне', uz: 'salonda' } },
      { value: 360, unit: { ru: '°', uz: '°' },        label: { ru: 'камера обзора', uz: 'koʻrinish kamerasi' } }
    ],

    // Ключевое оснащение (иконки ставятся автоматически)
    features: [
      { ru: 'Панорамная крыша', uz: 'Panoramali tom' },
      { ru: 'Приборная панель 12,3″ и сенсорный экран 12,3″', uz: '12,3″ asboblar paneli va 12,3″ sensorli ekran' },
      { ru: 'Камера кругового обзора 360°', uz: '360° aylanma koʻrinish kamerasi' },
      { ru: 'ABS, EBD, ESC, HBA', uz: 'ABS, EBD, ESC, HBA' },
      { ru: 'Умные светодиодные фары', uz: 'Aqlli LED faralar' },
      { ru: 'Диски R19, шины 235/50 R19', uz: 'R19 disklar, 235/50 R19 shinalar' }
    ],

    // Характеристики (таблица). Можно добавлять/удалять строки.
    specs: [
      { group: { ru: 'Двигатель и трансмиссия', uz: 'Dvigatel va transmissiya' }, rows: [
        [{ ru: 'Двигатель', uz: 'Dvigatel' }, { ru: '1.5 л, бензин, турбо', uz: '1.5 l, benzin, turbo' }],
        [{ ru: 'Мощность', uz: 'Quvvat' }, { ru: '180 л.с.', uz: '180 o.k.' }],
        [{ ru: 'Крутящий момент', uz: 'Aylantiruvchi moment' }, { ru: '300 Н·м', uz: '300 N·m' }],
        [{ ru: 'Коробка передач', uz: 'Uzatmalar qutisi' }, { ru: '7-ступенчатый робот DCT', uz: '7 pogʻonali DCT robot' }],
        [{ ru: 'Привод', uz: 'Yuritma' }, { ru: 'Передний', uz: 'Old' }],
        [{ ru: 'Топливный бак', uz: 'Yonilgʻi baki' }, { ru: '58 л', uz: '58 l' }]
      ]},
      { group: { ru: 'Кузов и габариты', uz: 'Kuzov va oʻlchamlar' }, rows: [
        [{ ru: 'Тип кузова', uz: 'Kuzov turi' }, { ru: 'Кроссовер, 5 дверей', uz: 'Krossover, 5 eshik' }],
        [{ ru: 'Количество мест', uz: 'Oʻrindiqlar soni' }, { ru: '7', uz: '7' }],
        [{ ru: 'Д × Ш × В', uz: 'U × E × B' }, { ru: '4825 × 1870 × 1758 мм', uz: '4825 × 1870 × 1758 mm' }],
        [{ ru: 'Колёсная база', uz: 'Gʻildirak bazasi' }, { ru: '2830 мм', uz: '2830 mm' }],
        [{ ru: 'Дорожный просвет', uz: 'Yoʻl tirqishi' }, { ru: '160 мм', uz: '160 mm' }],
        [{ ru: 'Шины', uz: 'Shinalar' }, { ru: '235/50 R19', uz: '235/50 R19' }]
      ]},
      { group: { ru: 'Безопасность и комфорт', uz: 'Xavfsizlik va qulaylik' }, rows: [
        [{ ru: 'Системы', uz: 'Tizimlar' }, { ru: 'ABS, EBD, ESC, HBA', uz: 'ABS, EBD, ESC, HBA' }],
        [{ ru: 'Камера', uz: 'Kamera' }, { ru: 'Круговой обзор 360°', uz: '360° aylanma koʻrinish' }],
        [{ ru: 'Экраны', uz: 'Ekranlar' }, { ru: '12,3″ + 12,3″', uz: '12,3″ + 12,3″' }],
        [{ ru: 'Крыша', uz: 'Tom' }, { ru: 'Панорамная', uz: 'Panoramali' }]
      ]}
    ],

    /* spin — 3D-вращение 360° из спрайта (cols × rows кадров). Сейчас выключено:
       чтобы включить снова: spin: { cols: 7, rows: 7, frames: 49, frameW: 533, frameH: 237, startFrame: 10 } */
    spin: null,  // 360° отключено: в блоке цвета статичные фото c-*.webp (спрайты 360-*.webp оставлены в папке)
    colors: [
      { name: { ru: 'Чёрный', uz: 'Qora' },  hex: '#141414', img: 'assets/img/js8/c-black.webp?v=3', sprite: 'assets/img/js8/360-black.webp?v=2' },
      { name: { ru: 'Белый', uz: 'Oq' },     hex: '#f2f2f2', img: 'assets/img/js8/c-white.webp?v=3', sprite: 'assets/img/js8/360-white.webp?v=2' },
      { name: { ru: 'Красный', uz: 'Qizil' }, hex: '#a3141d', img: 'assets/img/js8/c-red.webp?v=3',   sprite: 'assets/img/js8/360-red.webp?v=2' }
    ],

    /* --- ФОТОГРАФИИ ---
       hero — главное фото страницы модели (оно же прописано в js8.html).
       card — фото в карточке «Модельный ряд». cardPos — какую часть фото показывать (X% Y%) */
    hero: { src: 'assets/img/js8/a1.webp?v=2', srcMobile: 'assets/img/js8/a1-m.webp?v=2', pos: '50% 60%' },
    card: 'assets/img/js8/a1.webp?v=2', cardPos: '50% 60%',
    gallery: [
      { src: 'assets/img/js8/a1.webp?v=2', thumb: 'assets/img/js8/a1-800.webp?v=2', alt: { ru: 'JAC JS8 на горном серпантине', uz: 'Togʻ serpantinidagi JAC JS8' } },
      { src: 'assets/img/js8/a2.webp?v=2', thumb: 'assets/img/js8/a2-800.webp?v=2', alt: { ru: 'JAC JS8 на грунтовой дороге', uz: 'Tuproq yoʻldagi JAC JS8' } },
      { src: 'assets/img/js8/a3.webp?v=2', thumb: 'assets/img/js8/a3-800.webp?v=2', alt: { ru: 'JAC JS8 в ночном городе', uz: 'Tungi shahardagi JAC JS8' } },
      { src: 'assets/img/js8/i1.webp?v=2', thumb: 'assets/img/js8/i1-800.webp?v=2', alt: { ru: 'Место водителя JAC JS8', uz: 'JAC JS8 haydovchi oʻrni' } },
      { src: 'assets/img/js8/i2.webp?v=2', thumb: 'assets/img/js8/i2-800.webp?v=2', alt: { ru: 'Второй ряд JAC JS8', uz: 'JAC JS8 ikkinchi qatori' } },
      { src: 'assets/img/js8/roof.webp?v=2', thumb: 'assets/img/js8/roof-800.webp?v=2', alt: { ru: 'Панорамная крыша JAC JS8', uz: 'JAC JS8 panoramali tomi' } }
    ]
  },

  /* ======================= JAC T8 ======================= */
  {
    id: 't8',
    name: 'JAC T8',
    apiModel: 'T8',
    bodyType: { ru: 'Пикап 4×4', uz: 'Pikap 4×4' },
    slogan:   { ru: 'Создан для работы и дороги', uz: 'Ish va yoʻl uchun yaratilgan' },

    trims: [
      {
        name: '4×4',
        retail: null,
        special: 356800000,  // цена при прямой покупке (декабрь 2026)
        note: { ru: '5 мест · 2.0T · 6МКПП · полный привод', uz: '5 oʻrindiq · 2.0T · 6MT · toʻliq yuritma' }
      }
    ],

    stats: [
      { value: 191, unit: { ru: 'л.с.', uz: 'o.k.' }, label: { ru: 'мощность', uz: 'quvvat' } },
      { value: 6,   unit: { ru: 'МКПП', uz: 'MT' },   label: { ru: 'ступеней', uz: 'pogʻona' } },
      { value: 210, unit: { ru: 'мм', uz: 'mm' },     label: { ru: 'клиренс', uz: 'yoʻl tirqishi' } },
      { value: 4,   unit: { ru: '×4', uz: '×4' },     label: { ru: 'полный привод', uz: 'toʻliq yuritma' } }
    ],

    features: [
      { ru: 'Полный привод 4×4', uz: '4×4 toʻliq yuritma' },
      { ru: 'Защитная дуга кузова и боковые подножки', uz: 'Kuzov himoya yoyi va yon zinapoyalar' },
      { ru: 'Кожаный салон с красной прострочкой', uz: 'Qizil chokli charm salon' },
      { ru: 'Мультируль в кожаной оплётке', uz: 'Charm qoplamali multirul' },
      { ru: 'Литые диски, шины 265/60 R18', uz: 'Quyma disklar, 265/60 R18 shinalar' },
      { ru: 'Кондиционер, электростеклоподъёмники и электрозеркала', uz: 'Konditsioner, elektr oyna koʻtargichlar va elektr oynalar' }
    ],

    specs: [
      { group: { ru: 'Двигатель и трансмиссия', uz: 'Dvigatel va transmissiya' }, rows: [
        [{ ru: 'Двигатель', uz: 'Dvigatel' }, { ru: '2.0 л, бензин, турбо', uz: '2.0 l, benzin, turbo' }],
        [{ ru: 'Мощность', uz: 'Quvvat' }, { ru: '191 л.с.', uz: '191 o.k.' }],
        [{ ru: 'Коробка передач', uz: 'Uzatmalar qutisi' }, { ru: '6-ступенчатая механика', uz: '6 pogʻonali mexanika' }],
        [{ ru: 'Привод', uz: 'Yuritma' }, { ru: 'Полный 4×4', uz: 'Toʻliq 4×4' }],
        [{ ru: 'Топливный бак', uz: 'Yonilgʻi baki' }, { ru: '76 л', uz: '76 l' }]
      ]},
      { group: { ru: 'Кузов и габариты', uz: 'Kuzov va oʻlchamlar' }, rows: [
        [{ ru: 'Тип кузова', uz: 'Kuzov turi' }, { ru: 'Пикап, двойная кабина', uz: 'Pikap, ikki qatorli kabina' }],
        [{ ru: 'Количество мест', uz: 'Oʻrindiqlar soni' }, { ru: '5', uz: '5' }],
        [{ ru: 'Д × Ш × В', uz: 'U × E × B' }, { ru: '5325 × 1880 × 1830 мм', uz: '5325 × 1880 × 1830 mm' }],
        [{ ru: 'Колёсная база', uz: 'Gʻildirak bazasi' }, { ru: '3090 мм', uz: '3090 mm' }],
        [{ ru: 'Дорожный просвет', uz: 'Yoʻl tirqishi' }, { ru: '210 мм', uz: '210 mm' }],
        [{ ru: 'Шины', uz: 'Shinalar' }, { ru: '265/60 R18', uz: '265/60 R18' }]
      ]}
    ],

    /* --- ЦВЕТА ---
       img — фото автомобиля без фона (WebP с прозрачностью), hex — цвет кружка.
       Чтобы добавить цвет — добавьте строку с новым фото. */
    colors: [
      { name: { ru: 'Чёрный', uz: 'Qora' }, hex: '#16181a', img: 'assets/img/t8/c-black.webp?v=3' }
    ],

    hero: { src: 'assets/img/t8/a1.webp?v=2', srcMobile: 'assets/img/t8/a1-m.webp?v=2', pos: '55% 55%' },
    card: 'assets/img/t8/a1.webp?v=2', cardPos: '55% 55%',
    gallery: [
      { src: 'assets/img/t8/a1.webp?v=2', thumb: 'assets/img/t8/a1-800.webp?v=2', alt: { ru: 'JAC T8 преодолевает горную реку', uz: 'JAC T8 togʻ daryosidan oʻtmoqda' } },
      { src: 'assets/img/t8/a2.webp?v=2', thumb: 'assets/img/t8/a2-800.webp?v=2', alt: { ru: 'JAC T8 в прыжке на дюнах', uz: 'Qum barxanlarida sakrayotgan JAC T8' } },
      { src: 'assets/img/t8/a3.webp?v=2', thumb: 'assets/img/t8/a3-800.webp?v=2', alt: { ru: 'JAC T8 на горной дороге', uz: 'Togʻ yoʻlidagi JAC T8' } },
      { src: 'assets/img/t8/i1.webp?v=2', thumb: 'assets/img/t8/i1-800.webp?v=2', alt: { ru: 'Место водителя JAC T8', uz: 'JAC T8 haydovchi oʻrni' } },
      { src: 'assets/img/t8/i2.webp?v=2', thumb: 'assets/img/t8/i2-800.webp?v=2', alt: { ru: 'Задний ряд JAC T8', uz: 'JAC T8 orqa qatori' } }
    ]
  },

  /* ======================= JAC M4 ======================= */
  {
    id: 'm4',
    name: 'JAC M4',
    apiModel: 'M4',
    bodyType: { ru: 'Микроавтобус · 9 мест', uz: 'Mikroavtobus · 9 oʻrindiq' },
    slogan:   { ru: 'Бизнес-трансфер для всей команды', uz: 'Butun jamoa uchun biznes-transfer' },

    trims: [
      {
        name: 'Luxe',
        retail: null,
        special: 286000000,  // цена при прямой покупке (декабрь 2026)
        note: { ru: '9 мест (2+2+2+3) · 2.0 бензин 144 л.с. · 5МКПП', uz: '9 oʻrindiq (2+2+2+3) · 2.0 benzin 144 o.k. · 5MT' }
      }
    ],

    stats: [
      { value: 9,    unit: { ru: 'мест', uz: 'oʻrin' }, label: { ru: 'в салоне', uz: 'salonda' } },
      { value: 2.0,  unit: { ru: 'л', uz: 'l' },        label: { ru: 'двигатель', uz: 'dvigatel' }, decimals: 1 },
      { value: 3080, unit: { ru: 'мм', uz: 'mm' },      label: { ru: 'колёсная база', uz: 'gʻildirak bazasi' } },
      { value: 1970, unit: { ru: 'мм', uz: 'mm' },      label: { ru: 'высота', uz: 'balandlik' } }
    ],

    features: [
      { ru: '9 мест: 2 + 2 + 2 + 3', uz: '9 oʻrindiq: 2 + 2 + 2 + 3' },
      { ru: 'Сдвижная боковая дверь', uz: 'Surilma yon eshik' },
      { ru: 'Кресла с подголовниками и ремнями безопасности', uz: 'Bosh tayanchli va xavfsizlik kamarli kreslolar' },
      { ru: 'Тонированные стёкла салона', uz: 'Tonirovkali salon oynalari' },
      { ru: 'Кондиционер', uz: 'Konditsioner' },
      { ru: 'Мультируль и литые диски', uz: 'Multirul va quyma disklar' }
    ],

    specs: [
      { group: { ru: 'Двигатель и трансмиссия', uz: 'Dvigatel va transmissiya' }, rows: [
        [{ ru: 'Двигатель', uz: 'Dvigatel' }, { ru: '2.0 л, бензин', uz: '2.0 l, benzin' }],
        [{ ru: 'Мощность', uz: 'Quvvat' }, { ru: '144 л.с.', uz: '144 o.k.' }],
        [{ ru: 'Коробка передач', uz: 'Uzatmalar qutisi' }, { ru: '5-ступенчатая механика', uz: '5 pogʻonali mexanika' }],
        [{ ru: 'Расход топлива', uz: 'Yoqilgʻi sarfi' }, { ru: 'до 9,5 л/100 км', uz: '9,5 l/100 km gacha' }],
        [{ ru: 'Топливный бак', uz: 'Yonilgʻi baki' }, { ru: '80 л', uz: '80 l' }]
      ]},
      { group: { ru: 'Кузов и габариты', uz: 'Kuzov va oʻlchamlar' }, rows: [
        [{ ru: 'Тип кузова', uz: 'Kuzov turi' }, { ru: 'Микроавтобус', uz: 'Mikroavtobus' }],
        [{ ru: 'Количество мест', uz: 'Oʻrindiqlar soni' }, { ru: '9 (2+2+2+3)', uz: '9 (2+2+2+3)' }],
        [{ ru: 'Д × Ш × В', uz: 'U × E × B' }, { ru: '5200 × 1890 × 1970 мм', uz: '5200 × 1890 × 1970 mm' }],
        [{ ru: 'Колёсная база', uz: 'Gʻildirak bazasi' }, { ru: '3080 мм', uz: '3080 mm' }],
        [{ ru: 'Дорожный просвет', uz: 'Yoʻl tirqishi' }, { ru: '160 мм', uz: '160 mm' }],
        [{ ru: 'Шины', uz: 'Shinalar' }, { ru: '215/65 R16', uz: '215/65 R16' }]
      ]}
    ],

    colors: [
      { name: { ru: 'Белый', uz: 'Oq' }, hex: '#f3f4f4', img: 'assets/img/m4/c-white.webp?v=3' }
    ],

    hero: { src: 'assets/img/m4/a1.webp?v=2', srcMobile: 'assets/img/m4/a1-m.webp?v=2', pos: '50% 60%' },
    card: 'assets/img/m4/a1.webp?v=2', cardPos: '50% 62%',
    gallery: [
      { src: 'assets/img/m4/a1.webp?v=2', thumb: 'assets/img/m4/a1-800.webp?v=2', alt: { ru: 'JAC M4 у бизнес-центра', uz: 'Biznes-markaz oldidagi JAC M4' } },
      { src: 'assets/img/m4/a2.webp?v=2', thumb: 'assets/img/m4/a2-800.webp?v=2', alt: { ru: 'Трансфер из аэропорта на JAC M4', uz: 'Aeroportdan JAC M4 da transfer' } },
      { src: 'assets/img/m4/a3.webp?v=2', thumb: 'assets/img/m4/a3-800.webp?v=2', alt: { ru: 'JAC M4 на трассе', uz: 'Trassadagi JAC M4' } },
      { src: 'assets/img/m4/i1.webp?v=2', thumb: 'assets/img/m4/i1-800.webp?v=2', alt: { ru: 'Место водителя JAC M4', uz: 'JAC M4 haydovchi oʻrni' } },
      { src: 'assets/img/m4/i2.webp?v=2', thumb: 'assets/img/m4/i2-800.webp?v=2', alt: { ru: 'Пассажирский салон JAC M4', uz: 'JAC M4 yoʻlovchi saloni' } }
    ]
  },

  /* ======================= JAC M3 ======================= */
  {
    id: 'm3',
    name: 'JAC M3',
    apiModel: 'M3',
    bodyType: { ru: 'Минивэн · 9 мест', uz: 'Miniven · 9 oʻrindiq' },
    slogan:   { ru: 'Надёжный партнёр вашего бизнеса', uz: 'Biznesingizning ishonchli hamkori' },

    trims: [
      {
        name: 'Comfort',
        retail: null,
        special: 226233000,  // цена при прямой покупке (декабрь 2026)
        note: { ru: '9 мест · 1.8 бензин 134 л.с. · 5МКПП', uz: '9 oʻrindiq · 1.8 benzin 134 o.k. · 5MT' }
      }
    ],

    stats: [
      { value: 9,    unit: { ru: 'мест', uz: 'oʻrin' }, label: { ru: 'в салоне', uz: 'salonda' } },
      { value: 134,  unit: { ru: 'л.с.', uz: 'o.k.' },  label: { ru: 'мощность', uz: 'quvvat' } },
      { value: 3110, unit: { ru: 'мм', uz: 'mm' },      label: { ru: 'колёсная база', uz: 'gʻildirak bazasi' } },
      { value: 8.5,  unit: { ru: 'л', uz: 'l' },        label: { ru: 'расход на 100 км', uz: '100 km ga sarf' }, decimals: 1 }
    ],

    features: [
      { ru: '9 мест: 2 + 2 + 2 + 3', uz: '9 oʻrindiq: 2 + 2 + 2 + 3' },
      { ru: 'Кресла с подлокотниками', uz: 'Tirsakli kreslolar' },
      { ru: 'Сдвижная боковая дверь', uz: 'Surilma yon eshik' },
      { ru: 'Кондиционер', uz: 'Konditsioner' },
      { ru: 'Электростеклоподъёмники и электрозеркала', uz: 'Elektr oyna koʻtargichlar va elektr oynalar' },
      { ru: 'Электроусилитель руля', uz: 'Elektr rul kuchaytirgichi' }
    ],

    specs: [
      { group: { ru: 'Двигатель и трансмиссия', uz: 'Dvigatel va transmissiya' }, rows: [
        [{ ru: 'Двигатель', uz: 'Dvigatel' }, { ru: '1.8 л, бензин', uz: '1.8 l, benzin' }],
        [{ ru: 'Мощность', uz: 'Quvvat' }, { ru: '134 л.с.', uz: '134 o.k.' }],
        [{ ru: 'Крутящий момент', uz: 'Aylantiruvchi moment' }, { ru: '182 Н·м', uz: '182 N·m' }],
        [{ ru: 'Коробка передач', uz: 'Uzatmalar qutisi' }, { ru: '5-ступенчатая механика', uz: '5 pogʻonali mexanika' }],
        [{ ru: 'Топливный бак', uz: 'Yonilgʻi baki' }, { ru: '55 л', uz: '55 l' }]
      ]},
      { group: { ru: 'Кузов и габариты', uz: 'Kuzov va oʻlchamlar' }, rows: [
        [{ ru: 'Тип кузова', uz: 'Kuzov turi' }, { ru: 'Минивэн', uz: 'Miniven' }],
        [{ ru: 'Количество мест', uz: 'Oʻrindiqlar soni' }, { ru: '9', uz: '9' }],
        [{ ru: 'Д × Ш × В', uz: 'U × E × B' }, { ru: '5115 × 1765 × 1900 мм', uz: '5115 × 1765 × 1900 mm' }],
        [{ ru: 'Колёсная база', uz: 'Gʻildirak bazasi' }, { ru: '3110 мм', uz: '3110 mm' }],
        [{ ru: 'Дорожный просвет', uz: 'Yoʻl tirqishi' }, { ru: '160 мм', uz: '160 mm' }],
        [{ ru: 'Шины', uz: 'Shinalar' }, { ru: '205/65 R15', uz: '205/65 R15' }]
      ]}
    ],

    colors: [
      { name: { ru: 'Белый', uz: 'Oq' }, hex: '#f3f4f4', img: 'assets/img/m3/c-white.webp?v=3' }
    ],

    hero: { src: 'assets/img/m3/a1.webp?v=2', srcMobile: 'assets/img/m3/a1-m.webp?v=2', pos: '55% 60%' },
    card: 'assets/img/m3/a1.webp?v=2', cardPos: '60% 62%',
    gallery: [
      { src: 'assets/img/m3/a1.webp?v=2', thumb: 'assets/img/m3/a1-800.webp?v=2', alt: { ru: 'Водитель встречает гостя у JAC M3', uz: 'Haydovchi JAC M3 yonida mehmonni kutib olmoqda' } },
      { src: 'assets/img/m3/a2.webp?v=2', thumb: 'assets/img/m3/a2-800.webp?v=2', alt: { ru: 'JAC M3 у бизнес-центра вечером', uz: 'Kechqurun biznes-markaz oldidagi JAC M3' } },
      { src: 'assets/img/m3/a3.webp?v=2', thumb: 'assets/img/m3/a3-800.webp?v=2', alt: { ru: 'JAC M3 в городе', uz: 'Shahardagi JAC M3' } },
      { src: 'assets/img/m3/i1.webp?v=2', thumb: 'assets/img/m3/i1-800.webp?v=2', alt: { ru: 'Место водителя JAC M3', uz: 'JAC M3 haydovchi oʻrni' } },
      { src: 'assets/img/m3/i2.webp?v=2', thumb: 'assets/img/m3/i2-800.webp?v=2', alt: { ru: 'Пассажирский салон JAC M3', uz: 'JAC M3 yoʻlovchi saloni' } }
    ]
  },

  {
    id: 't9',
    name: 'JAC T9',
    apiModel: 'T9',
    bodyType: { ru: 'Пикап 4×4', uz: 'Pikap 4×4' },
    slogan:   { ru: 'Покоряет любые дороги', uz: 'Har qanday yoʻlni zabt etadi' },

    trims: [
      {
        name: 'Luxury 4×4',
        retail: null,
        special: 419265000,  // цена при прямой покупке (прайс-лист JAC)
        note: { ru: '5 мест · 2.0T 231 л.с. · 8АКПП · полный привод', uz: '5 oʻrindiq · 2.0T 231 o.k. · 8AT · toʻliq yuritma' }
      }
    ],

    // Цифры-акценты под заголовком модели (анимируются при прокрутке)
    stats: [
      { value: 231, unit: { ru: 'л.с.', uz: 'o.k.' }, label: { ru: 'мощность', uz: 'quvvat' } },
      { value: 8,   unit: { ru: 'АКПП', uz: 'AT' },   label: { ru: 'ступеней', uz: 'pogʻona' } },
      { value: 210, unit: { ru: 'мм', uz: 'mm' },     label: { ru: 'клиренс', uz: 'yoʻl tirqishi' } },
      { value: 4,   unit: { ru: '×4', uz: '×4' },     label: { ru: 'полный привод', uz: 'toʻliq yuritma' }, prefix: '' }
    ],

    // Ключевое оснащение (иконки ставятся автоматически по порядку)
    features: [
      { ru: 'Мультимедиа 10,4″ с Apple CarPlay и Android Auto', uz: 'Apple CarPlay va Android Auto bilan 10,4″ multimedia' },
      { ru: 'Полный привод 4×4 и клиренс 210 мм', uz: '4×4 toʻliq yuritma va 210 mm yoʻl tirqishi' },
      { ru: 'Грузовая платформа 1520×1590×470 мм', uz: '1520×1590×470 mm yuk platformasi' },
      { ru: 'Bluetooth и аудиосистема с 6 динамиками', uz: 'Bluetooth va 6 karnayli audiotizim' },
      { ru: 'Шины 265/60 R18', uz: '265/60 R18 shinalar' },
      { ru: '8-ступенчатая автоматическая коробка', uz: '8 pogʻonali avtomat uzatmalar qutisi' }
    ],

    // Характеристики (таблица). Можно добавлять/удалять строки.
    specs: [
      { group: { ru: 'Двигатель и трансмиссия', uz: 'Dvigatel va transmissiya' }, rows: [
        [{ ru: 'Двигатель', uz: 'Dvigatel' }, { ru: '2.0 л, бензин, турбо', uz: '2.0 l, benzin, turbo' }],
        [{ ru: 'Мощность', uz: 'Quvvat' }, { ru: '231 л.с.', uz: '231 o.k.' }],
        [{ ru: 'Коробка передач', uz: 'Uzatmalar qutisi' }, { ru: '8-ступенчатая АКПП', uz: '8 pogʻonali avtomat' }],
        [{ ru: 'Привод', uz: 'Yuritma' }, { ru: 'Полный 4×4', uz: 'Toʻliq 4×4' }],
        [{ ru: 'Топливный бак', uz: 'Yonilgʻi baki' }, { ru: '76 л', uz: '76 l' }]
      ]},
      { group: { ru: 'Кузов и габариты', uz: 'Kuzov va oʻlchamlar' }, rows: [
        [{ ru: 'Тип кузова', uz: 'Kuzov turi' }, { ru: 'Пикап, двойная кабина', uz: 'Pikap, ikki qatorli kabina' }],
        [{ ru: 'Количество мест', uz: 'Oʻrindiqlar soni' }, { ru: '5', uz: '5' }],
        [{ ru: 'Д × Ш × В', uz: 'U × E × B' }, { ru: '5330 × 1965 × 1920 мм', uz: '5330 × 1965 × 1920 mm' }],
        [{ ru: 'Колёсная база', uz: 'Gʻildirak bazasi' }, { ru: '3110 мм', uz: '3110 mm' }],
        [{ ru: 'Дорожный просвет', uz: 'Yoʻl tirqishi' }, { ru: '210 мм', uz: '210 mm' }],
        [{ ru: 'Грузовая платформа', uz: 'Yuk platformasi' }, { ru: '1520 × 1590 × 470 мм', uz: '1520 × 1590 × 470 mm' }],
        [{ ru: 'Шины', uz: 'Shinalar' }, { ru: '265/60 R18', uz: '265/60 R18' }]
      ]},
      { group: { ru: 'Мультимедиа', uz: 'Multimedia' }, rows: [
        [{ ru: 'Экран', uz: 'Ekran' }, { ru: '10,4″ сенсорный', uz: '10,4″ sensorli' }],
        [{ ru: 'Смартфон', uz: 'Smartfon' }, { ru: 'Apple CarPlay, Android Auto', uz: 'Apple CarPlay, Android Auto' }],
        [{ ru: 'Аудио', uz: 'Audio' }, { ru: 'Bluetooth, 6 динамиков', uz: 'Bluetooth, 6 ta karnay' }]
      ]}
    ],

    /* --- ЦВЕТА ---
       img — фото автомобиля без фона (PNG/WebP с прозрачностью), hex — цвет кружка */
    colors: [
      { name: { ru: 'Белый глянец', uz: 'Oq yaltiroq' },          hex: '#f3f4f4', img: 'assets/img/t9/c-white.webp?v=2' },
      { name: { ru: 'Серая платина', uz: 'Kulrang platina' },     hex: '#5b5f62', img: 'assets/img/t9/c-grey.webp?v=2' },
      { name: { ru: 'Синий сапфир', uz: 'Safir koʻk' },           hex: '#21408c', img: 'assets/img/t9/c-blue.webp?v=2' },
      { name: { ru: 'Серебристый фантом', uz: 'Kumushrang fantom' }, hex: '#b9bdc1', img: 'assets/img/t9/c-silver.webp?v=2' },
      { name: { ru: 'Чёрный жемчуг', uz: 'Qora marvarid' },       hex: '#17191b', img: 'assets/img/t9/c-black.webp?v=2' },
      { name: { ru: 'Рубиновый красный', uz: 'Yoqut qizil' },     hex: '#c42a1c', img: 'assets/img/t9/c-red.webp?v=2' }
    ],

    /* --- ФОТОГРАФИИ ---
       hero — главное фото (слайдер). src — большое, srcMobile — для телефонов */
    hero: { src: 'assets/img/t9/a1.webp?v=2', srcMobile: 'assets/img/t9/a1-m.webp?v=2', pos: '38% 55%' },
    // Фото в карточке «Модельный ряд». cardPos — какую часть фото показывать (X% Y%)
    card: 'assets/img/t9/a3.webp?v=2', cardPos: '50% 55%',
    gallery: [
      { src: 'assets/img/t9/a1.webp?v=2', thumb: 'assets/img/t9/a1-800.webp?v=2', alt: { ru: 'JAC T9 в горах', uz: 'Togʻlardagi JAC T9' } },
      { src: 'assets/img/t9/a2.webp?v=2', thumb: 'assets/img/t9/a2-800.webp?v=2', alt: { ru: 'JAC T9 в прыжке на дюнах', uz: 'Qum barxanlarida sakrayotgan JAC T9' } },
      { src: 'assets/img/t9/a3.webp?v=2', thumb: 'assets/img/t9/a3-800.webp?v=2', alt: { ru: 'JAC T9 преодолевает горную реку', uz: 'JAC T9 togʻ daryosidan oʻtmoqda' } },
      { src: 'assets/img/t9/a4.webp?v=2', thumb: 'assets/img/t9/a4-800.webp?v=2', alt: { ru: 'JAC T9 на дороге в степи на закате', uz: 'Quyosh botishida dashtdagi JAC T9' } },
      { src: 'assets/img/t9/interior.webp?v=2', thumb: 'assets/img/t9/interior-800.webp?v=2', alt: { ru: 'Салон JAC T9', uz: 'JAC T9 saloni' } }
    ]
  },

  {
    id: 'rf8',
    name: 'JAC RF8',
    apiModel: 'RF8',
    bodyType: { ru: 'Минивэн · 7 мест', uz: 'Miniven · 7 oʻrindiq' },
    slogan:   { ru: 'Бизнес-класс для всей семьи', uz: 'Butun oila uchun biznes-klass' },

    trims: [
      {
        name: 'Flagship',
        retail: null,
        special: 444675000,  // цена при прямой покупке (прайс-лист JAC)
        note: { ru: '7 мест · 2.0T 253 л.с. · 8АКПП · ADAS L2', uz: '7 oʻrindiq · 2.0T 253 o.k. · 8AT · ADAS L2' }
      }
    ],

    stats: [
      { value: 253,  unit: { ru: 'л.с.', uz: 'o.k.' }, label: { ru: 'мощность', uz: 'quvvat' } },
      { value: 7,    unit: { ru: 'мест', uz: 'oʻrin' }, label: { ru: 'в салоне', uz: 'salonda' } },
      { value: 3100, unit: { ru: 'мм', uz: 'mm' },     label: { ru: 'колёсная база', uz: 'gʻildirak bazasi' } },
      { value: 12.3, unit: { ru: '″', uz: '″' },       label: { ru: 'два экрана', uz: 'ikki ekran' }, decimals: 1 }
    ],

    features: [
      { ru: 'Две электрические сдвижные двери', uz: 'Ikki elektr surilma eshik' },
      { ru: 'Двойной люк', uz: 'Qoʻsh lyuk' },
      { ru: 'Приборная панель 12,3″ и сенсорный экран 12,3″', uz: '12,3″ asboblar paneli va 12,3″ sensorli ekran' },
      { ru: 'Ассистенты ADAS уровня L2, ABS, ESP', uz: 'L2 darajali ADAS yordamchilari, ABS, ESP' },
      { ru: 'Камера кругового обзора 360°', uz: '360° aylanma koʻrinish kamerasi' },
      { ru: 'Умные светодиодные фары', uz: 'Aqlli LED faralar' }
    ],

    specs: [
      { group: { ru: 'Двигатель и трансмиссия', uz: 'Dvigatel va transmissiya' }, rows: [
        [{ ru: 'Двигатель', uz: 'Dvigatel' }, { ru: '2.0 л, бензин, турбо', uz: '2.0 l, benzin, turbo' }],
        [{ ru: 'Мощность', uz: 'Quvvat' }, { ru: '253 л.с.', uz: '253 o.k.' }],
        [{ ru: 'Коробка передач', uz: 'Uzatmalar qutisi' }, { ru: '8-ступенчатая АКПП', uz: '8 pogʻonali avtomat' }],
        [{ ru: 'Привод', uz: 'Yuritma' }, { ru: 'Передний', uz: 'Old' }],
        [{ ru: 'Топливный бак', uz: 'Yonilgʻi baki' }, { ru: '65 л', uz: '65 l' }]
      ]},
      { group: { ru: 'Кузов и габариты', uz: 'Kuzov va oʻlchamlar' }, rows: [
        [{ ru: 'Тип кузова', uz: 'Kuzov turi' }, { ru: 'Минивэн, 5 дверей', uz: 'Miniven, 5 eshik' }],
        [{ ru: 'Количество мест', uz: 'Oʻrindiqlar soni' }, { ru: '7', uz: '7' }],
        [{ ru: 'Д × Ш × В', uz: 'U × E × B' }, { ru: '5215 × 1895 × 1830 мм', uz: '5215 × 1895 × 1830 mm' }],
        [{ ru: 'Колёсная база', uz: 'Gʻildirak bazasi' }, { ru: '3100 мм', uz: '3100 mm' }],
        [{ ru: 'Шины', uz: 'Shinalar' }, { ru: '225/55 R18', uz: '225/55 R18' }]
      ]},
      { group: { ru: 'Безопасность и комфорт', uz: 'Xavfsizlik va qulaylik' }, rows: [
        [{ ru: 'Системы', uz: 'Tizimlar' }, { ru: 'ABS, ESC, ADAS L2', uz: 'ABS, ESC, ADAS L2' }],
        [{ ru: 'Камера', uz: 'Kamera' }, { ru: 'Круговой обзор 360°', uz: '360° aylanma koʻrinish' }],
        [{ ru: 'Фары', uz: 'Faralar' }, { ru: 'Умные LED', uz: 'Aqlli LED' }],
        [{ ru: 'Двери', uz: 'Eshiklar' }, { ru: 'Две электрические сдвижные', uz: 'Ikkita elektr surilma' }],
        [{ ru: 'Крыша', uz: 'Tom' }, { ru: 'Двойной люк', uz: 'Qoʻsh lyuk' }]
      ]}
    ],

    colors: [
      { name: { ru: 'Чёрный жемчуг', uz: 'Qora marvarid' },     hex: '#16181a', img: 'assets/img/rf8/c-black.webp?v=2' },
      { name: { ru: 'Белый глянец', uz: 'Oq yaltiroq' },        hex: '#f3f4f4', img: 'assets/img/rf8/c-white.webp?v=2' },
      { name: { ru: 'Светло-серый', uz: 'Och kulrang' },        hex: '#d9dad8', img: 'assets/img/rf8/c-lightgrey.webp?v=2' },
      { name: { ru: 'Серая платина', uz: 'Kulrang platina' },   hex: '#a3a6a6', img: 'assets/img/rf8/c-platinum.webp?v=2' },
      { name: { ru: 'Чернильно-синий', uz: 'Siyohrang koʻk' },  hex: '#1c2a4b', img: 'assets/img/rf8/c-blue.webp?v=2' }
    ],

    hero: { src: 'assets/img/rf8/a1.webp?v=2', srcMobile: 'assets/img/rf8/a1-m.webp?v=2', pos: '45% 60%' },
    card: 'assets/img/rf8/a2.webp?v=2', cardPos: '40% 65%',
    gallery: [
      { src: 'assets/img/rf8/a1.webp?v=2', thumb: 'assets/img/rf8/a1-800.webp?v=2', alt: { ru: 'JAC RF8 на ночном проспекте', uz: 'Tungi shohkoʻchadagi JAC RF8' } },
      { src: 'assets/img/rf8/a2.webp?v=2', thumb: 'assets/img/rf8/a2-800.webp?v=2', alt: { ru: 'JAC RF8 у входа в отель', uz: 'Mehmonxona kirishidagi JAC RF8' } },
      { src: 'assets/img/rf8/a3.webp?v=2', thumb: 'assets/img/rf8/a3-800.webp?v=2', alt: { ru: 'Водитель открывает дверь JAC RF8 бизнесмену', uz: 'Haydovchi JAC RF8 eshigini ochmoqda' } },
      { src: 'assets/img/rf8/a4.webp?v=2', thumb: 'assets/img/rf8/a4-800.webp?v=2', alt: { ru: 'JAC RF8 на трассе', uz: 'Trassadagi JAC RF8' } },
      { src: 'assets/img/rf8/seats.webp?v=2', thumb: 'assets/img/rf8/seats-800.webp?v=2', alt: { ru: 'Кресла второго ряда JAC RF8', uz: 'JAC RF8 ikkinchi qator kreslolari' } },
      { src: 'assets/img/rf8/interior.webp?v=2', thumb: 'assets/img/rf8/interior-800.webp?v=2', alt: { ru: 'Место водителя JAC RF8', uz: 'JAC RF8 haydovchi oʻrni' } },
      { src: 'assets/img/rf8/kids.webp?v=2', thumb: 'assets/img/rf8/kids-800.webp?v=2', alt: { ru: 'Просторный салон JAC RF8', uz: 'JAC RF8 keng saloni' } }
    ]
  },

  {
    id: 'sunray',
    name: 'JAC Sunray',
    apiModel: 'Sunray',
    bodyType: { ru: 'Микроавтобус · 16 мест', uz: 'Mikroavtobus · 16 oʻrindiq' },
    slogan:   { ru: 'Больше мест — больше возможностей', uz: 'Koʻproq oʻrin — koʻproq imkoniyat' },

    trims: [
      {
        name: '16 мест',
        retail: null,
        special: 450100000,  // цена при прямой покупке (декабрь 2026)
        note: { ru: '16 мест · 2.0 Turbo 188 л.с. · 6МКПП', uz: '16 oʻrindiq · 2.0 Turbo 188 o.k. · 6MT' }
      }
    ],

    stats: [
      { value: 16, unit: { ru: 'мест', uz: 'oʻrin' }, label: { ru: 'в салоне', uz: 'salonda' } },
      { value: 188, unit: { ru: 'л.с.', uz: 'o.k.' }, label: { ru: 'мощность', uz: 'quvvat' } },
      { value: 3570, unit: { ru: 'мм', uz: 'mm' }, label: { ru: 'колёсная база', uz: 'gʻildirak bazasi' } },
      { value: 8.5, unit: { ru: 'л', uz: 'l' }, label: { ru: 'расход до, на 100 км', uz: '100 km ga sarf, gacha' }, decimals: 1 }
    ],

    features: [
      { ru: '16 пассажирских мест', uz: '16 ta yoʻlovchi oʻrni' },
      { ru: 'Кондиционер для водителя и салона', uz: 'Haydovchi va salon uchun konditsioner' },
      { ru: 'Сенсорный дисплей 9″ (Android)', uz: '9″ sensorli displey (Android)' },
      { ru: 'Камера заднего вида и парктроники', uz: 'Orqa koʻrinish kamerasi va parktroniklar' },
      { ru: 'ABS + EBD, подушки безопасности', uz: 'ABS + EBD, xavfsizlik yostiqlari' },
      { ru: 'Высокая крыша: стоя в полный рост', uz: 'Baland tom: tik turib yurish mumkin' }
    ],

    specs: [
      { group: { ru: 'Двигатель и трансмиссия', uz: 'Dvigatel va transmissiya' }, rows: [
        [{ ru: 'Двигатель', uz: 'Dvigatel' }, { ru: '2.0 л, бензин, турбо', uz: '2.0 l, benzin, turbo' }],
        [{ ru: 'Мощность', uz: 'Quvvat' }, { ru: '188 л.с.', uz: '188 o.k.' }],
        [{ ru: 'Коробка передач', uz: 'Uzatmalar qutisi' }, { ru: '6-ступенчатая механика', uz: '6 pogʻonali mexanika' }],
        [{ ru: 'Экологический класс', uz: 'Ekologik standart' }, { ru: 'Euro 5', uz: 'Euro 5' }],
        [{ ru: 'Расход топлива', uz: 'Yoqilgʻi sarfi' }, { ru: 'до 8,5 л/100 км', uz: '8,5 l/100 km gacha' }],
        [{ ru: 'Топливный бак', uz: 'Yonilgʻi baki' }, { ru: '80 л', uz: '80 l' }]
      ]},
      { group: { ru: 'Кузов и габариты', uz: 'Kuzov va oʻlchamlar' }, rows: [
        [{ ru: 'Тип кузова', uz: 'Kuzov turi' }, { ru: 'Микроавтобус, высокая крыша', uz: 'Mikroavtobus, baland tom' }],
        [{ ru: 'Количество мест', uz: 'Oʻrindiqlar soni' }, { ru: '16', uz: '16' }],
        [{ ru: 'Д × Ш × В', uz: 'U × E × B' }, { ru: '5990 × 2098 × 2645 мм', uz: '5990 × 2098 × 2645 mm' }],
        [{ ru: 'Колёсная база', uz: 'Gʻildirak bazasi' }, { ru: '3570 мм', uz: '3570 mm' }],
        [{ ru: 'Дорожный просвет', uz: 'Yoʻl tirqishi' }, { ru: '160 мм', uz: '160 mm' }],
        [{ ru: 'Снаряженная / полная масса', uz: 'Jihozlangan / toʻliq massa' }, { ru: '2800 / 4000 кг', uz: '2800 / 4000 kg' }],
        [{ ru: 'Шины', uz: 'Shinalar' }, { ru: '215/75 R16C', uz: '215/75 R16C' }]
      ]},
      { group: { ru: 'Комфорт и безопасность', uz: 'Qulaylik va xavfsizlik' }, rows: [
        [{ ru: 'Тормоза', uz: 'Tormozlar' }, { ru: 'Дисковые / дисковые', uz: 'Diskli / diskli' }],
        [{ ru: 'Системы', uz: 'Tizimlar' }, { ru: 'ABS, EBD, датчики давления в шинах', uz: 'ABS, EBD, shinalardagi bosim datchiklari' }],
        [{ ru: 'Климат', uz: 'Iqlim' }, { ru: 'Кондиционер передний и для салона', uz: 'Old va salon konditsioneri' }],
        [{ ru: 'Мультимедиа', uz: 'Multimedia' }, { ru: 'Сенсорный дисплей 9″, 4 динамика, USB', uz: '9″ sensorli displey, 4 dinamik, USB' }]
      ]}
    ],

    colors: [
      { name: { ru: 'Белый', uz: 'Oq' }, hex: '#f3f4f4', img: 'assets/img/sunray/c-white.webp' }
    ],

    hero: { src: 'assets/img/sunray/a1.webp', srcMobile: 'assets/img/sunray/a1-m.webp', pos: '65% 55%' },
    card: 'assets/img/sunray/a1.webp', cardPos: '50% 60%',
    gallery: [
      { src: 'assets/img/sunray/a1.webp', thumb: 'assets/img/sunray/a1-800.webp', alt: { ru: 'JAC Sunray на площади Регистан', uz: 'Registon maydonidagi JAC Sunray' } },
      { src: 'assets/img/sunray/a2.webp', thumb: 'assets/img/sunray/a2-800.webp', alt: { ru: 'JAC Sunray сбоку', uz: 'JAC Sunray yon tomondan' } },
      { src: 'assets/img/sunray/i1.webp', thumb: 'assets/img/sunray/i1-800.webp', alt: { ru: 'Место водителя JAC Sunray', uz: 'JAC Sunray haydovchi oʻrni' } }
    ]
  },

  {
    id: 'sunrayvan',
    name: 'JAC Sunray VAN',
    apiModel: 'Sunray VAN',
    bodyType: { ru: 'Цельнометаллический фургон', uz: 'Butun metall furgon' },
    slogan:   { ru: 'Грузовой отсек 3,5 метра', uz: '3,5 metrli yuk boʻlimi' },

    trims: [
      {
        name: 'Van',
        retail: null,
        special: 414400000,  // цена при прямой покупке (декабрь 2026)
        note: { ru: '3 места · 2.0 Turbo 188 л.с. · 6МКПП · отсек 3500×1830×1850 мм', uz: '3 oʻrin · 2.0 Turbo 188 o.k. · 6MT · boʻlim 3500×1830×1850 mm' }
      }
    ],

    stats: [
      { value: 3500, unit: { ru: 'мм', uz: 'mm' }, label: { ru: 'длина грузового отсека', uz: 'yuk boʻlimi uzunligi' } },
      { value: 188, unit: { ru: 'л.с.', uz: 'o.k.' }, label: { ru: 'мощность', uz: 'quvvat' } },
      { value: 835, unit: { ru: 'кг', uz: 'kg' }, label: { ru: 'грузоподъёмность', uz: 'yuk koʻtarish' } },
      { value: 6, unit: { ru: 'МКПП', uz: 'MT' }, label: { ru: 'ступеней', uz: 'pogʻona' } }
    ],

    features: [
      { ru: 'Грузовой отсек 3500 × 1830 × 1850 мм', uz: '3500 × 1830 × 1850 mm yuk boʻlimi' },
      { ru: 'Высокая крыша и сдвижная боковая дверь', uz: 'Baland tom va surilma yon eshik' },
      { ru: 'Распашные задние двери', uz: 'Ochiladigan orqa eshiklar' },
      { ru: 'Турбомотор 2.0 л, 188 л.с.', uz: '2.0 l turbodvigatel, 188 o.k.' },
      { ru: 'ABS + EBD, подушки безопасности', uz: 'ABS + EBD, xavfsizlik yostiqlari' },
      { ru: 'Кондиционер, радио, USB', uz: 'Konditsioner, radio, USB' }
    ],

    specs: [
      { group: { ru: 'Двигатель и трансмиссия', uz: 'Dvigatel va transmissiya' }, rows: [
        [{ ru: 'Двигатель', uz: 'Dvigatel' }, { ru: '2.0 л, бензин, турбо', uz: '2.0 l, benzin, turbo' }],
        [{ ru: 'Мощность', uz: 'Quvvat' }, { ru: '188 л.с.', uz: '188 o.k.' }],
        [{ ru: 'Коробка передач', uz: 'Uzatmalar qutisi' }, { ru: '6-ступенчатая механика', uz: '6 pogʻonali mexanika' }],
        [{ ru: 'Экологический класс', uz: 'Ekologik standart' }, { ru: 'Euro 5', uz: 'Euro 5' }],
        [{ ru: 'Расход топлива', uz: 'Yoqilgʻi sarfi' }, { ru: 'до 8,5 л/100 км', uz: '8,5 l/100 km gacha' }],
        [{ ru: 'Топливный бак', uz: 'Yonilgʻi baki' }, { ru: '80 л', uz: '80 l' }]
      ]},
      { group: { ru: 'Кузов и габариты', uz: 'Kuzov va oʻlchamlar' }, rows: [
        [{ ru: 'Тип кузова', uz: 'Kuzov turi' }, { ru: 'Цельнометаллический фургон', uz: 'Butun metall furgon' }],
        [{ ru: 'Количество мест', uz: 'Oʻrindiqlar soni' }, { ru: '3', uz: '3' }],
        [{ ru: 'Д × Ш × В', uz: 'U × E × B' }, { ru: '5990 × 2098 × 2645 мм', uz: '5990 × 2098 × 2645 mm' }],
        [{ ru: 'Грузовой отсек (Д × Ш × В)', uz: 'Yuk boʻlimi (U × E × B)' }, { ru: '3500 × 1830 × 1850 мм', uz: '3500 × 1830 × 1850 mm' }],
        [{ ru: 'Колёсная база', uz: 'Gʻildirak bazasi' }, { ru: '3570 мм', uz: '3570 mm' }],
        [{ ru: 'Дорожный просвет', uz: 'Yoʻl tirqishi' }, { ru: '160 мм', uz: '160 mm' }],
        [{ ru: 'Снаряженная / полная масса', uz: 'Jihozlangan / toʻliq massa' }, { ru: '2655 / 3490 кг', uz: '2655 / 3490 kg' }],
        [{ ru: 'Шины', uz: 'Shinalar' }, { ru: '195/75 R16', uz: '195/75 R16' }]
      ]},
      { group: { ru: 'Комфорт и безопасность', uz: 'Qulaylik va xavfsizlik' }, rows: [
        [{ ru: 'Тормоза', uz: 'Tormozlar' }, { ru: 'Дисковые / барабанные', uz: 'Diskli / barabanli' }],
        [{ ru: 'Системы', uz: 'Tizimlar' }, { ru: 'ABS, EBD, датчики давления в шинах', uz: 'ABS, EBD, shinalardagi bosim datchiklari' }],
        [{ ru: 'Климат', uz: 'Iqlim' }, { ru: 'Передний кондиционер', uz: 'Old konditsioner' }],
        [{ ru: 'Мультимедиа', uz: 'Multimedia' }, { ru: 'Радио, 4 динамика, USB', uz: 'Radio, 4 dinamik, USB' }]
      ]}
    ],

    colors: [
      { name: { ru: 'Белый', uz: 'Oq' }, hex: '#f3f4f4', img: 'assets/img/sunrayvan/c-white.webp' }
    ],

    hero: { src: 'assets/img/sunrayvan/a1.webp', srcMobile: 'assets/img/sunrayvan/a1-m.webp', pos: '65% 55%' },
    card: 'assets/img/sunrayvan/a1.webp', cardPos: '50% 60%',
    gallery: [
      { src: 'assets/img/sunrayvan/a1.webp', thumb: 'assets/img/sunrayvan/a1-800.webp', alt: { ru: 'JAC Sunray VAN на складе', uz: 'Ombordagi JAC Sunray VAN' } },
      { src: 'assets/img/sunrayvan/a2.webp', thumb: 'assets/img/sunrayvan/a2-800.webp', alt: { ru: 'Грузовой отсек JAC Sunray VAN', uz: 'JAC Sunray VAN yuk boʻlimi' } },
      { src: 'assets/img/sunrayvan/i1.webp', thumb: 'assets/img/sunrayvan/i1-800.webp', alt: { ru: 'Кабина JAC Sunray VAN', uz: 'JAC Sunray VAN kabinasi' } }
    ]
  },

  {
    id: 'm3van',
    name: 'JAC M3 VAN',
    apiModel: 'M3 VAN',
    bodyType: { ru: 'Фургон · 2 места', uz: 'Furgon · 2 oʻrin' },
    slogan:   { ru: 'Компактный фургон для города', uz: 'Shahar uchun ixcham furgon' },

    trims: [
      {
        name: 'Van',
        retail: null,
        special: 229900000,  // цена при прямой покупке (декабрь 2026)
        note: { ru: '2 места · 1.8 бензин 134 л.с. · 5МКПП · отсек 2600×1530×1295 мм', uz: '2 oʻrin · 1.8 benzin 134 o.k. · 5MT · boʻlim 2600×1530×1295 mm' }
      }
    ],

    stats: [
      { value: 2600, unit: { ru: 'мм', uz: 'mm' }, label: { ru: 'длина грузового отсека', uz: 'yuk boʻlimi uzunligi' } },
      { value: 134, unit: { ru: 'л.с.', uz: 'o.k.' }, label: { ru: 'мощность', uz: 'quvvat' } },
      { value: 1000, unit: { ru: 'кг', uz: 'kg' }, label: { ru: 'грузоподъёмность', uz: 'yuk koʻtarish' } },
      { value: 8.5, unit: { ru: 'л', uz: 'l' }, label: { ru: 'расход до, на 100 км', uz: '100 km ga sarf, gacha' }, decimals: 1 }
    ],

    features: [
      { ru: 'Грузовой отсек 2600 × 1530 × 1295 мм', uz: '2600 × 1530 × 1295 mm yuk boʻlimi' },
      { ru: 'Сдвижная боковая дверь', uz: 'Surilma yon eshik' },
      { ru: 'Экономичный мотор 1.8 л, расход до 8,5 л', uz: 'Tejamkor 1.8 l dvigatel, 8,5 l gacha sarf' },
      { ru: 'Электроусилитель руля', uz: 'Elektr rul kuchaytirgichi' },
      { ru: 'ABS + EBD, задние парктроники', uz: 'ABS + EBD, orqa parktroniklar' },
      { ru: 'Кондиционер и радио', uz: 'Konditsioner va radio' }
    ],

    specs: [
      { group: { ru: 'Двигатель и трансмиссия', uz: 'Dvigatel va transmissiya' }, rows: [
        [{ ru: 'Двигатель', uz: 'Dvigatel' }, { ru: '1.8 л, бензин', uz: '1.8 l, benzin' }],
        [{ ru: 'Мощность', uz: 'Quvvat' }, { ru: '134 л.с.', uz: '134 o.k.' }],
        [{ ru: 'Коробка передач', uz: 'Uzatmalar qutisi' }, { ru: '5-ступенчатая механика', uz: '5 pogʻonali mexanika' }],
        [{ ru: 'Экологический класс', uz: 'Ekologik standart' }, { ru: 'Euro 5', uz: 'Euro 5' }],
        [{ ru: 'Расход топлива', uz: 'Yoqilgʻi sarfi' }, { ru: 'до 8,5 л/100 км', uz: '8,5 l/100 km gacha' }],
        [{ ru: 'Топливный бак', uz: 'Yonilgʻi baki' }, { ru: '55 л', uz: '55 l' }]
      ]},
      { group: { ru: 'Кузов и габариты', uz: 'Kuzov va oʻlchamlar' }, rows: [
        [{ ru: 'Тип кузова', uz: 'Kuzov turi' }, { ru: 'Фургон', uz: 'Furgon' }],
        [{ ru: 'Количество мест', uz: 'Oʻrindiqlar soni' }, { ru: '2', uz: '2' }],
        [{ ru: 'Д × Ш × В', uz: 'U × E × B' }, { ru: '5115 × 1765 × 1900 мм', uz: '5115 × 1765 × 1900 mm' }],
        [{ ru: 'Грузовой отсек (Д × Ш × В)', uz: 'Yuk boʻlimi (U × E × B)' }, { ru: '2600 × 1530 × 1295 мм', uz: '2600 × 1530 × 1295 mm' }],
        [{ ru: 'Колёсная база', uz: 'Gʻildirak bazasi' }, { ru: '3110 мм', uz: '3110 mm' }],
        [{ ru: 'Дорожный просвет', uz: 'Yoʻl tirqishi' }, { ru: '160 мм', uz: '160 mm' }],
        [{ ru: 'Снаряженная / полная масса', uz: 'Jihozlangan / toʻliq massa' }, { ru: '1600 / 2600 кг', uz: '1600 / 2600 kg' }],
        [{ ru: 'Шины', uz: 'Shinalar' }, { ru: '195/70 R15', uz: '195/70 R15' }]
      ]},
      { group: { ru: 'Комфорт и безопасность', uz: 'Qulaylik va xavfsizlik' }, rows: [
        [{ ru: 'Тормоза', uz: 'Tormozlar' }, { ru: 'Дисковые / барабанные', uz: 'Diskli / barabanli' }],
        [{ ru: 'Системы', uz: 'Tizimlar' }, { ru: 'ABS, EBD, датчики давления в шинах', uz: 'ABS, EBD, shinalardagi bosim datchiklari' }],
        [{ ru: 'Климат', uz: 'Iqlim' }, { ru: 'Передний кондиционер', uz: 'Old konditsioner' }],
        [{ ru: 'Мультимедиа', uz: 'Multimedia' }, { ru: 'Радио, 2 динамика', uz: 'Radio, 2 dinamik' }]
      ]}
    ],

    colors: [
      { name: { ru: 'Белый', uz: 'Oq' }, hex: '#f3f4f4', img: 'assets/img/m3van/c-white.webp' }
    ],

    hero: { src: 'assets/img/m3van/a1.webp', srcMobile: 'assets/img/m3van/a1-m.webp', pos: '65% 55%' },
    card: 'assets/img/m3van/a1.webp', cardPos: '50% 60%',
    gallery: [
      { src: 'assets/img/m3van/a1.webp', thumb: 'assets/img/m3van/a1-800.webp', alt: { ru: 'JAC M3 VAN у склада', uz: 'Ombor yonidagi JAC M3 VAN' } },
      { src: 'assets/img/m3van/a2.webp', thumb: 'assets/img/m3van/a2-800.webp', alt: { ru: 'JAC M3 VAN сбоку', uz: 'JAC M3 VAN yon tomondan' } },
      { src: 'assets/img/m3van/i1.webp', thumb: 'assets/img/m3van/i1-800.webp', alt: { ru: 'Кабина JAC M3 VAN', uz: 'JAC M3 VAN kabinasi' } }
    ]
  }
];

/* Порядок вывода моделей — по классу, внутри класса по цене:
   легковые (JS8, RF8) → пикапы (T8, T9) → пассажирские (M3, M4, Sunray) → фургоны (M3 VAN, Sunray VAN) */
(function () {
  var ORDER = ['js8', 'rf8', 't8', 't9', 'm3', 'm4', 'sunray', 'm3van', 'sunrayvan'];
  window.MODELS.sort(function (a, b) { return ORDER.indexOf(a.id) - ORDER.indexOf(b.id); });
})();
