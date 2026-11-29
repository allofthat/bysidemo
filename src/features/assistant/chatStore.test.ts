import { useChatStore } from './chatStore';

describe('диалог помощника принадлежит профилю', () => {
  it('другой профиль не видит чужой диалог, тот же — видит', () => {
    const store = useChatStore.getState();
    store.claim('p1');
    useChatStore.getState().add({ id: 'u1', role: 'user', text: 'привет' });
    useChatStore.getState().claim('p1');
    expect(useChatStore.getState().messages).toHaveLength(1);
    useChatStore.getState().claim('p2');
    expect(useChatStore.getState().messages).toHaveLength(0);
  });
});
