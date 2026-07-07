export function isValidPhone(phone: string): boolean {
  // Algerian phone validation: +213 followed by 9 digits
  const cleaned = phone.replace(/\s/g, '').replace(/^\+213/, '');
  return /^[0-9]{9}$/.test(cleaned);
}

export function isValidOTP(code: string): boolean {
  return /^[0-9]{6}$/.test(code);
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function sanitizePhone(phone: string): string {
  return phone.replace(/\s/g, '').replace(/^0/, '');
}
