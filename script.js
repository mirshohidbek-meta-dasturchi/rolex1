const WATCH_IMAGE_FILES = [
  "watch/saot10.png",
  "watch/saot11.png",
  "watch/saot12.png",
  "watch/saot13.png",
  "watch/saot2.png",
  "watch/saot3.png",
  "watch/saot4.png",
  "watch/saot5.png",
  "watch/saot6.png",
  "watch/saot7.png",
  "watch/saot8.png",
  "watch/saot9.png",
  "watch/soat1.png",
  "watch/soat14.png",
  "watch/soat15.png",
  "watch/soat16.png",
  "watch/soat17.png",
  "watch/soat18.png",
  "watch/soat19.png",
  "watch/soat20.png",
  "watch/soat21.png",
  "watch/soat22.png",
  "watch/soat23.png",
  "watch/soat24.png",
  "watch/soat25.png",
  "watch/soat26.png",
  "watch/soat27.png",
  "watch/soat28.png",
  "watch/soat29.png",
  "watch/soat30.png",
  "watch/soat31.png",
  "watch/soat32.png",
  "watch/soat33.png",
  "watch/soat34.png",
  "watch/soat35.png",
  "watch/soat36.png",
  "watch/soat37.png",
  "watch/soat38.png",
  "watch/soat39.png",
  "watch/soat40.png"
];

const COLLECTION_TEMPLATES = [
  { model: "Submariner Style", baseName: "Submariner Collection", badge: "bestseller", basePrice: 12400, rating: 4.9 },
  { model: "Datejust Style", baseName: "Datejust Classic", badge: "new", basePrice: 9800, rating: 4.8 },
  { model: "Daytona Style", baseName: "Cosmograph Chrono", badge: "bestseller", basePrice: 18500, rating: 5.0 },
  { model: "GMT-Master II Style", baseName: "GMT Dual-Time", badge: "new", basePrice: 14200, rating: 4.9 },
  { model: "Day-Date Style", baseName: "Day-Date Sovereign", badge: "bestseller", basePrice: 24900, rating: 4.9 },
  { model: "Oyster Perpetual Style", baseName: "Oyster Perpetual", badge: "new", basePrice: 7600, rating: 4.7 }
];

