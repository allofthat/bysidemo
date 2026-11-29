/* Экраны: вход, главный, проекты, анкета, дорожная карта, задачи, цели, календарь, сообщения, контакты */
const MONTHS = ['Янв','Фев','Мар','Апр','Май','Июн','Июл','Авг','Сен','Окт','Ноя','Дек'];

screen('register', { group:'Вход и профили', title:'Регистрация', mod:'М01', full:true, render:()=>`
<div class="full">
  <div class="l">
    <div class="logo" style="padding:0"><div class="logo-mark">B</div><div><div class="logo-name">Busi<span>Verse</span></div><div class="logo-sub">Everything Your Business Needs</div></div></div>
    <div style="margin:auto 0;max-width:420px">
      ${modTag('М01')}
      <h1 class="num" style="font-size:34px;line-height:1.1">Создайте аккаунт</h1>
      <p class="muted mt-s">Один аккаунт — несколько профилей: предприниматель, инвестор, исполнитель и другие.</p>
      <div class="grid mt2" style="gap:12px">
        ${field('Номер телефона','+7 (999) 123-45-67')}
        <div class="field"><label>Код из SMS</label><div class="row">${[4,8,1,'',''].map(d=>`<div class="inp" style="width:52px;justify-content:center;font-weight:700;font-size:18px;${d===''?'':'border-color:var(--red)'}">${d}</div>`).join('')}<span class="small muted" style="margin-left:6px">Повторно через 0:42</span></div></div>
        <div class="field"><label>Кто вы? Первый профиль</label><div class="row wrap">${['Предприниматель','Инвестор','Франчайзер','Исполнитель','Эксперт','Соискатель','Партнёр','Рекламодатель'].map((r,i)=>`<span class="chip ${i===0?'on':''}">${r}</span>`).join('')}</div></div>
        <div class="row small muted">${chk(true)}Принимаю условия и политику обработки персональных данных</div>
        <button class="btn pri" style="height:44px;justify-content:center" data-go="create">Продолжить ${I('arrow-right')}</button>
        <div class="row small muted" style="justify-content:center;gap:14px"><span>или войти через</span>${btn('Telegram','sm','send')}${btn('MAX','sm','message-circle')}${btn('Почта','sm','mail')}</div>
      </div>
    </div>
  </div>
  <div class="r">
    <div class="badge red" style="align-self:flex-start">${I('sparkles')}ИИ-помощник для бизнеса</div>
    <h2 class="num mt" style="font-size:40px;line-height:1.08;max-width:460px">От идеи до открытия и роста — в одном кабинете</h2>
    <div class="grid mt2" style="gap:10px;max-width:440px">
      ${[['map-pin','Подберём локацию и проверим спрос','Данные 2ГИС, Росстат, Яндекс Wordstat'],['wallet','Посчитаем бюджет и окупаемость','Расчёт по вашим цифрам'],['file-text','Подготовим документы и выберем налог','Только официальные источники'],['bot','ИИ-сотрудники возьмут рутину','Переговоры, бухгалтерия, маркетинг']].map(([i,t,s])=>li(i,t,s)).join('')}
    </div>
  </div>
</div>`});

