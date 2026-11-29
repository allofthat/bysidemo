import { useEffect, useRef, useState } from 'react';
import type { FormEvent, KeyboardEvent } from 'react';
import { useMutation } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { useCurrentProject } from '@/entities/project/useCurrentProject';
import { useSession } from '@/entities/session/SessionProvider';
import { useEntitlements } from '@/entities/session/queries';
import { useGateway } from '@/shared/api/GatewayProvider';
import type { MessageFeedback } from '@/shared/api/contracts/assistant';
import { Button, IconButton } from '@/shared/ui/Button';
import { Icon } from '@/shared/ui/Icon';
import { PaywallDialog } from '@/shared/ui/PaywallDialog';
import { toast } from '@/shared/ui/toast';
import { useScreenContextStore } from '@/shared/ui/screenContext';
import { useChatStore } from './chatStore';
import type { ChatMessage } from './chatStore';
import { ReplyView } from './ReplyView';
import { useSendMessage } from './useSendMessage';
import styles from './AssistantPanel.module.css';

function FeedbackRow({ messageId, text }: { messageId: string; text: string }) {
  const { t } = useTranslation();
  const gateway = useGateway();
  const [given, setGiven] = useState<MessageFeedback | null>(null);
  const feedback = useMutation({
    mutationFn: (value: MessageFeedback) => gateway.assistant.sendFeedback(messageId, value),
    onSuccess: (_data, value) => {
      setGiven(value);
      toast.success(t('assistant.feedbackThanks'));
    },
  });
  const copy = async () => {
    await navigator.clipboard.writeText(text);
    toast.success(t('common.copied'));
  };
  return (
    <div className={styles.feedback}>
      <IconButton label={t('assistant.helpful')} disabled={given !== null} aria-pressed={given === 'helpful'} onClick={() => feedback.mutate('helpful')}>
        <Icon name="thumb-up" size={16} />
      </IconButton>
      <IconButton label={t('assistant.notHelpful')} disabled={given !== null} aria-pressed={given === 'not_helpful'} onClick={() => feedback.mutate('not_helpful')}>
        <Icon name="thumb-down" size={16} />
      </IconButton>
      <IconButton label={t('common.copy')} onClick={() => void copy()}>
        <Icon name="copy" size={16} />
      </IconButton>
    </div>
  );
}

function SaveChoice({ messageId }: { messageId: string }) {
  const { t } = useTranslation();
  const gateway = useGateway();
  const save = useMutation({
    mutationFn: () => gateway.assistant.saveChoice(messageId),
    onError: () => toast.error(t('assistant.saveError')),
  });
  if (save.isSuccess) {
    return (
      <p className={styles.saved}>
        <Icon name="check" size={16} />
        {t('assistant.saved')}
      </p>
    );
  }
  return (
    <Button variant="ghost" busy={save.isPending} onClick={() => save.mutate()}>
      {t('assistant.saveChoice')}
    </Button>
  );
}

function MessageView({ message, onQuickReply }: { message: ChatMessage; onQuickReply: (text: string) => void }) {
  if (message.role === 'user') return <div className={styles.userMessage}>{message.text}</div>;
  return (
    <div className={styles.assistantMessage}>
      <ReplyView reply={message.reply} onQuickReply={onQuickReply} />
      {message.saveable && <SaveChoice messageId={message.id} />}
      <FeedbackRow messageId={message.id} text={message.reply.text} />
    </div>
  );
}

