import type { ServiceStatus } from '@x-poker/contracts';

export const statusLabels: Record<ServiceStatus, string> = {
  available: 'Доступен',
  unavailable: 'Недоступен',
};
