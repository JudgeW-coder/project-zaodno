const SERVICES = [
  {
    id: 'handyman',
    name: 'Муж на час (мелкий ремонт)',
    visitName: 'Мелкий ремонт',
    desc: 'Розетки, полки, краны, замки • ~40 мин',
    price: 1800
  },
  {
    id: 'windows',
    name: 'Мойка окон (стандартная квартира)',
    visitName: 'Мойка окон',
    desc: 'С двух сторон, рамы и подоконники • ~45 мин',
    price: 3200
  },
  {
    id: 'ac-clean',
    name: 'Чистка и обслуживание кондиционера',
    visitName: 'Чистка кондиционеров',
    desc: 'Антибактериальная обработка, проверка фреона • ~35 мин',
    price: 3800
  },
  {
    id: 'sofa',
    name: 'Химчистка дивана (3 места)',
    visitName: 'Химчистка дивана',
    desc: 'Выведение пятен и запахов проф. экстрактором • ~50 мин',
    price: 3500
  },
  {
    id: 'meters',
    name: 'Поверка счётчиков воды (2 шт.)',
    visitName: 'Поверка счётчиков воды',
    desc: 'Без снятия, с внесением в реестр Аршин • ~20 мин',
    price: 1400
  }
];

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

const BUILDING_DATA = {
  'korpus-1': {
    title: 'Корпус 1',
    date: 'Суббота, 19 декабря',
    existingNeighbors: 2,
    popularServiceId: 'windows',
    busySlots: ['10:00', '11:30']
  },
  'korpus-2': {
    title: 'Корпус 2',
    date: 'Воскресенье, 20 декабря',
    existingNeighbors: 1,
    popularServiceId: 'ac-clean',
    busySlots: ['13:00']
  },
  'korpus-3': {
    title: 'Корпус 3',
    date: 'Суббота, 19 декабря',
    existingNeighbors: 3,
    popularServiceId: 'handyman',
    busySlots: ['10:00', '11:30', '15:00']
  },
  'korpus-4': {
    title: 'Корпус 4',
    date: 'Любой день (вы будете первым)',
    existingNeighbors: 0,
    popularServiceId: 'sofa',
    busySlots: []
  }
};

const ALL_SLOTS = ['10:00', '11:30', '13:00', '15:00', '16:30', '18:00'];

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

let selectedBuildingKey = 'korpus-1';
let selectedServices = new Set();
let selectedSlot = null;
let orderStage = 'form';
let selectedMasters = {};
let currentUser = null;
let currentLang = 'ru';
let currentTheme = 'light';
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const REVIEW_BUFFER = 2;
let reviewPosition = REVIEW_BUFFER;
let reviewScrollTimer;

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
  initLanguage();
  updateHeaderProfile();
  renderHomeVisits();
  initReviewsCarousel();
  renderServicesList();
  updateOrderCalculation();
});

function getInitials(fullName) {
  return fullName
    .split(' ')
    .map(part => part[0])
    .join('')
    .toUpperCase();
}

function selectBuilding(key) {
  selectedBuildingKey = key;
  document.getElementById('building-select').value = key;
  updateOrderCalculation();
}

function switchTab(tabName, preserveBuilding = false) {
  document.querySelectorAll('.tab-content').forEach(panel => {
    panel.classList.toggle('active', panel.id === `tab-${tabName}`);
  });
  document.querySelectorAll('.nav-btn').forEach(button => {
    const active = button.dataset.tab === tabName;
    button.classList.toggle('active', active);
    if (active) {
      button.setAttribute('aria-current', 'page');
    } else {
      button.removeAttribute('aria-current');
    }
  });

  if (tabName === 'order') {
    autofillOrderForm(preserveBuilding);
  }

  window.scrollTo({ top: 0, behavior: 'instant' });
}

