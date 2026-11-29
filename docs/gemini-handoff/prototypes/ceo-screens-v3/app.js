/* BusiVerse v3.0 — Инъекция единого ядра BV_CORE поверх макета разделов CEO */
const BV_SERVER_CONFIG = {
  isMock: true, // [MOCK] До подключения Backend-ТЗ (М40 / М41)
  currency: 'RUB',
  fxRates: { RUB: 1, BYN: 0.036, KZT: 5.4, UZS: 140, KGS: 0.96, TJS: 0.12, AMD: 4.3, AZN: 0.019 },
  currencyByLocale: { ru: 'RUB', be: 'BYN', kk: 'KZT', uz: 'UZS', ky: 'KGS', tg: 'TJS', hy: 'AMD', az: 'AZN' },
  proPriceRub: 2990,
  trialDays: 10,
  partnerClientBaseM42Enabled: true,
};

const BV_I18N = {
  ru: { tagline: 'Всё, что нужно вашему бизнесу', fact: 'Факт', calculation: 'Расчёт', estimate: 'Оценка', forecast: 'Прогноз, не гарантия', whereFrom: 'Откуда эта цифра?', proposeOwn: 'Предложить свой вариант', saveAi: 'Сохранить как выбранный вариант?', offline: 'Офлайн-режим: изменения добавлены в очередь синхронизации.' },
  be: { tagline: 'Усё, што патрэбна вашаму бізнесу', fact: 'Факт', calculation: 'Разлік', estimate: 'Ацэнка', forecast: 'Прагноз, не гарантыя', whereFrom: 'Адкуль гэта лічба?', proposeOwn: 'Прапанаваць свой варыянт', saveAi: 'Захаваць як абраны варыянт?', offline: 'Афлайн-рэжым: дзеянні ў чарзе.' },
  kk: { tagline: 'Бизнесіңізге қажеттінің бәрі', fact: 'Факт', calculation: 'Есептеу', estimate: 'Бағалау', forecast: 'Болжам, кепілдік емес', whereFrom: 'Бұл сан қайдан алынды?', proposeOwn: 'Өз нұсқаңызды ұсыну', saveAi: 'Таңдалған нұсқа ретінде сақтау керек пе?', offline: 'Офлайн режим: әрекеттер кезекте.' },
  uz: { tagline: 'Biznesingiz uchun kerak boʻlgan hamma narsa', fact: 'Fakt', calculation: 'Hisob-kitob', estimate: 'Baholash', forecast: 'Prognoz, kafolat emas', whereFrom: 'Bu raqam qayerdan olingan?', proposeOwn: 'Oʻz variantingizni taklif qilish', saveAi: 'Tanlangan variant sifatida saqlansinmi?', offline: 'Oflayn rejim: harakatlar navbatda.' },
  ky: { tagline: 'Бизнесиңизге керектүүнүн баары', fact: 'Факт', calculation: 'Эсептөө', estimate: 'Баалоо', forecast: 'Божомол, кепилдик эмес', whereFrom: 'Бул сан кайдан алынды?', proposeOwn: 'Өз вариантын сунуштоо', saveAi: 'Тандалган вариант катары сакталсынбы?', offline: 'Офлайн режим.' },
  tg: { tagline: 'Ҳама чизе, ки барои тиҷорати шумо лозим аст', fact: 'Факт', calculation: 'Ҳисоб', estimate: 'Арзёбӣ', forecast: 'Пешгӯӣ, кафолат нест', whereFrom: 'Ин рақам аз куҷост?', proposeOwn: 'Варианти худро пешниҳод кунед', saveAi: 'Ҳамчун варианти интихобшуда захира шавад?', offline: 'Реҷаи офлайн.' },
  hy: { tagline: 'Այն ամենը, ինչ անհրաժեշտ է ձեր բիզնեսին', fact: 'Փաստ', calculation: 'Հաշվարկ', estimate: 'Գնահատական', forecast: 'Կանխատեսում', whereFrom: 'Որտեղի՞ց է այս թիվը', proposeOwn: 'Առաջարկել սեփական տարբերակը', saveAi: 'Պահպանե՞լ որպես ընտրված տարբերակ', offline: 'Օֆլայն ռեժիմ.' },
  az: { tagline: 'Biznesiniz üçün lazım olan hər şey', fact: 'Fakt', calculation: 'Hesablama', estimate: 'Qiymətləndirmə', forecast: 'Proqnoz, zəmanət deyil', whereFrom: 'Bu rəqəm haradandır?', proposeOwn: 'Öz variantınızı təklif edin', saveAi: 'Seçilmiş variant kimi saxlanılsın?', offline: 'Oflayn rejim.' },
};

