export function formatPrice(price: number): string {
  return `${price.toLocaleString('ar-DZ')} دج`;
}

export function formatPriceEn(price: number): string {
  return `${price.toLocaleString('en-US')} DZD`;
}

export function formatDistance(distance: number): string {
  return `${distance.toFixed(1)} كم`;
}

export function formatDistanceEn(distance: number): string {
  return `${distance.toFixed(1)} km`;
}

export function getGreeting(hour: number): string {
  if (hour < 12) return 'morning';
  if (hour < 17) return 'afternoon';
  return 'evening';
}

export function generateId(prefix: string): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
