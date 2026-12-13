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
  
  // 5 отзывов и мастеров для карусели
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
  let currentUser = null;
  let reviewStartIndex = 0;
  let userOrders = [
    {
      id: 101,
      building: 'Корпус 1',
      date: 'Суббота, 19 декабря',
      slot: '13:00',
      services: ['Мойка окон (стандартная квартира)'],
      neighbors: 3,
      discountPct: 15,
      finalPrice: 2720
    }
  ];
  
  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    updateHeaderProfile();
    initLanguage();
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
  
    document.addEventListener('click', (e) => {
      const dropdown = document.getElementById('building-dropdown');
      if (dropdown && !dropdown.contains(e.target)) {
        closeBuildingDropdown();
      }
    });
  });
  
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
  
  // Карточки ближайших выездов на главной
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
  
    renderServicesList();
    updateOrderCalculation();
    skipBuildingAutofill = true;
    switchTab('order');
  }
  
  // Карусель отзывов и SVG-аватарки
function getInitials(fullName) {
    return fullName
      .split(' ')
      .map(part => part[0])
      .join('')
      .toUpperCase();
  }
  
  let carouselTimer = null;
let carouselPos = 2; // старт на первых реальных карточках (2 клона слева)
let isCarouselMoving = false;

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

  // 2 клона в начале + 5 реальных + 3 клона в конце для бесшовного цикла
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
    isCarouselMoving = false;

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
    // принудительный reflow, чтобы отмена анимации применилась мгновенно
    track.offsetHeight;
    track.classList.remove('no-transition');
  }
}

function moveReviews(step) {
  if (isCarouselMoving) return;
  isCarouselMoving = true;
  carouselPos += step;
  updateCarouselPosition(true);
  startCarouselAutoplay();
}

function startCarouselAutoplay() {
  stopCarouselAutoplay();
  carouselTimer = setInterval(() => {
    if (!isCarouselMoving) {
      isCarouselMoving = true;
      carouselPos += 1;
      updateCarouselPosition(true);
    }
  }, 3000);
}

function stopCarouselAutoplay() {
  if (carouselTimer) {
    clearInterval(carouselTimer);
    carouselTimer = null;
  }
}