function goToFaq() {
  switchTab('home');
  document.getElementById('faq-section').scrollIntoView();
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function getDiscountPercent(totalParticipants) {
  if (totalParticipants >= 4) return 20;
  if (totalParticipants === 3) return 15;
  if (totalParticipants === 2) return 10;
  return 0;
}

function renderHomeVisits() {
  const grid = document.getElementById('visits-grid');
  grid.innerHTML = '';

  Object.entries(BUILDING_DATA).forEach(([key, data]) => {
    if (data.existingNeighbors === 0) return;

    const service = SERVICES.find(s => s.id === data.popularServiceId);
    const nextDiscount = getDiscountPercent(data.existingNeighbors + 1);
    const discountedPrice = Math.round(service.price * (1 - nextDiscount / 100));
    const progressPct = Math.min((data.existingNeighbors / 4) * 100, 100);
    const neighborsLabel = currentLang === 'en' ? `${data.existingNeighbors} of 4` : `${data.existingNeighbors} из 4`;
    const countLabel = data.existingNeighbors >= 4 ? `${data.existingNeighbors}` : neighborsLabel;
    const card = document.createElement('article');
    card.className = 'visit-card';
    card.dataset.service = service.id;
    card.innerHTML = `
      <div class="visit-visual" aria-hidden="true"></div>
      <div class="visit-top">
        <span class="visit-building">${translate(data.title)}</span>
        <span class="visit-badge">−${nextDiscount}%</span>
      </div>
      <div class="visit-body">
        <p class="visit-date">${translate(data.date)}</p>
        <h3>${translate(service.visitName)}</h3>
      </div>

      <div class="tracker-header">
        <span>${translate('Соседи в выезде')}</span>
        <strong>${countLabel}</strong>
      </div>
      <div class="progress-bar" aria-hidden="true">
        <div class="progress-fill" style="width: ${progressPct}%"></div>
      </div>

      <div class="visit-footer">
        <div class="visit-prices">
          <span class="old-price">${service.price.toLocaleString('ru-RU')} ₽</span>
          <strong class="new-price">${discountedPrice.toLocaleString('ru-RU')} ₽</strong>
        </div>
        <button type="button" class="visit-action" onclick="joinVisit('${key}', '${service.id}')">
          <span>${translate('Присоединиться')}</span><span class="visit-action-icon" aria-hidden="true">↗</span>
        </button>
      </div>
    `;
    grid.appendChild(card);
  });
}

function joinVisit(buildingKey, serviceId) {
  selectBuilding(buildingKey);
  selectedServices.clear();
  selectedServices.add(serviceId);
  selectedSlot = null;
  backToOrderForm();

  renderServicesList();
  switchTab('order', true);
}

function createReviewCard(item) {
  const card = document.createElement('article');
  card.className = 'master-card';
  const quote = translate(item.text).replace(/(\d) (?=\d{3}\b|₽)/g, '$1\u00a0');
  card.innerHTML = `
    <blockquote class="review-text">${quote}</blockquote>
    <p class="review-author">${translate(item.author)}</p>
    <div class="master-head">
      <div class="avatar-initials" style="background: ${item.bg}; color: ${item.color};" aria-hidden="true">
        ${getInitials(item.name)}
      </div>
      <div class="master-info">
        <div class="master-name">${item.name}</div>
        <div class="master-badges">
          <span class="verified-badge">${translate('✓ Проверен')}</span>
          <span class="rating-pill">★ ${item.rating} · ${formatOrderCount(item.orders)}</span>
        </div>
        <div class="small-note">${translate(item.spec)}</div>
      </div>
    </div>
  `;
  return card;
}

function renderReviews() {
  clearTimeout(reviewScrollTimer);
  reviewPosition = REVIEW_BUFFER + reviewIndex(reviewPosition);
  const track = document.getElementById('reviews-track');
  const items = [...REVIEWS.slice(-REVIEW_BUFFER), ...REVIEWS, ...REVIEWS.slice(0, REVIEW_BUFFER)];
  track.replaceChildren(...items.map((item, position) => {
    const card = createReviewCard(item);
    if (position < REVIEW_BUFFER || position >= REVIEW_BUFFER + REVIEWS.length) {
      card.setAttribute('aria-hidden', 'true');
    }
    return card;
  }));
  document.getElementById('review-total').textContent = String(REVIEWS.length).padStart(2, '0');
  positionReviews();
}

function initReviewsCarousel() {
  const viewport = document.getElementById('reviews-viewport');
  const autoplay = document.getElementById('reviews-pause');
  let visible = false;
  let paused = reducedMotion.matches;

  renderReviews();
  document.getElementById('reviews-prev').onclick = () => moveReviews(-1);
  document.getElementById('reviews-next').onclick = () => moveReviews(1);
  autoplay.setAttribute('aria-pressed', String(!paused));
  autoplay.onclick = () => {
    paused = !paused;
    autoplay.setAttribute('aria-pressed', String(!paused));
  };
  reducedMotion.addEventListener('change', () => {
    if (!reducedMotion.matches) return;
    paused = true;
    autoplay.setAttribute('aria-pressed', 'false');
  });

  viewport.addEventListener('scroll', syncReviewScroll, { passive: true });
  viewport.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    moveReviews(event.key === 'ArrowLeft' ? -1 : 1);
  });
  new ResizeObserver(() => positionReviews()).observe(viewport);
  new IntersectionObserver(([entry]) => {
    visible = entry.intersectionRatio >= .35;
  }, { threshold: .35 }).observe(viewport);

  setInterval(() => {
    if (visible && !document.hidden && !paused && !viewport.matches(':hover, :focus-within')) {
      moveReviews(1);
    }
  }, 3600);
}

function moveReviews(direction) {
  clearTimeout(reviewScrollTimer);
  const last = document.getElementById('reviews-track').children.length - 1;
  const next = reviewPosition + direction;
  if (next <= 0 || next >= last) {
    reviewPosition = REVIEW_BUFFER + reviewIndex(reviewPosition);
    positionReviews();
  }
  reviewPosition += direction;
  positionReviews(true);
}

function reviewIndex(position) {
  return (position - REVIEW_BUFFER + REVIEWS.length) % REVIEWS.length;
}

