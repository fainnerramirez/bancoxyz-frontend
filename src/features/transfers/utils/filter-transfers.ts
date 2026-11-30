import type { Transfer } from 'features/transfers/types';

export interface TransferFiltersValues {
  name: string;
  minValue: string;
  maxValue: string;
  fromDate: string;
  toDate: string;
}

export const EMPTY_FILTERS: TransferFiltersValues = {
  name: '', 
  minValue: '', 
  maxValue: '', 
  fromDate: '', 
  toDate: '',
};

const normalize = (text: string) =>
  text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

export function filterTransfers(transfers: Transfer[], filters: TransferFiltersValues) {
  const { name, minValue, maxValue, fromDate, toDate } = filters;
  const search = normalize(name);

  return transfers.filter(
    (t) =>
      normalize(t.payeer.name).includes(search) &&
      (!minValue || t.value >= Number(minValue)) &&
      (!maxValue || t.value <= Number(maxValue)) &&
      (!fromDate || t.date >= fromDate) &&
      (!toDate || t.date <= toDate)
  );
}