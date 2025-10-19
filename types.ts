// --- ENUMS & LITERAL TYPES ---

export enum Role {
  Admin = 'Admin',
  Doctor = 'Doctor',
  Nurse = 'Nurse',
}

export type Organ = 'None' | 'Liver' | 'Heart' | 'Kidney' | 'Lung' | 'Tissue' | 'Nerve' | 'Eye';

export type Gender = 'Male' | 'Female' | 'Other';

export type AlertStatus = 'None' | 'Critical' | 'Severe but Stable' | 'Very Severe' | 'Moderate' | 'Stable';

export type BloodType = 'A' | 'B' | 'AB' | 'O';
export type BloodRh = '+' | '-';

export type Priority = 'Low' | 'Medium' | 'High';
export type TaskStatus = 'To Do' | 'In Progress' | 'Done';

// --- DATA MODELS ---

export interface User {
  id: string;
  username: string;
  role: Role;
}

export interface Patient {
  id:string;
  name: string;
  age: number;
  gender: Gender;
  medicalHistory: string;
  profilePicture: string | null;
  phoneNumber: string;
  hospitalName: string;
  organNeeded?: Organ;
  alertStatus?: AlertStatus;
  bloodType?: BloodType;
  bloodRh?: BloodRh;
}

export interface VitalSign {
  id: string;
  patientId: string;
  date: string; // ISO string
  heartRate: number;
  bloodPressure: {
    systolic: number;
    diastolic: number;
  };
  temperature: number;
  spo2: number;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  dueDate: string; // ISO string date
  priority: Priority;
  status: TaskStatus;
}

export interface AppSettings {
  language: 'en' | 'ar';
  theme: 'light' | 'dark';
  font: {
    size: number; // in pixels
    weight: 300 | 400 | 500 | 600 | 700;
  };
  alertThresholds: {
    heartRate: { min: number; max: number };
    spo2: { min: number; max: number };
    bloodPressure: {
      systolic: { min: number; max: number };
      diastolic: { min: number; max: number };
    };
  };
  hospitalLogo: string | null;
  hospitalName: string;
}

// --- CONTEXT TYPES ---

export type AuthContextType = {
  user: User | null;
  login: (username: string, pass: string) => boolean;
  logout: () => void;
};

export type DataAction =
  | { type: 'ADD_PATIENT'; payload: Patient }
  | { type: 'UPDATE_PATIENT'; payload: Patient }
  | { type: 'DELETE_PATIENT'; payload: string }
  | { type: 'ADD_VITALS'; payload: VitalSign }
  | { type: 'ADD_TASK'; payload: Task }
  | { type: 'UPDATE_TASK'; payload: Task }
  | { type: 'DELETE_TASK'; payload: string };

export type DataState = {
    patients: Patient[];
    vitals: VitalSign[];
    tasks: Task[];
};

export type SettingsContextType = {
  settings: AppSettings;
  updateSettings: (newSettings: Partial<AppSettings>) => void;
};