import type { UserRole } from '../types';

export function canViewPricing(role: UserRole | null | undefined): boolean {
  return role === 'admin' || role === 'owner';
}

export function maskRupiah(role: UserRole | null | undefined, value: number | string | null | undefined, formatter: (v: number | string | null | undefined) => string): string {
  return canViewPricing(role) ? formatter(value) : 'Rp -';
}
