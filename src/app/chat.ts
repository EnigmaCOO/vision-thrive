/** Lets any button on the site open the chat without prop drilling. */
const EVENT = 'vt:open-chat';

export type ChatIntent = 'business' | 'careers' | 'other';

/** Open the chat; with an intent, it skips the first question. */
export const openChat = (intent?: ChatIntent) =>
  window.dispatchEvent(new CustomEvent<ChatIntent | undefined>(EVENT, { detail: intent }));

export const onOpenChat = (handler: (intent?: ChatIntent) => void) => {
  const listener = (e: Event) => handler((e as CustomEvent<ChatIntent | undefined>).detail);
  window.addEventListener(EVENT, listener);
  return () => window.removeEventListener(EVENT, listener);
};