screen('home', { group:'Рабочее пространство', title:'Обзор (главный экран)', mod:'М02', ai:{ module:'Обзор',
  msgs:[['ai','Добрый день, Alex. До открытия кофейни 47 дней. Сегодня важно утвердить ценовую стратегию — от неё зависит прогноз выручки.'],['me','Сколько я уже потратил и хватит ли бюджета?'],['ai','Потрачено 612 000 ₽ из 1 500 000 ₽. По плану осталось 811 000 ₽ расходов — запас 77 000 ₽ (5%). Рекомендую держать резерв не меньше 10%.',['Показать бюджет','Создать задачу']]],
  sugg:['Что сделать сегодня?','Анализ цен конкурентов','Расчёт окупаемости','Найти бариста'] }, render:()=>`
${ph('Добрый день, Alex', 'BusiVerse Coffee — этап «Стратегия и бюджет». До плановой даты открытия 47 дней.', btn('Настроить главный экран','ghost','sliders-horizontal')+btn('Создать новый проект','pri','plus'))}
<div class="card">
  <div class="row"><h3>Дорожная карта</h3><span class="sp"></span><span class="small muted">4 из 9 этапов до открытия · затем 4 этапа роста</span>${btn('Открыть карту','sm','map')}</div>
  <div class="stages mt">${[['Идея',1],['Рынок и локация',1],['Спрос',1],['Стратегия и бюджет',0,1],['Регистрация',0],['Помещение',0],['Команда',0],['Дизайн и сайт',0],['Открытие',0]].map(([t,d,c],i)=>`<div class="stage ${d?'done':''} ${c?'cur':''}"><span class="n">${d?I('check'):i+1}</span>${t}</div>`).join('')}<div class="stage" style="border-style:dashed;opacity:.7"><span class="n">${I('rocket')}</span>Рост →</div></div>
  <div class="row mt"><div style="flex:1">${prog(48)}</div><b class="small">48%</b></div>
</div>
<div class="grid g4 mt">
  ${kpi('Бюджет','1 500 000 ₽','Стартовый, из анкеты','muted','fact')}
  ${kpi('Потрачено','612 000 ₽','41% бюджета','muted','fact')}
  ${kpi('Осталось','888 000 ₽','По плану нужно 811 000 ₽','green','calc')}
  ${kpi('До открытия','47 дней','План: 15 января 2027','muted','fc')}
</div>
<div class="grid g-3-2 mt">
  <div class="card">
    <h3>${I('sun')}Сегодня<span class="more">Все задачи</span></h3>
    <div class="mt-s">${[[0,'Утвердить ценовую стратегию','Стратегия · до 18:00','red','Сегодня'],[0,'Позвонить арендодателю по Б. Грузинской, 12','Контакты · ИИ подготовил скрипт','',''],[1,'Сравнить 3 предложения кофемашин','Поставщики','',''],[0,'Подать уведомление о начале деятельности','Документы · просрочено 1 день','red','Просрочено']].map(([d,t,s,c,b])=>`<div class="list-item">${chk(d)}<div style="flex:1"><div class="t" style="${d?'text-decoration:line-through;color:var(--muted)':''}">${t}</div><div class="s">${s}</div></div>${b?badge(b,c):''}</div>`).join('')}</div>
  </div>
  <div class="card">
    <h3>${I('target')}Цели<span class="more">Все цели</span></h3>
    ${[['Открыть кофейню до 15 января',48,'4 из 9 этапов'],['Выручка 650 000 ₽/мес к апрелю',0,'Начнётся после открытия'],['Набрать команду из 4 человек',25,'1 из 4 нанят']].map(([t,p,s])=>`<div style="padding:10px 0;border-bottom:1px solid var(--border)"><div class="row small"><b>${t}</b><span class="sp"></span><span class="muted">${p}%</span></div><div class="mt-s">${prog(p)}</div><div class="xs faint mt-s">${s}</div></div>`).join('')}
  </div>
</div>
<div class="grid g-3-2 mt">
  <div class="card">
    <h3>${I('triangle-alert')}Внимание<span class="badge red" style="margin-left:6px">5</span></h3>
    <div class="mt-s">
      ${li('calendar-clock','Через 3 дня срок: уведомление в Роспотребнадзор','Календарь · источник: pravo.gov.ru', badge('Срок','red'))}
      ${li('map-pin','Новый конкурент в 300 м: «Кофе Хаус», открылся 21.11','Мониторинг · 2ГИС, проверено 27.11', badge('Конкурент','amber'),'amber')}
      ${li('scale','С 1 января меняются лимиты УСН — касается вашего режима','Изменения законов · pravo.gov.ru', badge('Закон','blue'),'blue')}
      ${li('store','4 новых отклика на заказ «Логотип и вывеска»','Биржа', badge('Биржа'),'gray')}
      ${li('eye','Инвестор посмотрел вашу карточку','Финансирование · 2 часа назад', badge('Инвестор'),'gray')}
    </div>
  </div>
  <div>
    <div class="card" style="border-color:var(--red-line);background:linear-gradient(160deg,rgba(255,45,58,.10),var(--panel) 60%)">
      <div class="row"><div class="ico-box">${I('sparkles')}</div><div><div class="xs red bold" style="letter-spacing:.06em">СОВЕТ ДНЯ ОТ ИИ</div><b>Разработайте ценовую стратегию</b></div></div>
      <p class="small muted mt-s">Средний чек у 8 конкурентов в радиусе 500 м — 340 ₽. Цена капучино 250–290 ₽ даёт прогноз выручки на 18% выше текущего плана.</p>
      ${src('2ГИС, проверено 27.11.2026')}
      <div class="mt" style="height:90px">${bars([38,45,42,55,60,72,84],{h:90})}</div>
      <div class="row mt">${btn('Сделать','pri sm','check')}${btn('Не актуально','sm ghost')}<span class="sp"></span><span class="badge green">+18,4% ${vt('fc')}</span></div>
    </div>
    <div class="card mt">
      <h3>Быстрые действия</h3>
      <div class="grid g2 mt-s" style="gap:8px">${[['minus-circle','Добавить расход'],['plus-circle','Добавить доход'],['list-plus','Создать задачу'],['sparkles','Спросить ИИ']].map(([i,t])=>`<button class="btn" style="justify-content:flex-start">${I(i)}${t}</button>`).join('')}</div>
    </div>
  </div>
</div>
<div class="card mt">
  <div class="row"><h3>Быстрый доступ к инструментам</h3></div>
  <div class="grid g6 mt" style="gap:10px">${[['line-chart','Финансовая модель','finmodel'],['map-pin','Подбор локации','location'],['palette','Бренд и дизайн','design'],['bot','ИИ-сотрудники','aiteam'],['file-text','Документы и регистрация','docs'],['hand-coins','Финансирование','funding']].map(([i,t,g])=>`<button class="card tight" data-go="${g}" style="text-align:left"><div class="ico-box">${I(i)}</div><div class="bold small mt-s">${t}</div></button>`).join('')}</div>
</div>
<div class="banner mt">${I('send')}<span>Подключите бота BusiVerse в Telegram или MAX, чтобы получать задачи и сроки в мессенджер.</span><span class="sp"></span>${btn('Подключить Telegram','sm')}${btn('Подключить MAX','sm')}${btn('Не нужно','sm ghost')}</div>
`});

