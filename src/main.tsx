import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router';
import '@/shared/ui/base.css';
import '@/shared/i18n';
import { createGateway } from '@/shared/api';
import { startLocaleSync } from '@/shared/i18n/locale';
import { startThemeSync } from '@/shared/ui/theme';
import { Providers } from '@/app/Providers';
import { createAppRouter } from '@/app/router';

startThemeSync();
startLocaleSync();
const gateway = createGateway();
const router = createAppRouter();

const root = document.getElementById('root');
if (!root) throw new Error('Не найден #root');

createRoot(root).render(
  <StrictMode>
    <Providers gateway={gateway}>
      <RouterProvider router={router} />
    </Providers>
  </StrictMode>,
);
