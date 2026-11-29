/* Экраны: кабинеты ролей, админ-панель, мобильные */
const INV_CTX=[['user','Профиль','Инвестор'],['wallet','Чек','1–5 млн ₽'],['tag','Сферы','Общепит, ритейл'],['map-pin','Регион','Москва']];
screen('inv-home', { group:'Кабинеты ролей', title:'Инвестор: главная', mod:'М39', role:'investor', ai:{module:'Инвестор', ctx:INV_CTX, msgs:[['ai','3 новых проекта по вашим критериям. У BusiVerse Coffee показатели подтверждены импортом из банка.']]}, render:()=>`
${ph('Главная инвестора','Новые проекты по вашим критериям и сделки в работе')}
<div class="grid g4">${kpi('Новых проектов','3','за неделю','muted')}${kpi('Сделок в работе','2','','muted')}${kpi('Ответили','1','из 4 сообщений','muted')}${kpi('Первых сообщений','6 из 10','Осталось в месяце','amber')}</div>
<div class="card mt"><h3>Подходящие проекты<span class="more">Поиск</span></h3>${table(['Проект','Сфера','Город','Запрос','Окупаемость','Показатели',''],[['<b>BusiVerse Coffee</b>','Общепит','Москва','2 млн ₽','8–11 мес.',badge('Подтверждено','green'),btn('Открыть','sm')],['<b>Пекарня «Зерно»</b>','Общепит','Москва','3,5 млн ₽','14 мес.',badge('Оценка','amber'),btn('Открыть','sm')],['<b>Smart Menu</b>','SaaS','Москва','5 млн ₽','—',badge('Стартап','blue'),btn('Открыть','sm')]])}</div>`});
screen('inv-search', { group:'Кабинеты ролей', title:'Инвестор: поиск проектов', mod:'М39', role:'investor', ai:{module:'Поиск', ctx:INV_CTX}, render:()=>`
${ph('Поиск проектов','Фильтры по сфере, сумме, стадии и подтверждённым показателям')}
<div class="grid g-1-2"><div class="card"><h3>Фильтры</h3><div class="grid mt" style="gap:10px">${field('Сфера','Общепит, ритейл')}${field('Город','Москва')}${field('Сумма','1–5 млн ₽')}${field('Стадия','До запуска, работает')}</div><div class="mt">${[['Подтверждённые показатели',1],['Значок «Проверенный бизнес»',1]].map(([t,o])=>`<div class="row small" style="padding:5px 0">${chk(o)}${t}</div>`).join('')}</div></div>
<div class="grid g2" style="align-content:start">${[['BusiVerse Coffee','Кофейня · Москва','2 млн ₽','Подтверждено'],['Пекарня «Зерно»','Пекарня · Москва','3,5 млн ₽','Оценка'],['Барбершоп «Лезвие»','Услуги · Москва','1,2 млн ₽','Подтверждено'],['Цветы у дома','Ритейл · Москва','900 тыс. ₽','Оценка']].map(([n,s,v,b])=>`<div class="card"><b>${n}</b><div class="xs muted">${s}</div><div class="num mt" style="font-size:20px">${v}</div><div class="row mt-s">${badge(b,b==='Подтверждено'?'green':'amber')}<span class="sp"></span>${btn('В воронку','sm')}</div></div>`).join('')}</div></div>`});
screen('inv-deals', { group:'Кабинеты ролей', title:'Инвестор: воронка сделок', mod:'М39', role:'investor', ai:{module:'Сделки', ctx:INV_CTX}, render:()=>`
${ph('Воронка сделок','Интерес → Переговоры → Проверка → Сделка')}
<div class="kan">${[['Интерес',[['Пекарня «Зерно»','3,5 млн ₽'],['Цветы у дома','900 тыс. ₽']]],['Переговоры',[['BusiVerse Coffee','2 млн ₽ · 20% доли']]],['Проверка',[['Барбершоп «Лезвие»','1,2 млн ₽']]],['Сделка',[]],['Отказ',[['Smart Menu','Не моя стадия']]]].map(([t,l])=>`<div class="kcol"><div class="kcol-h">${t}<span class="c">${l.length}</span></div>${l.map(([n,s])=>`<div class="kcard"><div class="t">${n}</div><div class="m">${s}</div></div>`).join('')}</div>`).join('')}</div>`});
screen('inv-portfolio', { group:'Кабинеты ролей', title:'Инвестор: портфель', mod:'М39', role:'investor', ai:{module:'Портфель', ctx:INV_CTX}, render:()=>`
${ph('Портфель','Проекты, в которые вы вложились, и их ежемесячные отчёты')}
${lock(`<div class="card">${table(['Проект','Вложено','Доля','Выручка','Отчёт'],[['Кофейня «Утро»','1,5 млн ₽','15%','520 тыс. ₽','Ноябрь']])}</div>`,'Портфель с отчётами','Доступен на расширенном тарифе инвестора.','Расширенный — 14 990 ₽/мес')}`});

