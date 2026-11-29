import { useTranslation } from 'react-i18next';
import type { HomeDto } from '@/shared/api/contracts/project';
import { useFormat } from '@/shared/i18n/format';
import { Badge } from '@/shared/ui/Badge';
import { Button } from '@/shared/ui/Button';
import { Card } from '@/shared/ui/Card';
import { EmptyState } from '@/shared/ui/EmptyState';
import { Icon } from '@/shared/ui/Icon';
import { ProgressBar } from '@/shared/ui/ProgressBar';
import { SourceBadge } from '@/shared/ui/SourceBadge';
import { FormulaButton } from '@/shared/ui/FormulaButton';
import { ValueTypeBadge } from '@/shared/ui/ValueTypeBadge';
import { formatMetric } from './metrics';
import { useAdviceActions, useSetTaskDone } from './queries';
import styles from './blocks.module.css';

export function StatsBlock({ home }: { home: HomeDto }) {
  const { t } = useTranslation();
  const format = useFormat();
  return (
    <Card title={t('home.blocks.stats')} headingId="home-stats">
      <ul className={styles.stats}>
        {home.stats.map((stat) => (
          <li key={stat.kind} className={styles.stat}>
            <span className={styles.statLabel}>{t(`home.stats.${stat.kind}`)}</span>
            <span className={styles.statValue}>{formatMetric(stat.value, format, t)}</span>
            <ValueTypeBadge type={stat.valueType} />
            {stat.valueType === 'calculation' && stat.formulaHint && <FormulaButton hint={stat.formulaHint} />}
            {stat.deltaPercent !== undefined && (
              <span className={styles.delta}>
                {t(stat.deltaPercent >= 0 ? 'home.stats.deltaUp' : 'home.stats.deltaDown', {
                  value: format.percent(Math.abs(stat.deltaPercent)),
                })}
              </span>
            )}
            {stat.source && <SourceBadge source={stat.source} />}
          </li>
        ))}
      </ul>
    </Card>
  );
}

export function RoadmapBlock({ home }: { home: HomeDto }) {
  const { t } = useTranslation();
  const format = useFormat();
  return (
    <Card title={t('home.blocks.roadmap')} headingId="home-roadmap">
      <ProgressBar value={home.overallProgressPercent} label={t('home.roadmap.progress', { value: format.percent(home.overallProgressPercent) })} />
      <ol className={styles.stages}>
        {home.stages.map((stage) => {
          const current = stage.id === home.currentStageId;
          return (
            <li key={stage.id} className={styles.stage} aria-current={current ? 'step' : undefined}>
              <span className={styles.stageName}>{stage.name}</span>
              <Badge tone={stage.status === 'done' ? 'success' : current ? 'primary' : 'neutral'}>
                {current ? t('home.roadmap.current') : t(`home.roadmap.statuses.${stage.status}`)}
              </Badge>
              <span className={styles.stagePercent}>{format.percent(stage.progressPercent)}</span>
            </li>
          );
        })}
      </ol>
    </Card>
  );
}

export function TodayBlock({ home, projectId }: { home: HomeDto; projectId: string }) {
  const { t } = useTranslation();
  const format = useFormat();
  const setDone = useSetTaskDone(projectId);
  return (
    <Card title={t('home.blocks.today')} headingId="home-today">
      {home.today.length === 0 ? (
        <EmptyState title={t('home.today.emptyTitle')} text={t('home.today.emptyText')} />
      ) : (
        <ul className={styles.tasks}>
          {home.today.map((task) => (
            <li key={task.id} className={styles.task}>
              <input
                type="checkbox"
                className={styles.check}
                checked={task.done}
                aria-label={t(task.done ? 'home.today.markUndone' : 'home.today.markDone', { title: task.title })}
                onChange={(event) => setDone.mutate({ taskId: task.id, done: event.target.checked })}
              />
              <span className={task.done ? styles.done : undefined}>{task.title}</span>
              {task.overdue && !task.done && <Badge tone="danger">{t('home.today.overdue')}</Badge>}
              <span className={styles.due}>{format.date(task.dueDate)}</span>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}

export function GoalsBlock({ home }: { home: HomeDto }) {
  const { t } = useTranslation();
  const format = useFormat();
  return (
    <Card title={t('home.blocks.goals')} headingId="home-goals">
      {home.goals.length === 0 ? (
        <EmptyState title={t('home.goals.emptyTitle')} text={t('home.goals.emptyText')} />
      ) : (
        <ul className={styles.goals}>
          {home.goals.map((goal) => (
            <li key={goal.id} className={styles.goal}>
              <div className={styles.goalHead}>
                <span>{goal.title}</span>
                <span className={styles.stagePercent}>{format.percent(goal.progressPercent)}</span>
              </div>
              <ProgressBar value={goal.progressPercent} label={goal.title} />
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}

export function AttentionBlock({ home }: { home: HomeDto }) {
  const { t } = useTranslation();
  return (
    <Card title={t('home.blocks.attention')} headingId="home-attention">
      {home.attention.length === 0 ? (
        <EmptyState title={t('home.attention.emptyTitle')} text={t('home.attention.emptyText')} />
      ) : (
        <ul className={styles.attention}>
          {home.attention.map((item) => (
            <li key={item.id} className={styles.alert}>
              <Icon name="alert" size={18} />
              <span className={styles.alertText}>{item.title}</span>
              <Badge tone="warning">{t(`home.attention.kinds.${item.kind}`)}</Badge>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}

export function AdviceBlock({ home, projectId }: { home: HomeDto; projectId: string }) {
  const { t } = useTranslation();
  const { accept, dismiss } = useAdviceActions(projectId);
  const advice = home.advice;
  return (
    <Card title={t('home.blocks.advice')} headingId="home-advice">
      {advice ? (
        <>
          <p>{advice.text}</p>
          <div className={styles.actions}>
            <Button variant="primary" busy={accept.isPending} disabled={dismiss.isPending} onClick={() => accept.mutate(advice.id)}>
              {t('home.advice.do')}
            </Button>
            <Button busy={dismiss.isPending} disabled={accept.isPending} onClick={() => dismiss.mutate(advice.id)}>
              {t('home.advice.dismiss')}
            </Button>
          </div>
        </>
      ) : (
        <EmptyState title={t('home.advice.emptyTitle')} text={t('home.advice.emptyText')} />
      )}
    </Card>
  );
}

/** Быстрые действия (ТЗ М02.1). Остальные кнопки появятся вместе с модулями М24, М17 и экраном создания проекта. */
export function QuickActionsBlock({ onAskAi }: { onAskAi: () => void }) {
  const { t } = useTranslation();
  return (
    <Card title={t('home.blocks.quick')} headingId="home-quick">
      <div className={styles.actions}>
        <Button icon={<Icon name="sparkles" size={16} />} onClick={onAskAi}>
          {t('home.quick.askAi')}
        </Button>
      </div>
    </Card>
  );
}