function positionReviews(animate = false) {
  const viewport = document.getElementById('reviews-viewport');
  if (!viewport.clientWidth) return;
  const card = document.getElementById('reviews-track').children[reviewPosition];
  viewport.scrollTo({
    left: card.offsetLeft + (card.offsetWidth - viewport.clientWidth) / 2,
    behavior: animate && !reducedMotion.matches ? 'smooth' : 'instant'
  });
  highlightReview(reviewPosition);
}

function syncReviewScroll() {
  const viewport = document.getElementById('reviews-viewport');
  if (!viewport.clientWidth) return;
  const cards = document.getElementById('reviews-track').children;
  const first = cards[0];
  const step = cards[1].offsetLeft - first.offsetLeft;
  const relativeCenter = viewport.scrollLeft + (viewport.clientWidth - first.offsetWidth) / 2;
  const position = Math.max(0, Math.min(Math.round(relativeCenter / step), cards.length - 1));
  highlightReview(position);
  clearTimeout(reviewScrollTimer);
  reviewScrollTimer = setTimeout(() => {
    reviewPosition = REVIEW_BUFFER + reviewIndex(position);
    if (reviewPosition !== position) positionReviews();
  }, 140);
}

function highlightReview(position) {
  const track = document.getElementById('reviews-track');
  if (track.children[position].classList.contains('is-current')) return;
  track.querySelector('.is-current')?.classList.remove('is-current');
  track.children[position].classList.add('is-current');
  document.getElementById('review-number').textContent = String(reviewIndex(position) + 1).padStart(2, '0');
}

function formatOrderCount(label) {
  if (currentLang === 'en') {
    return label.replace(/\s+заказ(?:ов|а)?$/, ' jobs');
  }
  return label;
}