const TRANSLATIONS = {
  uz: {
    "nav.home": "Bosh sahifa",
    "nav.catalog": "Katalog",
    "nav.about": "Biz haqimizda",
    "nav.contact": "Aloqa",
    "nav.favorites": "Sevimlilar",
    "nav.cart": "Savatcha",
    "hero.kicker": "HAUTE HORLOGERIE SHOWCASE",
    "hero.title": "TIMELESS ELEGANCE. PERFECT PRECISION.",
    "hero.subtitle": "Discover the world of luxury watches. Experience timeless design, exceptional craftsmanship and elegance.",
    "hero.explore": "Explore Collection",
    "hero.discover": "Discover More",
    "hero.modelsLabel": "Soat modellari",
    "hero.languagesLabel": "Tillar",
    "hero.conciergeLabel": "Buyurtma xizmati",
    "catalog.tag": "40 TA MODEL",
    "catalog.title": "Soatlar Katalogi",
    "catalog.desc": "Submariner, Datejust, Daytona, GMT-Master II, Day-Date va Oyster Perpetual uslubidagi soatlar kolleksiyasi.",
    "catalog.searchPlaceholder": "Nomi yoki model bo'yicha qidirish...",
    "catalog.notFoundTitle": "Mahsulot topilmadi",
    "catalog.notFoundDesc": "Qidiruv so‘zini yoki filtr parametrlarini o‘zgartirib ko‘ring.",
    "filter.default": "Saralash: Standart",
    "filter.priceAsc": "Eng arzon mahsulotlar",
    "filter.priceDesc": "Eng qimmat mahsulotlar",
    "filter.allBadges": "Barcha belgilar",
    "filter.newOnly": "Yangi mahsulotlar",
    "filter.bestsellerOnly": "Bestseller mahsulotlar",
    "filter.favoritesOnly": "Sevimlilar",
    "filter.reset": "Tozalash",
    "about.tag": "DIZAYN VA AN'ANA",
    "about.title": "Biz haqimizda",
    "about.p1": "Ushbu kolleksiya hashamatli soatlar estetikasidan ilhomlanib, to‘q yashil, qora va oltin ranglar uyg‘unligida yaratilgan.",
    "about.p2": "Har bir mahsulot kartasida miqdor tanlash, sevimlilarga qo‘shish, batafsil ko‘rish hamda buyurtmani Telegram botga yuborish imkoniyati mavjud.",
    "about.h1Title": "Hashamatli uslub",
    "about.h1Desc": "Yashil, qora va oltin aksentlar uyg‘unligi.",
    "about.h2Title": "Tezkor buyurtma",
    "about.h2Desc": "Server tekshiruvi va Telegram botga yuborish.",
    "contact.tag": "ALOQA MARKAZI",
    "contact.title": "Aloqa",
    "contact.desc": "Savollar yoki buyurtmalar bo‘yicha biz bilan bog‘laning. Xabarlar xavfsiz server orqali yuboriladi.",
    "contact.infoTitle": "Bog‘lanish ma’lumotlari",
    "contact.phoneLabel": "Telefon:",
    "contact.emailLabel": "Email:",
    "contact.telegramLabel": "Telegram:",
    "contact.sendBtn": "Xabar yuborish",
    "form.name": "Ism",
    "form.firstName": "Ism",
    "form.lastName": "Familiya",
    "form.phone": "Telefon raqam",
    "form.email": "Email",
    "form.password": "Parol",
    "form.confirmPassword": "Parolni tasdiqlash",
    "form.message": "Xabar",
    "footer.about": "40 ta soat rasmi, 3 ta til, savatcha va Telegram buyurtma integratsiyasiga ega hashamatli soatlar do‘koni.",
    "footer.navTitle": "Navigatsiya",
    "footer.contactTitle": "Aloqa",
    "footer.socialTitle": "Ijtimoiy tarmoqlar",
    "footer.rights": "Barcha huquqlar himoyalangan.",
    "cart.title": "Savatcha",
    "cart.empty": "Savatchangiz hozircha bo‘sh.",
    "cart.goCatalog": "Katalogga o‘tish",
    "cart.total": "Jami summa:",
    "cart.checkoutBtn": "Buyurtma berish",
    "cart.remove": "O‘chirish",
    "checkout.heading": "Buyurtma ma’lumotlari",
    "checkout.fullName": "Mijozning ismi (Ism Familiya)",
    "checkout.address": "Yetkazib berish manzili",
    "checkout.confirmBtn": "Buyurtmani tasdiqlash",
    "auth.loginRegister": "Login / Register",
    "auth.accountTitle": "Foydalanuvchi hisobi",
    "auth.loginTab": "Login",
    "auth.registerTab": "Register",
    "auth.loginSubmit": "Kirish",
    "auth.registerSubmit": "Ro‘yxatdan o‘tish",
    "auth.logout": "Chiqish",
    "card.details": "Batafsil",
    "card.addToCart": "Savatchaga",
    "card.badgeNew": "Yangi",
    "card.badgeBest": "Bestseller",
    "card.desc": "Tasvirlangan model asosidagi nafis dizaynli soat namunasi.",
    "toast.addedToCart": "Mahsulot savatchaga qo‘shildi.",
    "toast.removedFromCart": "Mahsulot savatchadan o‘chirildi.",
    "toast.favAdded": "Sevimlilarga qo‘shildi.",
    "toast.favRemoved": "Sevimlilardan o‘chirildi.",
    "toast.orderSuccess": "Buyurtma qabul qilindi! Raqam:",
    "toast.orderError": "Buyurtmani yuborishda xatolik yuz berdi.",
    "toast.contactSuccess": "Xabaringiz yuborildi!",
    "toast.contactError": "Xabar yuborilmadi.",
    "toast.regSuccess": "Muvaffaqiyatli ro‘yxatdan o‘tdingiz!",
    "toast.loginSuccess": "Tizimga kirdingiz!",
    "toast.logoutSuccess": "Hisobdan chiqdingiz.",
    "resultsPrefix": "Ko‘rsatilmoqda:"
  },
  en: {
    "nav.home": "Home",
    "nav.catalog": "Catalog",
    "nav.about": "About Us",
    "nav.contact": "Contact",
    "nav.favorites": "Favorites",
    "nav.cart": "Cart",
    "hero.kicker": "HAUTE HORLOGERIE SHOWCASE",
    "hero.title": "TIMELESS ELEGANCE. PERFECT PRECISION.",
    "hero.subtitle": "Discover the world of luxury watches. Experience timeless design, exceptional craftsmanship and elegance.",
    "hero.explore": "Explore Collection",
    "hero.discover": "Discover More",
    "hero.modelsLabel": "Timepiece Models",
    "hero.languagesLabel": "Languages",
    "hero.conciergeLabel": "Order Concierge",
    "catalog.tag": "40 TIMEPIECES",
    "catalog.title": "Watch Catalog",
    "catalog.desc": "Explore Submariner, Datejust, Daytona, GMT-Master II, Day-Date, and Oyster Perpetual inspired watches.",
    "catalog.searchPlaceholder": "Search by name or model...",
    "catalog.notFoundTitle": "No products found",
    "catalog.notFoundDesc": "Try changing your search query or filter options.",
    "filter.default": "Sort: Default",
    "filter.priceAsc": "Lowest price first",
    "filter.priceDesc": "Highest price first",
    "filter.allBadges": "All badges",
    "filter.newOnly": "New arrivals",
    "filter.bestsellerOnly": "Bestsellers",
    "filter.favoritesOnly": "Favorites",
    "filter.reset": "Reset",
    "about.tag": "HERITAGE & DESIGN",
    "about.title": "About Us",
    "about.p1": "This showcase presents refined watch aesthetics inspired by iconic silhouettes with emerald green, obsidian, and gold accents.",
    "about.p2": "Every item supports quantity adjustment, favorites toggle, detailed preview, persistent cart, and Telegram order dispatch.",
    "about.h1Title": "Refined Aesthetics",
    "about.h1Desc": "Emerald, obsidian, and gold visual harmony.",
    "about.h2Title": "Instant Order Flow",
    "about.h2Desc": "Server-verified totals sent to Telegram.",
    "contact.tag": "DIRECT CONCIERGE",
    "contact.title": "Contact",
    "contact.desc": "Get in touch for order inquiries or assistance. Messages are routed securely through our backend API.",
    "contact.infoTitle": "Contact Details",
    "contact.phoneLabel": "Phone:",
    "contact.emailLabel": "Email:",
    "contact.telegramLabel": "Telegram:",
    "contact.sendBtn": "Send Message",
    "form.name": "Name",
    "form.firstName": "First Name",
    "form.lastName": "Last Name",
    "form.phone": "Phone Number",
    "form.email": "Email",
    "form.password": "Password",
    "form.confirmPassword": "Confirm Password",
    "form.message": "Message",
    "footer.about": "Luxury watch showcase with 40 images, 3 languages, persistent shopping cart, and Telegram order notifications.",
    "footer.navTitle": "Navigation",
    "footer.contactTitle": "Contact",
    "footer.socialTitle": "Social Media",
    "footer.rights": "All rights reserved.",
    "cart.title": "Shopping Cart",
    "cart.empty": "Your shopping cart is currently empty.",
    "cart.goCatalog": "Go to Catalog",
    "cart.total": "Total Amount:",
    "cart.checkoutBtn": "Proceed to Checkout",
    "cart.remove": "Remove",
    "checkout.heading": "Order Details",
    "checkout.fullName": "Customer Full Name",
    "checkout.address": "Delivery Address",
    "checkout.confirmBtn": "Confirm Order",
    "auth.loginRegister": "Login / Register",
    "auth.accountTitle": "Account",
    "auth.loginTab": "Login",
    "auth.registerTab": "Register",
    "auth.loginSubmit": "Sign In",
    "auth.registerSubmit": "Create Account",
    "auth.logout": "Logout",
    "card.details": "Details",
    "card.addToCart": "Add to Cart",
    "card.badgeNew": "New",
    "card.badgeBest": "Bestseller",
    "card.desc": "Refined timepiece entry styled around the depicted watch image.",
    "toast.addedToCart": "Added to shopping cart.",
    "toast.removedFromCart": "Removed from shopping cart.",
    "toast.favAdded": "Added to favorites.",
    "toast.favRemoved": "Removed from favorites.",
    "toast.orderSuccess": "Order confirmed! ID:",
    "toast.orderError": "Failed to submit order.",
    "toast.contactSuccess": "Message sent successfully!",
    "toast.contactError": "Failed to send message.",
    "toast.regSuccess": "Registration successful!",
    "toast.loginSuccess": "Logged in successfully!",
    "toast.logoutSuccess": "Logged out.",
    "resultsPrefix": "Showing:"
  },
  ru: {
    "nav.home": "Главная",
    "nav.catalog": "Каталог",
    "nav.about": "О нас",
    "nav.contact": "Контакты",
    "nav.favorites": "Избранное",
    "nav.cart": "Корзина",
    "hero.kicker": "HAUTE HORLOGERIE SHOWCASE",
    "hero.title": "TIMELESS ELEGANCE. PERFECT PRECISION.",
    "hero.subtitle": "Discover the world of luxury watches. Experience timeless design, exceptional craftsmanship and elegance.",
    "hero.explore": "Explore Collection",
    "hero.discover": "Discover More",
    "hero.modelsLabel": "Модели часов",
    "hero.languagesLabel": "Языки",
    "hero.conciergeLabel": "Заказы 24/7",
    "catalog.tag": "40 МОДЕЛЕЙ",
    "catalog.title": "Каталог часов",
    "catalog.desc": "Коллекция в стиле Submariner, Datejust, Daytona, GMT-Master II, Day-Date и Oyster Perpetual.",
    "catalog.searchPlaceholder": "Поиск по названию или модели...",
    "catalog.notFoundTitle": "Товары не найдены",
    "catalog.notFoundDesc": "Измените поисковый запрос или параметры фильтрации.",
    "filter.default": "Сортировка: По умолчанию",
    "filter.priceAsc": "Сначала недорогие",
    "filter.priceDesc": "Сначала дорогие",
    "filter.allBadges": "Все метки",
    "filter.newOnly": "Новинки",
    "filter.bestsellerOnly": "Бестселлеры",
    "filter.favoritesOnly": "Избранное",
    "filter.reset": "Сбросить",
    "about.tag": "СТИЛЬ И ТРАДИЦИИ",
    "about.title": "О нас",
    "about.p1": "Витрина выполнена в изумрудно-зеленых, черных и золотых тонах в духе классической часовой эстетики.",
    "about.p2": "Доступны выбор количества, избранное, просмотр деталей, сохранение корзины и отправка заказа в Telegram.",
    "about.h1Title": "Премиальный стиль",
    "about.h1Desc": "Гармония зеленого, черного и золота.",
    "about.h2Title": "Быстрый заказ",
    "about.h2Desc": "Проверка на сервере и отправка в Telegram.",
    "contact.tag": "ОБРАТНАЯ СВЯЗЬ",
    "contact.title": "Контакты",
    "contact.desc": "Свяжитесь с нами по вопросам заказа. Сообщения отправляются через защищенный серверный endpoint.",
    "contact.infoTitle": "Контактная информация",
    "contact.phoneLabel": "Телефон:",
    "contact.emailLabel": "Email:",
    "contact.telegramLabel": "Telegram:",
    "contact.sendBtn": "Отправить сообщение",
    "form.name": "Имя",
    "form.firstName": "Имя",
    "form.lastName": "Фамилия",
    "form.phone": "Телефон",
    "form.email": "Email",
    "form.password": "Пароль",
    "form.confirmPassword": "Подтвердите пароль",
    "form.message": "Сообщение",
    "footer.about": "Витрина часов с 40 изображениями, 3 языками, корзиной и отправкой заказов в Telegram.",
    "footer.navTitle": "Навигация",
    "footer.contactTitle": "Контакты",
    "footer.socialTitle": "Соцсети",
    "footer.rights": "Все права защищены.",
    "cart.title": "Корзина",
    "cart.empty": "Ваша корзина пока пуста.",
    "cart.goCatalog": "Перейти в каталог",
    "cart.total": "Итого:",
    "cart.checkoutBtn": "Оформить заказ",
    "cart.remove": "Удалить",
    "checkout.heading": "Данные заказа",
    "checkout.fullName": "Имя и фамилия клиента",
    "checkout.address": "Адрес доставки",
    "checkout.confirmBtn": "Подтвердить заказ",
    "auth.loginRegister": "Login / Register",
    "auth.accountTitle": "Аккаунт",
    "auth.loginTab": "Вход",
    "auth.registerTab": "Регистрация",
    "auth.loginSubmit": "Войти",
    "auth.registerSubmit": "Зарегистрироваться",
    "auth.logout": "Выйти",
    "card.details": "Подробнее",
    "card.addToCart": "В корзину",
    "card.badgeNew": "Новинка",
    "card.badgeBest": "Хит",
    "card.desc": "Модель часов, представленная на соответствующем изображении каталога.",
    "toast.addedToCart": "Товар добавлен в корзину.",
    "toast.removedFromCart": "Товар удален из корзины.",
    "toast.favAdded": "Добавлено в избранное.",
    "toast.favRemoved": "Удалено из избранного.",
    "toast.orderSuccess": "Заказ принят! Номер:",
    "toast.orderError": "Ошибка при отправке заказа.",
    "toast.contactSuccess": "Сообщение отправлено!",
    "toast.contactError": "Не удалось отправить сообщение.",
    "toast.regSuccess": "Регистрация прошла успешно!",
    "toast.loginSuccess": "Вход выполнен!",
    "toast.logoutSuccess": "Вы вышли из аккаунта.",
    "resultsPrefix": "Показано:"
  }
};

