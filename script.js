// База услуг
const SERVICES = [
  {
    id: 'handyman',
    name: 'Муж на час (мелкий ремонт)',
    desc: 'Розетки, полки, краны, замки • ~40 мин',
    price: 1800
  },
  {
    id: 'windows',
    name: 'Мойка окон (стандартная квартира)',
    desc: 'С двух сторон, рамы и подоконники • ~45 мин',
    price: 3200
  },
  {
    id: 'ac-clean',
    name: 'Чистка и обслуживание кондиционера',
    desc: 'Антибактериальная обработка, проверка фреона • ~35 мин',
    price: 3800
  },
  {
    id: 'sofa',
    name: 'Химчистка дивана (3 места)',
    desc: 'Выведение пятен и запахов проф. экстрактором • ~50 мин',
    price: 3500
  },
  {
    id: 'meters',
    name: 'Поверка счётчиков воды (2 шт.)',
    desc: 'Без снятия, с внесением в реестр Аршин • ~20 мин',
    price: 1400
  }
];

// Мастера на платформе по каждой услуге
const MASTERS_BY_SERVICE = {
  handyman: [
    { id: 'h1', name: 'Игорь Ковалёв', bg: '#E0F2FE', color: '#0369A1', rating: '5,0', orders: '114 заказов', bio: 'Электрика, навеска полок, мелкий бытовой ремонт. Опыт 8 лет.', hasLocalOrders: true },
    { id: 'h2', name: 'Роман Белов', bg: '#FEF3C7', color: '#B45309', rating: '4,8', orders: '47 заказов', bio: 'Сборка мебели, замена замков и фурнитуры. Свой инструмент.', hasLocalOrders: false },
    { id: 'h3', name: 'Павел Громов', bg: '#EDE9FE', color: '#6D28D9', rating: '4,9', orders: '63 заказа', bio: 'Универсальный мастер: сантехника, розетки, карнизы.', hasLocalOrders: false }
  ],
  windows: [
    { id: 'w1', name: 'Александр Петров', bg: '#E6F6F5', color: '#1F7A73', rating: '4,9', orders: '86 заказов', bio: 'Мойка окон и балконов, регулировка и смазка фурнитуры.', hasLocalOrders: true },
    { id: 'w2', name: 'Марина Орлова', bg: '#FCE7F3', color: '#BE185D', rating: '4,9', orders: '52 заказа', bio: 'Эко-средства без разводов, мытьё москитных сеток.', hasLocalOrders: false },
    { id: 'w3', name: 'Виктор Савин', bg: '#E0F2FE', color: '#0369A1', rating: '4,7', orders: '39 заказов', bio: 'Работа на высоких этажах, чистка рам и подоконников.', hasLocalOrders: false }
  ],
  'ac-clean': [
    { id: 'a1', name: 'Сергей Волков', bg: '#FEF3C7', color: '#B45309', rating: '4,8', orders: '62 заказа', bio: 'Чистка парогенератором, антибактериальная обработка, заправка.', hasLocalOrders: true },
    { id: 'a2', name: 'Дмитрий Кравцов', bg: '#E6F6F5', color: '#1F7A73', rating: '4,9', orders: '91 заказ', bio: 'Сервисный инженер по сплит-системам, гарантия на работы 6 мес.', hasLocalOrders: false }
  ],
  sofa: [
    { id: 's1', name: 'Елена Морозова', bg: '#FCE7F3', color: '#BE185D', rating: '4,9', orders: '73 заказа', bio: 'Профессиональный экстрактор Kärcher, безопасная химия для детей и животных.', hasLocalOrders: true },
    { id: 's2', name: 'Артём Никитин', bg: '#EDE9FE', color: '#6D28D9', rating: '4,8', orders: '41 заказ', bio: 'Выведение сложных пятен и запахов с диванов и матрасов.', hasLocalOrders: false }
  ],
  meters: [
    { id: 'm1', name: 'Наталья Соколова', bg: '#EDE9FE', color: '#6D28D9', rating: '5,0', orders: '95 заказов', bio: 'Аккредитованный метролог. Поверка за 15 минут + внесение в Аршин.', hasLocalOrders: true },
    { id: 'm2', name: 'Олег Тихонов', bg: '#E0F2FE', color: '#0369A1', rating: '4,8', orders: '58 заказов', bio: 'Поверка и замена счётчиков воды без снятия пломб.', hasLocalOrders: false }
  ]
};

// Выезды по корпусам ЖК «Домашний»
const BUILDING_DATA = {
  'korpus-1': {
    title: 'Корпус 1',
    label: 'Корпус 1 (ул. Донецкая, д. 30, к. 1)',
    date: 'Суббота, 19 декабря',
    existingNeighbors: 2,
    popularServiceId: 'windows',
    busySlots: ['10:00', '11:30']
  },
  'korpus-2': {
    title: 'Корпус 2',
    label: 'Корпус 2 (ул. Донецкая, д. 30, к. 2)',
    date: 'Воскресенье, 20 декабря',
    existingNeighbors: 1,
    popularServiceId: 'ac-clean',
    busySlots: ['13:00']
  },
  'korpus-3': {
    title: 'Корпус 3',
    label: 'Корпус 3 (ул. Донецкая, д. 30, к. 3)',
    date: 'Суббота, 19 декабря',
    existingNeighbors: 3,
    popularServiceId: 'handyman',
    busySlots: ['10:00', '11:30', '15:00']
  },
  'korpus-4': {
    title: 'Корпус 4',
    label: 'Корпус 4 (ул. Донецкая, д. 30, к. 4)',
    date: 'Любой день (вы будете первым)',
    existingNeighbors: 0,
    popularServiceId: 'sofa',
    busySlots: []
  }
};

const ALL_SLOTS = ['10:00', '11:30', '13:00', '15:00', '16:30', '18:00'];