window.addEventListener('resize', () => updateCarouselPosition(false));

  // Список услуг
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
    const discountPct = getDiscountPercent(totalParticipants);
  
    const banner = document.getElementById('neighbor-status-banner');
    if (building.existingNeighbors > 0) {
      banner.innerHTML = `🔥 В <strong>${building.title}</strong> уже запланирован выезд (${building.date}). Вы станете <strong>${totalParticipants}-м участником</strong> и сразу получите скидку <strong>-${discountPct}%</strong>!`;
    } else {
      banner.innerHTML = `✨ В <strong>${building.title}</strong> пока нет заявок. Вы откроете выезд — как только подключатся соседи, ваша цена автоматически снизится до -20%.`;
    }
  
    renderSlots(building.busySlots);
  
    const selectedListEl = document.getElementById('summary-selected-list');
    let basePrice = 0;
  
    if (selectedServices.size === 0) {
      selectedListEl.innerHTML = `<div class="summary-empty">Услуги пока не выбраны</div>`;
    } else {
      selectedListEl.innerHTML = '';
      selectedServices.forEach(id => {
        const s = SERVICES.find(item => item.id === id);
        if (!s) return;
        basePrice += s.price;
        const row = document.createElement('div');
        row.className = 'summary-selected-item';
        row.innerHTML = `
          <span class="summary-selected-name">${s.name}</span>
          <span class="summary-selected-price">${s.price.toLocaleString('ru-RU')} ₽</span>
        `;
        selectedListEl.appendChild(row);
      });
    }
  
    const discountRub = Math.round(basePrice * (discountPct / 100));
    const finalPrice = basePrice - discountRub;
  
    document.getElementById('summary-neighbors').textContent = `${totalParticipants} (вы + ${building.existingNeighbors} сос.)`;
    document.getElementById('discount-progress').style.width = `${Math.min(totalParticipants * 25, 100)}%`;
    document.getElementById('summary-base-price').textContent = `${basePrice.toLocaleString('ru-RU')} ₽`;
    document.getElementById('summary-discount-pct').textContent = discountPct;
    document.getElementById('summary-discount-rub').textContent = `-${discountRub.toLocaleString('ru-RU')} ₽`;
    document.getElementById('summary-final-price').textContent = `${finalPrice.toLocaleString('ru-RU')} ₽`;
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
  
  // Отправка заказа
  function submitOrder() {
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
    if (!apt) {
      setFieldError('apt-input', 'Укажите квартиру.');
      hasError = true;
    }
    if (!entrance) {
      setFieldError('entrance-input', 'Укажите подъезд.');
      hasError = true;
    }
    if (!name) {
      setFieldError('client-name', 'Введите ваше имя.');
      hasError = true;
    }
    if (!phone) {
      setFieldError('client-phone', 'Введите номер телефона.');
      hasError = true;
    }
  
    if (hasError) return;
  
    const btn = document.getElementById('submit-order-btn');
    btn.disabled = true;
    btn.textContent = 'Оформляем запись...';
  
    setTimeout(() => {
      const building = BUILDING_DATA[selectedBuildingKey];
      const totalParticipants = building.existingNeighbors + 1;
      const discountPct = getDiscountPercent(totalParticipants);
  
      let basePrice = 0;
      const serviceNames = [];
      selectedServices.forEach(id => {
        const s = SERVICES.find(item => item.id === id);
        basePrice += s.price;
        serviceNames.push(s.name);
      });
  
      const finalPrice = Math.round(basePrice * (1 - discountPct / 100));
  
      userOrders.unshift({
        id: Date.now(),
        building: building.title,
        date: building.date,
        slot: selectedSlot,
        services: serviceNames,
        neighbors: totalParticipants,
        discountPct,
        finalPrice
      });
  
      building.existingNeighbors += 1;
      building.busySlots.push(selectedSlot);
  
      if (!currentUser) {
        currentUser = {
          name,
          phone,
          email: 'client@zaodno.ru',
          address: `ЖК «Домашний», ${building.title}, под. ${entrance}, кв. ${apt}`
        };
      }
  
      selectedServices.clear();
      selectedSlot = null;
      btn.disabled = false;
      btn.textContent = 'Подтвердить запись';
  
      renderHomeVisits();
      renderServicesList();
      updateOrderCalculation();
      renderProfile();
  
      showToast('Заказ подтверждён! Он появился в вашем профиле.');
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
  
  // Плавное раскрытие FAQ
  function toggleFaq(button) {
    const item = button.closest('.faq-item');
    item.classList.toggle('open');
  }
  
  // Показ плавающей кнопки «Наверх» при прокрутке
  window.addEventListener('scroll', () => {
    const btn = document.getElementById('scroll-top-btn');
    if (!btn) return;
    if (window.scrollY > 300) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });

  // Переключение светлой и тёмной темы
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
  
  // Обновление кнопки профиля справа в шапке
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
      label.textContent = 'Личный кабинет';
      avatar.textContent = '↗';
    }
  }
  
// Автоподстановка имени, телефона и адреса в форму заказа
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
  
    // Определяем корпус, подъезд и квартиру (из полей или из строки адреса)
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
let currentLang = 'ru';

const TEXT_MAP_EN = {
  'ЖК «Домашний»': 'Domashniy RC',
  'Главная': 'Home',
  'Заказать услуги': 'Book Services',
  'Кабинет мастера': 'Master Dashboard',
  'Личный кабинет': 'Sign In',
  'ЖК «Домашний» • 150+ жителей уже экономят': 'Domashniy RC • 150+ neighbors already saving',
  'Бытовые услуги со скидкой до 20%, когда мастер едет к соседям': 'Home services up to 20% off when a pro visits your neighbors',
  'Выбрать услуги и рассчитать цену': 'Choose services & calculate',
  'Смотреть выезды в ЖК': 'View upcoming visits',
  'Пример выгоды в вашем корпусе': 'Savings example in your building',
  'Мойка окон + регулировка': 'Window cleaning + adjustment',
  'Обычный вызов': 'Standard call',
  'С 3 соседями (-20%)': 'With 3 neighbors (-20%)',
  'Как работает «Заодно»': 'How Zaodno works',
  'Шаг 01': 'Step 01',
  'Шаг 02': 'Step 02',
  'Шаг 03': 'Step 03',
  'Выберите услугу и корпус': 'Choose service & building',
  'Присоединитесь к выезду': 'Join a scheduled visit',
  'Получите скидку до 20%': 'Get up to 20% off',
  'Ближайшие выезды в ЖК «Домашний»': 'Upcoming visits in Domashniy RC',
  'Проверенные мастера и отзывы соседей': 'Verified pros & neighbor reviews',
  'Частые вопросы': 'FAQ',
  'Что произойдёт, если соседи не наберутся?': 'What if no neighbors join?',
  'Когда фиксируется итоговая скидка и нужно ли платить заранее?': 'When is the final discount locked in, and is prepayment required?',
  'Нужно ли передавать деньги соседям или общаться с ними?': 'Do I need to collect money or coordinate with neighbors?',
  'Можно ли бесплатно отменить или перенести заказ?': 'Can I cancel or reschedule for free?',
  'Оформление совместного выезда': 'Book a shared visit',
  '1. Куда приехать мастеру?': '1. Where should the pro come?',
  'Корпус ЖК «Домашний»': 'Building (Domashniy RC)',
  'Квартира': 'Apartment',
  'Подъезд': 'Entrance',
  '2. Выберите услуги': '2. Select services',
  '3. Удобное время визита': '3. Preferred time slot',
  '4. Ваши данные': '4. Your details',
  'Имя и фамилия': 'Full name',
  'Телефон для связи': 'Phone number',
  'Расчёт стоимости': 'Price summary',
  'Участников в выезде:': 'Participants:',
  'Обычная цена:': 'Base price:',
  'Итого к оплате:': 'Total to pay:',
  'Подтвердить запись': 'Confirm booking',
  'Личный кабинет жителя': 'Resident Account',
  'Зарегистрироваться': 'Sign up',
  'Войти как житель': 'Quick resident sign-in',
  'Выйти': 'Log out',
  'Мои совместные выезды': 'My shared visits',
  'Кабинет исполнителя': 'Pro Dashboard',
  'Пакетный выезд: ЖК «Домашний», Корпус 1': 'Batch visit: Domashniy RC, Building 1',
  'Заказов в пакете': 'Orders in batch',
  'Занятость': 'Duration',
  'Выручка мастера': 'Pro earnings',
  'Маршрутный лист по корпусу': 'Building route sheet',
  'Исполнителям': 'For Pros',
  'Присоединиться к выезду': 'Join this visit',
  'Набор соседей': 'Neighbors joined',
  'Услуги пока не выбраны': 'No services selected yet',
  '✓ Проверен': '✓ Verified',
  'Муж на час (мелкий ремонт)': 'Handyman (minor repairs)',
  'Мойка окон (стандартная квартира)': 'Window cleaning (standard apt)',
  'Чистка и обслуживание кондиционера': 'AC cleaning & maintenance',
  'Химчистка дивана (3 места)': 'Sofa dry cleaning (3-seater)',
  'Поверка счётчиков воды (2 шт.)': 'Water meter verification (2 pcs)'
};

const TEXT_MAP_RU = Object.fromEntries(
  Object.entries(TEXT_MAP_EN).map(([ru, en]) => [en, ru])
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

  // Переводим текстовые узлы на странице по словарю
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    const trimmed = node.nodeValue.trim();
    if (trimmed && dict[trimmed]) {
      node.nodeValue = node.nodeValue.replace(trimmed, dict[trimmed]);
    }
  }
}