/* Экраны: исследование и запуск */
const STARTUP_CTX = [['rocket','Проект','Smart Menu'],['wallet','Деньги','2 400 000 ₽'],['users','Команда','3 человека'],['tag','Путь','Стартап · SaaS для кафе']];

function mapSvg(){
  // абстрактная схема зоны поиска: сетка кварталов и тепловые зоны, без реальной географии
  let s='<svg viewBox="0 0 800 360" preserveAspectRatio="xMidYMid slice">';
  for(let x=0;x<800;x+=40) s+=`<line x1="${x}" y1="0" x2="${x}" y2="360" stroke="var(--border)" stroke-width="1"/>`;
  for(let y=0;y<360;y+=40) s+=`<line x1="0" y1="${y}" x2="800" y2="${y}" stroke="var(--border)" stroke-width="1"/>`;
  s+=`<path d="M0 200 C 200 170, 350 240, 800 150" stroke="var(--border-2)" stroke-width="10" fill="none"/><path d="M380 0 L 430 360" stroke="var(--border-2)" stroke-width="8" fill="none"/>`;
  [[300,150,110,.18],[520,110,80,.13],[640,250,70,.1],[160,270,60,.08]].forEach(([x,y,r,o])=>{s+=`<circle cx="${x}" cy="${y}" r="${r}" fill="var(--red)" opacity="${o}"/>`;});
  [[250,110],[350,190],[470,80],[560,150],[200,230],[620,280],[330,260],[700,200]].forEach(([x,y])=>{s+=`<circle cx="${x}" cy="${y}" r="5" fill="#8a8a93" stroke="var(--bg)" stroke-width="2"/>`;});
  [[300,60],[450,230],[150,140]].forEach(([x,y])=>{s+=`<rect x="${x-6}" y="${y-6}" width="12" height="12" rx="3" fill="var(--blue)" opacity=".8"/>`;});
  return s+'</svg>';
}

screen('location', { group:'Исследование', title:'Рынок и локация', mod:'М06', ai:{module:'Локация', msgs:[['ai','Лучший вариант — зона у метро «Белорусская»: 4 бизнес-центра в радиусе 400 м и только 2 кофейни с посадкой. Пик потока 8:00–10:00 и 12:00–14:00.'],['me','А почему не Пресненский вал?'],['ai','Там выше поток, но 6 конкурентов в радиусе 300 м и аренда на 30% дороже. Сравнить два варианта в таблице?',['Сравнить']]], sugg:['Проверить свой адрес','Сравнить 3 варианта','Какая аренда норм?']}, render:()=>`
${ph('Подбор локации','Москва, Пресненский район · кофейня с посадкой', btn('Проверить свой адрес','','search')+btn('Сравнить','','columns-3'))}
<div class="grid g-3-2">
 <div class="card tight">
  <div class="map">${mapSvg()}
   <div class="pin" style="left:37.5%;top:42%"><span><b>1</b></span></div>
   <div class="pin gray" style="left:65%;top:31%"><span><b>2</b></span></div>
   <div class="pin gray" style="left:80%;top:69%"><span><b>3</b></span></div>
   <div class="map-legend"><span><i style="background:var(--red)"></i>Варианты</span><span><i style="background:#8a8a93"></i>Конкуренты</span><span><i style="background:var(--blue)"></i>Точки притяжения</span><span><i style="background:var(--red);opacity:.4"></i>Поток людей</span></div>
   <div style="position:absolute;right:12px;top:12px" class="row">${['Конкуренты','ТЦ и офисы','Остановки','Жилые дома'].map((t,i)=>`<span class="chip ${i<2?'on':''}" style="height:28px;font-size:11.5px;background:var(--panel)">${t}</span>`).join('')}</div>
  </div>
  <div class="xs faint mt-s">Карта 2ГИС · схема для макета</div>
 </div>
 <div class="card" style="border-color:var(--red)">
  <div class="row">${badge('Лучший вариант','red')}<span class="sp"></span><span class="num" style="font-size:22px">92%</span>${vt('calc')}</div>
  <b class="mt-s" style="display:block;font-size:16px">Зона у м. «Белорусская»</b><div class="small muted">ул. Бутырский Вал, 1-я линия</div>
  <div class="grid g2 mt" style="gap:10px">${[['Аудитория','Офисные работники'],['Пик потока','8–10 и 12–14'],['Поток людей','≈ 2 400 чел/день'],['Аренда за м²','4 200–5 100 ₽'],['Конкуренты в 300 м','2 кофейни'],['Точки притяжения','4 БЦ, метро']].map(([k,v])=>`<div><div class="xs faint">${k}</div><b class="small">${v}</b></div>`).join('')}</div>
  <p class="small muted mt">Высокая плотность офисов и мало мест с посадкой — спрос на утренний кофе и обед не закрыт.</p>
  ${src('2ГИС, Росстат · проверено 27.11.2026')}
  <div class="row mt">${btn('Выбрать','pri sm','check')}${btn('Сравнить','sm')}${btn('Обсудить с ИИ','sm','sparkles')}</div>
 </div>
</div>
<div class="mt">${lock(`<div class="grid g3">${[2,3,4].map(n=>card(`Вариант ${n}`,`<div class="small muted">Пресненский вал · 84%</div><div class="mt">${prog(84)}</div>`)).join('')}</div>`,'Ещё 9 вариантов локации','Подробные карточки, сравнение и анализ конкурентов по каждому месту.','Углублённый отчёт — 1 490 ₽')}</div>`});

