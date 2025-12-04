import { MedicalCase, Notification } from '../types';

export const INITIAL_CASES: MedicalCase[] = [
  { id: '1', doctor: 'Dr. Silva', disease: 'Dengue', city: 'Curitiba', date: '2023-10-01', lat: -25.4284, lng: -49.2733, notes: 'Paciente com febre alta no bairro Batel.' },
  { id: '2', doctor: 'Dra. Souza', disease: 'COVID-19', city: 'Londrina', date: '2023-10-02', lat: -23.3045, lng: -51.1696, notes: 'Sintomas respiratórios leves.' },
  { id: '3', doctor: 'Dr. Silva', disease: 'Influenza A', city: 'Curitiba', date: '2023-10-03', lat: -25.4284, lng: -49.2733, notes: '' },
  { id: '4', doctor: 'Dr. Pereia', disease: 'Dengue', city: 'Foz do Iguaçu', date: '2023-10-04', lat: -25.5163, lng: -54.5854, notes: 'Foco identificado próximo à fronteira.' },
  { id: '5', doctor: 'Dra. Lima', disease: 'Sarampo', city: 'Maringá', date: '2023-10-05', lat: -23.4210, lng: -51.9331, notes: 'Criança não vacinada.' },
  { id: '6', doctor: 'Dr. Silva', disease: 'Dengue', city: 'Curitiba', date: '2023-10-06', lat: -25.4284, lng: -49.2733, notes: '' },
  { id: '7', doctor: 'Dr. Mendes', disease: 'Leptospirose', city: 'Ponta Grossa', date: '2023-10-07', lat: -25.0945, lng: -50.1633, notes: 'Área com alagamento recente.' },
];

export const INITIAL_NOTIFICATIONS: Notification[] = [
  { id: '1', timestamp: new Date().toISOString(), message: 'Alerta: Aumento de casos de Dengue na região Oeste do Paraná.', read: false },
  { id: '2', timestamp: new Date(Date.now() - 86400000).toISOString(), message: 'Novo protocolo da Secretaria de Saúde do PR emitido.', read: true },
];