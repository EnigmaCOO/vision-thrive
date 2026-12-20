/**
 * Where leads reach the team. One place, so the chat, the proposal form and
 * the footer can never disagree.
 *
 * WHATSAPP: international format, digits only, no "+" or spaces
 * (e.g. Pakistan 0300 1234567 -> "923001234567"). While it is empty the
 * "Continue on WhatsApp" buttons are hidden rather than pointing nowhere.
 */
export const CONTACT = {
  email: 'contact@visionthrive.com',
  whatsapp: '',
  /** What the chat promises. Keep it true. */
  replyPromise: 'We reply within one working day.'
} as const;

export const whatsappLink = (text: string): string | null =>
  CONTACT.whatsapp
    ? `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`
    : null;

export const mailtoLink = (subject: string, body: string): string =>
  `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