screen('home-after', { group:'Рабочее пространство', title:'Обзор после запуска', mod:'М02', nav:'home', ai:{ module:'Обзор',
  msgs:[['ai','Ноябрь закрыт: выручка 684 000 ₽, это на 5% выше плана. Расходы на молоко выросли на 14% — предлагаю сравнить 2 других поставщика.',['Сравнить поставщиков']]], sugg:['Итоги месяца','Почему выросли расходы?','Пора ли открывать вторую точку?'] }, render:()=>`
${ph('Добрый день, Alex','BusiVerse Coffee — этап «Стабильная работа». Работает 4 месяца.', btn('Итоги месяца','','file-bar-chart')+btn('Создать новый проект','pri','plus'))}
<div class="card"><div class="row"><h3>Дорожная карта</h3><span class="sp"></span><span class="small muted">Запуск завершён · идёт этап роста</span></div>
<div class="stages mt">${[['Открытие',1],['Первые 3 месяца',1],['Стабильная работа',0,1],['Рост',0],['Масштабирование',0]].map(([t,d,c],i)=>`<div class="stage ${d?'done':''} ${c?'cur':''}"><span class="n">${d?I('check'):i+1}</span>${t}</div>`).join('')}</div></div>
<div class="grid g4 mt">
  ${kpi('Выручка за ноябрь','684 000 ₽','+12,4% к октябрю','green','fact')}
  ${kpi('Прибыль','241 000 ₽','+18,6% к октябрю','green','calc')}
  ${kpi('Клиенты','3 842','+8,4% к октябрю','green','fact')}
  ${kpi('На счёте','1 120 000 ₽','Импорт из банка · 09:00','muted','fact')}
</div>
<div class="grid g-2-1 mt">
  <div class="card"><div class="row"><h3>Аналитика</h3><span class="sp"></span><div class="seg"><span>Месяц</span><span class="on">Квартал</span><span>Год</span></div></div>
  <div class="mt">${legend([['Выручка','var(--red)'],['Расходы','#8a8a93'],['Прибыль','var(--green)']])}</div>
  <div class="mt-s">${lineChart({labels:['Авг','Сен','Окт','Ноя'],series:[{data:[480,560,608,684],color:'var(--red)'},{data:[400,420,405,443],color:'#8a8a93'},{data:[80,140,203,241],color:'var(--green)'}]})}</div></div>
  <div class="card"><h3>${I('triangle-alert')}Внимание</h3>
    ${li('trending-up','Расходы на молоко +14%','Аналитика · отклонение от плана',badge('Расходы','amber'),'amber')}
    ${li('rocket','Бизнес готов к масштабированию','3 месяца подряд прибыль выше плана',badge('Рост','green'),'green')}
    ${li('calendar-clock','Декларация по УСН — до 25.04','Календарь',badge('Срок','red'))}
  </div>
</div>`});

