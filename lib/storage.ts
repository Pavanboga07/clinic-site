import { DENTAL_SERVICES, DOCTORS } from "@/constants";
import type {
  Appointment,
  AppointmentStatus,
  CreateAppointmentInput,
} from "@/types";

const STORAGE_KEY = "aurelia_dental_appointments_v1";

function getSeedAppointments(): Appointment[] {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const nextWeek = new Date();
  nextWeek.setDate(nextWeek.getDate() + 4);

  const toDateStr = (d: Date) => {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  };

  return [
    {
      id: "seed-apt-1",
      referenceCode: "ADS-2041",
      patientName: "Priya Chitale",
      email: "priya.chitale@example.com",
      phone: "+91 98000 01101",
      serviceId: DENTAL_SERVICES[0].id,
      serviceTitle: DENTAL_SERVICES[0].title,
      servicePriceLabel: DENTAL_SERVICES[0].priceLabel,
      doctorId: DOCTORS[0].id,
      doctorName: DOCTORS[0].name,
      date: toDateStr(tomorrow),
      timeSlot: "11:30 AM",
      notes: "Routine 6-month cleaning and checkup.",
      status: "scheduled",
      createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    },
    {
      id: "seed-apt-2",
      referenceCode: "ADS-2042",
      patientName: "Siddharth Rao",
      email: "siddharth.rao@example.com",
      phone: "+91 98000 01102",
      serviceId: DENTAL_SERVICES[3].id,
      serviceTitle: DENTAL_SERVICES[3].title,
      servicePriceLabel: DENTAL_SERVICES[3].priceLabel,
      doctorId: DOCTORS[1].id,
      doctorName: DOCTORS[1].name,
      date: toDateStr(nextWeek),
      timeSlot: "04:00 PM",
      notes: "Consultation for upper arch alignment.",
      status: "pending",
      createdAt: new Date(Date.now() - 86400000).toISOString(),
    },
  ];
}

export function loadAppointments(): Appointment[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seeded = getSeedAppointments();
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
      return seeded;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveAppointments(appointments: Appointment[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments));
  } catch {
    // Ignore storage quota errors in demo mode
  }
}

export function createAppointment(input: CreateAppointmentInput): Appointment {
  const service =
    DENTAL_SERVICES.find((item) => item.id === input.serviceId) ??
    DENTAL_SERVICES[0];
  const doctor =
    DOCTORS.find((item) => item.id === input.doctorId) ?? DOCTORS[0];

  const referenceNumber = Math.floor(1000 + Math.random() * 9000);
  const newAppointment: Appointment = {
    id: `apt-${Date.now()}-${referenceNumber}`,
    referenceCode: `ADS-${referenceNumber}`,
    patientName: input.patientName.trim(),
    email: input.email.trim(),
    phone: input.phone.trim(),
    serviceId: service.id,
    serviceTitle: service.title,
    servicePriceLabel: service.priceLabel,
    doctorId: doctor.id,
    doctorName: doctor.name,
    date: input.date,
    timeSlot: input.timeSlot,
    notes: input.notes?.trim() || "",
    status: "pending",
    createdAt: new Date().toISOString(),
  };

  const existing = loadAppointments();
  saveAppointments([newAppointment, ...existing]);
  return newAppointment;
}

export function updateAppointmentStatus(
  id: string,
  status: AppointmentStatus,
  cancellationReason?: string
): Appointment[] {
  const existing = loadAppointments();
  const updated = existing.map((apt) =>
    apt.id === id
      ? {
          ...apt,
          status,
          cancellationReason:
            status === "cancelled"
              ? cancellationReason?.trim() || "Cancelled by clinic desk"
              : undefined,
        }
      : apt
  );
  saveAppointments(updated);
  return updated;
}

export function deleteAppointment(id: string): Appointment[] {
  const existing = loadAppointments();
  const updated = existing.filter((apt) => apt.id !== id);
  saveAppointments(updated);
  return updated;
}
