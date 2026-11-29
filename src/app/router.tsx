import { lazy, Suspense } from 'react';
import { createBrowserRouter } from 'react-router';
import { ProjectScope } from '@/entities/project/ProjectScope';
import { SessionProvider } from '@/entities/session/SessionProvider';
import { Skeleton } from '@/shared/ui/Skeleton';
import { AppShell } from './shell/AppShell';
import { NotFound, RoleNotReady, RootRedirect } from './pages';

const HomePage = lazy(() => import('@/features/home/HomePage'));
const LoginPage = lazy(() => import('@/features/auth/LoginPage'));

const lazyElement = (node: React.ReactNode) => <Suspense fallback={<Skeleton height={240} />}>{node}</Suspense>;

function Authenticated() {
  return (
    <SessionProvider>
      <AppShell />
    </SessionProvider>
  );
}

/**
 * Таблица маршрутов. Область предпринимателя: /p/:projectId/..., остальные роли: /r/:role/...
 * Каждый новый модуль добавляет свои маршруты сюда (и отмечается в navigation/modules.ts).
 */
export const routes = [
  { path: '/login', element: lazyElement(<LoginPage />) },
  {
    element: <Authenticated />,
    children: [
      { index: true, element: <RootRedirect /> },
      {
        path: 'p/:projectId',
        element: <ProjectScope />,
        children: [{ index: true, element: lazyElement(<HomePage />) }, { path: '*', element: <NotFound /> }],
      },
      { path: 'r/:role/*', element: <RoleNotReady /> },
      { path: '*', element: <NotFound /> },
    ],
  },
];

/** Базовый путь деплоя (GitHub Pages: /имя-репозитория/); без завершающего слэша, как требует роутер. */
const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';

export const createAppRouter = () => createBrowserRouter(routes, { basename });
