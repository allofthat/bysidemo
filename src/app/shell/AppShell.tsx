import { Outlet } from 'react-router';
import { useTranslation } from 'react-i18next';
import { AssistantPanel } from '@/features/assistant/AssistantPanel';
import { useAssistantUi } from '@/features/assistant/uiStore';
import { useSession } from '@/entities/session/SessionProvider';
import { Banner } from '@/shared/ui/Banner';
import { Dialog } from '@/shared/ui/Dialog';
import { ToastViewport } from '@/shared/ui/toast';
import { DESKTOP_QUERY, useMediaQuery } from '@/shared/lib/useMediaQuery';
import { isMiniApp } from '@/shared/platform/platform';
import { BottomNav } from './BottomNav';
import { DemoBanner } from './DemoBanner';
import { ResizeHandle } from './ResizeHandle';
import { SideNav } from './SideNav';
import { TopBar } from './TopBar';
import { currentPlatform } from './useNav';
import { useUiPrefs } from './uiPrefs';
import styles from './AppShell.module.css';

/**
 * Общая раскладка (ТЗ М00.2–М00.3): на десктопе верхняя панель, левое меню, основная область
 * и панель помощника справа; на мобильном и в мини-приложениях — нижняя панель и шторка помощника.
 */
export function AppShell() {
  const { t } = useTranslation();
  const { account } = useSession();
  const wide = useMediaQuery(DESKTOP_QUERY);
  const desktop = wide && !isMiniApp(currentPlatform);
  const { navCollapsed, toggleNav } = useUiPrefs();
  const { panelOpen, panelWidth, sheetOpen, setPanelOpen, setPanelWidth, setSheetOpen, openFor } = useAssistantUi();

  const main = (
    <main id="main" className={styles.main}>
      <DemoBanner />
      {account.isMinor && <Banner icon="info">{t('guards.minorBanner')}</Banner>}
      <Outlet />
    </main>
  );

  if (!desktop) {
    return (
      <div className={styles.mobile}>
        <a className="sr-only" href="#main">{t('common.skipToContent')}</a>
        <TopBar desktop={false} showAssistantToggle={false} onOpenAssistant={() => openFor(false)} />
        {main}
        <BottomNav onOpenAssistant={() => openFor(false)} />
        <Dialog open={sheetOpen} onClose={() => setSheetOpen(false)} title={t('assistant.title')} variant="sheet" showHeader={false}>
          <AssistantPanel onCollapse={() => setSheetOpen(false)} />
        </Dialog>
        <ToastViewport />
      </div>
    );
  }

  return (
    <div
      className={styles.desktop}
      style={{
        gridTemplateColumns: `${navCollapsed ? 'var(--sidenav-w-collapsed)' : 'var(--sidenav-w)'} minmax(0, 1fr) ${panelOpen ? `${panelWidth}px` : '0px'}`,
      }}
    >
      <a className="sr-only" href="#main">{t('common.skipToContent')}</a>
      <div className={styles.top}>
        <TopBar
          desktop
          showAssistantToggle={!panelOpen}
          onOpenAssistant={() => setPanelOpen(true)}
          onToggleNav={toggleNav}
          navCollapsed={navCollapsed}
        />
      </div>
      <aside className={styles.side}>
        <SideNav collapsed={navCollapsed} />
      </aside>
      {main}
      {panelOpen && (
        <aside className={styles.assistant}>
          <ResizeHandle width={panelWidth} onChange={setPanelWidth} />
          <AssistantPanel onCollapse={() => setPanelOpen(false)} />
        </aside>
      )}
      <ToastViewport />
    </div>
  );
}
