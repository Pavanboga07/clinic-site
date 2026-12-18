import { z } from "zod";

export const BookingFormSchema = z.object({
  patientName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(80, "Name must be 80 characters or fewer."),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .regex(
      /^[+\d][\d\s-]{8,16}$/,
      "Please enter a valid phone number (e.g. +91 98230 12345)."
    ),
  serviceId: z.string().min(1, "Please select a dental service."),
  doctorId: z.string().min(1, "Please choose a preferred specialist."),
  date: z.string().min(1, "Please choose an appointment date."),
  timeSlot: z.string().min(1, "Please select a preferred time slot."),
  notes: z.string().max(400, "Notes must be under 400 characters.").optional(),
});

export type BookingFormValues = z.infer<typeof BookingFormSchema>;
