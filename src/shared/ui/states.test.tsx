import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useQuery } from '@tanstack/react-query';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ApiError } from '@/shared/api/errors';
import type { PaywallOffer } from '@/shared/api/contracts/common';
import { AsyncBoundary } from './AsyncBoundary';
import { EmptyState } from './EmptyState';
import { PaywallDialog } from './PaywallDialog';

function Probe({ fn, empty }: { fn: () => Promise<string[]>; empty?: boolean }) {
  const query = useQuery({ queryKey: ['probe'], queryFn: fn, retry: false });
  return (
    <AsyncBoundary
      query={query}
      skeleton={<span>скелетон</span>}
      isEmpty={(d) => d.length === 0}
      empty={empty ? <EmptyState title="пусто" text="пояснение" action={{ label: 'Добавить', onClick: () => {} }} /> : null}
    >
      {(d) => <ul>{d.map((x) => <li key={x}>{x}</li>)}</ul>}
    </AsyncBoundary>
  );
}

const wrap = (node: React.ReactNode) => (
  <QueryClientProvider client={new QueryClient()}>{node}</QueryClientProvider>
);

describe('AsyncBoundary (ТЗ М00.4)', () => {
  it('сначала скелетон, затем данные', async () => {
    render(wrap(<Probe fn={async () => ['a']} />));
    expect(screen.getByText('скелетон')).toBeInTheDocument();
    expect(await screen.findByText('a')).toBeInTheDocument();
  });
  it('пустое состояние с кнопкой первого действия', async () => {
    render(wrap(<Probe fn={async () => []} empty />));
    expect(await screen.findByText('пусто')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Добавить' })).toBeInTheDocument();
  });
  it('ошибка без технических деталей и с кнопкой «Повторить»', async () => {
    render(wrap(<Probe fn={async () => { throw new ApiError('server', { status: 503 }); }} />));
    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent('Сервис временно не отвечает');
    expect(alert).not.toHaveTextContent('503');
    expect(screen.getByRole('button', { name: 'Повторить' })).toBeInTheDocument();
  });
});

const offer: PaywallOffer = {
  feature: 'assistant_messages',
  options: [
    { kind: 'in_pro', period: 'month', price: { amount: 777, currency: 'RUB' } },
    { kind: 'trial', trialDays: 3 },
  ],
};

describe('PaywallDialog (ТЗ М40.2)', () => {
  it('показывает цену и срок из данных сервера', () => {
    render(<PaywallDialog offer={offer} open onClose={() => {}} />);
    expect(screen.getByText(/777/)).toBeInTheDocument();
    expect(screen.getByText('3 дня')).toBeInTheDocument();
  });
  it('без обработчика оплаты кнопок покупки нет', () => {
    render(<PaywallDialog offer={offer} open onClose={() => {}} />);
    expect(screen.queryByRole('button', { name: 'В составе Pro' })).not.toBeInTheDocument();
  });
  it('с обработчиком оплаты передаёт выбранный вариант', async () => {
    const onConnect = vi.fn();
    render(<PaywallDialog offer={offer} open onClose={() => {}} onConnect={onConnect} />);
    await userEvent.click(screen.getByRole('button', { name: 'В составе Pro' }));
    expect(onConnect).toHaveBeenCalledWith(offer.options[0]);
  });
});