function renderServicesList() {
  const container = document.getElementById('services-list');
  container.innerHTML = '';

  SERVICES.forEach(service => {
    const isChecked = selectedServices.has(service.id);
    const item = document.createElement('label');
    item.className = 'service-item';
    item.innerHTML = `
      <span class="service-left">
        <input type="checkbox" ${isChecked ? 'checked' : ''} onchange="toggleService('${service.id}')">
        <span>
          <span class="service-title">${translate(service.name)}</span>
          <span class="service-desc">${translate(service.desc)}</span>
        </span>
      </span>
      <span class="service-price">${service.price.toLocaleString('ru-RU')} ₽</span>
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
    btn.setAttribute('aria-pressed', String(selectedSlot === slot));
    btn.textContent = slot;

    if (isBusy) {
      const note = document.createElement('span');
      note.className = 'slot-note';
      note.textContent = translate('Занято');
      btn.appendChild(note);
    }

    if (!isBusy) {
      btn.onclick = () => {
        const previous = grid.querySelector('.selected');
        previous?.classList.remove('selected');
        previous?.setAttribute('aria-pressed', 'false');
        selectedSlot = slot;
        btn.classList.add('selected');
        btn.setAttribute('aria-pressed', 'true');
        document.getElementById('err-slot').textContent = '';
      };
    }
    grid.appendChild(btn);
  });
}

function updateOrderCalculation() {
  const building = BUILDING_DATA[selectedBuildingKey];
  const totalParticipants = building.existingNeighbors + 1;
  const buildingDiscountPct = getDiscountPercent(totalParticipants);

  const banner = document.getElementById('neighbor-status-banner');
  const date = translate(building.date);
  if (building.existingNeighbors > 0) {
    banner.innerHTML = currentLang === 'en'
      ? `A visit is planned for ${date}. Choose a pro already coming to your building to save <strong>${buildingDiscountPct}%</strong>.`
      : `Выезд запланирован. <strong>${date}.</strong> С мастером, который уже едет в ваш корпус, скидка составит <strong>${buildingDiscountPct}%</strong>.`;
  } else {
    banner.textContent = translate('Вы откроете выезд. Если присоединятся соседи, скидка вырастет до 20%.');
  }

  renderSlots(building.busySlots);

  const selectedListEl = document.getElementById('summary-selected-list');
  let basePrice = 0;
  let totalDiscountRub = 0;

  if (selectedServices.size === 0) {
    selectedListEl.innerHTML = `<div class="summary-empty">${translate('Услуги пока не выбраны')}</div>`;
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
          masterLabel = `<div class="small-note">${chosen.name} ${hasDiscount ? `(−${itemDiscountPct}%)` : translate('(полная цена)')}</div>`;
        }
      }

      const itemDiscountRub = Math.round(s.price * (itemDiscountPct / 100));
      totalDiscountRub += itemDiscountRub;

      const row = document.createElement('div');
      row.className = 'summary-selected-item';
      row.innerHTML = `
        <div>
          <span class="summary-selected-name">${translate(s.name)}</span>
          ${masterLabel}
        </div>
        <span class="summary-selected-price">${(s.price - itemDiscountRub).toLocaleString('ru-RU')} ₽</span>
      `;
      selectedListEl.appendChild(row);
    });
  }

  const finalPrice = basePrice - totalDiscountRub;
  const effectivePct = basePrice > 0 ? Math.round((totalDiscountRub / basePrice) * 100) : 0;

  document.getElementById('summary-neighbors').textContent = totalParticipants;
  document.getElementById('discount-progress').style.width = `${Math.min(totalParticipants * 25, 100)}%`;
  document.getElementById('summary-base-price').textContent = `${basePrice.toLocaleString('ru-RU')} ₽`;
  document.getElementById('summary-discount-pct').textContent = effectivePct;
  document.getElementById('summary-discount-rub').textContent = `${totalDiscountRub ? '−' : ''}${totalDiscountRub.toLocaleString('ru-RU')} ₽`;
  document.getElementById('summary-final-price').textContent = `${finalPrice.toLocaleString('ru-RU')} ₽`;
}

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

    const group = document.createElement('section');
    group.className = 'masters-service-group';
    group.innerHTML = `
      <div class="masters-group-title">
        <h2>${translate(service.name)}</h2>
        <span class="small-note">${translate('Обычная цена')}: ${service.price.toLocaleString('ru-RU')} ₽</span>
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
        ? `<span class="master-status-tag has-discount">${translate('Уже едет')} · −${discountPct}%</span>`
        : `<span class="master-status-tag">${translate('Свободный выезд · обычная цена')}</span>`;

      const card = document.createElement('button');
      card.type = 'button';
      card.className = `master-option-card ${isSelected ? 'selected' : ''}`;
      card.dataset.master = m.id;
      card.setAttribute('aria-pressed', String(isSelected));
      card.onclick = () => selectMasterForService(serviceId, m.id);
      card.innerHTML = `
        <span class="master-option-left">
          <span class="avatar-initials" style="background: ${m.bg}; color: ${m.color};" aria-hidden="true">
            ${getInitials(m.name)}
          </span>
          <span>
            <span class="master-name">${m.name}</span>
            <span class="master-badges">
              <span class="verified-badge">${translate('✓ Проверен')}</span>
              <span class="rating-pill">★ ${m.rating} · ${formatOrderCount(m.orders)}</span>
            </span>
            <span class="master-option-bio">${translate(m.bio)}</span>
            ${statusHtml}
          </span>
        </span>
        <span class="master-option-right">
          ${getsDiscount ? `<span class="old-price master-option-old">${service.price.toLocaleString('ru-RU')} ₽</span>` : ''}
          <span class="master-option-price">${finalPrice.toLocaleString('ru-RU')} ₽</span>
          <span class="master-select-indicator">${translate(isSelected ? '✓ Выбран' : 'Выбрать')}</span>
        </span>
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
  document.querySelector(`[data-master="${masterId}"]`)?.focus({ preventScroll: true });
}

function backToOrderForm() {
  orderStage = 'form';
  document.getElementById('order-step-form').classList.remove('hidden');
  document.getElementById('order-step-masters').classList.add('hidden');
  document.getElementById('submit-order-btn').textContent = translate('Подобрать мастеров');
  updateOrderCalculation();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function clearFieldError(inputId) {
  const input = document.getElementById(inputId);
  const err = document.getElementById(`err-${inputId}`);
  if (input) {
    input.classList.remove('input-error');
    input.removeAttribute('aria-invalid');
  }
  if (err) err.textContent = '';
}

function setFieldError(inputId, message) {
  const input = document.getElementById(inputId);
  const err = document.getElementById(`err-${inputId}`);
  if (input) {
    input.classList.add('input-error');
    input.setAttribute('aria-invalid', 'true');
  }
  if (err) err.textContent = translate(message);
}

function submitOrder() {
  if (orderStage === 'form') {
    let hasError = false;
    const apt = document.getElementById('apt-input').value.trim();
    const entrance = document.getElementById('entrance-input').value.trim();
    const name = document.getElementById('client-name').value.trim();
    const phone = document.getElementById('client-phone').value.trim();

    if (selectedServices.size === 0) {
      document.getElementById('err-services').textContent = translate('Отметьте хотя бы одну услугу.');
      hasError = true;
    }
    if (!selectedSlot) {
      document.getElementById('err-slot').textContent = translate('Выберите свободный временной слот.');
      hasError = true;
    }
    if (!apt) { setFieldError('apt-input', 'Укажите квартиру.'); hasError = true; }
    if (!entrance) { setFieldError('entrance-input', 'Укажите подъезд.'); hasError = true; }
    if (!name) { setFieldError('client-name', 'Введите ваше имя.'); hasError = true; }
    if (!phone) { setFieldError('client-phone', 'Введите номер телефона.'); hasError = true; }

    if (hasError) {
      document.querySelector('#order-step-form .input-error, #order-step-form .services-list:has(+ .field-error:not(:empty)) input, #order-step-form .slots-grid:has(+ .field-error:not(:empty)) button:not(:disabled)')?.focus();
      return;
    }

    orderStage = 'masters';
    selectedMasters = {};
    document.getElementById('order-step-form').classList.add('hidden');
    document.getElementById('order-step-masters').classList.remove('hidden');
    document.getElementById('submit-order-btn').textContent = translate('Подтвердить запись');

    renderMastersSelection();
    updateOrderCalculation();
    window.scrollTo({ top: 0, behavior: 'instant' });
    return;
  }

  confirmOrder();
}

function confirmOrder() {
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
      email: '',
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
  document.getElementById('submit-order-btn').textContent = translate('Подобрать мастеров');

  renderHomeVisits();
  renderServicesList();
  updateOrderCalculation();
  renderProfile();

  showToast('Заказ подтверждён. Мастера и стоимость указаны в кабинете.');
  switchTab('profile');
}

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
  for (const id of ['client-name', 'client-phone', 'apt-input', 'entrance-input']) {
    document.getElementById(id).value = '';
    clearFieldError(id);
  }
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
  document.getElementById('user-display-meta').textContent = [currentUser.phone, currentUser.email].filter(Boolean).join(' · ');
  document.getElementById('user-display-address').textContent = currentUser.address;
  renderProfileOrders();
}

function renderProfileOrders() {
  const list = document.getElementById('user-orders-list');
  list.innerHTML = '';

  userOrders.forEach(order => {
    const item = document.createElement('article');
    item.className = 'order-history-card';
    const services = order.services.map(description => description.split(' — ').map(translate).join(' — '));
    const status = currentLang === 'en'
      ? `Confirmed · ${order.discountPct}% off`
      : `Подтверждён · скидка ${order.discountPct}%`;
    item.innerHTML = `
      <div>
        <span class="visit-badge">${status}</span>
        <h3>${services.join(', ')}</h3>
        <p class="visit-meta">${translate(order.building)} · ${translate(order.date)}, ${order.slot}</p>
      </div>
      <div class="order-history-actions">
        <strong class="new-price">${order.finalPrice.toLocaleString('ru-RU')} ₽</strong>
        <button type="button" class="btn btn-outline">${translate('Пригласить соседей')}</button>
      </div>
    `;
    item.querySelector('button').addEventListener('click', () => copyInviteLink(order.building));
    list.appendChild(item);
  });
}

async function copyInviteLink(building) {
  const text = `Соседи из ${building} ЖК «Домашний», к нам едет мастер через «Заодно»! Присоединяйтесь по ссылке, чтобы скидка выросла до 20%: https://zaodno.ru/domashniy`;
  try {
    await navigator.clipboard.writeText(text);
    showToast('Ссылка для домового чата скопирована!');
  } catch {
    showToast('Не удалось скопировать ссылку.');
  }
}

let toastTimer;

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = translate(message);
  toast.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.add('hidden'), 3200);
}