screen('create', { group:'Рабочее пространство', title:'Создать новый проект', mod:'М02', noAi:true, render:()=>`
${ph('Создать новый проект','Выберите, с чего начать. Анкета и дорожная карта подстроятся под путь.')}
<div class="grid g3">
${[['store','Открыть бизнес','Кафе, магазин, салон, производство, услуги с помещением','anketa'],['monitor-smartphone','Открыть онлайн или IT-бизнес','Маркетплейсы, интернет-магазин, онлайн-услуги, IT-услуги и разработка','online-dir'],['rocket','Запустить стартап','Новый продукт, который можно быстро масштабировать','idea'],['key-round','Готовый бизнес или франшиза','Выберите готовое дело из каталога','franchise-cat'],['lightbulb','Создать идею','Не знаете, чем заняться? Подберём идею по вашим интересам','create'],['shapes','Своя категория','Опишите своими словами, мы подстроимся','create']].map(([i,t,s,g],n)=>`
  <button class="card" data-go="${g}" style="text-align:left;min-height:190px;display:flex;flex-direction:column;${n===0?'border-color:var(--red);background:linear-gradient(160deg,rgba(255,45,58,.10),var(--panel) 65%)':''}">
    <div class="row"><div class="ico-box lg">${I(i)}</div><span class="sp"></span><span class="faint num">0${n+1}</span></div>
    <div class="num mt" style="font-size:19px">${t}</div><p class="muted small mt-s">${s}</p>
    <span class="sp"></span><span class="red small bold row" style="gap:6px;margin-top:14px">Начать ${I('arrow-right')}</span>
  </button>`).join('')}
</div>
<div class="banner mt2">${I('sparkles','red')}<span><b>Не знаю, что выбрать.</b> <span class="muted">ИИ-помощник спросит: «Расскажите о своей идее в двух словах, я подскажу».</span></span><span class="sp"></span>${btn('Спросить ИИ','out-red sm','message-circle')}</div>
<div class="card mt"><h3>Ваши проекты<span class="more">Все проекты</span></h3>
${table(['Проект','Путь','Этап','Ключевая цифра',''],[
 [`<div class="row"><span class="ico-box" style="width:30px;height:30px">${I('coffee')}</span><b>BusiVerse Coffee</b></div>`,'Открыть бизнес','Стратегия и бюджет','Бюджет 1 500 000 ₽',btn('Открыть','sm')],
 [`<div class="row"><span class="ico-box blue" style="width:30px;height:30px">${I('rocket')}</span><b>Smart Menu</b></div>`,'Стартап','Проверка идеи','Хватит денег на 9 мес.',btn('Открыть','sm')]])}
</div>`});

screen('online-dir', { group:'Рабочее пространство', title:'Выбор направления: онлайн или IT', mod:'М04', nav:'home', noAi:true, render:()=>`
${ph('Какое направление?','Онлайн или IT-бизнес — выберите формат. От него зависят анкета, рынок и расчёты.')}
<div class="grid g3">${[['shopping-bag','Онлайн-торговля','Маркетплейсы, интернет-магазин, продажи в соцсетях',['Ozon, Wildberries, Яндекс Маркет','Юнит-экономика товара','Сертификаты и маркировка']],['presentation','Онлайн-услуги','Дизайн, обучение, консультации, курсы, блог',['Спрос в поиске','Каналы привлечения','Упаковка и цены']],['code-2','IT-услуги и разработка','Разработка на заказ, поддержка, внедрение, готовая программа, хостинг',['Рынок продукта','Ставки и загрузка команды','IT-аккредитация и льготы']]].map(([i,t,s,l],n)=>`
<button class="card" data-go="anketa" style="text-align:left;${n===0?'border-color:var(--red)':''}"><div class="ico-box lg">${I(i)}</div><div class="num mt" style="font-size:19px">${t}</div><p class="muted small mt-s">${s}</p><div class="mt">${l.map(x=>`<div class="row small" style="padding:3px 0">${I('check','green')}${x}</div>`).join('')}</div></button>`).join('')}</div>`});

