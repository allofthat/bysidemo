import { useTranslation } from 'react-i18next';
import type { AssistantReply } from '@/shared/api/contracts/assistant';
import { SourceBadge } from '@/shared/ui/SourceBadge';
import { Button } from '@/shared/ui/Button';
import { Badge } from '@/shared/ui/Badge';
import styles from './ReplyView.module.css';

/** Отображение ответа по режиму (ТЗ М03.3). */
export function ReplyView({ reply, onQuickReply }: { reply: AssistantReply; onQuickReply?: (text: string) => void }) {
  const { t } = useTranslation();
  return (
    <div className={styles.reply}>
      {reply.mode === 'INSUFFICIENT_DATA' && <Badge tone="warning">{t('assistant.modes.insufficientData')}</Badge>}
      {reply.mode === 'CONFLICTING_SOURCES' && <Badge tone="warning">{t('assistant.modes.conflicting')}</Badge>}
      {reply.mode === 'OUT_OF_SCOPE' && <Badge>{t('assistant.modes.outOfScope')}</Badge>}
      {reply.mode === 'CALCULATION' && <Badge tone="info">{t('assistant.modes.calculation')}</Badge>}

      <p className={styles.text}>{reply.text}</p>

      {reply.mode === 'ANSWER_WITH_SOURCE' && (
        <ul className={styles.list}>
          {reply.sources.map((source) => (
            <li key={`${source.name}-${source.checkedAt}`}>
              <SourceBadge source={source} />
            </li>
          ))}
        </ul>
      )}
      {reply.mode === 'CALCULATION' && (
        <table className={styles.table}>
          <tbody>
            {reply.rows.map((row) => (
              <tr key={row.label}>
                <th scope="row">{row.label}</th>
                <td>{row.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {reply.mode === 'CLARIFY' && onQuickReply && (
        <div className={styles.chips}>
          {reply.quickReplies.map((quick) => (
            <Button key={quick} onClick={() => onQuickReply(quick)}>
              {quick}
            </Button>
          ))}
        </div>
      )}
      {reply.mode === 'INSUFFICIENT_DATA' && (
        <div>
          <p className={styles.caption}>{t('assistant.modes.missing')}</p>
          <ul className={styles.bullets}>
            {reply.missing.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      )}
      {reply.mode === 'CONFLICTING_SOURCES' && (
        <ul className={styles.list}>
          {reply.variants.map((variant) => (
            <li key={`${variant.source.name}-${variant.value}`}>
              <strong>{variant.value}</strong> <SourceBadge source={variant.source} />
            </li>
          ))}
        </ul>
      )}
      {reply.mode === 'HANDOFF' && (
        <p className={styles.caption}>
          {t('assistant.modes.handoff')} {t(`assistant.modes.handoffTarget.${reply.target}`)}
        </p>
      )}
    </div>
  );
}