const BV_STATE = {
  screen: 'home',
  theme: 'dark',
  locale: 'ru',
  role: 'entrepreneur',
  profileStatus: 'active', // active | pending_review | rejected
  ageMode: 'adult', // adult | minor_no_consent | minor_consented
  viewState: 'normal', // normal | loading | empty | error | locked | stale
  offline: false,
  customOption: '',
  aiSaved: false,
};

function tr(key) {
  return (BV_I18N[BV_STATE.locale] && BV_I18N[BV_STATE.locale][key]) || BV_I18N.ru[key] || key;
}

function fmtMoney(rubAmount) {
  const cur = BV_SERVER_CONFIG.currencyByLocale[BV_STATE.locale] || 'RUB';
  const rate = BV_SERVER_CONFIG.fxRates[cur] || 1;
  const val = Math.round(rubAmount * rate);
  return `${val.toLocaleString('ru-RU')} ${cur}`;
}

function vtBadge(type) {
  const prefix = type === 'estimate' ? '≈ ' : '';
  return `<span class="bv-vt ${type}">${prefix}${tr(type)}</span>`;
}

function srcChip(name, dateStr, details) {
  const safe = encodeURIComponent(JSON.stringify({ name, dateStr, details }));
  return `<button class="bv-src-chip" onclick="openSourceModal('${safe}')">Источник: ${name} (${dateStr}) · <b>${tr('whereFrom')}</b></button>`;
}

function openSourceModal(encoded) {
  const data = JSON.parse(decodeURIComponent(encoded));
  document.getElementById('bv-modal-title').textContent = tr('whereFrom');
  document.getElementById('bv-modal-body').innerHTML = `
    <p><b>Источник:</b> ${data.name}</p>
    <p style="margin-top:6px"><b>Дата проверки:</b> ${data.dateStr}</p>
    <p style="margin-top:6px;color:var(--muted)">${data.details}</p>
    <p style="margin-top:10px;font-size:12px;color:var(--amber)">[MOCK] В боевой версии данные приходят из реестра источников М00.5 / М41.</p>
  `;
  document.getElementById('bv-modal').classList.add('open');
}

function closeSourceModal() {
  document.getElementById('bv-modal').classList.remove('open');
}