// 5 отзывов для карусели
const REVIEWS = [
  {
    name: 'Александр Петров',
    bg: '#E6F6F5',
    color: '#1F7A73',
    rating: '4,9',
    orders: '86 заказов',
    spec: 'Мойка и регулировка окон',
    text: '«Приехал точно в 11:30 после соседа с 9-го этажа. Окна чистые, скидка 15% сработала автоматически. Очень удобно!»',
    author: '— Марина, Корпус 1'
  },
  {
    name: 'Игорь Ковалёв',
    bg: '#E0F2FE',
    color: '#0369A1',
    rating: '5,0',
    orders: '114 заказов',
    spec: 'Муж на час, электрика',
    text: '«На Авито никто не хотел ехать ради двух розеток, а тут мастер за один день обошёл 4 квартиры в нашем подъезде. Заплатил 1 440 ₽.»',
    author: '— Денис, Корпус 3'
  },
  {
    name: 'Елена Морозова',
    bg: '#FCE7F3',
    color: '#BE185D',
    rating: '4,9',
    orders: '73 заказа',
    spec: 'Химчистка мебели и матрасов',
    text: '«Не пришлось никого уговаривать в домовом чате — просто выбрала слот на 15:00 и оплатила только свой диван со скидкой.»',
    author: '— Ольга, Корпус 2'
  },
  {
    name: 'Сергей Волков',
    bg: '#FEF3C7',
    color: '#B45309',
    rating: '4,8',
    orders: '62 заказа',
    spec: 'Обслуживание кондиционеров',
    text: '«Почистил сплит-систему за 35 минут, всё аккуратно и без грязи. Вместе с соседями вышло на 760 ₽ дешевле обычного.»',
    author: '— Артём, Корпус 2'
  },
  {
    name: 'Наталья Соколова',
    bg: '#EDE9FE',
    color: '#6D28D9',
    rating: '5,0',
    orders: '95 заказов',
    spec: 'Поверка счётчиков воды',
    text: '«Вся процедура заняла 15 минут, документы сразу внесли в реестр Аршин. Скидка 20% порадовала, будем заказывать ещё.»',
    author: '— Светлана, Корпус 4'
  }
];

// Состояние приложения
let selectedBuildingKey = 'korpus-1';
let skipBuildingAutofill = false;
let selectedServices = new Set();
let selectedSlot = null;
let orderStage = 'form'; // 'form' | 'masters'
let selectedMasters = {};
let currentUser = null;
let currentLang = 'ru';
let carouselTimer = null;
let carouselPos = 2;

let userOrders = [
  {
    id: 101,
    building: 'Корпус 1',
    date: 'Суббота, 19 декабря',
    slot: '13:00',
    services: ['Мойка окон (стандартная квартира) — Александр Петров'],
    neighbors: 3,
    discountPct: 15,
    finalPrice: 2720
  }
];

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  updateHeaderProfile();
  renderHomeVisits();
  initReviewsCarousel();
  startCarouselAutoplay();

  const viewportEl = document.getElementById('reviews-viewport');
  if (viewportEl) {
    viewportEl.addEventListener('mouseenter', stopCarouselAutoplay);
    viewportEl.addEventListener('mouseleave', startCarouselAutoplay);
  }

  renderServicesList();
  updateOrderCalculation();
  initLanguage();

  document.addEventListener('click', (e) => {
    const dropdown = document.getElementById('building-dropdown');
    if (dropdown && !dropdown.contains(e.target)) {
      closeBuildingDropdown();
    }
  });
});

// Инициалы
function getInitials(fullName) {
  return fullName
    .split(' ')
    .map(part => part[0])
    .join('')
    .toUpperCase();
}

// Кастомный выпадающий список
function toggleBuildingDropdown() {
  const dropdown = document.getElementById('building-dropdown');
  const options = document.getElementById('building-options');
  dropdown.classList.toggle('open');
  options.classList.toggle('hidden');
}

function closeBuildingDropdown() {
  const dropdown = document.getElementById('building-dropdown');
  const options = document.getElementById('building-options');
  dropdown.classList.remove('open');
  options.classList.add('hidden');
}

function selectBuilding(key, label) {
  selectedBuildingKey = key;
  document.getElementById('building-selected-text').textContent = label;
  document.querySelectorAll('.custom-option').forEach(opt => {
    opt.classList.toggle('active', opt.dataset.value === key);
  });
  closeBuildingDropdown();
  updateOrderCalculation();
}