screen('demand', { group:'Исследование', title:'Спрос и конкуренты', mod:'М07', ai:{module:'Спрос', msgs:[['ai','Вердикт «Умеренно занята»: 8 кофеен в радиусе 500 м, но 2 закрылись за год — обе без посадки. Ваш формат с посадкой здесь в меньшинстве.']], sugg:['Почему закрылись?','Где слабые места конкурентов?']}, render:()=>`
${ph('Спрос и конкуренты','Вердикт по нише и анализ конкурентов вокруг выбранной локации')}
<div class="card" style="border-color:rgba(245,184,61,.45);background:linear-gradient(160deg,var(--amber-soft),var(--panel) 60%)">
 <div class="row"><div class="ico-box amber lg">${I('gauge')}</div><div><div class="xs amber bold" style="letter-spacing:.06em">ВЕРДИКТ ПО СПРОСУ · БЕСПЛАТНО</div><div class="num" style="font-size:24px">Ниша умеренно занята</div></div><span class="sp"></span><div class="seg"><span>Свободна</span><span class="on">Умеренно</span><span>Перегружена</span></div></div>
 <div class="grid g4 mt">${[['Конкурентов в 500 м','8'],['Плотность','1 на 1 900 жителей'],['Закрылись за год','2'],['Поисковый спрос','+14% за год']].map(([k,v])=>`<div><div class="xs faint">${k}</div><b>${v}</b></div>`).join('')}</div>
 ${src('2ГИС, Яндекс Wordstat · проверено 27.11.2026')}
</div>
<div class="mt">${lock(`<div class="card">${table(['Конкурент','Расстояние','Работает','Рейтинг','Отзывы','Часы','Загрузка'],[['Кофе Хаус','300 м','1 нед.','—','2','8–22',badge('Новый','amber')],['Surf Coffee','420 м','3 года','4,8','612','8–23',badge('Высокая','red')],['Cofix','180 м','5 лет','4,3','1 204','7–23',badge('Средняя')]])}</div>`,'Таблица конкурентов и закрывшиеся точки','Рейтинги, часы работы, загрузка и ссылки на карточки 2ГИС.','Входит в отчёт по локации — 1 490 ₽')}</div>
<div class="grid g2 mt">
 <div class="card"><h3>Поисковый спрос «кофейня рядом»</h3><div class="mt">${lineChart({labels:MONTHS,series:[{data:[62,60,65,68,70,66,64,66,72,76,80,84],color:'var(--red)'}],h:170})}</div>${src('Яндекс Wordstat · ноябрь 2026')}</div>
 <div class="card"><h3>Рынок на маркетплейсах <span class="badge">для онлайн-торговли</span></h3>
 <div class="grid g2 mt" style="gap:10px">${[['Продаж в месяц','≈ 18 400 шт'],['Средняя цена','1 290 ₽'],['Продавцов','312'],['Доля топ-10','46%']].map(([k,v])=>kpi(k,v,'','','est')).join('')}</div>${src('Ozon, Wildberries · через данные площадок')}</div>
</div>`});