window.addEventListener('scroll', () => {
  const btn = document.getElementById('scroll-top-btn');
  if (!btn) return;
  btn.classList.toggle('visible', window.scrollY > 300);
});

function initTheme() {
  currentTheme = localStorage.getItem('zaodno-theme') === 'dark' ? 'dark' : 'light';
  applyTheme(currentTheme);
}

function toggleTheme() {
  currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
  const next = currentTheme;
  localStorage.setItem('zaodno-theme', next);

  if (!reducedMotion.matches && typeof document.startViewTransition === 'function') {
    document.startViewTransition(() => applyTheme(next));
    return;
  }

  document.documentElement.classList.toggle('theme-fade', !reducedMotion.matches);
  applyTheme(next);
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  document.getElementById('theme-toggle').setAttribute('aria-pressed', String(theme === 'dark'));
}

function updateHeaderProfile() {
  const btn = document.getElementById('header-profile-btn');
  const label = btn?.querySelector('.profile-chip-label');
  const avatar = document.querySelector('#header-profile-avatar .profile-initial');
  if (!btn || !label || !avatar) return;

  if (currentUser) {
    btn.classList.add('logged-in');
    label.textContent = currentUser.name;
    avatar.textContent = currentUser.name.trim().charAt(0).toUpperCase();
  } else {
    btn.classList.remove('logged-in');
    label.textContent = translate('Личный кабинет');
    avatar.textContent = '';
  }
  btn.setAttribute('aria-label', translate('Личный кабинет'));
}

function autofillOrderForm(preserveBuilding = false) {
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

  if (!preserveBuilding && bKey && BUILDING_DATA[bKey] && selectedBuildingKey !== bKey) {
    selectBuilding(bKey);
  }

  if (aptInput && !aptInput.value.trim() && aptVal) {
    aptInput.value = aptVal;
    clearFieldError('apt-input');
  }
  if (entranceInput && !entranceInput.value.trim() && entVal) {
    entranceInput.value = entVal;
    clearFieldError('entrance-input');
  }
}