const SCREENS = [
  {
    id: 'home',
    group: 'Рабочее пространство',
    title: 'Главная проекта',
    mod: 'М02',
    aiMode: 'ANSWER_WITH_SOURCE',
    aiText: 'Для кофейни у метро «Бауманская» окупаемость оценивается в 9–11 месяцев при среднем чеке 420 ₽.',
    render() {
      return `
        <h2>Обзор проекта · BusiVerse Coffee <span class="bv-mod-pill">М02</span></h2>
        <p style="color:var(--muted);margin-top:4px">${tr('tagline')}</p>
        <div class="bv-grid-4">
          <div class="bv-card">
            <div class="bv-kpi-label">Бюджет запуска ${vtBadge('fact')}</div>
            <div class="bv-kpi-val">${fmtMoney(2400000)}</div>
            ${srcChip('Смета проекта (М11)', '15.11.2026', 'Подтверждённые статьи расходов пользователя в проекте.')}
          </div>
          <div class="bv-card">
            <div class="bv-kpi-label">Точка безубыточности ${vtBadge('calculation')}</div>
            <div class="bv-kpi-val">68 чеков/день</div>
            ${srcChip('Финмодель (М12)', '15.11.2026', 'Формула: Постоянные расходы / Маржинальный доход с чека.')}
          </div>
          <div class="bv-card">
            <div class="bv-kpi-label">Трафик локации ${vtBadge('estimate')}</div>
            <div class="bv-kpi-val">≈ 14 200 чел/день</div>
            ${srcChip('Геоаналитика (М06)', '10.11.2026', 'Оценка пешеходного потока в радиусе 300 м.')}
          </div>
          <div class="bv-card">
            <div class="bv-kpi-label">Выручка 6-й мес. ${vtBadge('forecast')}</div>
            <div class="bv-kpi-val">${fmtMoney(1350000)}</div>
            ${srcChip('Сценарий ИИ (М12)', '15.11.2026', 'Прогноз при конверсии 1,8% от трафика. Не является гарантией.')}
          </div>
        </div>
        <div class="bv-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
            <div>
              <h3>Рекомендация системы: формат точки <span class="bv-mod-pill">М00.8 / М06</span></h3>
              <p style="color:var(--muted);margin-top:4px">Кофейня формата «с собой + 8 посадочных мест» рядом с бизнес-центром.</p>
            </div>
            <button class="bv-btn" onclick="proposeCustomOption()">${tr('proposeOwn')}</button>
          </div>
          ${BV_STATE.customOption ? `<p style="margin-top:10px;color:var(--green)"><b>Ваш вариант зафиксирован:</b> ${BV_STATE.customOption}</p>` : ''}
        </div>
      `;
    },
  },
  {
    id: 'onboarding',
    group: 'Запуск',
    title: 'Анкета и выбор пути',
    mod: 'М04',
    aiMode: 'CLARIFY',
    aiText: 'Уточните: планируете запуск в одиночку или с сооснователями? Для пути «Стартап» проверим сумму долей <= 100%.',
    render() {
      return `
        <h2>Анкета и выбор пути запуска <span class="bv-mod-pill">М04</span></h2>
        <div class="bv-card" style="margin-top:14px">
          <p><b>Путь:</b> Стартап / SaaS · <b>Автосохранение черновика:</b> активно</p>
          <p style="margin-top:8px;color:var(--muted)">Секции команды и доли сооснователей: Основатель 1 (60%) + Основатель 2 (40%) = 100% (валидно).</p>
          <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap">
            <button class="bv-btn pri" onclick="proposeCustomOption()">${tr('proposeOwn')}</button>
            <button class="bv-btn" onclick="BV_STATE.viewState='locked';render()">Проверить Paywall (М40)</button>
          </div>
        </div>
      `;
    },
  },
  {
    id: 'roadmap',
    group: 'Запуск',
    title: 'Дорожная карта и задачи',
    mod: 'М05',
    aiMode: 'CALCULATION',
    aiText: 'Выполнено 4 из 12 шагов этапа «Исследование и регистрация» (33%). Следующий критический шаг — выбор ОКВЭД и системы налогообложения.',
    render() {
      return `
        <h2>Дорожная карта проекта <span class="bv-mod-pill">М05</span></h2>
        <div class="bv-card" style="margin-top:14px">
          <p><b>Этап 1:</b> Проверка идеи и рынка (М06–М08) — <span style="color:var(--green)">Завершено</span></p>
          <p style="margin-top:8px"><b>Этап 2:</b> Финмодель, ОКВЭД и налоги (М11–М14) — <span style="color:var(--amber)">В работе</span></p>
          <p style="margin-top:8px"><b>Этап 3:</b> Маркетинг и запуск продаж (М17–М22) — <span style="color:var(--muted)">Ожидает</span></p>
        </div>
      `;
    },
  },
  {
    id: 'exchange',
    group: 'Финансы и команда',
    title: 'Биржа, кредиты и инвесторы',
    mod: 'М26–М34',
    aiMode: 'HANDOFF',
    aiText: 'Перед публикацией заявки на биржу или отправкой питча инвестору проверьте права профиля и возрастные ограничения М01.7.',
    render() {
      const minorMsg = getMinorGuardText();
      if (minorMsg) {
        return `
          <div class="bv-state-box">
            <h2>Раздел ограничен (Режим 14–17 лет · М01.7)</h2>
            <p>${minorMsg}</p>
            <button class="bv-btn" onclick="BV_STATE.ageMode='adult';document.getElementById('sel-age').value='adult';render()">Переключить на 18+ для проверки</button>
          </div>
        `;
      }
      return `
        <h2>Биржа исполнителей, финансирование и инвесторы <span class="bv-mod-pill">М26–М34</span></h2>
        <div class="bv-card" style="margin-top:14px">
          <p>Доступ к размещению заказов на бирже, кредитным предложениям банков и переписке с инвесторами открыт для подтверждённого профиля 18+.</p>
        </div>
      `;
    },
  },
  {
    id: 'roles-admin',
    group: 'Система и М41',
    title: 'Кабинеты ролей и конфиг сервера',
    mod: 'М39 / М41',
    aiMode: 'ANSWER_WITH_SOURCE',
    aiText: 'Все тарифы, лимиты и фича-флаги загружаются из ServerConfigDTO [MOCK] и редактируются в админ-панели М41.',
    render() {
      return `
        <h2>Кабинеты ролей (М39) и серверный конфиг (М41 / М42)</h2>
        <div class="bv-card" style="margin-top:14px">
          <p><b>Активная роль:</b> ${BV_STATE.role} · <b>Статус профиля:</b> ${BV_STATE.profileStatus}</p>
          <p style="margin-top:8px"><b>Тариф Pro [MOCK]:</b> ${fmtMoney(BV_SERVER_CONFIG.proPriceRub)}/мес (пробный период ${BV_SERVER_CONFIG.trialDays} дней)</p>
          <p style="margin-top:8px"><b>Модуль клиентской базы партнёра (М42):</b> ${BV_SERVER_CONFIG.partnerClientBaseM42Enabled ? 'Включён флагом сервера' : 'Отключён'}</p>
        </div>
      `;
    },
  },
];

