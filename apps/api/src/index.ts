import type { ServiceStatus } from '@x-poker/contracts';

export function getServiceStatus(available: boolean): ServiceStatus {
  return available ? 'available' : 'unavailable';
}
