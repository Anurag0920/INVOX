import type { Invoice } from '../../types/invoice';
import { getStateCode } from '../../utils/gst';

export function getStatusColors(status: Invoice['status']): { text: string; dot: string } {
  switch (status) {
    case 'Paid':
      return { text: '#15803D', dot: '#16A34A' };
    case 'Unpaid':
      return { text: '#B45309', dot: '#D97706' };
    case 'Overdue':
      return { text: '#B91C1C', dot: '#DC2626' };
    default:
      return { text: '#5B626D', dot: '#777E87' };
  }
}

export function PlaceOfSupplyMeta(placeOfSupply: string): string {
  if (!placeOfSupply) return '—';
  const code = getStateCode(placeOfSupply);
  return code ? `${placeOfSupply} (${code})` : placeOfSupply;
}