screen('anketa', { group:'Рабочее пространство', title:'Анкета проекта', mod:'М04', nav:'home', ai:{module:'Анкета', msgs:[['ai','Я задам до 5 уточняющих вопросов по вашим ответам. Можно пропустить любой.'],['ai','Вопрос 2 из 5. Какой формат кофейни вы планируете?',['С посадкой','Кофе с собой','Киоск']]], sugg:['Зачем этот вопрос?','Пропустить вопрос']}, render:()=>`
${ph('Анкета: Открыть бизнес','Черновик сохраняется автоматически на каждом шаге.', btn('Сохранить и выйти','ghost','save'))}
<div class="row small muted"><span>Шаг 2 из 3 · Уточняющие вопросы ИИ</span><span class="sp"></span><span>62%</span></div><div class="mt-s">${prog(62)}</div>
<div class="row mt">${['1. Основные поля','2. Вопросы ИИ','3. Описание и файлы'].map((t,i)=>`<span class="chip ${i===1?'on':''}">${i===0?I('check','green'):''}${t}</span>`).join('')}</div>
<div class="grid g-3-2 mt">
  <div class="card">
    <h3>Основные поля ${badge('Заполнено','green')}</h3>
    <div class="grid g2 mt">${field('Сфера или суть дела','Кофейня')}${field('Страна','Россия')}${field('Город или регион','Москва')}${field('Стартовый бюджет','1 500 000 ₽')}${field('Статус','Нет, планирую ИП')}${field('Формат','Общепит')}${field('Помещение','Не знаю, нужен подбор')}${field('Плановая дата открытия','15.01.2027')}</div>
  </div>
  <div class="card" style="border-color:var(--red-line)">
    <div class="row"><div class="ico-box">${I('sparkles')}</div><div><div class="xs red bold">ВОПРОС ИИ 2 ИЗ 5</div><b>Какой формат кофейни вы планируете?</b></div></div>
    <div class="grid mt" style="gap:8px">${['С посадкой на 20–30 мест','Кофе с собой, 2–4 места','Киоск или островок в ТЦ'].map((t,i)=>`<div class="inp" style="${i===0?'border-color:var(--red);background:var(--red-soft)':''}"><span style="width:16px;height:16px;border-radius:50%;border:1.5px solid ${i===0?'var(--red)':'var(--border-2)'};${i===0?'box-shadow:inset 0 0 0 3px var(--panel);background:var(--red)':''}"></span>${t}</div>`).join('')}
    <div class="inp"><span class="ph-t">Свой ответ…</span></div></div>
    <div class="row mt">${btn('Назад','ghost','arrow-left')}<span class="sp"></span>${btn('Пропустить вопрос','ghost')}${btn('Далее','pri','arrow-right')}</div>
  </div>
</div>
<div class="card mt"><h3>Шаг 3. Расскажите о деле своими словами</h3>
<div class="inp ta mt">Хочу небольшую кофейню рядом с офисами, кофе на собственной обжарке, десерты от местной кондитерской…</div>
<div class="row small faint mt-s">218 из 5 000 символов<span class="sp"></span>Платформа проанализирует описание и файлы и учтёт их в рекомендациях</div>
<div class="grid g2 mt"><div class="inp ta" style="justify-content:center;align-items:center;flex-direction:column;border-style:dashed">${I('image')}<span class="small">Фото: до 10 · помещение, товар, эскизы</span></div><div class="inp ta" style="justify-content:center;align-items:center;flex-direction:column;border-style:dashed">${I('file-up')}<span class="small">Файлы: до 5 · PDF, DOCX, XLSX</span></div></div></div>
<div class="card mt"><h3>Мы поняли ваш проект так</h3><div class="grid g4 mt">${[['Сфера','Кофейня, общепит'],['Формат','С посадкой, 20–30 мест'],['Бюджет','1 500 000 ₽'],['Особенности','Своя обжарка, рядом офисы']].map(([k,v])=>`<div><div class="xs faint">${k}</div><b class="small">${v}</b></div>`).join('')}</div>
<div class="row mt">${btn('Всё верно','pri','check')}${btn('Поправить','','pencil')}</div></div>`});

screen('roadmap', { group:'Рабочее пространство', title:'Дорожная карта', mod:'М05', ai:{module:'Дорожная карта', msgs:[['ai','Текущий шаг — «Ценовая стратегия». После него откроется этап «Регистрация и налоги». Создать задачи по этапу с ответственными и сроками?',['Создать задачи из этапа']]], sugg:['Что будет после открытия?','Можно ли пропустить шаг?']}, render:()=>{
 const st=[['Идея',100,'Завершён',4],['Рынок и локация',100,'Завершён',5],['Спрос и конкуренты',100,'Завершён',3],['Стратегия и бюджет',60,'В работе',5],['Регистрация и налоги',0,'Не начат',4],['Помещение и оборудование',0,'Не начат',6],['Команда',10,'Не начат',4],['Дизайн и сайт',0,'Не начат',4],['Открытие',0,'Не начат',3]];
 return `${ph('Дорожная карта','Путь «Открыть бизнес» · этапы приходят с сервера и зависят от пути', btn('Добавить свой шаг','','plus')+btn('Создать задачи из этапа','pri','list-plus'))}
<div class="card"><div class="row"><b>Общий прогресс проекта</b><span class="sp"></span><span class="num" style="font-size:20px">48%</span></div><div class="mt-s">${prog(48)}</div></div>
<div class="mt" style="display:flex;gap:12px;overflow:auto;padding-bottom:8px">${st.map(([t,p,s,n],i)=>`<div class="card tight" style="min-width:200px;${i===3?'border-color:var(--red);box-shadow:0 0 0 3px rgba(255,45,58,.08)':''}"><div class="row"><span class="xs faint">Этап ${i+1}</span><span class="sp"></span>${badge(s,p===100?'green':i===3?'red':'')}</div><b class="mt-s" style="display:block">${t}</b><div class="mt-s">${prog(p,p===100?'green':'')}</div><div class="xs muted mt-s">${n} шагов · ${p}%</div></div>`).join('')}
${['Первые 3 месяца','Стабильная работа','Рост','Масштабирование'].map(t=>`<div class="card tight" style="min-width:180px;border-style:dashed;opacity:.75"><span class="xs faint">После запуска</span><b class="mt-s" style="display:block">${t}</b><div class="xs muted mt-s">Откроется после открытия</div></div>`).join('')}</div>
<div class="card mt"><h3>Этап 4 · Стратегия и бюджет<span class="more">Свернуть</span></h3>
${[[1,'Выбрать стратегию продвижения','Стратегия','strategy'],[1,'Составить бюджет запуска','Бюджет и окупаемость','budget'],[1,'Рассчитать окупаемость','Бюджет и окупаемость','budget'],[0,'Разработать ценовую стратегию','Стратегия · Следующий шаг','strategy',1],[0,'Сделать финансовую модель «что если»','Финансовая модель','finmodel']].map(([d,t,m,g,c])=>`<div class="list-item" style="${c?'background:var(--red-soft);margin:0 -18px;padding-left:18px;padding-right:18px':''}">${chk(d)}<div style="flex:1"><div class="t">${t}</div><div class="s">${m}</div></div>${c?badge('Следующий шаг','red'):''}${d?badge('Готово','green'):btn('Сделать','sm '+(c?'pri':''),'arrow-right')}<button class="icon-btn" style="width:30px;height:30px">${I('more-vertical')}</button></div>`).join('')}
</div>`}});

