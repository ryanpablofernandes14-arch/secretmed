export enum UserRole {
  ADMIN = 'Administrador',
  DOCTOR = 'Médico',
  SECRETARY = 'Secretaria'
}

export interface User {
  username: string;
  role: UserRole;
  name: string;
}

export interface MedicalCase {
  id: string;
  doctor: string;
  disease: string;
  city: string;
  date: string; // YYYY-MM-DD
  lat: number;
  lng: number;
  notes?: string;
}

export interface Notification {
  id: string;
  timestamp: string;
  message: string;
  read: boolean;
}

export const DISEASE_OPTIONS = [
  "Dengue",
  "Influenza A",
  "COVID-19",
  "Sarampo",
  "Leptospirose"
];

export const CITY_COORDINATES: Record<string, { lat: number; lng: number }> = {
  "Curitiba": { lat: -25.4284, lng: -49.2733 },
  "Londrina": { lat: -23.3045, lng: -51.1696 },
  "Maringá": { lat: -23.4210, lng: -51.9331 },
  "Foz do Iguaçu": { lat: -25.5163, lng: -54.5854 },
  "Ponta Grossa": { lat: -25.0945, lng: -50.1633 },
  "Cascavel": { lat: -24.9573, lng: -53.4590 },
  "São José dos Pinhais": { lat: -25.5327, lng: -49.2058 }
};