screen('idea', { group:'Исследование', title:'Проверка идеи (стартап)', mod:'М07', project:'startup', ai:{module:'Проверка идеи', ctx:STARTUP_CTX, msgs:[['ai','7 интервью из 15. Главная боль у 5 из 7 владельцев кафе — меню не обновляется в агрегаторах. Это сильный сигнал.'],['ai','Рекомендую ещё 8 интервью с сетевыми кафе, чтобы проверить готовность платить от 1 500 ₽/мес.',['Сценарий для сетей']]]}, render:()=>`
${ph('Проверка идеи','Smart Menu · проверяем спрос до разработки', btn('Создать страницу предзаказа','pri','globe'))}
<div class="grid g4">${kpi('Интервью','7 из 15','Рекомендуемых','muted','fact')}${kpi('Подтвердили боль','5 из 7','71%','green','calc')}${kpi('Готовы платить','3 из 7','от 1 500 ₽/мес','muted','fact')}${kpi('Заявки на странице','24','Конверсия 6,1%','green','fact')}</div>
<div class="grid g2 mt">
 <div class="card"><h3>Сценарий интервью<span class="more">Скачать PDF</span></h3>${['Как вы сейчас обновляете меню?','Сколько времени это занимает в неделю?','Что происходит, если цена в агрегаторе устарела?','Пользовались ли вы похожими сервисами?','Сколько готовы платить за автоматизацию?'].map((q,i)=>`<div class="list-item"><span class="num faint" style="width:22px">${i+1}</span><span class="small" style="flex:1">${q}</span></div>`).join('')}<div class="row mt">${btn('Скопировать','sm','copy')}</div></div>
 <div class="card"><h3>Журнал интервью<span class="more">Добавить запись</span></h3>${table(['Кто','Дата','Главная боль','Платить'],[['Кафе «Сад»','20.11','Меню в агрегаторах',badge('Да','green')],['Пекарня «Хлеб»','21.11','Стоп-лист',badge('Нет')],['Бар «Луна»','23.11','Меню в агрегаторах',badge('Да','green')],['Кофейня «Зёрна»','25.11','Фото блюд',badge('Возможно','amber')]])}</div>
</div>
<div class="card mt" style="border-color:var(--red-line)"><div class="row"><div class="ico-box">${I('sparkles')}</div><div><b>Итог проверки: нужно больше данных</b><div class="small muted">Боль подтверждена, готовность платить — пока у 3 из 7. Нужно 8 интервью с сетями.</div></div><span class="sp"></span>${btn('Изменить идею','sm')}${btn('Двигаться дальше','pri sm','arrow-right')}</div></div>`});

screen('suppliers', { group:'Исследование', title:'Поставщики и оборудование', mod:'М29', ai:{module:'Поставщики', msgs:[['ai','Под бюджет 380 000 ₽ на оборудование подходят 3 предложения. У «Кофе-Техники» лучше гарантия и есть лизинг через банк-партнёр.']]}, render:()=>`
${ph('Поставщики и оборудование','Только проверенные поставщики: официальные каталоги и проверка по ИНН', btn('Список закупки','','list'))}
<div class="row" style="margin-bottom:14px">${['Кофемашины','Кофе и обжарка','Молоко','Десерты','Посуда','Мебель'].map((t,i)=>`<span class="chip ${i===0?'on':''}">${t}</span>`).join('')}</div>
<div class="grid g3">${[['Кофе-Техника','Дистрибьютор La Marzocco','от 289 000 ₽','Гарантия 2 года · лизинг','Действует, 9 лет'],['Эспрессо Про','Дистрибьютор Victoria Arduino','от 312 000 ₽','Гарантия 1 год','Действует, 6 лет'],['БарМаркет','Мультибренд','от 245 000 ₽','Б/у с гарантией 6 мес.','Действует, 3 года']].map(([n,t,p,g,st])=>`<div class="card"><div class="row"><div class="ico-box gray">${I('truck')}</div><div><b class="small">${n}</b><div class="xs muted">${t}</div></div><span class="sp"></span>${badge('ИНН проверен','green')}</div>
<div class="num mt" style="font-size:20px">${p}</div><div class="small muted">${g}</div><div class="xs faint mt-s">${I('shield-check')} ФНС через DaData: ${st}</div>${src('Сайт поставщика · 26.11.2026')}
<div class="row mt">${btn('Запросить КП','sm pri')}${btn('Поручить закупщику','sm','bot')}</div></div>`).join('')}</div>`});

