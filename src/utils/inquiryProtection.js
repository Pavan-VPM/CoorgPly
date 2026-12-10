/**
 * Shared client-side anti-spam utilities for inquiry forms (Home & Contact).
 */

export const REQUIREMENT_OPTIONS = [
  'Plywood Grades',
  'Decorative Veneers',
  'Blockboards & Doors',
  'Custom Contract Order',
  'General Inquiry',
];

export function createMathChallenge() {
  const a = Math.floor(Math.random() * 8) + 2; // 2..9
  const b = Math.floor(Math.random() * 8) + 1; // 1..8
  return { a, b, answer: a + b };
}

/**
 * Validates form input against common spam bot signatures before posting to Google Sheets.
 * Returns `{ ok: true }`, `{ ok: false, silentDrop: true }`, or `{ ok: false, error: string }`.
 */
export function validateInquirySubmission({
  formData,
  honeypot,
  startedAt,
  mathChallenge,
  mathAnswer,
}) {
  // 1. Hidden honeypot field filled -> bot
  if ((honeypot || '').trim().length > 0) {
    return { ok: false, silentDrop: true };
  }

  // 2. Submitted faster than a human can type (< 2.5s) -> bot
  if (Date.now() - startedAt < 2500) {
    return { ok: false, silentDrop: true };
  }

  const name = (formData.name || '').trim();
  const email = (formData.email || '').trim();
  const phone = (formData.phone || '').trim();
  const plyType = (formData.plyType || '').trim();
  const message = (formData.message || '').trim();

  if (!name || name.length < 2) {
    return { ok: false, error: 'Please enter your full name.' };
  }

  // Reject spam-bot dotted Gmail aliases (4+ dots in local part)
  const [localPart = '', domain = ''] = email.toLowerCase().split('@');
  if (!email || !domain || (domain === 'gmail.com' && (localPart.match(/\./g) || []).length >= 4)) {
    return { ok: false, silentDrop: true };
  }

  const digits = phone.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 15) {
    return { ok: false, error: 'Please enter a valid phone number (at least 10 digits).' };
  }

  if (!REQUIREMENT_OPTIONS.includes(plyType)) {
    return { ok: false, error: 'Please select a requirement type.' };
  }

  // Reject single-token random alphanumeric bot strings (e.g. "zhaxkpKelolQQGUwxeC")
  if (message.length < 5) {
    return { ok: false, error: 'Please share a brief message about your requirement.' };
  }
  if (!/\s/.test(message) && message.length >= 12) {
    return { ok: false, silentDrop: true };
  }

  // 3. Human math verification check
  if (Number((mathAnswer || '').trim()) !== mathChallenge.answer) {
    return { ok: false, error: 'Please answer the quick verification sum correctly.' };
  }

  return { ok: true };
}
