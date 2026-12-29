// Minimal email shape check used by the contact server action.
// Deliberately loose: a full RFC check is not worth it; the provider validates for real.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email: string): boolean {
  return EMAIL_RE.test(email);
}
