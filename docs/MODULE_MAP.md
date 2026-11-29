# Карта модулей ТЗ М00–М44 (сверена с текстом ТЗ v3.0)

Нумерация и названия взяты **из самого ТЗ**. Карта из пакета Gemini (`docs/gemini-handoff/MODULE_MAP_M00_M44.md`) содержала ошибки нумерации — см. `GEMINI_MERGE_AUDIT.md`.

Статус: ⬜ не начат · 🟡 частично · ✅ готов.

| Модуль | Название по ТЗ | Слой / папка | Экраны прототипа (id) | Статус |
|---|---|---|---|---|
| М00 | Общие требования к интерфейсу | `shared/ui, app/shell` | mobile | 🟡 фундамент: токены, состояния, доверие к данным, адаптив |
| М01 | Аккаунт, вход, профили и роли | `features/auth, entities/session` | register, settings | 🟡 вход по SMS, профили, статусы, режим 14–17 (гарды + экран согласия); нет регистрации, 2FA, Т-ID/Сбер ID, «Мои дети» |
| М02 | Главный экран и проекты | `features/home, entities/project` | home, home-after, create | 🟡 главный экран, переключатель проектов; нет создания проекта и «после запуска» |
| М03 | ИИ-помощник | `features/assistant` | — | 🟡 панель, 8 режимов ответа, лимит, сохранение варианта; нет голоса, вложений, истории |
| М04 | Анкета и выбор пути | `features/onboarding` | online-dir, anketa, franchise-cat | ⬜ |
| М05 | Дорожная карта | `features/roadmap` | roadmap | ⬜ |
| М06 | Рынок и локация | `features/research` | location | ⬜ |
| М07 | Спрос, конкуренты и проверка идеи | `features/research` | demand, idea | ⬜ |
| М08 | Стратегия, бюджет и окупаемость | `features/launch` | strategy, budget | ⬜ |
| М09 | Финансовое моделирование | `features/launch` | finmodel | ⬜ |
| М10 | Технологии продукта (IT-бизнес и стартап) | `features/launch` | tech | ⬜ |
| М11 | Контакты | `features/contacts` | contacts | ⬜ |
| М12 | Документы, регистрация и юридические консультации | `features/launch` | docs | ⬜ |
| М13 | Налоговый режим | `features/launch` | taxes | ⬜ |
| М14 | Юридический и налоговый календарь, изменения законов | `features/calendar` | calendar | ⬜ |
| М15 | Найм | `features/team` | hiring | ⬜ |
| М16 | Команда | `features/team` | team | ⬜ |
| М17 | Задачи и проекты | `features/tasks` | tasks | ⬜ |
| М18 | Цели и стратегия | `features/goals` | goals | ⬜ |
| М19 | Сайты | `features/sales` | sites | ⬜ |
| М20 | Биржа исполнителей | `features/exchange` | market | ⬜ |
| М21 | Дизайн | `features/sales` | design | ⬜ |
| М22 | Маркетинг | `features/sales` | marketing | ⬜ |
| М23 | CRM, лояльность и рассылки | `features/sales` | crm | ⬜ |
| М24 | Аналитика | `features/analytics` | analytics | ⬜ |
| М25 | Мониторинг конкурентов | `features/analytics` | monitoring | ⬜ |
| М26 | Рост: масштабирование, своя франшиза, маркетплейсы, онлайн-направление | `features/growth` | growth | ⬜ |
| М27 | Финансирование: пакет для инвестора, гранты, акселераторы, инвесторы | `features/funding` | funding | ⬜ |
| М28 | Банки-партнёры | `features/funding` | banks | ⬜ |
| М29 | Поставщики и оборудование | `features/research` | suppliers | ⬜ |
| М30 | Реклама | `features/sales` | ads | ⬜ |
| М31 | Карточка бизнеса и видимость | `features/sales` | card | ⬜ |
| М32 | Мессенджер | `features/messenger` | messages | ⬜ |
| М33 | Безопасность: проверка ссылок, проверка контрагентов, жалобы | `features/safety` | security | ⬜ |
| М34 | ИИ-сотрудники | `features/ai-employees` | aiteam, ai-emp | ⬜ |
| М35 | Боты Telegram и MAX, мини-приложения, уведомления | `app/shell, shared/platform` | mobile | ⬜ |
| М36 | Обучение | `features/learning` | learning | ⬜ |
| М37 | Продажа и закрытие бизнеса | `features/growth` | sale | ⬜ |
| М38 | Консультации экспертов | `features/experts` | experts | ⬜ |
| М39 | Интерфейсы ролей | `features/roles (/r/:role/*)` | inv-home, inv-search, inv-deals, inv-portfolio, ex-home, ex-deals, ex-profile, fr-home, exp-home, seek-home, adv-home, partner-home | ⬜ |
| М40 | Тарифы, оплата и рефералы | `features/billing, shared/ui/Paywall*` | plans | 🟡 только окно «Платная функция»; нет оплаты |
| М41 | Админ-панель | `features/admin (/admin/*, отдельный вход, 2FA)` | adm-home, adm-verify, adm-refs, adm-sources | ⬜ |
| М42 | Модуль клиентской базы партнёра | `features/sales + флаг config.features.partnerClientBase` | — | ⬜ |
| М43 | Персональные данные в интерфейсе | `features/privacy` | — | ⬜ |
| М44 | Языки, страны и валюты | `shared/i18n, entities/config` | — | 🟡 8 языков (частичные переводы Gemini, нужна вычитка), выбор вручную, Intl; нет выбора страны/валюты в анкете |