/** Панель ИИ-помощника (ТЗ М03). Одна и та же на десктопе (справа) и в мобильной шторке. */
export function AssistantPanel({ onCollapse }: { onCollapse?: () => void }) {
  const { t } = useTranslation();
  const { activeProfile } = useSession();
  const { project } = useCurrentProject();
  const screenId = useScreenContextStore((s) => s.screenId);
  const messages = useChatStore((s) => s.messages);
  const reset = useChatStore((s) => s.reset);
  const claim = useChatStore((s) => s.claim);
  const entitlements = useEntitlements(activeProfile.id);
  const send = useSendMessage(activeProfile.id, { screenId, ...(project ? { projectId: project.id } : {}) });
  const [draft, setDraft] = useState('');
  const [paywallOpen, setPaywallOpen] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);

  const usage = entitlements.data?.limits.assistantMessages;
  const exhausted = usage !== undefined && usage.limit !== null && usage.used >= usage.limit;
  const screenName = t(`assistant.screens.${screenId}`);
  const suggestions = screenId === 'home' ? t('assistant.suggestions.home', { returnObjects: true }) : [];

  useEffect(() => claim(activeProfile.id), [claim, activeProfile.id]);

  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [messages.length, send.isPending]);

  const submit = (text: string) => {
    const value = text.trim();
    if (!value || send.isPending || exhausted) return;
    setDraft('');
    send.mutate(value);
  };
  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    submit(draft);
  };
  const onKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      submit(draft);
    }
  };

  return (
    <section className={styles.panel} aria-label={t('assistant.title')}>
      <header className={styles.header}>
        <div className={styles.headerCopy}>
          <h2 className={styles.title}>{t('assistant.title')}</h2>
          <p className={styles.context}>
            {project
              ? t('assistant.contextLine', { screen: screenName, project: project.name })
              : t('assistant.contextNoProject', { screen: screenName })}
          </p>
        </div>
        <Button variant="ghost" icon={<Icon name="plus" size={16} />} onClick={reset} disabled={messages.length === 0}>
          {t('assistant.newDialog')}
        </Button>
        {onCollapse && (
          <IconButton label={t('assistant.collapse')} onClick={onCollapse}>
            <Icon name="panel-right" />
          </IconButton>
        )}
      </header>

      {project && (
        <dl className={styles.facts} aria-label={t('assistant.context.title')}>
          <dt className={styles.factsTitle}>{t('assistant.context.title')}</dt>
          <div className={styles.fact}><dt>{t('assistant.context.project')}</dt><dd>{project.name}</dd></div>
          <div className={styles.fact}><dt>{t('assistant.context.stage')}</dt><dd>{project.stageName}</dd></div>
          <div className={styles.fact}><dt>{t('assistant.context.path')}</dt><dd>{t(`projectPath.${project.path}`)}</dd></div>
        </dl>
      )}

      <div ref={logRef} className={styles.log} role="log" aria-live="polite">
        {messages.length === 0 && (
          <div className={styles.empty}>
            <p className={styles.emptyTitle}>{t('assistant.emptyTitle')}</p>
            <p className={styles.emptyText}>{t('assistant.emptyText')}</p>
          </div>
        )}
        {messages.map((message) => (
          <MessageView key={message.id} message={message} onQuickReply={submit} />
        ))}
        {send.isPending && <p className={styles.thinking}>{t('assistant.thinking')}…</p>}
      </div>

      {suggestions.length > 0 && !exhausted && (
        <div className={styles.suggestions}>
          {suggestions.map((suggestion) => (
            <Button key={suggestion} onClick={() => submit(suggestion)} disabled={send.isPending}>
              {suggestion}
            </Button>
          ))}
        </div>
      )}

      <form className={styles.composer} onSubmit={onSubmit}>
        {usage && usage.limit !== null && (
          <p className={styles.usage}>
            {exhausted ? t('assistant.limitReached') : t('assistant.remaining', { left: usage.limit - usage.used, limit: usage.limit })}
          </p>
        )}
        {exhausted && entitlements.data ? (
          <>
            <Button variant="primary" onClick={() => setPaywallOpen(true)}>
              {t('assistant.increaseLimit')}
            </Button>
            <PaywallDialog offer={entitlements.data.assistantOffer} open={paywallOpen} onClose={() => setPaywallOpen(false)} />
          </>
        ) : (
          <div className={styles.inputRow}>
            <label className="sr-only" htmlFor="assistant-input">
              {t('assistant.inputLabel')}
            </label>
            <textarea
              id="assistant-input"
              className={styles.input}
              rows={2}
              value={draft}
              placeholder={t('assistant.inputPlaceholder')}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={onKeyDown}
            />
            <IconButton type="submit" label={t('assistant.send')} disabled={!draft.trim() || send.isPending}>
              <Icon name="send" />
            </IconButton>
          </div>
        )}
      </form>
    </section>
  );
}