function buildProducts() {
  return WATCH_IMAGE_FILES.map((relPath, idx) => {
    const num = idx + 1;
    const id = `RLX-${String(num).padStart(2, "0")}`;
    const tpl = COLLECTION_TEMPLATES[idx % COLLECTION_TEMPLATES.length];
    const price = tpl.basePrice + (idx % 5) * 450;
    return {
      id,
      name: `${tpl.baseName} #${num}`,
      model: tpl.model,
      price,
      rating: tpl.rating,
      badge: tpl.badge,
      image: `assets/images/${relPath}`
    };
  });
}

const PRODUCTS = buildProducts();

const STORAGE_KEYS = {
  CART: "rolex_cart_v1",
  FAVORITES: "rolex_favorites_v1",
  LANG: "rolex_lang_v1",
  THEME: "rolex_theme_v1",
  USERS: "rolex_users_v1",
  SESSION: "rolex_session_v1"
};

const state = {
  lang: localStorage.getItem(STORAGE_KEYS.LANG) || "uz",
  theme: localStorage.getItem(STORAGE_KEYS.THEME) || "dark",
  cart: loadJson(STORAGE_KEYS.CART, []),
  favorites: loadJson(STORAGE_KEYS.FAVORITES, []),
  cardQuantities: {},
  searchQuery: "",
  sortBy: "default",
  badgeFilter: "all",
  onlyFavorites: false,
  users: loadJson(STORAGE_KEYS.USERS, []),
  session: loadJson(STORAGE_KEYS.SESSION, null)
};

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key, val) {
  localStorage.setItem(key, JSON.stringify(val));
}