screen('strategy', { group:'Запуск', title:'Стратегия', mod:'М08', ai:{module:'Стратегия', msgs:[['ai','Для офисной локации лучше всего работает стратегия «Утренний поток»: предзаказ через бот и абонемент на кофе. Ожидаемые расходы на запуск — 45 000 ₽.'],['me','А если сделать акцент на десертах?'],['ai','Это вторая по силе стратегия, но средний чек вырастет только к обеду. Можно совместить: утро — кофе, после 15:00 — десерты.',['Совместить стратегии']]], sugg:['Анализ цен конкурентов','Предложить свою стратегию']}, render:()=>`
${ph('Стратегия','Стратегии продвижения и ценовая стратегия под ваш проект', btn('Предложить свою','','plus'))}
<div class="card"><h3>Кратко: направления ${badge('Бесплатно','green')}</h3><div class="row wrap mt">${['Утренний поток офисов','Десерты и обед','Абонементы','Своя обжарка как бренд','Доставка в БЦ'].map(t=>`<span class="chip">${t}</span>`).join('')}</div></div>
<div class="grid g3 mt">${[['Утренний поток','Офисные работники 25–40','Telegram-бот предзаказа','45 000 ₽',1],['Десерты и обед','Офис и жители','2ГИС, Яндекс Карты','60 000 ₽'],['Абонемент на кофе','Постоянные гости','Программа лояльности','20 000 ₽']].map(([t,a,c,p,on],i)=>`<div class="card" style="${on?'border-color:var(--red)':''}">${on?badge('Рекомендуем','red'):badge('Стратегия '+(i+1))}<b class="mt-s" style="display:block;font-size:16px">${t}</b>
<div class="small mt-s"><span class="muted">Аудитория:</span> ${a}</div><div class="small"><span class="muted">Канал:</span> ${c}</div><div class="small"><span class="muted">Расходы:</span> ${p} ${vt('est')}</div>
<div class="mt-s small"><span class="green">+</span> быстрый оборот утром<br><span class="red">−</span> слабые выходные</div><div class="row mt">${btn('Выбрать','sm '+(on?'pri':''))}${btn('Изменить','sm ghost')}</div></div>`).join('')}</div>
<div class="mt">${lock(`<div class="grid g3">${[4,5,6].map(n=>card('Стратегия '+n,'<div class="small muted">Аудитория, канал, логика</div>')).join('')}</div>`,'Ещё 6 стратегий и ценовая стратегия','Полная профильная стратегия: около 9 вариантов с расходами и логикой.','Профильная стратегия — 1 990 ₽')}</div>`});