// Навигация
function switchTab(tabName) {
  document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));

  document.getElementById(`tab-${tabName}`).classList.add('active');
  document.querySelector(`.nav-btn[data-tab="${tabName}"]`)?.classList.add('active');

  if (tabName === 'order') {
    autofillOrderForm();
  }
  if (tabName === 'home') {
    setTimeout(() => updateCarouselPosition(false), 20);
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goToFaq() {
  switchTab('home');
  setTimeout(() => {
    document.getElementById('faq-section')?.scrollIntoView({ behavior: 'smooth' });
  }, 100);
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function getDiscountPercent(totalParticipants) {
  if (totalParticipants >= 4) return 20;
  if (totalParticipants === 3) return 15;
  if (totalParticipants === 2) return 10;
  return 0;
}

// Ближайшие выезды на главной
function renderHomeVisits() {
  const grid = document.getElementById('visits-grid');
  grid.innerHTML = '';

  Object.entries(BUILDING_DATA).forEach(([key, data]) => {
    if (data.existingNeighbors === 0) return;

    const service = SERVICES.find(s => s.id === data.popularServiceId);
    const nextDiscount = getDiscountPercent(data.existingNeighbors + 1);
    const discountedPrice = Math.round(service.price * (1 - nextDiscount / 100));
    const progressPct = Math.min((data.existingNeighbors / 4) * 100, 100);

    const card = document.createElement('div');
    card.className = 'visit-card';
    card.innerHTML = `
      <div class="visit-body">
        <div class="visit-top">
          <strong>ЖК «Домашний», ${data.title}</strong>
          <span class="visit-badge">Скидка -${nextDiscount}%</span>
        </div>
        <h3 style="margin-top: 10px;">${service.name}</h3>
      </div>

      <div class="visit-footer">
        <div class="visit-date-pill">${data.date}</div>

        <div class="tracker-header" style="font-size: 13px;">
          <span>Набор соседей</span>
          <strong>${data.existingNeighbors} из 4</strong>
        </div>
        <div class="progress-bar">
          <div class="progress-fill" style="width: ${progressPct}%"></div>
        </div>

        <div class="visit-prices">
          <span class="old-price">${service.price.toLocaleString('ru-RU')} ₽</span>
          <span class="new-price">${discountedPrice.toLocaleString('ru-RU')} ₽</span>
        </div>

        <button class="btn btn-outline btn-full" onclick="joinVisit('${key}', '${service.id}')">
          Присоединиться к выезду
        </button>
      </div>
    `;
    grid.appendChild(card);
  });
}

function joinVisit(buildingKey, serviceId) {
  const b = BUILDING_DATA[buildingKey];
  selectBuilding(buildingKey, b.label);
  selectedServices.clear();
  selectedServices.add(serviceId);
  selectedSlot = null;
  backToOrderForm();

  renderServicesList();
  updateOrderCalculation();
  skipBuildingAutofill = true;
  switchTab('order');
}

// Плавная зацикленная карусель отзывов
function createReviewCard(item) {
  const card = document.createElement('div');
  card.className = 'card master-card';
  card.innerHTML = `
    <div class="master-head">
      <div class="avatar-initials" style="background: ${item.bg}; color: ${item.color};">
        ${getInitials(item.name)}
      </div>
      <div class="master-info">
        <div class="master-name">${item.name}</div>
        <div class="master-badges">
          <span class="verified-badge">✓ Проверен</span>
          <span class="rating-pill">★ ${item.rating} · ${item.orders}</span>
        </div>
        <div class="small-note">${item.spec}</div>
      </div>
    </div>
    <p class="review-text">${item.text}</p>
    <div class="review-author">${item.author}</div>
  `;
  return card;
}

function initReviewsCarousel() {
  const track = document.getElementById('reviews-track');
  if (!track) return;
  track.innerHTML = '';

  const items = [
    REVIEWS[REVIEWS.length - 2],
    REVIEWS[REVIEWS.length - 1],
    ...REVIEWS,
    REVIEWS[0],
    REVIEWS[1],
    REVIEWS[2]
  ];

  items.forEach(item => track.appendChild(createReviewCard(item)));
  carouselPos = 2;
  updateCarouselPosition(false);

  track.addEventListener('transitionend', (e) => {
    if (e.target !== track || e.propertyName !== 'transform') return;

    if (carouselPos >= REVIEWS.length + 2) {
      carouselPos = 2;
      updateCarouselPosition(false);
    } else if (carouselPos < 2) {
      carouselPos = REVIEWS.length + 1;
      updateCarouselPosition(false);
    }
  });
}

function updateCarouselPosition(animate = true) {
  const track = document.getElementById('reviews-track');
  if (!track || !track.children.length) return;

  const isMobile = window.innerWidth <= 860;
  const gap = 20;
  const cardWidth = track.children[0].getBoundingClientRect().width;
  if (!cardWidth) return;

  const shift = carouselPos * (cardWidth + gap);

  if (!animate) {
    track.classList.add('no-transition');
  } else {
    track.classList.remove('no-transition');
  }

  track.style.transform = `translateX(-${shift}px)`;

  const centerIdx = isMobile ? carouselPos : carouselPos + 1;
  Array.from(track.children).forEach((card, i) => {
    card.classList.toggle('is-center', i === centerIdx);
  });

  if (!animate) {
    track.offsetHeight;
    track.classList.remove('no-transition');
  }
}

function startCarouselAutoplay() {
  stopCarouselAutoplay();
  carouselTimer = setInterval(() => {
    const homeTab = document.getElementById('tab-home');
    if (document.hidden || !homeTab || !homeTab.classList.contains('active')) return;

    carouselPos += 1;
    if (carouselPos > REVIEWS.length + 2) {
      carouselPos = 2;
      updateCarouselPosition(false);
      return;
    }
    updateCarouselPosition(true);
  }, 3000);
}

function stopCarouselAutoplay() {
  if (carouselTimer) {
    clearInterval(carouselTimer);
    carouselTimer = null;
  }
}

window.addEventListener('resize', () => updateCarouselPosition(false));

// Список услуг и слотов
function renderServicesList() {
  const container = document.getElementById('services-list');
  container.innerHTML = '';

  SERVICES.forEach(service => {
    const isChecked = selectedServices.has(service.id);
    const item = document.createElement('label');
    item.className = `service-item ${isChecked ? 'selected' : ''}`;
    item.innerHTML = `
      <div class="service-left">
        <input type="checkbox" ${isChecked ? 'checked' : ''} onchange="toggleService('${service.id}')">
        <div>
          <div class="service-title">${service.name}</div>
          <div class="service-desc">${service.desc}</div>
        </div>
      </div>
      <div class="service-price">${service.price.toLocaleString('ru-RU')} ₽</div>
    `;
    container.appendChild(item);
  });
}

function toggleService(serviceId) {
  if (selectedServices.has(serviceId)) {
    selectedServices.delete(serviceId);
  } else {
    selectedServices.add(serviceId);
  }
  document.getElementById('err-services').textContent = '';
  renderServicesList();
  updateOrderCalculation();
}

function renderSlots(busySlots) {
  const grid = document.getElementById('slots-grid');
  grid.innerHTML = '';

  ALL_SLOTS.forEach(slot => {
    const isBusy = busySlots.includes(slot);
    if (isBusy && selectedSlot === slot) selectedSlot = null;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `slot-btn ${selectedSlot === slot ? 'selected' : ''}`;
    btn.disabled = isBusy;
    btn.textContent = isBusy ? `${slot} (занято)` : slot;

    if (!isBusy) {
      btn.onclick = () => {
        selectedSlot = slot;
        document.getElementById('err-slot').textContent = '';
        renderSlots(busySlots);
      };
    }
    grid.appendChild(btn);
  });
}

// Расчёт стоимости и детализация выбранных услуг
function updateOrderCalculation() {
  const building = BUILDING_DATA[selectedBuildingKey];
  const totalParticipants = building.existingNeighbors + 1;
  const buildingDiscountPct = getDiscountPercent(totalParticipants);

  const banner = document.getElementById('neighbor-status-banner');
  if (building.existingNeighbors > 0) {
    banner.innerHTML = `🔥 В <strong>${building.title}</strong> уже запланирован выезд (${building.date}). При выборе мастера с заказами в вашем доме скидка составит <strong>-${buildingDiscountPct}%</strong>!`;
  } else {
    banner.innerHTML = `✨ В <strong>${building.title}</strong> пока нет заявок. Вы откроете выезд — как только подключатся соседи, ваша цена автоматически снизится до -20%.`;
  }

  renderSlots(building.busySlots);

  const selectedListEl = document.getElementById('summary-selected-list');
  let basePrice = 0;
  let totalDiscountRub = 0;

  if (selectedServices.size === 0) {
    selectedListEl.innerHTML = `<div class="summary-empty">Услуги пока не выбраны</div>`;
  } else {
    selectedListEl.innerHTML = '';
    selectedServices.forEach(id => {
      const s = SERVICES.find(item => item.id === id);
      if (!s) return;
      basePrice += s.price;

      let itemDiscountPct = buildingDiscountPct;
      let masterLabel = '';

      if (orderStage === 'masters') {
        const masters = MASTERS_BY_SERVICE[id] || [];
        const chosen = masters.find(m => m.id === selectedMasters[id]);
        if (chosen) {
          const hasDiscount = chosen.hasLocalOrders && building.existingNeighbors > 0;
          itemDiscountPct = hasDiscount ? buildingDiscountPct : 0;
          masterLabel = `<div class="small-note">${chosen.name} ${hasDiscount ? `(-${itemDiscountPct}%)` : '(полная цена)'}</div>`;
        }
      }

      const itemDiscountRub = Math.round(s.price * (itemDiscountPct / 100));
      totalDiscountRub += itemDiscountRub;

      const row = document.createElement('div');
      row.className = 'summary-selected-item';
      row.innerHTML = `
        <div>
          <span class="summary-selected-name">${s.name}</span>
          ${masterLabel}
        </div>
        <span class="summary-selected-price">${(s.price - itemDiscountRub).toLocaleString('ru-RU')} ₽</span>
      `;
      selectedListEl.appendChild(row);
    });
  }

  const finalPrice = basePrice - totalDiscountRub;
  const effectivePct = basePrice > 0 ? Math.round((totalDiscountRub / basePrice) * 100) : 0;

  document.getElementById('summary-neighbors').textContent = `${totalParticipants} (вы + ${building.existingNeighbors} сос.)`;
  document.getElementById('discount-progress').style.width = `${Math.min(totalParticipants * 25, 100)}%`;
  document.getElementById('summary-base-price').textContent = `${basePrice.toLocaleString('ru-RU')} ₽`;
  document.getElementById('summary-discount-pct').textContent = effectivePct;
  document.getElementById('summary-discount-rub').textContent = `-${totalDiscountRub.toLocaleString('ru-RU')} ₽`;
  document.getElementById('summary-final-price').textContent = `${finalPrice.toLocaleString('ru-RU')} ₽`;
}

// Шаг 2: Выбор мастеров
function renderMastersSelection() {
  const container = document.getElementById('masters-selection-container');
  const building = BUILDING_DATA[selectedBuildingKey];
  const discountPct = getDiscountPercent(building.existingNeighbors + 1);

  container.innerHTML = '';

  selectedServices.forEach(serviceId => {
    const service = SERVICES.find(s => s.id === serviceId);
    const masters = MASTERS_BY_SERVICE[serviceId] || [];
    if (!service || !masters.length) return;

    if (!selectedMasters[serviceId]) {
      selectedMasters[serviceId] = masters[0].id;
    }

    const group = document.createElement('div');
    group.className = 'masters-service-group';
    group.innerHTML = `
      <div class="masters-group-title">
        <span>${service.name}</span>
        <span class="small-note">Базовая цена: ${service.price.toLocaleString('ru-RU')} ₽</span>
      </div>
      <div class="masters-select-list"></div>
    `;

    const listEl = group.querySelector('.masters-select-list');

    masters.forEach(m => {
      const isSelected = selectedMasters[serviceId] === m.id;
      const getsDiscount = m.hasLocalOrders && building.existingNeighbors > 0;
      const finalPrice = getsDiscount
        ? Math.round(service.price * (1 - discountPct / 100))
        : service.price;

      const statusHtml = getsDiscount
        ? `<div class="master-status-tag has-discount">🔥 Уже едет в ${building.title} (${building.existingNeighbors} зак.) • Скидка -${discountPct}%</div>`
        : `<div class="master-status-tag full-price">Нет заказов в ${building.title} • Полная цена (скидка, если присоединятся соседи)</div>`;

      const card = document.createElement('div');
      card.className = `master-option-card ${isSelected ? 'selected' : ''}`;
      card.onclick = () => selectMasterForService(serviceId, m.id);
      card.innerHTML = `
        <div class="master-option-left">
          <div class="avatar-initials" style="background: ${m.bg}; color: ${m.color};">
            ${getInitials(m.name)}
          </div>
          <div>
            <div class="master-name">${m.name}</div>
            <div class="master-badges" style="margin-top: 4px;">
              <span class="verified-badge">✓ Проверен</span>
              <span class="rating-pill">★ ${m.rating} · ${m.orders}</span>
            </div>
            <div class="master-option-bio">${m.bio}</div>
            ${statusHtml}
          </div>
        </div>
        <div class="master-option-right">
          ${getsDiscount ? `<div class="master-option-old">${service.price.toLocaleString('ru-RU')} ₽</div>` : ''}
          <div class="master-option-price ${getsDiscount ? 'discounted' : ''}">${finalPrice.toLocaleString('ru-RU')} ₽</div>
          <div class="master-select-indicator">${isSelected ? '✓ Выбран' : 'Выбрать'}</div>
        </div>
      `;
      listEl.appendChild(card);
    });

    container.appendChild(group);
  });
}

function selectMasterForService(serviceId, masterId) {
  selectedMasters[serviceId] = masterId;
  renderMastersSelection();
  updateOrderCalculation();
}

function backToOrderForm() {
  orderStage = 'form';
  document.getElementById('order-step-form').classList.remove('hidden');
  document.getElementById('order-step-masters').classList.add('hidden');
  document.getElementById('submit-order-btn').textContent = currentLang === 'en' ? 'Find pros' : 'Подобрать мастеров';
  updateOrderCalculation();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function clearFieldError(inputId) {
  const input = document.getElementById(inputId);
  const err = document.getElementById(`err-${inputId}`);
  if (input) input.classList.remove('input-error');
  if (err) err.textContent = '';
}

function setFieldError(inputId, message) {
  const input = document.getElementById(inputId);
  const err = document.getElementById(`err-${inputId}`);
  if (input) input.classList.add('input-error');
  if (err) err.textContent = message;
}

// Отправка заказа (2 шага)
function submitOrder() {
  if (orderStage === 'form') {
    let hasError = false;
    const apt = document.getElementById('apt-input').value.trim();
    const entrance = document.getElementById('entrance-input').value.trim();
    const name = document.getElementById('client-name').value.trim();
    const phone = document.getElementById('client-phone').value.trim();

    if (selectedServices.size === 0) {
      document.getElementById('err-services').textContent = 'Отметьте хотя бы одну услугу.';
      hasError = true;
    }
    if (!selectedSlot) {
      document.getElementById('err-slot').textContent = 'Выберите свободный временной слот.';
      hasError = true;
    }
    if (!apt) { setFieldError('apt-input', 'Укажите квартиру.'); hasError = true; }
    if (!entrance) { setFieldError('entrance-input', 'Укажите подъезд.'); hasError = true; }
    if (!name) { setFieldError('client-name', 'Введите ваше имя.'); hasError = true; }
    if (!phone) { setFieldError('client-phone', 'Введите номер телефона.'); hasError = true; }

    if (hasError) return;

    orderStage = 'masters';
    selectedMasters = {};
    document.getElementById('order-step-form').classList.add('hidden');
    document.getElementById('order-step-masters').classList.remove('hidden');
    document.getElementById('submit-order-btn').textContent = currentLang === 'en' ? 'Confirm booking' : 'Подтвердить запись';

    renderMastersSelection();
    updateOrderCalculation();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const btn = document.getElementById('submit-order-btn');
  btn.disabled = true;
  btn.textContent = currentLang === 'en' ? 'Booking...' : 'Оформляем запись...';

  setTimeout(() => {
    const apt = document.getElementById('apt-input').value.trim();
    const entrance = document.getElementById('entrance-input').value.trim();
    const name = document.getElementById('client-name').value.trim();
    const phone = document.getElementById('client-phone').value.trim();

    const building = BUILDING_DATA[selectedBuildingKey];
    const totalParticipants = building.existingNeighbors + 1;
    const buildingDiscountPct = getDiscountPercent(totalParticipants);

    let basePrice = 0;
    let totalDiscountRub = 0;
    const serviceDescriptions = [];

    selectedServices.forEach(id => {
      const s = SERVICES.find(item => item.id === id);
      const masters = MASTERS_BY_SERVICE[id] || [];
      const chosen = masters.find(m => m.id === selectedMasters[id]);
      const getsDiscount = chosen && chosen.hasLocalOrders && building.existingNeighbors > 0;

      basePrice += s.price;
      if (getsDiscount) {
        totalDiscountRub += Math.round(s.price * (buildingDiscountPct / 100));
      }
      serviceDescriptions.push(chosen ? `${s.name} — ${chosen.name}` : s.name);
    });

    const finalPrice = basePrice - totalDiscountRub;
    const effectivePct = basePrice > 0 ? Math.round((totalDiscountRub / basePrice) * 100) : 0;

    userOrders.unshift({
      id: Date.now(),
      building: building.title,
      date: building.date,
      slot: selectedSlot,
      services: serviceDescriptions,
      neighbors: totalParticipants,
      discountPct: effectivePct,
      finalPrice
    });

    building.existingNeighbors += 1;
    building.busySlots.push(selectedSlot);

    if (!currentUser) {
      currentUser = {
        name,
        phone,
        email: 'client@zaodno.ru',
        address: `ЖК «Домашний», ${building.title}, под. ${entrance}, кв. ${apt}`,
        buildingKey: selectedBuildingKey,
        entrance,
        apt
      };
    }

    selectedServices.clear();
    selectedSlot = null;
    selectedMasters = {};
    orderStage = 'form';

    document.getElementById('order-step-form').classList.remove('hidden');
    document.getElementById('order-step-masters').classList.add('hidden');
    btn.disabled = false;
    btn.textContent = currentLang === 'en' ? 'Find pros' : 'Подобрать мастеров';

    renderHomeVisits();
    renderServicesList();
    updateOrderCalculation();
    renderProfile();

    showToast('Заказ подтверждён! Выбранные мастера отображаются в профиле.');
    switchTab('profile');
  }, 600);
}

// Профиль
function handleRegister(event) {
  event.preventDefault();
  currentUser = {
    name: document.getElementById('reg-name').value.trim(),
    phone: document.getElementById('reg-phone').value.trim(),
    email: document.getElementById('reg-email').value.trim(),
    address: document.getElementById('reg-address').value.trim()
  };
  renderProfile();
  showToast('Регистрация выполнена!');
}

function loginQuickUser() {
  currentUser = {
    name: 'Алексей Смирнов',
    phone: '+7 (900) 000-00-00',
    email: 'smirnov@mail.ru',
    address: 'ЖК «Домашний», Корпус 1, под. 2, кв. 84',
    buildingKey: 'korpus-1',
    entrance: '2',
    apt: '84'
  };
  renderProfile();
  showToast('Вы вошли в личный кабинет');
}

function logoutUser() {
  currentUser = null;
  renderProfile();
}

function renderProfile() {
  updateHeaderProfile();
  autofillOrderForm();

  const guestBlock = document.getElementById('profile-guest');
  const userBlock = document.getElementById('profile-user');

  if (!currentUser) {
    guestBlock.classList.remove('hidden');
    userBlock.classList.add('hidden');
    return;
  }

  guestBlock.classList.add('hidden');
  userBlock.classList.remove('hidden');

  document.getElementById('user-display-name').textContent = currentUser.name;
  document.getElementById('user-display-meta').textContent = `${currentUser.phone} • ${currentUser.email}`;
  document.getElementById('user-display-address').textContent = `📍 ${currentUser.address}`;

  const list = document.getElementById('user-orders-list');
  list.innerHTML = '';

  userOrders.forEach(order => {
    const item = document.createElement('div');
    item.className = 'order-history-card';
    item.innerHTML = `
      <div>
        <div class="visit-badge" style="display:inline-block; margin-bottom:8px;">
          Подтверждён • Скидка -${order.discountPct}% (${order.neighbors} уч.)
        </div>
        <h4>${order.services.join(', ')}</h4>
        <div class="visit-meta">ЖК «Домашний», ${order.building} • ${order.date}, в ${order.slot}</div>
      </div>
      <div style="text-align: right;">
        <div class="new-price" style="font-size: 22px; margin-bottom: 8px;">${order.finalPrice.toLocaleString('ru-RU')} ₽</div>
        <button class="btn btn-outline" onclick="copyInviteLink('${order.building}')">
          Пригласить соседей в чат
        </button>
      </div>
    `;
    list.appendChild(item);
  });
}

function copyInviteLink(building) {
  const text = `Соседи из ${building} ЖК «Домашний», к нам едет мастер через «Заодно»! Присоединяйтесь по ссылке, чтобы скидка выросла до 20%: https://zaodno.ru/domashniy`;
  navigator.clipboard?.writeText(text);
  showToast('Ссылка для домового чата скопирована!');
}

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.remove('hidden');
  setTimeout(() => toast.classList.add('hidden'), 3200);
}

// FAQ и кнопка Наверх
function toggleFaq(button) {
  button.closest('.faq-item').classList.toggle('open');
}

window.addEventListener('scroll', () => {
  const btn = document.getElementById('scroll-top-btn');
  if (!btn) return;
  btn.classList.toggle('visible', window.scrollY > 300);
});

// Тема
function initTheme() {
  const saved = localStorage.getItem('zaodno-theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || 'light';
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('zaodno-theme', next);
}

// Шапка профиля и автозаполнение формы
function updateHeaderProfile() {
  const btn = document.getElementById('header-profile-btn');
  const label = btn?.querySelector('.profile-chip-label');
  const avatar = document.getElementById('header-profile-avatar');
  if (!btn || !label || !avatar) return;

  if (currentUser) {
    btn.classList.add('logged-in');
    label.textContent = currentUser.name;
    avatar.textContent = currentUser.name.trim()[0].toUpperCase();
  } else {
    btn.classList.remove('logged-in');
    label.textContent = currentLang === 'en' ? 'Sign In' : 'Личный кабинет';
    avatar.textContent = '↗';
  }
}

function autofillOrderForm() {
  if (!currentUser) return;

  const nameInput = document.getElementById('client-name');
  const phoneInput = document.getElementById('client-phone');
  const aptInput = document.getElementById('apt-input');
  const entranceInput = document.getElementById('entrance-input');

  if (nameInput && !nameInput.value.trim()) {
    nameInput.value = currentUser.name;
    clearFieldError('client-name');
  }
  if (phoneInput && !phoneInput.value.trim()) {
    phoneInput.value = currentUser.phone;
    clearFieldError('client-phone');
  }

  const addr = currentUser.address || '';
  const corpMatch = addr.match(/корпус\s*([1-4])/i);
  const aptMatch = addr.match(/кв\.?\s*(\d+)/i);
  const entMatch = addr.match(/под\.?\s*(\d+)/i);

  const bKey = currentUser.buildingKey || (corpMatch ? `korpus-${corpMatch[1]}` : null);
  const aptVal = currentUser.apt || (aptMatch ? aptMatch[1] : '');
  const entVal = currentUser.entrance || (entMatch ? entMatch[1] : '');

  if (!skipBuildingAutofill && bKey && BUILDING_DATA[bKey]) {
    selectBuilding(bKey, BUILDING_DATA[bKey].label);
  }
  skipBuildingAutofill = false;

  if (aptInput && !aptInput.value.trim() && aptVal) {
    aptInput.value = aptVal;
    clearFieldError('apt-input');
  }
  if (entranceInput && !entranceInput.value.trim() && entVal) {
    entranceInput.value = entVal;
    clearFieldError('entrance-input');
  }
}

// Мультиязычность (RU / EN)
const TEXT_MAP_EN = {
  'ЖК «Домашний»': 'Domashniy RC',
  'Главная': 'Home',
  'Заказать услуги': 'Book Services',
  'Кабинет мастера': 'Master Dashboard',
  'Личный кабинет': 'Sign In',
  'Исполнителям': 'For Pros',
  'ЖК «Домашний» • 150+ жителей уже экономят': 'Domashniy RC • 150+ neighbors already saving',
  'Бытовые услуги со скидкой до 20%, когда мастер едет к соседям': 'Home services up to 20% off when a pro visits your neighbors',
  'Мы объединяем небольшие заявки жителей вашего корпуса в один выезд мастера. Исполнитель не тратит время на дорогу и рекламу — а вы экономите без самостоятельного сбора соседей и лишних переписок.': 'We group small requests from residents in your building into a single pro visit. Pros save on travel and ads — and you save money without organizing neighbors yourself.',
  'Выбрать услуги и рассчитать цену': 'Choose services & calculate',
  'Смотреть выезды в ЖК': 'View upcoming visits',
  'Пример выгоды в вашем корпусе': 'Savings example in your building',
  'Мойка окон + регулировка': 'Window cleaning + adjustment',
  'Обычный вызов': 'Standard call',
  'С 3 соседями (-20%)': 'With 3 neighbors (-20%)',
  'Каждый заказывает удобное время и оплачивает только свой чек. Если соседи не наберутся — мастер всё равно приедет по обычной цене.': 'Everyone picks their own time slot and pays only for their own order. If no neighbors join, the pro still comes at the standard rate.',
  'Как работает «Заодно»': 'How Zaodno works',
  'Шаг 01': 'Step 01',
  'Шаг 02': 'Step 02',
  'Шаг 03': 'Step 03',
  'Выберите услугу и корпус': 'Choose service & building',
  'Отметьте нужные задачи — от мелкого ремонта до химчистки. Система сразу покажет, едет ли мастер в ваш дом.': 'Select the tasks you need — from minor repairs to dry cleaning. The system will immediately show if a pro is already heading to your building.',
  'Присоединитесь к выезду': 'Join a scheduled visit',
  'Выберите свободный временной слот. Не нужно ни с кем договариваться в домовом чате — сервис всё распределит сам.': 'Pick an available time slot. No need to coordinate in the building chat — the service handles all scheduling automatically.',
  'Получите скидку до 20%': 'Get up to 20% off',
  'Чем больше соседей в одном выезде, тем ниже цена для каждого. Оплата — строго за свой заказ после выполнения.': 'The more neighbors join the same visit, the lower the price for everyone. You pay strictly for your own order after completion.',
  'Ближайшие выезды в ЖК «Домашний»': 'Upcoming visits in Domashniy RC',
  'Присоединитесь к уже запланированному визиту мастера, чтобы сразу зафиксировать скидку': 'Join an already scheduled pro visit to lock in your discount right away',
  'ЖК «Домашний», Корпус 1': 'Domashniy RC, Building 1',
  'ЖК «Домашний», Корпус 2': 'Domashniy RC, Building 2',
  'ЖК «Домашний», Корпус 3': 'Domashniy RC, Building 3',
  'Скидка -10%': '10% off',
  'Скидка -15%': '15% off',
  'Скидка -20%': '20% off',
  'Суббота, 19 декабря': 'Saturday, Dec 19',
  'Воскресенье, 20 декабря': 'Sunday, Dec 20',
  'Набор соседей': 'Neighbors joined',
  '1 из 4': '1 of 4',
  '2 из 4': '2 of 4',
  '3 из 4': '3 of 4',
  'Присоединиться к выезду': 'Join this visit',
  'Проверенные мастера и отзывы соседей': 'Verified pros & neighbor reviews',
  'Все исполнители проходят проверку документов и работают по фиксированному прайсу.': 'All pros pass ID verification and work at fixed, transparent rates.',
  '✓ Проверен': '✓ Verified',
  'Мойка и регулировка окон': 'Window cleaning & adjustment',
  'Муж на час, электрика': 'Handyman & electrical',
  'Химчистка мебели и матрасов': 'Furniture & mattress cleaning',
  'Обслуживание кондиционеров': 'AC maintenance',
  'Поверка счётчиков воды': 'Water meter verification',
  'Частые вопросы': 'FAQ',
  'Что произойдёт, если соседи не наберутся?': 'What if no neighbors join?',
  'Ваш выезд всё равно состоится в выбранное время — просто по обычной базовой цене. Вы заранее видите её при оформлении заказа, а скидка становится приятным бонусом при подключении соседей.': 'Your visit will still take place at your chosen time — simply at the standard base price. You see it upfront when booking, and the discount is a nice bonus when neighbors join.',
  'Когда фиксируется итоговая скидка и нужно ли платить заранее?': 'When is the final discount locked in, and is prepayment required?',
  'Предоплата не требуется. Набор соседей закрывается за 12 часов до выезда: в этот момент фиксируется максимальная скидка, и вы получаете уведомление с итоговой суммой. Оплата — только после выполнения работы.': 'No prepayment is required. Group booking closes 12 hours before the visit: the maximum discount is locked in and you get notified of the final price. You pay only after the job is done.',
  'Нужно ли передавать деньги соседям или общаться с ними?': 'Do I need to collect money or coordinate with neighbors?',
  'Нет. Каждый житель оформляет и оплачивает только свой заказ. Контакты и номера квартир не передаются другим участникам выезда.': 'No. Every resident books and pays strictly for their own order. Contact details and apartment numbers are never shared with other participants.',
  'Можно ли бесплатно отменить или перенести заказ?': 'Can I cancel or reschedule for free?',
  'Да, отменить или перенести визит можно бесплатно не позднее чем за 12 часов до начала выезда в личном кабинете.': 'Yes, you can cancel or reschedule for free up to 12 hours before the visit in your account.',
  'Оформление совместного выезда': 'Book a shared visit',
  'Укажите корпус, отметьте нужные услуги и выберите удобное время.': 'Select your building, check the services you need, and pick a convenient time.',
  '1. Куда приехать мастеру?': '1. Where should the pro come?',
  'Корпус ЖК «Домашний»': 'Building (Domashniy RC)',
  'Корпус 1 (ул. Донецкая, д. 30, к. 1)': 'Building 1 (30 Donetskaya St, bldg 1)',
  'Корпус 2 (ул. Донецкая, д. 30, к. 2)': 'Building 2 (30 Donetskaya St, bldg 2)',
  'Корпус 3 (ул. Донецкая, д. 30, к. 3)': 'Building 3 (30 Donetskaya St, bldg 3)',
  'Корпус 4 (ул. Донецкая, д. 30, к. 4)': 'Building 4 (30 Donetskaya St, bldg 4)',
  'Квартира': 'Apartment',
  'Подъезд': 'Entrance',
  '2. Выберите услуги': '2. Select services',
  'Муж на час (мелкий ремонт)': 'Handyman (minor repairs)',
  'Розетки, полки, краны, замки • ~40 мин': 'Sockets, shelves, faucets, locks • ~40 min',
  'Мойка окон (стандартная квартира)': 'Window cleaning (standard apt)',
  'С двух сторон, рамы и подоконники • ~45 мин': 'Both sides, frames & sills • ~45 min',
  'Чистка и обслуживание кондиционера': 'AC cleaning & maintenance',
  'Антибактериальная обработка, проверка фреона • ~35 мин': 'Antibacterial treatment, freon check • ~35 min',
  'Химчистка дивана (3 места)': 'Sofa dry cleaning (3-seater)',
  'Выведение пятен и запахов проф. экстрактором • ~50 мин': 'Stain & odor removal with pro extractor • ~50 min',
  'Поверка счётчиков воды (2 шт.)': 'Water meter verification (2 pcs)',
  'Без снятия, с внесением в реестр Аршин • ~20 мин': 'No removal needed, official registry entry • ~20 min',
  '3. Удобное время визита': '3. Preferred time slot',
  'Слоты, занятые соседями, уже отмечены — мастер не опоздает из-за накладок.': 'Slots already booked by neighbors are marked — so the pro arrives right on time.',
  '4. Ваши данные': '4. Your details',
  'Имя и фамилия': 'Full name',
  'Телефон для связи': 'Phone number',
  '← Изменить услуги или адрес': '← Change services or address',
  'Выберите мастеров': 'Choose your pros',
  'У мастеров с пометкой «Уже едет» уже есть заказы от соседей — на них сразу действует скидка.': 'Pros marked as already visiting your building come with an instant group discount.',
  'Расчёт стоимости': 'Price summary',
  'Участников в выезде:': 'Participants:',
  'Услуги пока не выбраны': 'No services selected yet',
  'Обычная цена:': 'Base price:',
  'Итого к оплате:': 'Total to pay:',
  'Отдельная оплата только за свой заказ. Если присоединятся ещё соседи, цена пересчитается автоматически.': 'Separate payment for your order only. If more neighbors join, your price updates automatically.',
  'Подобрать мастеров': 'Find pros',
  'Подтвердить запись': 'Confirm booking',
  'Личный кабинет жителя': 'Resident Account',
  'Зарегистрируйтесь, чтобы получать уведомления о выездах мастеров в ваш корпус ЖК «Домашний» и отслеживать рост скидки.': 'Sign up to get notified about pro visits in your Domashniy RC building and track your growing discount.',
  'Телефон': 'Phone',
  'Электронная почта': 'Email',
  'Адрес проживания (ЖК, корпус, квартира)': 'Home address (RC, building, apartment)',
  'Зарегистрироваться': 'Sign up',
  'Войти как житель': 'Quick resident sign-in',
  'Профиль жителя': 'Resident Profile',
  'Выйти': 'Log out',
  'Мои совместные выезды': 'My shared visits',
  'Пригласить соседей в чат': 'Invite neighbors to chat',
  'Кабинет исполнителя': 'Pro Dashboard',
  'Пакетный выезд: ЖК «Домашний», Корпус 1': 'Batch visit: Domashniy RC, Building 1',
  'Суббота, 19 декабря • Все заказы в одном доме — 0 минут на дорогу между клиентами и 0 ₽ на рекламу.': 'Saturday, Dec 19 • All orders in one building — 0 min travel between clients and 0 ₽ ad spend.',
  'Заказов в пакете': 'Orders in batch',
  '4 квартиры': '4 apartments',
  'Занятость': 'Duration',
  '~3,5 часа': '~3.5 hours',
  'Выручка мастера': 'Pro earnings',
  'Маршрутный лист по корпусу': 'Building route sheet',
  'Корпус 1, подъезд 1, кв. 42 • Скидка клиента -20%': 'Building 1, ent. 1, apt. 42 • Client discount -20%',
  'Корпус 1, подъезд 1, кв. 68 (этажом выше) • Скидка клиента -20%': 'Building 1, ent. 1, apt. 68 (1 floor up) • Client discount -20%',
  'Корпус 1, подъезд 2, кв. 112 • Скидка клиента -20%': 'Building 1, ent. 2, apt. 112 • Client discount -20%',
  'Корпус 1, подъезд 2, кв. 145 • Скидка клиента -20%': 'Building 1, ent. 2, apt. 145 • Client discount -20%'
};

const TEXT_MAP_RU = Object.fromEntries(
  Object.entries(TEXT_MAP_EN).map(([ru, en]) => [en, ru])
);

const PLACEHOLDER_MAP_EN = {
  'Иван Петров': 'John Doe',
  'Например: Алексей Смирнов': 'e.g. Alex Smirnov'
};

const PLACEHOLDER_MAP_RU = Object.fromEntries(
  Object.entries(PLACEHOLDER_MAP_EN).map(([ru, en]) => [en, ru])
);

function initLanguage() {
  currentLang = localStorage.getItem('zaodno-lang') || 'ru';
  if (currentLang === 'en') {
    applyLanguage('en');
  } else {
    updateLangButton();
  }
}

function toggleLanguage() {
  currentLang = currentLang === 'ru' ? 'en' : 'ru';
  localStorage.setItem('zaodno-lang', currentLang);
  applyLanguage(currentLang);
}

function updateLangButton() {
  const label = document.getElementById('lang-label');
  if (label) label.textContent = currentLang.toUpperCase();
}

function applyLanguage(lang) {
  updateLangButton();
  const dict = lang === 'en' ? TEXT_MAP_EN : TEXT_MAP_RU;
  const phDict = lang === 'en' ? PLACEHOLDER_MAP_EN : PLACEHOLDER_MAP_RU;

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    const normalized = node.nodeValue.replace(/\s+/g, ' ').trim();
    if (normalized && dict[normalized]) {
      node.nodeValue = dict[normalized];
    }
  }

  document.querySelectorAll('input[placeholder]').forEach(input => {
    const ph = input.getAttribute('placeholder');
    if (phDict[ph]) {
      input.setAttribute('placeholder', phDict[ph]);
    }
  });
}