function t(key) {
  return TRANSLATIONS[state.lang]?.[key] || TRANSLATIONS.uz[key] || key;
}

function escapeText(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function handleImageFallback(imgEl) {
  if (imgEl.dataset.fallbackApplied) return;
  imgEl.dataset.fallbackApplied = "true";
  const svg = encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300"><rect width="300" height="300" fill="#0d1712"/><path d="M90 190L110 110L138 152L150 100L162 152L190 110L210 190H90Z" fill="#D4AF37"/><text x="150" y="230" text-anchor="middle" fill="#D4AF37" font-family="sans-serif" font-size="16">ROLEX</text></svg>`
  );
  imgEl.src = `data:image/svg+xml,${svg}`;
}
window.handleImageFallback = handleImageFallback;

function showToast(message, type = "info") {
  const container = document.getElementById("toastContainer");
  const el = document.createElement("div");
  el.className = `toast ${type}`;
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    setTimeout(() => el.remove(), 250);
  }, 3400);
}

async function hashPassword(password) {
  const encoder = new TextEncoder();
  const data = encoder.encode(`rolex_salt_v1:${password}`);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function applyTheme(theme) {
  state.theme = theme === "light" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", state.theme);
  localStorage.setItem(STORAGE_KEYS.THEME, state.theme);
  const icon = document.getElementById("themeIcon");
  if (icon) {
    icon.textContent = state.theme === "dark" ? "☀️" : "🌙";
  }
}

function applyLanguage(lang) {
  state.lang = ["uz", "en", "ru"].includes(lang) ? lang : "uz";
  document.documentElement.setAttribute("lang", state.lang);
  localStorage.setItem(STORAGE_KEYS.LANG, state.lang);

  const selectEl = document.getElementById("languageSelect");
  if (selectEl) selectEl.value = state.lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    el.textContent = t(key);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    el.setAttribute("placeholder", t(key));
  });

  renderAuthHeader();
  renderProducts();
  renderCart();
}