function getMinorGuardText() {
  if (BV_STATE.ageMode === 'minor_no_consent') {
    return 'Для пользователей 14–17 лет без согласия родителя заблокированы оплаты, биржа, кредиты, автономные ИИ-сотрудники и переписка с инвесторами.';
  }
  if (BV_STATE.ageMode === 'minor_consented') {
    return 'Даже после согласия родителя операции с кредитами, биржей, оплатами и перепиской с инвесторами остаются заблокированными по ТЗ М01.7.';
  }
  return null;
}

function proposeCustomOption() {
  const val = window.prompt('Введите свой вариант для фиксации в проекте:');
  if (val && val.trim()) {
    BV_STATE.customOption = val.trim();
    render();
  }
}

function renderScreenBody(scr) {
  // 1. Проверка статуса профиля (М01.3)
  if (BV_STATE.profileStatus !== 'active') {
    const isPending = BV_STATE.profileStatus === 'pending_review';
    return `
      <div class="bv-state-box">
        <h2>${isPending ? 'Профиль на проверке (М01.3)' : 'Профиль отклонён модератором'}</h2>
        <p>${isPending ? 'Вход в рабочий кабинет заблокирован до завершения проверки документов и данных профиля.' : 'Причина отказа: не подтверждены реквизиты организации. Обновите анкету.'}</p>
        <button class="bv-btn pri" onclick="BV_STATE.profileStatus='active';document.getElementById('sel-status').value='active';render()">Активировать профиль (демо)</button>
      </div>
    `;
  }

  // 2. Проверка возрастных ограничений на роли 14-17 лет (М01.7)
  const minorForbiddenRoles = ['investor', 'franchisor', 'advertiser', 'expert', 'admin'];
  if (BV_STATE.ageMode !== 'adult' && minorForbiddenRoles.includes(BV_STATE.role)) {
    return `
      <div class="bv-state-box">
        <h2>Роль недоступна в режиме 14–17 лет (М01.7)</h2>
        <p>Роли Инвестор, Франчайзер, Рекламодатель, Эксперт и Администратор недоступны несовершеннолетним пользователям.</p>
        <button class="bv-btn pri" onclick="BV_STATE.role='entrepreneur';document.getElementById('sel-role').value='entrepreneur';render()">Переключить на роль «Предприниматель»</button>
      </div>
    `;
  }

  // 3. Единые состояния экрана (М00.4)
  if (BV_STATE.viewState === 'loading') {
    return `<div class="bv-card"><div class="bv-skel" style="width:45%"></div><div class="bv-skel" style="width:85%"></div><div class="bv-skel" style="width:70%"></div></div>`;
  }
  if (BV_STATE.viewState === 'empty') {
    return `<div class="bv-state-box"><h2>Пока пусто</h2><p>В этом разделе ещё нет записей. Заполните вводные данные или запустите шаг с ИИ.</p><button class="bv-btn pri" onclick="BV_STATE.viewState='normal';document.getElementById('sel-state').value='normal';render()">Заполнить данные</button></div>`;
  }
  if (BV_STATE.viewState === 'error') {
    return `<div class="bv-state-box"><h2>Ошибка загрузки данных</h2><p>Сервер временно не ответил. Попробуйте повторить запрос или обратитесь в поддержку.</p><div style="display:flex;gap:8px;justify-content:center"><button class="bv-btn pri" onclick="BV_STATE.viewState='normal';document.getElementById('sel-state').value='normal';render()">Повторить</button><button class="bv-btn">Поддержка</button></div></div>`;
  }
  if (BV_STATE.viewState === 'locked') {
    return `
      <div class="bv-state-box">
        <h2>Платная функция · Тариф Pro (М40)</h2>
        <p>Откройте расширенную аналитику, 17 ИИ-сотрудников и экспорт финмодели. Пробный период — ${BV_SERVER_CONFIG.trialDays} дней.</p>
        <p style="font-weight:700;color:var(--text);margin-bottom:14px">Стоимость [MOCK]: ${fmtMoney(BV_SERVER_CONFIG.proPriceRub)} / мес</p>
        <div style="display:flex;gap:8px;justify-content:center">
          <button class="bv-btn pri" onclick="BV_STATE.viewState='normal';document.getElementById('sel-state').value='normal';render()">Подключить</button>
          <button class="bv-btn">Подробнее</button>
        </div>
      </div>
    `;
  }

  const staleBanner = BV_STATE.viewState === 'stale'
    ? `<div class="bv-offline-banner"><span>Устаревшие данные: показаны сведения на 01.11.2026 (staleAsOf · М00.4)</span><button class="bv-btn" onclick="BV_STATE.viewState='normal';document.getElementById('sel-state').value='normal';render()">Обновить</button></div>`
    : '';

  return staleBanner + scr.render();
}

