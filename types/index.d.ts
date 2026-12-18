export type AppointmentStatus = "pending" | "scheduled" | "cancelled";

export interface DentalService {
  id: string;
  title: string;
  category: string;
  priceInr: number;
  priceLabel: string;
  duration: string;
  summary: string;
  features: string[];
}

export interface DoctorProfile {
  id: string;
  name: string;
  credentials: string;
  specialty: string;
  experience: string;
  image: string;
  bio: string;
  languages: string;
}

export interface Appointment {
  id: string;
  referenceCode: string;
  patientName: string;
  email: string;
  phone: string;
  serviceId: string;
  serviceTitle: string;
  servicePriceLabel: string;
  doctorId: string;
  doctorName: string;
  date: string;
  timeSlot: string;
  notes?: string;
  status: AppointmentStatus;
  cancellationReason?: string;
  createdAt: string;
}

export interface CreateAppointmentInput {
  patientName: string;
  email: string;
  phone: string;
  serviceId: string;
  doctorId: string;
  date: string;
  timeSlot: string;
  notes?: string;
}