function getCardQty(productId) {
  return state.cardQuantities[productId] || 1;
}

function setCardQty(productId, qty) {
  state.cardQuantities[productId] = Math.max(1, Number(qty) || 1);
  renderProducts();
}

function addToCart(productId, quantity = 1) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  const qty = Math.max(1, Number(quantity) || 1);

  const existing = state.cart.find((item) => item.id === productId);
  if (existing) {
    existing.quantity += qty;
  } else {
    state.cart.push({
      id: product.id,
      name: product.name,
      model: product.model,
      price: product.price,
      image: product.image,
      quantity: qty
    });
  }

  saveJson(STORAGE_KEYS.CART, state.cart);
  updateBadges();
  renderCart();
  showToast(`${t("toast.addedToCart")} (${product.name} ×${qty})`, "success");
}

function updateCartItemQty(productId, delta) {
  const item = state.cart.find((i) => i.id === productId);
  if (!item) return;
  const nextQty = item.quantity + delta;
  if (nextQty < 1) return;
  item.quantity = nextQty;
  saveJson(STORAGE_KEYS.CART, state.cart);
  updateBadges();
  renderCart();
}

function removeFromCart(productId) {
  state.cart = state.cart.filter((i) => i.id !== productId);
  saveJson(STORAGE_KEYS.CART, state.cart);
  updateBadges();
  renderCart();
  showToast(t("toast.removedFromCart"), "info");
}

function toggleFavorite(productId) {
  const idx = state.favorites.indexOf(productId);
  if (idx >= 0) {
    state.favorites.splice(idx, 1);
    showToast(t("toast.favRemoved"), "info");
  } else {
    state.favorites.push(productId);
    showToast(t("toast.favAdded"), "success");
  }
  saveJson(STORAGE_KEYS.FAVORITES, state.favorites);
  updateBadges();
  renderProducts();
}

function updateBadges() {
  const totalCartQty = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartCountEl = document.getElementById("cartCount");
  const favCountEl = document.getElementById("favoritesCount");
  if (cartCountEl) cartCountEl.textContent = String(totalCartQty);
  if (favCountEl) favCountEl.textContent = String(state.favorites.length);
}

function getFilteredProducts() {
  const q = state.searchQuery.trim().toLowerCase();
  let list = PRODUCTS.filter((p) => {
    const matchesSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.model.toLowerCase().includes(q) ||
      p.id.toLowerCase().includes(q);
    const matchesBadge = state.badgeFilter === "all" || p.badge === state.badgeFilter;
    const matchesFav = !state.onlyFavorites || state.favorites.includes(p.id);
    return matchesSearch && matchesBadge && matchesFav;
  });

  if (state.sortBy === "price-asc") {
    list = [...list].sort((a, b) => a.price - b.price);
  } else if (state.sortBy === "price-desc") {
    list = [...list].sort((a, b) => b.price - a.price);
  }

  return list;
}