screen('budget', { group:'Запуск', title:'Бюджет и окупаемость', mod:'М08', ai:{module:'Бюджет', msgs:[['ai','Бюджет сходится: нужно 1 423 000 ₽, есть 1 500 000 ₽. Резерв 77 000 ₽ — это 5%, советую поднять до 10% за счёт б/у мебели.',['Пересчитать']]], sugg:['Где сэкономить?','Посчитай точку безубыточности']}, render:()=>{
 const segs=[['Аренда и депозит',360000,'var(--red)'],['Ремонт',300000,'#ff7a83'],['Оборудование',380000,'#8a8a93'],['Первая партия',120000,'var(--amber)'],['Реклама',90000,'var(--blue)'],['Персонал',120000,'var(--green)'],['Регистрация и прочее',53000,'#55555e']];
 const tot=segs.reduce((a,s)=>a+s[1],0);
 return `${ph('Бюджет и окупаемость','Бюджет запуска, калькулятор окупаемости и бизнес-план', btn('Добавить статью','','plus'))}
<div class="grid g3">${kpi('Бюджет','1 500 000 ₽','','','fact')}${kpi('Нужно','1 423 000 ₽','По статьям ниже','muted','calc')}${kpi('Разница','+77 000 ₽','Резерв 5%','green','calc')}</div>
<div class="grid g-1-2 mt"><div class="card" style="display:flex;flex-direction:column;align-items:center">${donut(segs,180,'1,42 млн','нужно на запуск')}<div style="width:100%" class="mt">${segList(segs,tot)}</div></div>
<div class="card"><h3>Калькулятор окупаемости ${badge('Бесплатно','green')}</h3>
<div class="grid g4 mt">${field('Вложения','1 423 000 ₽')}${field('Выручка в месяц','650 000 ₽')}${field('Постоянные расходы','280 000 ₽')}${field('Переменные','22%')}</div>
<div class="grid g3 mt">${kpi('Окупаемость','8–11 мес.','','','calc')}${kpi('Безубыточность','359 000 ₽/мес','','','calc')}${kpi('Прибыль','227 000 ₽/мес','','green','fc')}</div>
<div class="mt">${legend([['Накопленная прибыль','var(--green)'],['Вложения','var(--red)',1]])}</div>
<div class="mt-s">${lineChart({labels:['1','2','3','4','5','6','7','8','9','10','11','12'],series:[{data:[0,60,170,320,490,660,840,1030,1230,1440,1650,1870],color:'var(--green)'},{data:Array(12).fill(1423),color:'var(--red)',dash:1}],h:170,fill:false})}</div>
<div class="xs faint">Расчётный ориентир, не гарантия</div></div></div>
<div class="grid g2 mt">
 <div class="card"><h3>Юнит-экономика <span class="badge">онлайн-торговля</span></h3>${table(['','Ozon','Wildberries','Яндекс Маркет'],[['Цена продажи','1 290 ₽','1 290 ₽','1 290 ₽'],['Комиссия','19%','21%','17%'],['Логистика','95 ₽','78 ₽','110 ₽'],['Прибыль с единицы',`<b class="green">312 ₽</b>`,'296 ₽','318 ₽'],['Маржа','24%','23%','25%']])}</div>
 <div class="card"><h3>Бизнес-план под ключ</h3><p class="small muted mt-s">Документ по разделам с вашими цифрами: рынок, локация, стратегия, бюджет, финансы, риски. Редактирование каждого раздела, экспорт DOCX и PDF.</p>
 <div class="mt">${['Резюме проекта','Анализ рынка и локации','Маркетинг и стратегия','Финансовый план','Риски'].map(t=>`<div class="row small" style="padding:4px 0">${I('file-text','faint')}${t}</div>`).join('')}</div><div class="row mt">${btn('Сгенерировать бизнес-план — 2 990 ₽','pri','sparkles')}</div></div>
</div>`}});

screen('finmodel', { group:'Запуск', title:'Финансовая модель «что если»', mod:'М09', ai:{module:'Финмодель', msgs:[['me','Что если выручка на 30% ниже?'],['ai','В базовом сценарии окупаемость сдвинется с 9 до 17 месяцев, точка безубыточности — на 6-й месяц. Деньги не закончатся, если держать расходы на персонал до 170 000 ₽.',['Сохранить версию']]], sugg:['Что если аренда +20%?','Что если чек +10%?']}, render:()=>`
${ph('Финансовая модель «что если»','Двигайте параметры — графики перестраиваются сразу', btn('Версии · 3','','history')+btn('Экспорт XLSX','','download'))}
<div class="grid g3">${[['Пессимистичный','14–17 мес.','148 000 ₽',''],['Базовый','8–11 мес.','227 000 ₽','on'],['Оптимистичный','6–7 мес.','312 000 ₽','']].map(([t,p,pr,on])=>`<div class="card" style="${on?'border-color:var(--red)':''}"><div class="row"><b>${t}</b><span class="sp"></span>${on?badge('Выбран','red'):''}</div><div class="grid g2 mt"><div><div class="xs faint">Окупаемость</div><div class="num" style="font-size:20px">${p}</div></div><div><div class="xs faint">Прибыль в месяц</div><div class="num" style="font-size:20px">${pr}</div></div></div></div>`).join('')}</div>
<div class="grid g-1-2 mt"><div class="card"><h3>Параметры</h3>${[['Средний чек','340 ₽',55],['Клиентов в день','64',48],['Аренда','180 000 ₽',40],['Зарплаты','190 000 ₽',52],['Закупка, % от выручки','22%',30]].map(([k,v,p])=>`<div style="padding:10px 0"><div class="row small"><span class="muted">${k}</span><span class="sp"></span><b>${v}</b></div><div style="position:relative;margin-top:8px">${prog(p)}<span style="position:absolute;left:${p}%;top:-5px;width:16px;height:16px;border-radius:50%;background:#fff;border:3px solid var(--red);transform:translateX(-50%)"></span></div></div>`).join('')}
<div class="row wrap mt">${['Выручка −30%','Аренда +20%','Чек +10%'].map(t=>`<span class="chip">${t}</span>`).join('')}</div></div>
<div class="card"><div class="row"><h3>Выручка, расходы и прибыль</h3><span class="sp"></span><div class="seg"><span class="on">12 мес.</span><span>24</span><span>36</span></div></div><div class="mt">${legend([['Выручка','var(--red)'],['Расходы','#8a8a93'],['Прибыль','var(--green)']])}</div>
<div class="mt-s">${lineChart({labels:MONTHS,series:[{data:[320,410,480,540,590,620,640,650,660,670,680,690],color:'var(--red)'},{data:[380,400,410,420,425,430,432,436,440,442,446,450],color:'#8a8a93'},{data:[0,10,70,120,165,190,208,214,220,228,234,240],color:'var(--green)'}],h:250})}</div>
<div class="xs faint">Прогноз, не гарантия · сценарий «Базовый»</div></div></div>`});

