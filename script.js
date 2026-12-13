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
  
  // Состояние приложения
  let selectedBuildingKey = 'korpus-1';
  let selectedServices = new Set();
  let selectedSlot = null;
  let currentUser = null;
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
    renderHomeVisits();
    renderServicesList();
    updateOrderCalculation();
  
    // Закрытие кастомного дропдауна при клике вне его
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
  
  // Переключение вкладок и навигация
  function switchTab(tabName) {
    document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
  
    document.getElementById(`tab-${tabName}`).classList.add('active');
    document.querySelector(`.nav-btn[data-tab="${tabName}"]`).classList.add('active');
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
  
  // Рендер карточек ближайших выездов на главной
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
          <div class="visit-meta">📅 ${data.date}</div>
        </div>
  
        <div class="visit-footer">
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
    switchTab('order');
  }
  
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
  
    let basePrice = 0;
    selectedServices.forEach(id => {
      const s = SERVICES.find(item => item.id === id);
      if (s) basePrice += s.price;
    });
  
    const discountRub = Math.round(basePrice * (discountPct / 100));
    const finalPrice = basePrice - discountRub;
  
    document.getElementById('summary-neighbors').textContent = `${totalParticipants} (вы + ${building.existingNeighbors} сос.)`;
    document.getElementById('discount-progress').style.width = `${Math.min(totalParticipants * 25, 100)}%`;
    document.getElementById('summary-count').textContent = selectedServices.size;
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
      address: 'ЖК «Домашний», Корпус 1, под. 2, кв. 84'
    };
    renderProfile();
    showToast('Вы вошли в личный кабинет');
  }
  
  function logoutUser() {
    currentUser = null;
    renderProfile();
  }
  
  function renderProfile() {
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