function renderProducts() {
  const grid = document.getElementById("productsGrid");
  const emptyEl = document.getElementById("emptyCatalogState");
  const counterEl = document.getElementById("resultsCounter");
  if (!grid) return;

  const filtered = getFilteredProducts();
  if (counterEl) {
    counterEl.textContent = `${t("resultsPrefix")} ${filtered.length} / ${PRODUCTS.length}`;
  }

  if (filtered.length === 0) {
    grid.innerHTML = "";
    emptyEl?.classList.remove("hidden");
    return;
  }

  emptyEl?.classList.add("hidden");

  grid.innerHTML = filtered
    .map((p) => {
      const qty = getCardQty(p.id);
      const isFav = state.favorites.includes(p.id);
      const badgeText = p.badge === "new" ? t("card.badgeNew") : t("card.badgeBest");

      return `
        <article class="product-card" data-id="${escapeText(p.id)}">
          <div>
            <div class="product-top-bar">
              <span class="product-badge">${escapeText(badgeText)}</span>
              <button
                type="button"
                class="fav-btn ${isFav ? "active" : ""}"
                data-action="fav"
                data-id="${escapeText(p.id)}"
                aria-label="Toggle favorite"
              >♥</button>
            </div>
            <div class="product-img-wrap">
              <img
                src="${escapeText(p.image)}"
                alt="${escapeText(p.name)}"
                class="product-img"
                loading="lazy"
                onerror="handleImageFallback(this)"
              />
            </div>
            <span class="product-model">${escapeText(p.model)}</span>
            <h3 class="product-name">${escapeText(p.name)}</h3>
            <p class="product-desc">${escapeText(t("card.desc"))}</p>
          </div>

          <div>
            <div class="product-rating-price">
              <span class="product-rating">★ ${p.rating.toFixed(1)}</span>
              <span class="product-price">$${p.price.toLocaleString("en-US")}</span>
            </div>

            <div class="qty-stepper">
              <button type="button" class="qty-btn" data-action="dec" data-id="${escapeText(p.id)}" aria-label="Decrease quantity">−</button>
              <span class="qty-value">${qty}</span>
              <button type="button" class="qty-btn" data-action="inc" data-id="${escapeText(p.id)}" aria-label="Increase quantity">+</button>
            </div>

            <div class="product-actions">
              <button type="button" class="btn-gold btn-sm" data-action="add" data-id="${escapeText(p.id)}">
                ${escapeText(t("card.addToCart"))}
              </button>
              <button type="button" class="btn-outline-gold btn-sm" data-action="details" data-id="${escapeText(p.id)}">
                ${escapeText(t("card.details"))}
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function openProductModal(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const bodyEl = document.getElementById("productModalBody");
  const qty = getCardQty(product.id);
  const badgeText = product.badge === "new" ? t("card.badgeNew") : t("card.badgeBest");

  bodyEl.innerHTML = `
    <div>
      <img
        src="${escapeText(product.image)}"
        alt="${escapeText(product.name)}"
        class="product-modal-img"
        onerror="handleImageFallback(this)"
      />
    </div>
    <div>
      <span class="product-badge">${escapeText(badgeText)}</span>
      <p class="product-model" style="margin-top:10px;">${escapeText(product.model)} • ${escapeText(product.id)}</p>
      <h2 class="modal-title" style="margin-top:4px;">${escapeText(product.name)}</h2>
      <p style="color:var(--text-secondary);margin-bottom:14px;">${escapeText(t("card.desc"))}</p>
      <p style="font-size:1.3rem;font-weight:700;color:var(--rolex-gold);margin-bottom:16px;">
        $${product.price.toLocaleString("en-US")} • ★ ${product.rating.toFixed(1)}
      </p>
      <button type="button" id="modalAddCartBtn" class="btn-gold full-width">
        ${escapeText(t("card.addToCart"))} (${qty})
      </button>
    </div>
  `;

  openModal("productModal");
  document.getElementById("modalAddCartBtn")?.addEventListener("click", () => {
    addToCart(product.id, qty);
    closeModal("productModal");
  });
}

function renderCart() {
  const container = document.getElementById("cartItemsContainer");
  const emptyBox = document.getElementById("cartEmptyState");
  const checkoutSec = document.getElementById("cartCheckoutSection");
  const totalEl = document.getElementById("cartTotalAmount");
  if (!container) return;

  if (state.cart.length === 0) {
    container.innerHTML = "";
    emptyBox?.classList.remove("hidden");
    checkoutSec?.classList.add("hidden");
    if (totalEl) totalEl.textContent = "$0";
    return;
  }

  emptyBox?.classList.add("hidden");
  checkoutSec?.classList.remove("hidden");

  const total = state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  if (totalEl) totalEl.textContent = `$${total.toLocaleString("en-US")}`;

  container.innerHTML = state.cart
    .map(
      (item) => `
      <div class="cart-item-row">
        <img
          src="${escapeText(item.image)}"
          alt="${escapeText(item.name)}"
          class="cart-item-img"
          onerror="handleImageFallback(this)"
        />
        <div>
          <strong>${escapeText(item.name)}</strong>
          <div style="font-size:0.82rem;color:var(--text-secondary);">${escapeText(item.model)} — $${item.price.toLocaleString("en-US")}</div>
          <div style="font-size:0.88rem;font-weight:700;color:var(--rolex-gold);margin-top:4px;">
            $${(item.price * item.quantity).toLocaleString("en-US")}
          </div>
        </div>
        <div class="qty-stepper" style="margin-bottom:0;">
          <button type="button" class="qty-btn" data-cart-action="dec" data-id="${escapeText(item.id)}">−</button>
          <span class="qty-value">${item.quantity}</span>
          <button type="button" class="qty-btn" data-cart-action="inc" data-id="${escapeText(item.id)}">+</button>
        </div>
        <button type="button" class="btn-outline-gold btn-sm" data-cart-action="remove" data-id="${escapeText(item.id)}">
          ${escapeText(t("cart.remove"))}
        </button>
      </div>
    `
    )
    .join("");
}

function openModal(modalId) {
  document.getElementById(modalId)?.classList.remove("hidden");
}

function closeModal(modalId) {
  document.getElementById(modalId)?.classList.add("hidden");
}

function clearFormErrors(form) {
  form.querySelectorAll(".error-msg").forEach((el) => {
    el.textContent = "";
  });
}

function setFieldError(form, fieldId, message) {
  const errEl = form.querySelector(`[data-error-for="${fieldId}"]`);
  if (errEl) errEl.textContent = message;
}

function renderAuthHeader() {
  const box = document.getElementById("authHeaderBox");
  if (!box) return;

  if (state.session) {
    box.innerHTML = `
      <span class="user-chip">${escapeText(state.session.fullName || state.session.email)}</span>
      <button type="button" id="logoutBtn" class="btn-outline-gold btn-sm">${escapeText(t("auth.logout"))}</button>
    `;
    document.getElementById("logoutBtn")?.addEventListener("click", () => {
      state.session = null;
      localStorage.removeItem(STORAGE_KEYS.SESSION);
      renderAuthHeader();
      showToast(t("toast.logoutSuccess"), "info");
    });
  } else {
    box.innerHTML = `
      <button type="button" id="openAuthBtn" class="btn-outline-gold btn-sm">${escapeText(t("auth.loginRegister"))}</button>
    `;
    document.getElementById("openAuthBtn")?.addEventListener("click", () => openModal("authModal"));
  }
}

function bindEvents() {
  document.getElementById("languageSelect")?.addEventListener("change", (e) => {
    applyLanguage(e.target.value);
  });

  document.getElementById("themeToggleBtn")?.addEventListener("click", () => {
    applyTheme(state.theme === "dark" ? "light" : "dark");
  });

  const mobileBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");
  mobileBtn?.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    mobileBtn.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks?.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => navLinks.classList.remove("open"));
  });

  window.addEventListener("scroll", () => {
    const nav = document.getElementById("navbar");
    if (nav) nav.classList.toggle("scrolled", window.scrollY > 12);
  });

  document.getElementById("navFavoritesBtn")?.addEventListener("click", () => {
    state.onlyFavorites = !state.onlyFavorites;
    renderProducts();
    document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("navCartBtn")?.addEventListener("click", () => {
    renderCart();
    openModal("cartModal");
  });

  document.getElementById("cartGoCatalogBtn")?.addEventListener("click", () => {
    closeModal("cartModal");
    document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("searchInput")?.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    renderProducts();
  });

  document.getElementById("sortSelect")?.addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    renderProducts();
  });

  document.getElementById("tagFilterSelect")?.addEventListener("change", (e) => {
    state.badgeFilter = e.target.value;
    renderProducts();
  });

  document.getElementById("favoritesFilterBtn")?.addEventListener("click", () => {
    state.onlyFavorites = !state.onlyFavorites;
    renderProducts();
  });

  const resetAllFilters = () => {
    state.searchQuery = "";
    state.sortBy = "default";
    state.badgeFilter = "all";
    state.onlyFavorites = false;
    const searchEl = document.getElementById("searchInput");
    const sortEl = document.getElementById("sortSelect");
    const tagEl = document.getElementById("tagFilterSelect");
    if (searchEl) searchEl.value = "";
    if (sortEl) sortEl.value = "default";
    if (tagEl) tagEl.value = "all";
    renderProducts();
  };

  document.getElementById("resetFiltersBtn")?.addEventListener("click", resetAllFilters);
  document.getElementById("emptyResetBtn")?.addEventListener("click", resetAllFilters);

  document.getElementById("productsGrid")?.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-action]");
    if (!btn) return;
    const action = btn.getAttribute("data-action");
    const id = btn.getAttribute("data-id");
    if (!id) return;

    if (action === "inc") setCardQty(id, getCardQty(id) + 1);
    else if (action === "dec") setCardQty(id, getCardQty(id) - 1);
    else if (action === "add") addToCart(id, getCardQty(id));
    else if (action === "fav") toggleFavorite(id);
    else if (action === "details") openProductModal(id);
  });

  document.getElementById("cartItemsContainer")?.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-cart-action]");
    if (!btn) return;
    const action = btn.getAttribute("data-cart-action");
    const id = btn.getAttribute("data-id");
    if (!id) return;

    if (action === "inc") updateCartItemQty(id, 1);
    else if (action === "dec") updateCartItemQty(id, -1);
    else if (action === "remove") removeFromCart(id);
  });

  document.getElementById("toggleCheckoutFormBtn")?.addEventListener("click", () => {
    const form = document.getElementById("checkoutForm");
    form?.classList.toggle("hidden");
    if (state.session) {
      const nameInput = document.getElementById("orderFullName");
      const emailInput = document.getElementById("orderEmail");
      const phoneInput = document.getElementById("orderPhone");
      if (nameInput && !nameInput.value) nameInput.value = state.session.fullName || "";
      if (emailInput && !emailInput.value) emailInput.value = state.session.email || "";
      if (phoneInput && !phoneInput.value) phoneInput.value = state.session.phone || "";
    }
  });

  document.getElementById("checkoutForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    clearFormErrors(form);

    const fullName = document.getElementById("orderFullName").value.trim();
    const phone = document.getElementById("orderPhone").value.trim();
    const email = document.getElementById("orderEmail").value.trim();
    const address = document.getElementById("orderAddress").value.trim();

    let valid = true;
    if (fullName.length < 2) {
      setFieldError(form, "orderFullName", "Ism va familiyani kiriting.");
      valid = false;
    }
    if (!/^[+\d][\d\s()-]{6,25}$/.test(phone)) {
      setFieldError(form, "orderPhone", "Telefon raqam noto‘g‘ri.");
      valid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFieldError(form, "orderEmail", "Email manzil noto‘g‘ri.");
      valid = false;
    }
    if (address.length < 5) {
      setFieldError(form, "orderAddress", "Manzilni to‘liq kiriting.");
      valid = false;
    }
    if (state.cart.length === 0) {
      valid = false;
    }
    if (!valid) return;

    const submitBtn = document.getElementById("confirmOrderBtn");
    submitBtn.disabled = true;

    try {
      const res = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer: { fullName, phone, email, address },
          items: state.cart.map((i) => ({ id: i.id, quantity: i.quantity }))
        })
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        showToast(data.error || t("toast.orderError"), "error");
        return;
      }

      state.cart = [];
      saveJson(STORAGE_KEYS.CART, state.cart);
      updateBadges();
      renderCart();
      form.reset();
      form.classList.add("hidden");
      closeModal("cartModal");
      showToast(`${t("toast.orderSuccess")} #${data.order.orderId}`, "success");
    } catch {
      showToast(t("toast.orderError"), "error");
    } finally {
      submitBtn.disabled = false;
    }
  });

  const tabLogin = document.getElementById("tabLoginBtn");
  const tabReg = document.getElementById("tabRegisterBtn");
  const loginForm = document.getElementById("loginForm");
  const regForm = document.getElementById("registerForm");

  tabLogin?.addEventListener("click", () => {
    tabLogin.classList.add("active");
    tabReg.classList.remove("active");
    loginForm.classList.remove("hidden");
    regForm.classList.add("hidden");
  });

  tabReg?.addEventListener("click", () => {
    tabReg.classList.add("active");
    tabLogin.classList.remove("active");
    regForm.classList.remove("hidden");
    loginForm.classList.add("hidden");
  });

  regForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    clearFormErrors(regForm);

    const firstName = document.getElementById("regFirstName").value.trim();
    const lastName = document.getElementById("regLastName").value.trim();
    const phone = document.getElementById("regPhone").value.trim();
    const email = document.getElementById("regEmail").value.trim().toLowerCase();
    const password = document.getElementById("regPassword").value;
    const confirmPassword = document.getElementById("regConfirmPassword").value;

    let valid = true;
    if (firstName.length < 2) {
      setFieldError(regForm, "regFirstName", "Ism kamida 2 ta harf bo‘lishi kerak.");
      valid = false;
    }
    if (lastName.length < 2) {
      setFieldError(regForm, "regLastName", "Familiya kamida 2 ta harf bo‘lishi kerak.");
      valid = false;
    }
    if (!/^[+\d][\d\s()-]{6,25}$/.test(phone)) {
      setFieldError(regForm, "regPhone", "Telefon raqam noto‘g‘ri.");
      valid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFieldError(regForm, "regEmail", "Email noto‘g‘ri.");
      valid = false;
    }
    if (password.length < 6) {
      setFieldError(regForm, "regPassword", "Parol kamida 6 ta belgidan iborat bo‘lsin.");
      valid = false;
    }
    if (password !== confirmPassword) {
      setFieldError(regForm, "regConfirmPassword", "Parollar mos kelmadi.");
      valid = false;
    }
    if (!valid) return;

    if (state.users.some((u) => u.email === email)) {
      setFieldError(regForm, "regEmail", "Bu email allaqachon ro‘yxatdan o‘tgan.");
      return;
    }

    const passwordHash = await hashPassword(password);
    const newUser = {
      fullName: `${firstName} ${lastName}`,
      phone,
      email,
      passwordHash
    };
    state.users.push(newUser);
    saveJson(STORAGE_KEYS.USERS, state.users);

    state.session = { fullName: newUser.fullName, email: newUser.email, phone: newUser.phone };
    saveJson(STORAGE_KEYS.SESSION, state.session);

    regForm.reset();
    renderAuthHeader();
    closeModal("authModal");
    showToast(t("toast.regSuccess"), "success");
  });

  loginForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    clearFormErrors(loginForm);

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;

    let valid = true;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFieldError(loginForm, "loginEmail", "Email noto‘g‘ri.");
      valid = false;
    }
    if (!password) {
      setFieldError(loginForm, "loginPassword", "Parolni kiriting.");
      valid = false;
    }
    if (!valid) return;

    const passwordHash = await hashPassword(password);
    const found = state.users.find((u) => u.email === email && u.passwordHash === passwordHash);
    if (!found) {
      setFieldError(loginForm, "loginPassword", "Email yoki parol noto‘g‘ri.");
      return;
    }

    state.session = { fullName: found.fullName, email: found.email, phone: found.phone };
    saveJson(STORAGE_KEYS.SESSION, state.session);

    loginForm.reset();
    renderAuthHeader();
    closeModal("authModal");
    showToast(t("toast.loginSuccess"), "success");
  });

  document.getElementById("contactForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    clearFormErrors(form);

    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const phone = document.getElementById("contactPhone").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    let valid = true;
    if (name.length < 2) {
      setFieldError(form, "contactName", "Ismni kiriting.");
      valid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFieldError(form, "contactEmail", "Email noto‘g‘ri.");
      valid = false;
    }
    if (message.length < 5) {
      setFieldError(form, "contactMessage", "Xabar matnini kiriting.");
      valid = false;
    }
    if (!valid) return;

    const btn = document.getElementById("contactSubmitBtn");
    btn.disabled = true;

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, message })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        showToast(data.error || t("toast.contactError"), "error");
        return;
      }
      form.reset();
      showToast(t("toast.contactSuccess"), "success");
    } catch {
      showToast(t("toast.contactError"), "error");
    } finally {
      btn.disabled = false;
    }
  });

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.getAttribute("data-close-modal")));
  });

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) backdrop.classList.add("hidden");
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("yearSpan");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  applyTheme(state.theme);
  updateBadges();
  renderAuthHeader();
  applyLanguage(state.lang);
  bindEvents();

  const overlay = document.getElementById("loadingOverlay");
  setTimeout(() => overlay?.classList.add("fade-out"), 250);
});