screen('docs', { group:'Запуск', title:'Документы и регистрация', mod:'М12', ai:{module:'Документы', msgs:[['ai','Для кофейни на старте подходит ИП на УСН «Доходы минус расходы». ООО понадобится, если планируете продавать алкоголь или привлекать инвестора.'],['ai','Коды ОКВЭД: 56.10 — основной, 47.29 и 10.71 — дополнительные.',['Скопировать коды']]], sugg:['ИП или ООО?','Что нужно для Роспотребнадзора?']}, render:()=>`
${ph('Документы и регистрация','Список документов, выбор формы, регистрация через банк и юридические вопросы', btn('Пакет документов — 990 ₽','pri','file-check'))}
<div class="tabs"><span class="on">Документы</span><span>Форма и ОКВЭД</span><span>Регистрация через банк</span><span>Юридические вопросы</span></div>
<div class="grid g-3-2"><div class="card"><h3>Документы для кофейни · ИП · Москва</h3>
${[[1,'Заявление на регистрацию ИП (Р21001)','Обязательно · до открытия','ФНС · nalog.gov.ru'],[1,'Уведомление о переходе на УСН','Обязательно · 30 дней с регистрации','ФНС · nalog.gov.ru'],[0,'Уведомление о начале деятельности','Обязательно · до открытия','Роспотребнадзор · pravo.gov.ru'],[0,'Регистрация ККТ','Обязательно · до первой продажи','ФНС · nalog.gov.ru'],[0,'Договор аренды помещения','Обязательно','Шаблон BusiVerse'],[0,'Программа производственного контроля','Обязательно для общепита','pravo.gov.ru']].map(([d,t,s,src_])=>`<div class="list-item">${chk(d)}<div style="flex:1"><div class="t">${t}</div><div class="s">${s} · ${src_} · актуально на 27.11.2026</div></div>${btn('Подробнее','sm ghost')}</div>`).join('')}</div>
<div><div class="card"><h3>Форма бизнеса ${badge('Бесплатно','green')}</h3><div class="tbl-wrap">${table(['','НПД','ИП','ООО'],[['Сотрудники',I('x','red'),I('check','green'),I('check','green')],['Доход до','2,4 млн','по режиму','по режиму'],['Инвестор',I('x','red'),I('x','red'),I('check','green')],['Итог','—',badge('Рекомендуем','red'),'—']])}</div></div>
<div class="card mt"><h3>Регистрация через банк</h3>${li('landmark','Т-Банк','Бесплатно, онлайн · Партнёр BusiVerse',badge('Отправлена','amber'))}${li('landmark','Сбербанк','Бесплатно, в отделении',btn('Подать','sm'))}</div></div></div>`});

