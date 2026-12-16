export function assetUrl(path: string): string {
  if (!path) return '';
  if (/^https?:\/\//i.test(path)) return path;
  const clean = path.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${clean}`;
}

export function formatEUR(amount: number): string {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function addBusinessDays(startDate: Date, daysToAdd: number): Date {
  const result = new Date(startDate);
  let remaining = daysToAdd;
  while (remaining > 0) {
    result.setDate(result.getDate() + 1);
    const day = result.getDay();
    if (day !== 0 && day !== 6) {
      remaining -= 1;
    }
  }
  return result;
}

export interface ShippingTimeline {
  orderedLabel: string;
  shippedLabel: string;
  deliveryRangeLabel: string;
}

export function getSpainShippingTimeline(now: Date = new Date()): ShippingTimeline {
  const dayFmt = new Intl.DateTimeFormat('es-ES', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });

  const dispatchDate = addBusinessDays(now, 1);
  const minDelivery = addBusinessDays(now, 2);
  const maxDelivery = addBusinessDays(now, 3);

  const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

  return {
    orderedLabel: `Hoy (${capitalize(dayFmt.format(now))})`,
    shippedLabel: capitalize(dayFmt.format(dispatchDate)),
    deliveryRangeLabel: `${capitalize(dayFmt.format(minDelivery))} – ${capitalize(dayFmt.format(maxDelivery))}`,
  };
}

export function generateDemoOrderNumber(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `#DM-${num}`;
}
