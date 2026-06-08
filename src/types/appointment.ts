export interface MedicalHistory {
  diabetes: boolean;
  hypertension: boolean;
  allergies: boolean;
  heartCondition: boolean;
  pregnant: boolean;
}

export interface AppointmentData {
  serviceSlug: string;
  doctorSlug: string;
  date: string;
  time: string;
  name: string;
  phone: string;
  email: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  medicalHistory: MedicalHistory;
  complaint: string;
}

export interface AppointmentResponse {
  success: boolean;
  bookingId?: string;
  error?: string;
}
