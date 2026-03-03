export interface User {
  id: string;
  name: string;
  mobile: string;
  role: "user" | "doctor";
  age?: number;
  gender?: string;
  address?: string;
  blood_group?: string;
  emergency_contact?: string;
}

export interface Doctor {
  id: string;
  user_id: string;
  name: string;
  specialization: string;
  experience: number;
  qualification: string;
  hospital_name: string;
  consultancy_fee: number;
  about: string;
  available_days: string[];
  available_slots: { time: string; period: "Morning" | "Afternoon" | "Evening" }[];
  rating: number;
  profile_image: string;
}

export interface Appointment {
  id: string;
  user_id: string;
  doctor_id: string;
  doctor_name: string;
  doctor_specialization: string;
  patient_name: string;
  date: string;
  time: string;
  status: "pending" | "completed" | "cancelled";
}

export interface Document {
  id: string;
  user_id: string;
  type: "bill" | "report" | "prescription" | "test";
  file_url: string;
  name: string;
  uploaded_at: string;
}