screen('tasks', { group:'Рабочее пространство', title:'Задачи', mod:'М17', ai:{module:'Задачи', msgs:[['ai','3 задачи без ответственного. Назначить Марию (управляющая) на закупки, а ИИ-переговорщика — на звонки арендодателям?',['Назначить']]], sugg:['Что просрочено?','Распредели задачи']}, render:()=>{
 const col=(t,c,items)=>`<div class="kcol"><div class="kcol-h">${t}<span class="c">${items.length}</span><span class="sp"></span>${I('plus','faint')}</div>${items.map(([n,tag,who,d,red])=>`<div class="kcard"><div class="row">${badge(tag,c)}</div><div class="t mt-s">${n}</div><div class="m"><span class="avatar sm" style="width:22px;height:22px;font-size:9px">${who}</span>${I('calendar')}<span class="${red?'red':''}">${d}</span><span class="sp"></span>${I('message-square')}2</div></div>`).join('')}</div>`;
 return `${ph('Задачи','Доска «Запуск кофейни» · 12 открытых задач', `<div class="seg"><span class="on">Канбан</span><span>Таблица</span><span>Календарь</span><span>Таймлайн</span></div>`+btn('Создать задачу','pri','plus'))}
<div class="row mt-s" style="margin-bottom:14px">${['Все','Мои','Просроченные','ИИ-сотрудники'].map((t,i)=>`<span class="chip ${i===0?'on':''}">${t}</span>`).join('')}<span class="sp"></span>${btn('Фильтр','sm','filter')}</div>
<div class="kan">${col('Новые','',[['Найти 2 бариста','Найм','МК','5 дек'],['Заказать вывеску','Дизайн','AP','10 дек'],['Подключить эквайринг','Банки','ИИ','8 дек']])}
${col('В работе','red',[['Утвердить ценовую стратегию','Стратегия','AP','Сегодня',1],['Переговоры с арендодателем','Локация','ИИ','30 ноя'],['Сравнить кофемашины','Поставщики','МК','2 дек']])}
${col('На проверке','amber',[['Текст вакансии бариста','Найм','ИИ','29 ноя'],['Логотип: 3 варианта','Дизайн','СП','1 дек']])}
${col('Готово','green',[['Выбрать локацию','Локация','AP','20 ноя'],['Бюджет запуска','Бюджет','AP','22 ноя']])}</div>
<div class="card mt"><h3>Таймлайн этапа</h3><div class="mt">${[['Стратегия и бюджет',0,40,1],['Регистрация ИП',30,55],['Ремонт помещения',45,85],['Найм команды',55,90],['Открытие',88,100]].map(([t,a,b,d])=>`<div class="tl-row"><span class="small">${t}</span><div style="position:relative;height:40px"><div class="tl-bar ${d?'done':''}" style="position:absolute;top:9px;left:${a}%;width:${b-a}%">${t}</div></div></div>`).join('')}</div>
<div class="row xs faint mt-s" style="padding-left:200px;justify-content:space-between"><span>Ноябрь</span><span>Декабрь</span><span>Январь</span></div></div>`}});

