import servicesData from '@/data/services.json';
import staffData from '@/data/staff.json';
import { SERVICE_IMAGES } from '@/constants/media';
import type { Service, Staff } from '@/types';

function withServiceImages(services: Service[]): Service[] {
  return services.map((s) => ({
    ...s,
    image: SERVICE_IMAGES[s.id] ?? s.image,
  }));
}

export const SERVICES = withServiceImages(servicesData as Service[]);
export const STAFF = staffData as Staff[];

export function getServiceById(id: string): Service | undefined {
  return SERVICES.find((s) => s.id === id);
}

export function getStaffById(id: string): Staff | undefined {
  return STAFF.find((s) => s.id === id);
}

export function getServicesByCategory(categoryId: string): Service[] {
  return SERVICES.filter((s) => s.categoryId === categoryId);
}

export function getStaffForService(serviceId: string): Staff[] {
  return STAFF.filter((s) => s.serviceIds.includes(serviceId));
}

export function getPopularServices(): Service[] {
  return [...SERVICES].sort((a, b) => b.rating - a.rating).slice(0, 5);
}

export function searchServices(query: string): Service[] {
  const q = query.toLowerCase().trim();
  if (!q) return SERVICES;
  return SERVICES.filter(
    (s) =>
      s.name.toLowerCase().includes(q) ||
      s.description.toLowerCase().includes(q) ||
      s.categoryId.toLowerCase().includes(q)
  );
}
