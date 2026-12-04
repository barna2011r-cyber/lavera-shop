/* =====================================================================
   LAVÉRA — ПАНЕЛЬ НАЛАШТУВАННЯ МАГАЗИНУ
   УСІ ПОЗНАЧКИ "✏️ ЗМІНИ ТУТ" МОЖНА РЕДАГУВАТИ.

   ВАЖЛИВО:
   - Не видаляй лапки " " навколо тексту.
   - Не видаляй коми між полями.
   - Для додавання товару скопіюй увесь блок одного товару та зміни дані.
   - Фото клади в папку images.
   ===================================================================== */

/* ======================== 1. НАЗВА ТА КОНТАКТИ ====================== */
const STORE = {
  name: "LAVÉRA", // ✏️ ЗМІНИ ТУТ НАЗВУ МАГАЗИНУ (вона показується у шапці сайту)

  email: "hello@example.com", // ✏️ ЗМІНИ ТУТ EMAIL МАГАЗИНУ
  phone: "+44 7000 000000", // ✏️ ЗМІНИ ТУТ НОМЕР ТЕЛЕФОНУ

  telegram: "https://t.me/your_username", // ✏️ ВСТАВ СВОЄ ПОСИЛАННЯ НА TELEGRAM
  instagram: "https://instagram.com/your_account", // ✏️ ВСТАВ СВОЄ ПОСИЛАННЯ НА INSTAGRAM
  facebook: "https://facebook.com/your_page", // ✏️ ВСТАВ СВОЄ ПОСИЛАННЯ НА FACEBOOK

  gbpToUah: 54, // ✏️ ЗМІНИ КУРС: скільки гривень показувати за 1 фунт
  defaultCurrency: "GBP" // Початкова валюта: GBP = фунти; UAH = гривні
};

/* ======================== 2. ТОВАРИ МАГАЗИНУ =========================
   ЯК ДОДАТИ ФОТО:
   1) Поклади фото в папку images (наприклад bella.jpg).
   2) У полі image напиши: "images/bella.jpg"
   3) Назва файлу в коді має збігатися з назвою файлу в папці.

   ДОЗВОЛЕНІ КАТЕГОРІЇ:
   bags        = сумочки
   backpacks   = рюкзаки
   wallets     = гаманці
   accessories = аксесуари

   Ціну вказуй у фунтах у priceGBP. Сайт перерахує її у гривні
   за курсом gbpToUah вище.
   ===================================================================== */
const PRODUCTS = [
  {
    id: "bag-01", // ✏️ УНІКАЛЬНИЙ ID ТОВАРУ — не повторюй в інших товарах
    name: {
      uk: "Сумочка Amélie", // ✏️ НАЗВА ТОВАРУ УКРАЇНСЬКОЮ
      en: "Amélie handbag" // ✏️ НАЗВА ТОВАРУ АНГЛІЙСЬКОЮ
    },
    category: "bags", // ✏️ КАТЕГОРІЯ: bags / backpacks / wallets / accessories
    priceGBP: 32.00, // ✏️ ЦІНА У ФУНТАХ
    description: {
      uk: "Елегантна сумочка на кожен день. Лаконічний дизайн і зручний формат.", // ✏️ ОПИС УКРАЇНСЬКОЮ
      en: "An elegant everyday handbag with a clean design and practical size." // ✏️ ОПИС АНГЛІЙСЬКОЮ
    },
    image: "images/bag-01.jpg", // 📸 ЗМІНИ НАЗВУ ФОТО; файл має бути в папці images
    badge: { uk: "Бестселер", en: "Bestseller" } // ✏️ МІТКА НА ТОВАРІ; цей рядок можна видалити
  },
  {
    id: "bag-02",
    name: { uk: "Сумочка Rosé", en: "Rosé handbag" },
    category: "bags",
    priceGBP: 38.00,
    description: {
      uk: "Ніжний акцент для прогулянок і особливих моментів.",
      en: "A soft statement piece for everyday outings and special moments."
    },
    image: "images/bag-02.jpg" // 📸 ФОТО ДРУГОЇ СУМОЧКИ
  },
  {
    id: "bag-03",
    name: { uk: "Кросбоді Luna", en: "Luna crossbody" },
    category: "bags",
    priceGBP: 29.50,
    description: {
      uk: "Компактна модель із регульованим ремінцем.",
      en: "A compact style with an adjustable strap."
    },
    image: "images/bag-03.jpg" // 📸 ФОТО КРОСБОДІ
  },
  {
    id: "back-01",
    name: { uk: "Рюкзак Daily", en: "Daily backpack" },
    category: "backpacks",
    priceGBP: 42.00,
    description: {
      uk: "Зручний рюкзак для навчання, роботи та подорожей.",
      en: "A practical backpack for study, work and travel."
    },
    image: "images/backpack-01.jpg" // 📸 ФОТО РЮКЗАКА
  },
  {
    id: "wallet-01",
    name: { uk: "Гаманець Mini", en: "Mini wallet" },
    category: "wallets",
    priceGBP: 16.00,
    description: {
      uk: "Маленький гаманець для найважливішого.",
      en: "A small wallet for your essentials."
    },
    image: "images/wallet-01.jpg" // 📸 ФОТО ГАМАНЦЯ
  },
  {
    id: "acc-01",
    name: { uk: "Брелок Pearl", en: "Pearl bag charm" },
    category: "accessories",
    priceGBP: 9.00,
    description: {
      uk: "Милий аксесуар, який доповнить твою сумочку.",
      en: "A sweet accessory to personalise your handbag."
    },
    image: "images/accessory-01.jpg" // 📸 ФОТО АКСЕСУАРА
  }

  // ➕ ЩОБ ДОДАТИ ЩЕ ТОВАР:
  // Постав кому після попереднього товару, скопіюй блок вище,
  // встав сюди перед закривальним ]; і зміни id, назву, категорію,
  // ціну, опис та image.
];

/* ======================== 3. ВІДГУКИ НА ГОЛОВНІЙ ==================== */
const REVIEWS = [
  {
    name: "Анна", // ✏️ ІМ'Я ПОКУПЦЯ
    text: {
      uk: "Дуже гарна сумочка, виглядає ніжно й акуратно. Дякую!", // ✏️ ВІДГУК УКРАЇНСЬКОЮ
      en: "Such a lovely bag, delicate and beautifully finished. Thank you!" // ✏️ ВІДГУК АНГЛІЙСЬКОЮ
    },
    rating: 5 // ✏️ ОЦІНКА ВІД 1 ДО 5
  },
  {
    name: "Софія",
    text: {
      uk: "Швидко знайшла саме те, що шукала. Зручний сайт!",
      en: "Found exactly what I wanted. The website is easy to use!"
    },
    rating: 5
  },
  {
    name: "Марія",
    text: {
      uk: "Класний дизайн і гарний вибір аксесуарів.",
      en: "Lovely design and a great choice of accessories."
    },
    rating: 5
  }
];

/* ПІДКАЗКА: щоб змінити кольори та шрифти — відкрий style.css.
   Щоб змінити тексти сторінок або меню — відкрий app.js та HTML-файли.
   Не вводь справжні паролі у демо-форму: це не захищена реєстрація. */