screen('goals', { group:'Рабочее пространство', title:'Цели', mod:'М18', ai:{module:'Цели', msgs:[['ai','Цель «650 000 ₽/мес к апрелю» реальна при среднем чеке 340 ₽ и 64 чеках в день. Разбить её на шаги?',['Разбить на шаги']]]}, render:()=>`
${ph('Цели','Главные цели проекта и связанные с ними задачи', btn('Новая цель','pri','plus'))}
<div class="grid g3">${[['Открыть кофейню до 15 января',48,'Дата','4 из 9 этапов','red'],['Выручка 650 000 ₽/мес к апрелю',0,'Деньги','Старт после открытия',''],['Команда из 4 человек',25,'Команда','1 из 4 нанят','']].map(([t,p,k,s])=>`<div class="card"><div class="row">${badge(k)}<span class="sp"></span><span class="num" style="font-size:22px">${p}%</span></div><b class="mt-s" style="display:block;font-size:15px">${t}</b><div class="mt">${prog(p)}</div><div class="small muted mt-s">${s}</div></div>`).join('')}</div>
<div class="card mt"><h3>Выручка 650 000 ₽/мес · как дойти</h3>
${table(['Шаг','Метрика','Сейчас','Нужно','Статус'],[['Средний чек','₽','— ','340 ₽',badge('После открытия')],['Чеков в день','шт','—','64',badge('После открытия')],['Программа лояльности','клиентов','0','800',badge('Запланировано','amber')],['Карточка в 2ГИС и Яндекс Картах','отзывы','0','50+',badge('В работе','red')]])}
</div>`});

screen('calendar', { group:'Рабочее пространство', title:'Календарь и изменения законов', mod:'М14', ai:{module:'Календарь', msgs:[['ai','С 1 января 2027 меняются лимиты доходов для УСН. Для вашей кофейни это не критично: прогноз дохода ниже лимита.',['Подробнее']]], sugg:['Какие сроки в декабре?','Добавь продление аренды']}, render:()=>{
 const ev={2:[['Аванс по УСН','']],8:[['Оплата аренды','b']],12:[['Отчёт СЗВ-М','']],15:[['Продление лицензии','g']],25:[['НДФЛ за сотрудников','']],28:[['Уведомление РПН','']]};
 let days=''; for(let i=-1;i<34;i++){ const d=i+1; days+=`<div class="d ${d<1||d>31?'off':''} ${d===28?'today':''}">${d>0&&d<=31?d:''}${(ev[d]||[]).map(([t,c])=>`<span class="ev ${c}">${t}</span>`).join('')}</div>`; }
 return `${ph('Календарь','Юридические и налоговые сроки, ваши события и напоминания', `<div class="seg"><span class="on">Месяц</span><span>Список</span></div>`+btn('Добавить своё событие','pri','plus'))}
<div class="grid g-2-1"><div class="card"><div class="row"><b>Декабрь 2026</b><span class="sp"></span>${btn('','sm','chevron-left')}${btn('','sm','chevron-right')}</div>
<div class="cal mt">${['Пн','Вт','Ср','Чт','Пт','Сб','Вс'].map(d=>`<div class="xs faint" style="text-align:center">${d}</div>`).join('')}${days}</div>
<div class="row small muted mt">${legend([['Налоги и отчёты','var(--red)'],['Договоры','var(--blue)'],['Лицензии','var(--green)']])}<span class="sp"></span>Напоминания: за 14, 7, 3, 1 день и в день срока</div></div>
<div><div class="card"><h3>${I('scale')}Изменения законов</h3>
${[['Новые лимиты УСН с 01.01.2027','Касается вас: режим УСН','pravo.gov.ru · 25.11.2026','red'],['Изменение требований к маркировке молочной продукции','Касается: закупки','pravo.gov.ru · 18.11.2026','amber'],['Обновлены санитарные правила общепита','Касается: помещение','pravo.gov.ru · 02.11.2026','']].map(([t,s,d,c])=>`<div style="padding:10px 0;border-bottom:1px solid var(--border)"><div class="row">${badge(s,c)}</div><b class="small mt-s" style="display:block">${t}</b><div class="xs faint mt-s">${d}</div><div class="row mt-s">${btn('Что это значит для меня','sm')}</div></div>`).join('')}</div></div></div>`}});