screen('ex-home', { group:'Кабинеты ролей', title:'Исполнитель: лента заказов', mod:'М39', role:'executor', ai:{module:'Исполнитель', ctx:[['user','Профиль','Исполнитель'],['tag','Специализация','Дизайн, брендинг'],['star','Рейтинг','4,9 · 23 заказа']]}, render:()=>`
${ph('Лента заказов','Новые заказы по вашей специализации')}
<div class="grid g4">${kpi('Новых заказов','12','сегодня','muted')}${kpi('В работе','1','','muted')}${kpi('К выплате','15 750 ₽','после комиссии 12,5%','green')}${kpi('В срок','96%','23 заказа','muted')}</div>
<div class="grid mt" style="gap:10px">${[['Логотип и вывеска для кофейни','15 000–20 000 ₽','7 дней','Дизайн','4 отклика'],['Меню для бара','8 000 ₽','5 дней','Дизайн','1 отклик'],['Брендбук пекарни','30 000 ₽','14 дней','Брендинг','0 откликов']].map(([t,p,d,c,o])=>`<div class="card tight"><div class="row"><div><b>${t}</b><div class="xs muted">${c} · ${d} · ${o}</div></div><span class="sp"></span><b>${p}</b>${btn('Откликнуться','pri sm')}</div></div>`).join('')}</div>`});
screen('ex-deals', { group:'Кабинеты ролей', title:'Исполнитель: сделки и выплаты', mod:'М39', role:'executor', ai:{module:'Сделки', ctx:[['user','Профиль','Исполнитель']]}, render:()=>`
${ph('Мои сделки','Статусы, сдача работы и выплаты')}
<div class="card">${table(['Сделка','Заказчик','Сумма','Статус',''],[['Логотип и вывеска','BusiVerse Coffee','18 000 ₽',badge('Оплачена, в работе','green'),btn('Сдать работу','pri sm')],['Меню','Бар «Луна»','8 000 ₽',badge('Принята','blue'),'']])}</div>
<div class="card mt"><h3>Выплаты</h3>${table(['Дата','Сделка','Сумма','Комиссия','К выплате'],[['20.11','Меню','8 000 ₽','1 000 ₽','7 000 ₽']])}</div>`});
screen('ex-profile', { group:'Кабинеты ролей', title:'Исполнитель: профиль', mod:'М39', role:'executor', ai:{module:'Профиль', ctx:[['user','Профиль','Исполнитель']]}, render:()=>`
${ph('Профиль и отзывы','Факты о работе видят заказчики')}
<div class="grid g4">${kpi('Выполнено','23','заказа','muted','fact')}${kpi('В срок','96%','','green','fact')}${kpi('Споры','0','','muted','fact')}${kpi('Рейтинг','4,9','','muted','fact')}</div>
<div class="grid g4 mt">${[1,2,3,4].map(i=>`<div class="card tight"><div style="height:110px;border-radius:9px;background:linear-gradient(135deg,var(--panel-3),var(--red-soft))"></div><div class="small bold mt-s">Кейс ${i}</div></div>`).join('')}</div>`});

