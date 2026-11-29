import type { Transfer } from 'features/transfers/types';

export function getMonthlyTotals(transfers: Transfer[], currency: string, today: string) {
  const totals: Record<string, number> = {};

  transfers
    .filter((t) => t.currency === currency && t.date <= today)
    .forEach((t) => {
      const month = t.date.slice(0, 7);
      totals[month] = (totals[month] ?? 0) + t.value;
    });

  return Object.entries(totals)
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-6)
    .map(([month, total]) => {
      const [year, monthNumber] = month.split('-').map(Number);
      const label = new Date(year, monthNumber - 1, 1).toLocaleDateString('es-CO', {
        month: 'short',
        year: '2-digit',
      });
      return { month, label, total };
    });
}