const TEXT_MAP_EN = {
  "ЖК «Домашний»": "Domashniy RC",
  "Главная": "Home",
  "Заказать услуги": "Book services",
  "Кабинет мастера": "Pro dashboard",
  "Личный кабинет": "My account",
  "Мойка окон + регулировка": "Window cleaning + adjustment",
  "Как работает «Заодно»": "How Zaodno works",
  "Выберите услугу и корпус": "Choose service & building",
  "ЖК «Домашний», Корпус 1": "Domashniy RC, Building 1",
  "Суббота, 19 декабря": "Saturday, Dec 19",
  "Воскресенье, 20 декабря": "Sunday, Dec 20",
  "✓ Проверен": "✓ Verified",
  "Мойка и регулировка окон": "Window cleaning & adjustment",
  "Муж на час, электрика": "Handyman & electrical",
  "Химчистка мебели и матрасов": "Furniture & mattress cleaning",
  "Обслуживание кондиционеров": "AC maintenance",
  "Поверка счётчиков воды": "Water meter verification",
  "Частые вопросы": "FAQ",
  "Что произойдёт, если соседи не наберутся?": "What if no neighbors join?",
  "Укажите корпус, отметьте нужные услуги и выберите удобное время.": "Select your building, check the services you need, and pick a convenient time.",
  "1. Куда приехать мастеру?": "1. Where should the pro come?",
  "Корпус ЖК «Домашний»": "Building (Domashniy RC)",
  "Квартира": "Apartment",
  "Подъезд": "Entrance",
  "2. Выберите услуги": "2. Select services",
  "Муж на час (мелкий ремонт)": "Handyman (minor repairs)",
  "Розетки, полки, краны, замки • ~40 мин": "Sockets, shelves, faucets, locks • ~40 min",
  "Мойка окон (стандартная квартира)": "Window cleaning (standard apt)",
  "С двух сторон, рамы и подоконники • ~45 мин": "Both sides, frames & sills • ~45 min",
  "Чистка и обслуживание кондиционера": "AC cleaning & maintenance",
  "Антибактериальная обработка, проверка фреона • ~35 мин": "Antibacterial treatment, freon check • ~35 min",
  "Химчистка дивана (3 места)": "Sofa dry cleaning (3-seater)",
  "Выведение пятен и запахов проф. экстрактором • ~50 мин": "Stain & odor removal with pro extractor • ~50 min",
  "Поверка счётчиков воды (2 шт.)": "Water meter verification (2 pcs)",
  "Без снятия, с внесением в реестр Аршин • ~20 мин": "No removal needed, official registry entry • ~20 min",
  "3. Удобное время визита": "3. Preferred time slot",
  "4. Ваши данные": "4. Your details",
  "Имя и фамилия": "Full name",
  "Телефон для связи": "Phone number",
  "← Изменить услуги или адрес": "← Change services or address",
  "Выберите мастеров": "Choose your pros",
  "У мастеров с пометкой «Уже едет» уже есть заказы от соседей — на них сразу действует скидка.": "Pros marked as already visiting your building come with an instant group discount.",
  "Расчёт стоимости": "Price summary",
  "Услуги пока не выбраны": "No services selected yet",
  "Подобрать мастеров": "Find pros",
  "Подтвердить запись": "Confirm booking",
  "Телефон": "Phone",
  "Электронная почта": "Email",
  "Зарегистрироваться": "Sign up",
  "Войти как житель": "Try resident demo",
  "Профиль жителя": "Resident Profile",
  "Выйти": "Log out",
  "Мои совместные выезды": "My shared visits",
  "4 квартиры": "4 apartments",
  "Занятость": "Duration",
  "~3,5 часа": "~3.5 hours",
  "Выручка мастера": "Pro earnings",
  "Корпус 1, подъезд 1, кв. 42 • Скидка клиента -20%": "Building 1, ent. 1, apt. 42 • Client discount -20%",
  "Корпус 1, подъезд 1, кв. 68 (этажом выше) • Скидка клиента -20%": "Building 1, ent. 1, apt. 68 (1 floor up) • Client discount -20%",
  "Корпус 1, подъезд 2, кв. 112 • Скидка клиента -20%": "Building 1, ent. 2, apt. 112 • Client discount -20%",
  "Корпус 1, подъезд 2, кв. 145 • Скидка клиента -20%": "Building 1, ent. 2, apt. 145 • Client discount -20%",
  "Заодно — на главную": "Zaodno home",
  "Основная навигация": "Main navigation",
  "Полезные ссылки": "Quick links",
  "Заказать": "Book",
  "Мастерам": "For pros",
  "Тёмная тема": "Dark theme",
  "Светлая тема": "Light theme",
  "Предыдущий отзыв": "Previous review",
  "Следующий отзыв": "Next review",
  "Автопрокрутка отзывов": "Rotate reviews automatically",
  "Наверх": "Back to top",
  "ЖК «Домашний» · Донецкая, 30": "Domashniy · 30 Donetskaya Street",
  "Мастер едет": "A pro visits",
  "к соседям.": "your neighbors.",
  "Вам дешевле.": "You save.",
  "Собираем заказы соседей на один выезд мастера. Вы выбираете своё время и экономите до 20%.": "We group bookings in your building into one visit. Pick your own time and save up to 20%.",
  "Выбрать услуги": "Choose services",
  "Ближайшие выезды": "Upcoming visits",
  "Пример расчёта": "Example price",
  "Мойка окон": "Window cleaning",
  "С тремя соседями": "With three neighbors",
  "Найдите свой корпус и присоединитесь к визиту мастера.": "Find your building and join a scheduled visit.",
  "Корпус 1": "Building 1",
  "Корпус 2": "Building 2",
  "Корпус 3": "Building 3",
  "Корпус 4": "Building 4",
  "Корпус 1 · Донецкая, 30 к. 1": "Building 1 · 30 Donetskaya St",
  "Корпус 2 · Донецкая, 30 к. 2": "Building 2 · 30 Donetskaya St",
  "Корпус 3 · Донецкая, 30 к. 3": "Building 3 · 30 Donetskaya St",
  "Корпус 4 · Донецкая, 30 к. 4": "Building 4 · 30 Donetskaya St",
  "Мелкий ремонт": "Minor repairs",
  "Чистка кондиционеров": "AC cleaning",
  "Химчистка дивана": "Sofa cleaning",
  "Соседи в выезде": "Neighbors joining",
  "Присоединиться": "Join visit",
  "Укажите, что нужно сделать дома. Покажем, запланирован ли выезд мастера в ваш корпус.": "Tell us what needs doing. We'll check for an upcoming visit to your building.",
  "Запишитесь на своё время": "Pick your time",
  "Выберите свободный час. Мастер посетит каждую квартиру по отдельной записи.": "Choose an available slot. The pro will visit each apartment at its scheduled time.",
  "Оплатите свой заказ": "Pay for your order",
  "Чем больше заявок в выезде, тем ниже цена. Вы платите после работы и только за свои услуги.": "The more neighbors book, the lower the price. You pay only for your own service after the job is done.",
  "Что говорят соседи": "What neighbors say",
  "Отзывы о мастерах, которые уже работали в ЖК «Домашний».": "Reviews of pros who have already worked in Domashniy.",
  "Мастер всё равно приедет в выбранное время по базовой цене. Вы увидите её при оформлении заказа.": "Your visit will still take place at the selected time at the standard rate shown at booking.",
  "Когда фиксируется скидка и нужно ли платить заранее?": "When is the discount final and do I pay in advance?",
  "Скидка фиксируется за 12 часов до выезда. Вы оплачиваете свой заказ после выполнения работы.": "The discount is finalized 12 hours before the visit. You pay for your order after the work is done.",
  "Нужно ли договариваться с соседями?": "Do I need to coordinate with neighbors?",
  "Каждый житель оформляет и оплачивает свой заказ. Мастер получает адрес квартиры для визита.": "Each resident books and pays for their own order. The pro receives the apartment address for the visit.",
  "Можно ли отменить или перенести заказ?": "Can I cancel or reschedule?",
  "Да, в течение всего периода до закрытия записи. Запись закрывается за 12 часов до начала выезда.": "Yes, until bookings close 12 hours before the visit.",
  "Выберите один из свободных слотов.": "Choose an available time slot.",
  "Занято": "Booked",
  "Участников в выезде": "Participants",
  "Обычная цена": "Standard price",
  "Скидка за соседей": "Group discount",
  "К оплате": "Total",
  "Оплата после работы. Если присоединятся ещё соседи, цена пересчитается автоматически.": "Pay after the job. The price updates automatically when more neighbors join.",
  "Кабинет жителя": "Resident account",
  "Войдите, чтобы посмотреть свои выезды и итоговую стоимость.": "Sign in to see your upcoming visits and their prices.",
  "Адрес проживания": "Home address",
  "Выезд в корпус 1": "Visit to building 1",
  "Суббота, 19 декабря · ЖК «Домашний»": "Saturday, Dec 19 · Domashniy",
  "В маршруте": "On the route",
  "Маршрут по корпусу": "Visit schedule",
  "Сервис для жителей ЖК «Домашний»": "Home services for Domashniy residents",
  "Учебный прототип": "Classroom demo",
  "Вы откроете выезд. Если присоединятся соседи, скидка вырастет до 20%.": "Start a visit for your building. If neighbors join, the discount can reach 20%.",
  "(полная цена)": "(standard rate)",
  "Уже едет": "Already visiting",
  "Свободный выезд · обычная цена": "Available · standard rate",
  "✓ Выбран": "✓ Selected",
  "Выбрать": "Select",
  "Отметьте хотя бы одну услугу.": "Select at least one service.",
  "Выберите свободный временной слот.": "Choose an available time slot first.",
  "Укажите квартиру.": "Enter an apartment number.",
  "Укажите подъезд.": "Enter an entrance number.",
  "Введите ваше имя.": "Enter your name.",
  "Введите номер телефона.": "Enter your phone number.",
  "Заказ подтверждён. Мастера и стоимость указаны в кабинете.": "Booking confirmed. Find your pros and price in your account.",
  "Регистрация выполнена!": "Registration complete.",
  "Вы вошли в личный кабинет": "You’re signed in.",
  "Пригласить соседей": "Invite neighbors",
  "Ссылка для домового чата скопирована!": "Invitation copied.",
  "Не удалось скопировать ссылку.": "The invitation could not be copied.",
  "Электрика, навеска полок, мелкий бытовой ремонт. Опыт 8 лет.": "Electrical work, shelving and minor repairs. 8 years of experience.",
  "Сборка мебели, замена замков и фурнитуры. Свой инструмент.": "Furniture assembly, locks and hardware replacement. Brings tools.",
  "Универсальный мастер: сантехника, розетки, карнизы.": "General repairs, plumbing, sockets and curtain rails.",
  "Мойка окон и балконов, регулировка и смазка фурнитуры.": "Window and balcony cleaning, hardware adjustment and lubrication.",
  "Эко-средства без разводов, мытьё москитных сеток.": "Streak-free eco cleaning products and screen washing.",
  "Работа на высоких этажах, чистка рам и подоконников.": "Upper-floor service, frame and sill cleaning.",
  "Чистка парогенератором, антибактериальная обработка, заправка.": "Steam cleaning, antibacterial treatment and refills.",
  "Сервисный инженер по сплит-системам, гарантия на работы 6 мес.": "Split-system technician. Six-month service warranty.",
  "Профессиональный экстрактор Kärcher, безопасная химия для детей и животных.": "Professional extraction with products suitable for homes with children and pets.",
  "Выведение сложных пятен и запахов с диванов и матрасов.": "Stubborn stain and odor removal from sofas and mattresses.",
  "Аккредитованный метролог. Поверка за 15 минут + внесение в Аршин.": "Accredited metrologist. Verification and registry entry.",
  "Поверка и замена счётчиков воды без снятия пломб.": "Water meter verification and replacement without removing the seals.",
  "«Приехал точно в 11:30 после соседа с 9-го этажа. Окна чистые, скидка 15% сработала автоматически. Очень удобно!»": "“Arrived at 11:30 on the dot after the neighbor upstairs. The windows are clean and the 15% discount was automatic.”",
  "— Марина, Корпус 1": "— Marina, Building 1",
  "«На Авито никто не хотел ехать ради двух розеток, а тут мастер за один день обошёл 4 квартиры в нашем подъезде. Заплатил 1 440 ₽.»": "“No one on Avito wanted to come for two sockets. Here the pro visited four apartments in our entrance in a day. I paid 1,440 ₽.”",
  "— Денис, Корпус 3": "— Denis, Building 3",
  "«Не пришлось никого уговаривать в домовом чате — просто выбрала слот на 15:00 и оплатила только свой диван со скидкой.»": "“I just booked the 3 pm slot and got my own sofa cleaned at a discount.”",
  "— Ольга, Корпус 2": "— Olga, Building 2",
  "«Почистил сплит-систему за 35 минут, всё аккуратно и без грязи. Вместе с соседями вышло на 760 ₽ дешевле обычного.»": "“The AC was clean in 35 minutes. Everything was tidy and booking with neighbors saved me 760 ₽.”",
  "— Артём, Корпус 2": "— Artyom, Building 2",
  "«Вся процедура заняла 15 минут, документы сразу внесли в реестр Аршин. Скидка 20% порадовала, будем заказывать ещё.»": "“It took 15 minutes and the records were updated right away. We got 20% off and would book again.”",
  "— Светлана, Корпус 4": "— Svetlana, Building 4",
  "Любой день (вы будете первым)": "Any day (you’ll be the first)",
  "Например: Алексей Смирнов": "e.g. Alex Smirnov",
  "Иван Петров": "John Doe"
};