screen('fr-home', { group:'Кабинеты ролей', title:'Франчайзер: франшизы и заявки', mod:'М39', role:'franchisor', ai:{module:'Франчайзер', ctx:[['user','Профиль','Франчайзер'],['store','Франшиза','Coffee Like']]}, render:()=>`
${ph('Мои франшизы','Карточки, заявки кандидатов и статистика', btn('Топ каталога — 2 990 ₽/мес','out-red','trending-up'))}
<div class="grid g4">${kpi('Просмотры','1 240','за 30 дней','muted')}${kpi('Заявки','18','+6 за неделю','green')}${kpi('Конверсия','1,5%','','muted')}${kpi('Размещение','до 12.02','9 990 ₽ / 3 мес.','muted')}</div>
<div class="kan mt">${[['Новая',['Иван П. · Казань','Ольга С. · Москва']],['Контакт',['Артём Л. · Тула']],['Встреча',['Мария В. · Москва']],['Договор',[]],['Отказ',['Пётр Н.']]].map(([t,l])=>`<div class="kcol"><div class="kcol-h">${t}<span class="c">${l.length}</span></div>${l.map(n=>`<div class="kcard"><div class="t">${n}</div><div class="m">Бюджет 1,5 млн ₽</div></div>`).join('')}</div>`).join('')}</div>`});
screen('exp-home', { group:'Кабинеты ролей', title:'Эксперт: консультации', mod:'М39', role:'expert', ai:{module:'Эксперт', ctx:[['user','Профиль','Эксперт'],['tag','Специализация','Юрист, аренда']]}, render:()=>`
${ph('Консультации','Расписание, предстоящие встречи и выплаты (комиссия 15%)')}
<div class="grid g-2-1"><div class="card"><h3>Предстоящие</h3>${[['Alex Petrov','Договор аренды кофейни','Завтра 15:00'],['Ольга С.','Договор с поставщиком','Пт 11:00']].map(([n,t,d])=>li('video',n,t+' · '+d,btn('Открыть','sm'),'gray')).join('')}</div>
<div class="card"><h3>Слоты недели</h3><div class="row wrap mt" style="gap:6px">${['Пн 10:00','Пн 15:00','Ср 12:00','Чт 15:00','Пт 11:00'].map((t,i)=>`<span class="chip ${i===3?'on':''}">${t}</span>`).join('')}</div>${field('Цена','3 000 ₽ / 45 мин')}</div></div>`});
screen('seek-home', { group:'Кабинеты ролей', title:'Соискатель: вакансии', mod:'М39', role:'seeker', ai:{module:'Соискатель', ctx:[['user','Профиль','Соискатель'],['tag','Ищет','Бариста, Москва']]}, render:()=>`
${ph('Вакансии','Вакансии BusiVerse и сайтов-партнёров')}
<div class="grid" style="gap:10px">${[['Бариста','BusiVerse Coffee','от 70 000 ₽ · 2/2','BusiVerse'],['Бариста-кассир','Surf Coffee','от 65 000 ₽','Сайт-партнёр'],['Старший бариста','Даблби','от 85 000 ₽','Сайт-партнёр']].map(([t,c,s,src_])=>`<div class="card tight"><div class="row"><div><b>${t}</b><div class="xs muted">${c} · ${s}</div></div><span class="sp"></span>${badge(src_,src_==='BusiVerse'?'red':'')}${btn('Откликнуться','pri sm')}</div></div>`).join('')}</div>`});
screen('adv-home', { group:'Кабинеты ролей', title:'Рекламодатель: кампании', mod:'М39', role:'advertiser', ai:{module:'Рекламодатель', ctx:[['user','Профиль','Рекламодатель']]}, render:()=>`
${ph('Рекламодатель','Профиль, заявки от бизнесов и статистика', btn('Верхняя позиция — 2 990 ₽/мес','out-red'))}
<div class="grid g3">${kpi('Показы','8 420','за 30 дней','muted')}${kpi('Переходы','312','3,7%','muted')}${kpi('Заявки','14','','green')}</div>
<div class="card mt"><h3>Заявки от бизнесов</h3>${table(['Бизнес','Задача','Бюджет',''],[['BusiVerse Coffee','Анонс открытия','40 000 ₽',btn('Ответить','sm')],['Пекарня «Зерно»','Продвижение в 2ГИС','20 000 ₽',btn('Ответить','sm')]])}</div>`});
screen('partner-home', { group:'Кабинеты ролей', title:'Партнёр / сооснователь', mod:'М39', role:'partner', ai:{module:'Партнёр', ctx:[['user','Профиль','Партнёр']]}, render:()=>`
${ph('Поиск проектов','Проекты со значком «Ищем партнёра»', btn('Писать первым — 990 ₽/мес','out-red'))}
<div class="grid g3">${[['Smart Menu','Ищут технического сооснователя','10–20% доли'],['BusiVerse Coffee','Ищут операционного партнёра','по договорённости'],['Эко-маркет','Ищут партнёра с капиталом','30% доли']].map(([n,s,d])=>`<div class="card"><b>${n}</b><div class="small muted mt-s">${s}</div><div class="row mt">${badge(d)}<span class="sp"></span>${btn('Откликнуться','sm')}</div></div>`).join('')}</div>`});

