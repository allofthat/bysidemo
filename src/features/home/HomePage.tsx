import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useProject } from '@/entities/project/ProjectScope';
import { useSession } from '@/entities/session/SessionProvider';
import { Button } from '@/shared/ui/Button';
import { Icon } from '@/shared/ui/Icon';
import { Skeleton } from '@/shared/ui/Skeleton';
import { AsyncBoundary } from '@/shared/ui/AsyncBoundary';
import { useRegisterScreen } from '@/shared/ui/screenContext';
import { useFormat } from '@/shared/i18n/format';
import { DESKTOP_QUERY, useMediaQuery } from '@/shared/lib/useMediaQuery';
import { useAssistantUi } from '@/features/assistant/uiStore';
import { AdviceBlock, AttentionBlock, GoalsBlock, QuickActionsBlock, RoadmapBlock, StatsBlock, TodayBlock } from './blocks';
import { CustomizeDialog } from './CustomizeDialog';
import { visibleBlocks } from './layout';
import type { BlockId } from './layout';
import { greetingKey } from './metrics';
import { useHomeLayout } from './layoutStore';
import { useHome } from './queries';
import styles from './HomePage.module.css';

const WIDE: ReadonlySet<BlockId> = new Set(['stats', 'roadmap']);

function HomeSkeleton() {
  return (
    <div className={styles.grid}>
      {[0, 1, 2, 3].map((i) => (
        <Skeleton key={i} height={i === 0 ? 120 : 160} className={i === 0 ? styles.wide : undefined} />
      ))}
    </div>
  );
}

/** Главный экран «кабинет за 10 секунд» (ТЗ М02.1). */
export default function HomePage() {
  const { t } = useTranslation();
  const format = useFormat();
  const project = useProject();
  const { account } = useSession();
  const query = useHome(project.id);
  const desktop = useMediaQuery(DESKTOP_QUERY);
  const openAssistant = useAssistantUi((s) => s.openFor);
  const [layout, setLayout] = useHomeLayout(project.id);
  const [customizing, setCustomizing] = useState(false);
  useRegisterScreen('home');

  const render = (id: BlockId, home: NonNullable<typeof query.data>) => {
    switch (id) {
      case 'stats': return <StatsBlock home={home} />;
      case 'roadmap': return <RoadmapBlock home={home} />;
      case 'today': return <TodayBlock home={home} projectId={project.id} />;
      case 'goals': return <GoalsBlock home={home} />;
      case 'attention': return <AttentionBlock home={home} />;
      case 'advice': return <AdviceBlock home={home} projectId={project.id} />;
      case 'quick': return <QuickActionsBlock onAskAi={() => openAssistant(desktop)} />;
    }
  };

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>{`${t(`home.greeting.${greetingKey(format.hour())}`)}, ${account.name}`}</h1>
          <p className={styles.status}>{t('home.status', { project: project.name, stage: project.stageName })}</p>
        </div>
        <Button icon={<Icon name="sliders" size={16} />} onClick={() => setCustomizing(true)}>
          {t('home.customize')}
        </Button>
      </header>

      <AsyncBoundary query={query} skeleton={<HomeSkeleton />} staleAsOf={(home) => home.staleAsOf}>
        {(home) => (
          <div className={styles.grid}>
            {visibleBlocks(layout).map((id) => (
              <div key={id} className={WIDE.has(id) ? styles.wide : undefined}>
                {render(id, home)}
              </div>
            ))}
          </div>
        )}
      </AsyncBoundary>

      <CustomizeDialog open={customizing} onClose={() => setCustomizing(false)} layout={layout} onChange={setLayout} />
    </div>
  );
}
