export type PatientStatus = 'active' | 'inactive';

export interface Patient {
  id: number;
  name: string;
  age: number;
  condition: string;
  status: PatientStatus;
}

export interface PatientQuery {
  q?: string;
  status?: string;
}

export const patients: Patient[] = [
  { id: 1, name: 'Ava Thompson', age: 34, condition: 'Hypertension', status: 'active' },
  { id: 2, name: 'Marcus Reed', age: 52, condition: 'Diabetes', status: 'inactive' },
  { id: 3, name: 'Elena Garcia', age: 29, condition: 'Asthma', status: 'active' },
  { id: 4, name: 'Noah Patel', age: 41, condition: 'Migraine', status: 'active' },
  { id: 5, name: 'Sophia Nguyen', age: 63, condition: 'Arthritis', status: 'inactive' },
  { id: 6, name: 'James Walker', age: 47, condition: 'Sleep Apnea', status: 'active' }
];

export function filterPatients(data: Patient[], query: PatientQuery): Patient[] {
  const text = query.q?.trim().toLowerCase();
  const status = query.status?.trim().toLowerCase();

  return data.filter((patient) => {
    const matchesText = !text
      || patient.name.toLowerCase().includes(text)
      || patient.condition.toLowerCase().includes(text);

    const matchesStatus = !status || status === 'all'
      ? true
      : patient.status === status;

    return matchesText && matchesStatus;
  });
}