const TEXT_MAP_RU = Object.fromEntries(
  Object.entries(TEXT_MAP_EN).map(([ru, en]) => [en, ru])
);

function translate(text) {
  return currentLang === 'en' ? (TEXT_MAP_EN[text] ?? text) : text;
}

function initLanguage() {
  currentLang = localStorage.getItem('zaodno-lang') === 'en' ? 'en' : 'ru';
  applyLanguage();
}

function toggleLanguage() {
  currentLang = currentLang === 'ru' ? 'en' : 'ru';
  localStorage.setItem('zaodno-lang', currentLang);
  applyLanguage();
  updateHeaderProfile();
  renderHomeVisits();
  renderReviews();
  renderServicesList();
  updateOrderCalculation();
  if (orderStage === 'masters') renderMastersSelection();
  if (currentUser) renderProfileOrders();
}

function applyLanguage() {
  const english = currentLang === 'en';
  const dict = english ? TEXT_MAP_EN : TEXT_MAP_RU;
  document.documentElement.lang = currentLang;
  document.title = english ? 'Zaodno — home services in Domashniy' : 'Заодно — бытовые услуги в ЖК «Домашний»';

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    if (node.parentElement.closest('#user-display-name, #user-display-meta, #user-display-address, .profile-chip.logged-in')) continue;
    const original = node.nodeValue.trim();
    const localized = dict[original.replace(/\s+/g, ' ')];
    if (localized) node.nodeValue = node.nodeValue.replace(original, localized);
  }

  for (const attr of ['aria-label', 'placeholder', 'title']) {
    document.querySelectorAll('[' + attr + ']').forEach(element => {
      const localized = dict[element.getAttribute(attr)];
      if (localized) element.setAttribute(attr, localized);
    });
  }

  const languageButton = document.getElementById('lang-toggle');
  const label = english ? 'Переключить на русский' : 'Switch to English';
  languageButton.setAttribute('aria-label', label);
  languageButton.title = label;
  document.getElementById('lang-label').textContent = currentLang.toUpperCase();
  document.getElementById('theme-toggle').title = translate('Тёмная тема');
}