screen('taxes', { group:'Запуск', title:'Налоги', mod:'М13', ai:{module:'Налоги', msgs:[['ai','По вашим цифрам выгоднее УСН «Доходы минус расходы» 15%: налог ≈ 410 000 ₽ в год против 468 000 ₽ на УСН 6%. Разница — из-за высокой доли расходов.']]}, render:()=>`
${ph('Налоговый режим','Сравнение режимов по цифрам вашего проекта')}
<div class="card"><h3>Режимы в России ${badge('Бесплатно','green')}</h3><div class="grid g4 mt">${[['НПД','4–6% · доход до 2,4 млн'],['УСН «Доходы»','6% · до 130 сотрудников'],['УСН «Доходы − расходы»','15% · до 130 сотрудников'],['ОСНО','НДС 20% + НДФЛ/налог на прибыль']].map(([t,s])=>`<div class="card tight"><b class="small">${t}</b><div class="xs muted mt-s">${s}</div></div>`).join('')}</div>${src('ФНС · nalog.gov.ru · проверено 27.11.2026')}</div>
<div class="mt">${lock(`<div class="card">${table(['Режим','Налог в год','Взносы','Итого'],[['УСН 6%','468 000 ₽','53 658 ₽','521 658 ₽'],['УСН 15%','410 000 ₽','53 658 ₽','463 658 ₽'],['ОСНО','—','—','—']])}</div>`,'Подбор налогового режима с расчётом','Сравнение по вашей выручке и расходам, рекомендация и предупреждения.','Рассчитать — 790 ₽')}</div>
<div class="card mt"><h3>Налоговые льготы для IT-компаний <span class="badge">для IT-пути</span></h3><p class="small muted mt-s">Пониженные ставки налога на прибыль и страховых взносов при IT-аккредитации. Условия: доля доходов от IT-деятельности, аккредитация в Минцифры.</p>${src('Минцифры · digital.gov.ru')}</div>`});

screen('tech', { group:'Запуск', title:'Технологии продукта', mod:'М10', project:'startup', ai:{module:'Технологии', ctx:STARTUP_CTX, msgs:[['ai','Для SaaS с веб-кабинетом и ботом проще всего первый вариант: программистов на нём много, серверы обойдутся в 6–9 тыс. ₽ в месяц.']]}, render:()=>`
${ph('Технологии продукта','Smart Menu · веб-сервис + Telegram-бот', btn('Пройти опрос заново','','refresh-cw'))}
<div class="grid g3">${[['Вариант 1 · Популярный','React · Node.js · PostgreSQL','Российское облако','6–9 тыс. ₽/мес','Легко',1],['Вариант 2 · Быстрый старт','Next.js · Supabase','Зарубежный хостинг','3–5 тыс. ₽/мес','Легко'],['Вариант 3 · Надёжный','Vue · Python (Django) · PostgreSQL','Российское облако','8–12 тыс. ₽/мес','Средне']].map(([t,s,h,p,e,on])=>`<div class="card" style="${on?'border-color:var(--red)':''}">${on?badge('Подходит лучше','red'):badge(t.split(' · ')[0])}<b class="mt-s" style="display:block">${t.split(' · ')[1]}</b><div class="small mt-s">${s}</div><div class="xs muted mt-s">Хостинг: ${h}</div>
<div class="grid g2 mt">${kpi('Серверы',p,'','','est')}${kpi('Программисты',e,'','','est')}</div><div class="row mt">${btn('Выбрать','sm '+(on?'pri':''))}${btn('Сравнить','sm ghost')}</div></div>`).join('')}</div>
<div class="grid g2 mt"><div class="card"><h3>Первая версия продукта</h3><div class="grid g2 mt"><div><div class="xs red bold">НУЖНО ДЛЯ ЗАПУСКА</div>${['Загрузка меню','Синхронизация с агрегатором','Стоп-лист','Оплата подписки'].map(t=>`<div class="kcard small" style="margin-top:6px">${I('grip-vertical','faint')} ${t}</div>`).join('')}</div><div><div class="xs faint bold">ПОТОМ</div>${['Аналитика продаж','Фото блюд ИИ','Мобильное приложение'].map(t=>`<div class="kcard small" style="margin-top:6px;opacity:.7">${I('grip-vertical','faint')} ${t}</div>`).join('')}</div></div><div class="row mt">${btn('Создать задачи','pri sm','list-plus')}</div></div>
<div class="card"><h3>Публикация приложения</h3>${[['RuStore',1],['App Store',0],['Google Play',0]].map(([t,d])=>li('smartphone',t,d?'Чек-лист выполнен':'Чек-лист: 4 из 9',d?badge('Готово','green'):badge('В работе','amber'),'gray')).join('')}<div class="banner mt small">${I('server')}Хранение персональных данных — на серверах в России</div></div></div>`});
