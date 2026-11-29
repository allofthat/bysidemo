import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useContextStore } from '@/entities/session/contextStore';
import { useAssistantUi } from '@/features/assistant/uiStore';
import { useChatStore } from '@/features/assistant/chatStore';
import { useLayoutStore } from '@/features/home/layoutStore';
import { useScenario } from '@/shared/api/mock/scenario';
import { i18n } from '@/shared/i18n';
import { useLocaleStore } from '@/shared/i18n/locale';
import { renderApp, setViewport } from '@/test/utils';

beforeEach(async () => {
  localStorage.clear();
  setViewport(true);
  useScenario.getState().reset();
  useChatStore.setState({ messages: [], ownerId: null });
  useLayoutStore.setState({ byProject: {} });
  useContextStore.getState().reset();
  useAssistantUi.setState({ panelOpen: true, sheetOpen: false });
  useLocaleStore.setState({ locale: 'ru' });
  await i18n.changeLanguage('ru');
});

describe('главный экран (М02) в оболочке', () => {
  it('открывает последний проект и показывает все блоки', async () => {
    renderApp('/');
    expect(await screen.findByRole('heading', { level: 1 })).toHaveTextContent('Демо-пользователь');
    for (const name of ['Ключевые цифры', 'Дорожная карта', 'Сегодня', 'Цели', 'Внимание', 'Совет дня']) {
      expect(await screen.findByRole('heading', { name })).toBeInTheDocument();
    }
  });

  it('форматирует деньги по локали и помечает расчёт и оценку', async () => {
    renderApp('/p/demo-business');
    expect(await screen.findByText(/1\s000\s000\s₽/)).toBeInTheDocument();
    expect(screen.getAllByText('Расчёт').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Оценка').length).toBeGreaterThan(0);
  });

  it('набор ключевых цифр зависит от пути проекта', async () => {
    renderApp('/p/demo-startup');
    expect(await screen.findByText('Активные пользователи')).toBeInTheDocument();
    expect(screen.queryByText('До открытия')).not.toBeInTheDocument();
  });

  it('отмечает задачу выполненной прямо на главном экране', async () => {
    renderApp('/p/demo-business');
    const box = await screen.findByRole('checkbox', { name: /Демо-задача: обновить бюджет запуска/ });
    expect(box).not.toBeChecked();
    await userEvent.click(box);
    await waitFor(() => expect(screen.getByRole('checkbox', { name: /Вернуть в работу: Демо-задача: обновить бюджет/ })).toBeChecked());
  });

  it('«Сделать» превращает совет в задачу', async () => {
    renderApp('/p/demo-business');
    await userEvent.click(await screen.findByRole('button', { name: 'Сделать' }));
    expect(await screen.findByRole('checkbox', { name: /Демо-совет/ })).toBeInTheDocument();
    expect(await screen.findByText('Совет на сегодня закончился')).toBeInTheDocument();
  });

  it('блок «Внимание» нельзя скрыть, остальные можно', async () => {
    renderApp('/p/demo-business');
    await userEvent.click(await screen.findByRole('button', { name: 'Настроить главный экран' }));
    const dialog = await screen.findByRole('dialog');
    expect(within(dialog).getByRole('checkbox', { name: /блок «Внимание»/ })).toBeDisabled();
    await userEvent.click(within(dialog).getByRole('checkbox', { name: 'Скрыть блок «Цели»' }));
    await waitFor(() => expect(screen.queryByRole('heading', { name: 'Цели' })).not.toBeInTheDocument());
  });

  it('несуществующий проект ведёт в первый доступный', async () => {
    const { router } = renderApp('/p/unknown');
    await waitFor(() => expect(router.state.location.pathname).toBe('/p/demo-business'));
  });

  it('без входа отправляет на экран входа', async () => {
    const { router } = renderApp('/', { startSignedIn: false });
    await waitFor(() => expect(router.state.location.pathname).toBe('/login'));
  });
});

describe('меню и профили', () => {
  it('показывает только реализованные разделы', async () => {
    renderApp('/p/demo-business');
    const nav = await screen.findByRole('navigation', { name: 'Основная навигация' });
    expect(within(nav).getAllByRole('link').map((l) => l.textContent)).toEqual(['Главная']);
  });

  it('профиль на проверке выбрать нельзя', async () => {
    renderApp('/p/demo-business');
    await userEvent.click(await screen.findByRole('button', { name: 'Меню аккаунта' }));
    const investor = await screen.findByRole('button', { name: /Инвестор/ });
    expect(investor).toBeDisabled();
    expect(investor).toHaveTextContent('На проверке');
  });

  it('переключатель проектов меняет адрес', async () => {
    const { router } = renderApp('/p/demo-business');
    await userEvent.click(await screen.findByRole('button', { name: 'Проект' }));
    await userEvent.click(await screen.findByRole('link', { name: /сервис записи/ }));
    await waitFor(() => expect(router.state.location.pathname).toBe('/p/demo-startup'));
  });

  it('на мобильном есть нижняя панель с кнопкой «ИИ»', async () => {
    setViewport(false);
    renderApp('/p/demo-business');
    const nav = await screen.findByRole('navigation', { name: 'Нижняя навигация' });
    expect(within(nav).getByRole('button', { name: 'ИИ' })).toBeInTheDocument();
    expect(within(nav).getByRole('button', { name: 'Ещё' })).toBeInTheDocument();
  });
});

describe('ИИ-помощник (М03)', () => {
  it('знает экран и проект, отвечает и показывает остаток лимита', async () => {
    renderApp('/p/demo-business', { assistantLimit: 3 });
    const panel = await screen.findByRole('region', { name: 'ИИ-помощник' });
    expect(await within(panel).findByText('Сейчас: Главная, проект Демо-проект: кофейня')).toBeInTheDocument();
    expect(await within(panel).findByText('Осталось 3 из 3 сегодня')).toBeInTheDocument();

    await userEvent.type(within(panel).getByLabelText('Сообщение помощнику'), 'Привет{Enter}');
    expect(await within(panel).findByText(/Демо-режим: ИИ-помощник не подключён/)).toBeInTheDocument();
    expect(await within(panel).findByText('Осталось 2 из 3 сегодня')).toBeInTheDocument();
  });

  it('при исчерпании лимита блокирует ввод и открывает окно оплаты', async () => {
    renderApp('/p/demo-business', { assistantLimit: 1 });
    const panel = await screen.findByRole('region', { name: 'ИИ-помощник' });
    await userEvent.click(await within(panel).findByRole('button', { name: 'С чего начать сегодня?' }));
    const increase = await within(panel).findByRole('button', { name: 'Увеличить лимит' });
    expect(within(panel).queryByLabelText('Сообщение помощнику')).not.toBeInTheDocument();
    await userEvent.click(increase);
    expect(await screen.findByText('Больше сообщений ИИ-помощнику')).toBeInTheDocument();
  });

  it('панель сворачивается и открывается снова', async () => {
    renderApp('/p/demo-business');
    await userEvent.click(await screen.findByRole('button', { name: 'Свернуть помощника' }));
    expect(screen.queryByRole('region', { name: 'ИИ-помощник' })).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Открыть ИИ-помощника' }));
    expect(await screen.findByRole('region', { name: 'ИИ-помощник' })).toBeInTheDocument();
  });
});

describe('вход (М01.2)', () => {
  it('вход по телефону и коду ведёт на главный экран', async () => {
    const { router } = renderApp('/login', { startSignedIn: false });
    await userEvent.type(await screen.findByLabelText('Номер телефона'), '9001234567');
    await userEvent.click(screen.getByRole('button', { name: 'Получить код' }));
    await userEvent.type(await screen.findByLabelText('Код из SMS'), '123456');
    await userEvent.click(screen.getByRole('button', { name: 'Войти' }));
    expect(await screen.findByText('Неверный код. Проверьте и повторите.')).toBeInTheDocument();

    await userEvent.clear(screen.getByLabelText('Код из SMS'));
    await userEvent.type(screen.getByLabelText('Код из SMS'), '000000');
    await userEvent.click(screen.getByRole('button', { name: 'Войти' }));
    await waitFor(() => expect(router.state.location.pathname).toBe('/p/demo-business'));
  });

  it('таймер повторной отправки блокирует кнопку', async () => {
    renderApp('/login', { startSignedIn: false });
    await userEvent.type(await screen.findByLabelText('Номер телефона'), '9001234567');
    await userEvent.click(screen.getByRole('button', { name: 'Получить код' }));
    expect(await screen.findByRole('button', { name: /Отправить код повторно через 60 с/ })).toBeDisabled();
  });
});

describe('состояния экрана на демо-сценариях (М00.4)', () => {
  it('пусто: объясняет, почему пусто', async () => {
    useScenario.getState().set({ home: 'empty' });
    renderApp('/p/demo-business');
    expect(await screen.findByText('На сегодня задач нет')).toBeInTheDocument();
    expect(screen.getByText('Целей пока нет')).toBeInTheDocument();
    expect(screen.getByText('Всё спокойно')).toBeInTheDocument();
  });
  it('ошибка: понятный текст без кодов и «Повторить», после исправления данные возвращаются', async () => {
    useScenario.getState().set({ home: 'error' });
    renderApp('/p/demo-business');
    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent('Сервис временно не отвечает');
    expect(alert).not.toHaveTextContent('503');
    useScenario.getState().set({ home: 'normal' });
    await userEvent.click(within(alert).getByRole('button', { name: 'Повторить' }));
    expect(await screen.findByRole('heading', { name: 'Ключевые цифры' })).toBeInTheDocument();
  });
  it('источник недоступен: показывает дату актуальности и сохранённые данные', async () => {
    useScenario.getState().set({ home: 'stale' });
    renderApp('/p/demo-business');
    expect(await screen.findByText(/Данные на 1 нояб\. 2026/)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Ключевые цифры' })).toBeInTheDocument();
  });
  it('переключатель сценариев меняет состояние на лету', async () => {
    renderApp('/p/demo-business');
    await screen.findByRole('heading', { name: 'Ключевые цифры' });
    await userEvent.click(screen.getByRole('button', { name: 'Сценарии' }));
    await userEvent.selectOptions(await screen.findByLabelText('Состояние главного экрана'), 'empty');
    expect(await screen.findByText('На сегодня задач нет')).toBeInTheDocument();
  });
});

describe('доверие к данным (М00.5–М00.6)', () => {
  it('«Откуда эта цифра?» показывает источник, дату и пояснение', async () => {
    renderApp('/p/demo-business');
    await userEvent.click(await screen.findByRole('button', { name: 'Откуда эта цифра?' }));
    const dialog = await screen.findByRole('dialog', { name: 'Откуда эта цифра' });
    expect(within(dialog).getByText('Демо-источник')).toBeInTheDocument();
    expect(within(dialog).getByText(/Демо-пояснение: оценка по срокам/)).toBeInTheDocument();
  });
  it('у расчёта есть кнопка «Как посчитано»', async () => {
    renderApp('/p/demo-business');
    await userEvent.click(await screen.findByRole('button', { name: 'Как посчитано' }));
    expect(await screen.findByText(/Демо-формула: бюджет минус потраченное/)).toBeInTheDocument();
  });
});

describe('режим 14–17 лет и статусы профилей (М01.3, М01.7)', () => {
  it('без согласия родителя показывает экран согласия, а не кабинет', async () => {
    useScenario.getState().set({ age: 'minor_no_consent' });
    renderApp('/');
    expect(await screen.findByText('Нужно согласие родителя')).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Ключевые цифры' })).not.toBeInTheDocument();
  });
  it('с согласием родителя кабинет доступен, виден баннер, роль инвестора закрыта «с 18 лет»', async () => {
    useScenario.getState().set({ age: 'minor_consented', investorStatus: 'active' });
    renderApp('/p/demo-business');
    expect(await screen.findByText(/Режим 14–17 лет/)).toBeInTheDocument();
    await userEvent.click(await screen.findByRole('button', { name: 'Меню аккаунта' }));
    const investor = await screen.findByRole('button', { name: /Инвестор/ });
    expect(investor).toBeDisabled();
    expect(investor).toHaveTextContent('Доступно с 18 лет');
  });
  it('отклонённый профиль показывает статус и недоступен', async () => {
    useScenario.getState().set({ investorStatus: 'rejected' });
    renderApp('/p/demo-business');
    await userEvent.click(await screen.findByRole('button', { name: 'Меню аккаунта' }));
    const investor = await screen.findByRole('button', { name: /Инвестор/ });
    expect(investor).toBeDisabled();
    expect(investor).toHaveTextContent('Профиль отклонён');
  });
  it('активный профиль инвестора доступен для выбора', async () => {
    useScenario.getState().set({ investorStatus: 'active' });
    renderApp('/p/demo-business');
    await userEvent.click(await screen.findByRole('button', { name: 'Меню аккаунта' }));
    expect(await screen.findByRole('button', { name: /Инвестор/ })).toBeEnabled();
  });
});

describe('языки СНГ (М44)', () => {
  it('меняет язык вручную, недостающие ключи берутся из русского', async () => {
    renderApp('/p/demo-business');
    await userEvent.click(await screen.findByRole('button', { name: 'Меню аккаунта' }));
    await userEvent.selectOptions(await screen.findByLabelText('Язык интерфейса'), 'be');
    expect(await screen.findAllByText('Разлік')).not.toHaveLength(0);
    expect(document.documentElement.lang).toBe('be');
    expect(screen.getByRole('heading', { name: 'Ключевые цифры' })).toBeInTheDocument();
  });
});

describe('ИИ: сохранить как выбранный вариант (М03.3)', () => {
  it('сохраняет вариант в проект после подтверждения', async () => {
    renderApp('/p/demo-business');
    const panel = await screen.findByRole('region', { name: 'ИИ-помощник' });
    await userEvent.type(await within(panel).findByLabelText('Сообщение помощнику'), 'Привет{Enter}');
    await userEvent.click(await within(panel).findByRole('button', { name: 'Сохранить как выбранный вариант?' }));
    expect(await within(panel).findByText('Сохранено в проект')).toBeInTheDocument();
  });
});