screen('adm-home', { group:'Админ-панель', title:'Админ: обзор платформы', mod:'М41', role:'admin', noAi:true, render:()=>`
${ph('Админ-панель','Отдельный адрес и вход с двухфакторной защитой', badge('2FA включена','green'))}
<div class="grid g5">${kpi('Регистрации','1 284','+18% за неделю','green')}${kpi('Активные','8 912','за 30 дней','muted')}${kpi('Оплаты','412 600 ₽','за неделю','green')}${kpi('Проверка ролей','7','в очереди','amber')}${kpi('Жалобы','3','новые','red')}</div>
<div class="grid g2 mt"><div class="card"><h3>Доход по направлениям</h3><div class="mt">${bars([180,92,64,48,28],{h:160,labels:['Pro','Отчёты','ИИ-сотр.','Биржа','Роли'],fmt:v=>v+'k'})}</div></div>
<div class="card"><h3>Частые свои категории</h3>${table(['Категория','Проектов'],[['Ветеринарная клиника','42'],['Студия керамики','31'],['Мобильная автомойка','27']])}</div></div>`});
screen('adm-verify', { group:'Админ-панель', title:'Админ: проверка ролей и модерация', mod:'М41', role:'admin', noAi:true, render:()=>`
${ph('Модерация и проверка','Очереди заявок ролей, жалоб и публикаций')}
<div class="row" style="margin-bottom:14px">${['Роли · 7','Жалобы · 3','Заказы биржи · 5','Франшизы · 2','Вакансии · 4'].map((t,i)=>`<span class="chip ${i===0?'on':''}">${t}</span>`).join('')}</div>
<div class="card">${table(['Заявитель','Роль','Документы','Подана',''],[['Alex Petrov','Инвестор','Анкета, подтверждение средств','27.11',`${btn('Одобрить','pri sm')} ${btn('Отклонить','sm')}`],['Ирина Волкова','Эксперт','Диплом, стаж','26.11',`${btn('Одобрить','pri sm')} ${btn('Отклонить','sm')}`],['Coffee Like','Франчайзер','ИНН, договор концессии','25.11',`${btn('Одобрить','pri sm')} ${btn('Отклонить','sm')}`]])}<div class="xs faint mt-s">Отклонение — только с обязательной причиной</div></div>`});
screen('adm-refs', { group:'Админ-панель', title:'Админ: справочники и законы', mod:'М41', role:'admin', noAi:true, render:()=>`
${ph('Справочники','Налоги, календарь, меры поддержки, проверенные группы и цены', btn('Добавить запись','pri','plus'))}
<div class="card">${table(['Справочник','Записей','Обновлено','Источник',''],[['Налоговые режимы и ставки','48','25.11.2026','nalog.gov.ru',btn('Открыть','sm')],['Юридический и налоговый календарь','212','27.11.2026','pravo.gov.ru',btn('Открыть','sm')],['Меры поддержки','86','24.11.2026','МСП.РФ',btn('Открыть','sm')],['Проверенные Telegram-группы','64','20.11.2026','Подборка админа',btn('Открыть','sm')],['Тарифы и цены по странам','5 стран','01.11.2026','—',btn('Открыть','sm')]])}</div>`});
screen('adm-sources', { group:'Админ-панель', title:'Админ: источники данных', mod:'М41', role:'admin', noAi:true, render:()=>`
${ph('Источники данных','Состояние внешних сервисов и расходы на них')}
<div class="card">${table(['Источник','Что даёт','Запросов сегодня','Расход','Статус'],[['2ГИС','Организации, карты','12 480','4 200 ₽',badge('Работает','green')],['DaData (ФНС)','Проверка ИНН','1 920','960 ₽',badge('Работает','green')],['Яндекс Wordstat','Поисковый спрос','840','—',badge('Работает','green')],['Росстат','Население, доходы','120','—',badge('Работает','green')],['ЮKassa','Платежи и сделки','612','—',badge('Работает','green')],['pravo.gov.ru','Изменения законов','48','—',badge('Работает','green')]])}</div>`});