screen('messages', { group:'Рабочее пространство', title:'Сообщения', mod:'М32', noAi:true, render:()=>`
${ph('Сообщения','Личные чаты, сделки биржи, эксперты и команда')}
<div class="card chat-grid" style="padding:0;min-height:560px;overflow:hidden">
 <div style="border-right:1px solid var(--border)">
  <div style="padding:12px"><div class="inp">${I('search')}<span class="ph-t">Поиск по чатам</span></div></div>
  <div class="row" style="padding:0 12px 8px;gap:6px">${['Все','Биржа','Команда','Эксперты'].map((t,i)=>`<span class="chip ${i===1?'on':''}" style="height:26px;font-size:11.5px">${t}</span>`).join('')}</div>
  ${[['СП','Студия «Пиксель»','Сделка: логотип и вывеска','12:40',2,1],['ИВ','Ирина Волкова','Эксперт · бухгалтерия','11:02',0],['МК','Мария Ким','Команда · управляющая','Вчера',1],['ИН','Инвестор Сергей Л.','Вы пишете как предприниматель','Пн',0]].map(([a,n,s,t,c,on])=>`<div class="row" style="padding:12px;border-top:1px solid var(--border);${on?'background:var(--red-soft)':''}"><span class="avatar">${a}</span><div style="flex:1;min-width:0"><b class="small">${n}</b><div class="xs muted" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${s}</div></div><div style="text-align:right"><div class="xs faint">${t}</div>${c?`<span class="badge red" style="margin-top:3px">${c}</span>`:''}</div></div>`).join('')}
 </div>
 <div style="display:flex;flex-direction:column">
  <div class="row" style="padding:12px 16px;border-bottom:1px solid var(--border)"><span class="avatar">СП</span><div><b>Студия «Пиксель»</b><div class="xs muted">Сделка #2481 · Логотип и вывеска · 18 000 ₽</div></div><span class="sp"></span>${badge('Ожидает оплаты','amber')}<button class="icon-btn">${I('more-vertical')}</button></div>
  <div class="banner amber" style="margin:12px 16px 0;font-size:12px">${I('eye-off')}Контакты скрыты до оплаты сделки. Оплата через безопасную сделку ЮKassa.</div>
  <div style="flex:1;padding:16px;display:flex;flex-direction:column;gap:12px">
   <div style="max-width:70%;background:var(--panel-3);border-radius:12px;padding:10px 12px" class="small">Здравствуйте. Готовы сделать 3 варианта логотипа за 5 дней. Пример наших работ: <span class="blue">pixel-studio.ru/cases</span> ${badge('Безопасно','green')}</div>
   <div style="max-width:70%;background:var(--panel-3);border-radius:12px;padding:10px 12px" class="small">Можем обсудить в WhatsApp: <span style="background:var(--amber-soft);color:var(--amber);border-radius:4px;padding:0 4px">[контакт скрыт]</span></div>
   <div style="max-width:70%;align-self:flex-end;background:var(--red-soft);border:1px solid var(--red-line);border-radius:12px;padding:10px 12px" class="small">Подходит. Оплачиваю сделку, после этого пришлите первый эскиз.<div class="xs faint" style="text-align:right;margin-top:4px">12:41 · прочитано</div></div>
  </div>
  <div class="row" style="padding:12px 16px;border-top:1px solid var(--border)">${btn('Оплатить сделку 18 000 ₽','pri sm','shield-check')}<div class="inp" style="flex:1">${I('paperclip')}<span class="ph-t">Сообщение…</span></div><span class="ai-in" style="margin:0;border:0;height:auto;padding:0"><span class="send">${I('arrow-up')}</span></span></div>
  <div class="xs faint" style="padding:0 16px 12px">Сообщения дублируются в бот BusiVerse в Telegram · ответ из бота попадёт сюда</div>
 </div>
</div>`});

screen('contacts', { group:'Рабочее пространство', title:'Контакты', mod:'М11', ai:{module:'Контакты', msgs:[['ai','Нашёл 3 арендодателей по выбранным зонам. Могу поручить ИИ-переговорщику первый звонок и сбор условий.',['Поручить переговорщику']]]}, render:()=>`
${ph('Контакты','Найденные организации и люди по вашему проекту. Бесплатно.', btn('Добавить контакт','','plus'))}
<div class="row" style="margin-bottom:14px">${['Все · 14','Арендодатели · 3','Банки-партнёры · 4','Грантодатели · 2','Поставщики · 5'].map((t,i)=>`<span class="chip ${i===1?'on':''}">${t}</span>`).join('')}</div>
<div class="grid g3">${[['ООО «Пресня-Недвижимость»','Арендодатель · Б. Грузинская, 12','+7 (495) 000-00-00','presnya-estate.ru'],['ИП Соколов А. В.','Арендодатель · ул. 1905 года, 7','@sokolov_rent','—'],['ТЦ «Краснопресненский»','Арендодатель · островки','rent@example.ru','krpresnya.ru']].map(([n,t,c,l])=>`<div class="card"><div class="row"><div class="ico-box gray">${I('building-2')}</div><div><b class="small">${n}</b><div class="xs muted">${t}</div></div></div>
<div class="small mt">${I('phone','faint')} ${c}</div><div class="small mt-s row">${I('globe','faint')}${l} ${l!=='—'?badge('Безопасно','green'):''}</div>
${src('2ГИС · проверено 26.11.2026')}
<div class="row wrap mt" style="gap:6px">${btn('Позвонить','sm','phone')}${btn('Написать','sm','message-square')}${btn('В CRM','sm','contact')}${btn('Переговорщику','sm out-red','bot')}</div></div>`).join('')}</div>`});