function render() {
  document.documentElement.setAttribute('data-theme', BV_STATE.theme);
  document.documentElement.setAttribute('lang', BV_STATE.locale);

  const scr = SCREENS.find((s) => s.id === BV_STATE.screen) || SCREENS[0];

  // Sidebar
  const sideEl = document.getElementById('bv-side');
  sideEl.innerHTML = SCREENS.map(
    (s) => `<button class="bv-nav-item ${s.id === scr.id ? 'on' : ''}" onclick="BV_STATE.screen='${s.id}';render()"><span>${s.title}</span><span class="bv-mod-pill">${s.mod}</span></button>`,
  ).join('');

  // Bottom nav (5 items for mobile >= 360px)
  const botEl = document.getElementById('bv-bottom');
  botEl.innerHTML = SCREENS.map(
    (s) => `<button class="${s.id === scr.id ? 'on' : ''}" onclick="BV_STATE.screen='${s.id}';render()"><span>${s.mod}</span></button>`,
  ).join('');

  // Main
  const mainEl = document.getElementById('bv-main');
  const offlineHtml = BV_STATE.offline ? `<div class="bv-offline-banner"><span>${tr('offline')}</span></div>` : '';
  mainEl.innerHTML = offlineHtml + renderScreenBody(scr);

  // AI Panel
  const aiEl = document.getElementById('bv-ai');
  aiEl.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center">
      <strong>ИИ-помощник (М03)</strong>
      <span class="bv-mod-pill">${scr.mod}</span>
    </div>
    <div class="bv-ai-msg">
      <div class="bv-ai-mode">РЕЖИМ: ${scr.aiMode}</div>
      <div>${scr.aiText}</div>
      <div style="margin-top:10px">
        <button class="bv-btn ${BV_STATE.aiSaved ? 'active' : ''}" onclick="BV_STATE.aiSaved=!BV_STATE.aiSaved;render()">
          ${BV_STATE.aiSaved ? 'Сохранено в проект' : tr('saveAi')}
        </button>
      </div>
    </div>
    <div style="font-size:12px;color:var(--muted)">
      Контекст: роль <b>${BV_STATE.role}</b>, язык <b>${BV_STATE.locale.toUpperCase()}</b>, конфиг <b>[MOCK]</b>.
    </div>
  `;
}

window.addEventListener('DOMContentLoaded', render);