screen('mobile', { group:'Мобильные', title:'Мобильное приложение и бот', mod:'М00 · М35', noAi:true, render:()=>`
${ph('Мобильные экраны','Главный экран лентой, ИИ-помощник и мини-приложение Telegram')}
<div class="phones">
 <div><div class="phone"><div class="notch"></div><div class="scr">
  <div class="row"><div class="logo-mark" style="width:28px;height:28px;font-size:13px">B</div><b class="small">BusiVerse Coffee</b><span class="sp"></span>${I('bell')}</div>
  <b class="num mt" style="display:block;font-size:19px">Добрый день, Alex</b><div class="xs muted">Этап «Стратегия и бюджет» · 47 дней</div>
  <div class="mt-s">${prog(48)}</div>
  <div class="grid g2 mt" style="gap:8px">${[['Бюджет','1,5 млн'],['Осталось','888 тыс.']].map(([k,v])=>`<div class="kpi" style="padding:10px"><div class="l" style="font-size:9.5px">${k}</div><div class="v" style="font-size:16px">${v}</div></div>`).join('')}</div>
  <div class="card tight mt"><b class="small">Сегодня</b>${['Утвердить цены','Позвонить арендодателю'].map((t,i)=>`<div class="row xs" style="padding:6px 0">${chk(i)}${t}</div>`).join('')}</div>
  <div class="card tight mt" style="border-color:var(--red-line)"><div class="xs red bold">ВНИМАНИЕ</div><div class="xs mt-s">Через 3 дня срок уведомления в Роспотребнадзор</div></div>
 </div><div class="tabbar"><div>${I('home')}Главная</div><div>${I('list-checks')}Задачи</div><div class="ai-c">${I('sparkles')}</div><div>${I('message-square')}Чаты</div><div>${I('menu')}Меню</div></div></div><div class="phone-cap">Главный экран</div></div>
 <div><div class="phone"><div class="notch"></div><div class="scr" style="display:flex;flex-direction:column">
  <div class="row"><span class="live" style="width:8px;height:8px;border-radius:50%;background:var(--green)"></span><b class="small">BusiVerse ИИ</b><span class="sp"></span>${I('x')}</div>
  <div class="ai-ctx" style="margin:10px 0 0;padding:8px"><div class="lbl" style="margin-bottom:2px">Контекст</div><div class="xs muted">BusiVerse Coffee · Москва · 1,5 млн ₽</div></div>
  <div style="display:flex;flex-direction:column;gap:8px;margin-top:10px" class="xs">
   <div class="msg me" style="align-self:flex-end"><div class="bub" style="font-size:12px">Сколько я потратил?</div></div>
   <div style="background:var(--panel-2);border:1px solid var(--border);border-radius:12px;padding:9px;font-size:12px">Потрачено 612 000 ₽ из 1 500 000 ₽. Запас по плану — 77 000 ₽ (5%).<div class="mt-s">${btn('Показать бюджет','sm out-red')}</div></div>
  </div><span class="sp"></span>
  <div class="ai-in" style="margin:0;height:40px">${I('mic')}<span class="xs">Голосом или текстом…</span><span class="send" style="width:28px;height:28px">${I('arrow-up')}</span></div>
 </div></div><div class="phone-cap">ИИ-помощник на весь экран</div></div>
 <div><div class="phone"><div class="notch"></div><div class="tg-h">${I('arrow-left')}BusiVerse<span class="sp"></span><span class="xs" style="opacity:.6">мини-приложение</span></div><div class="scr" style="padding-top:84px">
  <b class="small">Заказы для исполнителей</b>
  ${[['Логотип и вывеска','15–20 тыс. ₽'],['Меню для бара','8 тыс. ₽'],['Брендбук пекарни','30 тыс. ₽']].map(([t,p])=>`<div class="card tight mt-s"><b class="xs">${t}</b><div class="row xs muted mt-s">${p}<span class="sp"></span>${btn('Откликнуться','sm pri')}</div></div>`).join('')}
  <div class="banner xs mt" style="padding:8px">${I('bell')}Новые заказы приходят в бот сразу</div>
 </div></div><div class="phone-cap">Мини-приложение Telegram</div></div>
</div>`});
