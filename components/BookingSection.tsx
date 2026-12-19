"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CalendarCheck,
  CheckCircle2,
  Clock,
  MessageCircle,
  Sparkles,
  UserCheck,
} from "lucide-react";

import {
  CLINIC_INFO,
  DENTAL_SERVICES,
  DOCTORS,
  TIME_SLOTS,
  getWhatsAppUrl,
} from "@/constants";
import { createAppointment } from "@/lib/storage";
import { formatDisplayDate, getMinBookingDate } from "@/lib/utils";
import { BookingFormSchema, type BookingFormValues } from "@/lib/validation";
import type { Appointment } from "@/types";

interface BookingSectionProps {
  selectedServiceId: string;
  selectedDoctorId: string;
}

export function BookingSection({
  selectedServiceId,
  selectedDoctorId,
}: BookingSectionProps) {
  const [confirmed, setConfirmed] = useState<Appointment | null>(null);
  const [minDate] = useState<string>(() => getMinBookingDate());

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(BookingFormSchema),
    defaultValues: {
      patientName: "",
      email: "",
      phone: "+91 ",
      serviceId: selectedServiceId || DENTAL_SERVICES[0].id,
      doctorId: selectedDoctorId || DOCTORS[0].id,
      date: getMinBookingDate(),
      timeSlot: TIME_SLOTS[1],
      notes: "",
    },
  });

  useEffect(() => {
    if (selectedServiceId) {
      setValue("serviceId", selectedServiceId, { shouldValidate: false });
      setConfirmed(null);
    }
  }, [selectedServiceId, setValue]);

  useEffect(() => {
    if (selectedDoctorId) {
      setValue("doctorId", selectedDoctorId, { shouldValidate: false });
      setConfirmed(null);
    }
  }, [selectedDoctorId, setValue]);

  const activeTimeSlot = watch("timeSlot");
  const activeServiceId = watch("serviceId");
  const activeService = DENTAL_SERVICES.find((s) => s.id === activeServiceId);

  const onSubmit = (values: BookingFormValues) => {
    const saved = createAppointment({
      patientName: values.patientName,
      email: values.email,
      phone: values.phone,
      serviceId: values.serviceId,
      doctorId: values.doctorId,
      date: values.date,
      timeSlot: values.timeSlot,
      notes: values.notes,
    });
    setConfirmed(saved);
  };

  const handleBookAnother = () => {
    setConfirmed(null);
    reset({
      patientName: "",
      email: "",
      phone: "+91 ",
      serviceId: selectedServiceId || DENTAL_SERVICES[0].id,
      doctorId: selectedDoctorId || DOCTORS[0].id,
      date: getMinBookingDate(),
      timeSlot: TIME_SLOTS[1],
      notes: "",
    });
  };

  return (
    <section id="book" className="scroll-mt-20 bg-slate-50 py-16 sm:py-24">
      <div className="container">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700 ring-1 ring-inset ring-teal-600/20">
              <Sparkles className="h-3.5 w-3.5" />
              Instant Local Confirmation
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Reserve your visit at Aurelia Dental Studio
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Pick a treatment, preferred specialist, and convenient time slot.
              Your appointment request is saved immediately so our Koregaon Park
              desk can welcome you right on time.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                  <CalendarCheck className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">
                    Transparent INR Pricing
                  </h3>
                  <p className="mt-0.5 text-sm text-slate-600">
                    No hidden consultation charges when proceeding with same-day
                    preventive care.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                  <UserCheck className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">
                    Dedicated MDS Specialists
                  </h3>
                  <p className="mt-0.5 text-sm text-slate-600">
                    One-on-one consultations with unhurried 30–60 minute slots.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                  <Clock className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">
                    Easy Rescheduling
                  </h3>
                  <p className="mt-0.5 text-sm text-slate-600">
                    Review or manage saved bookings anytime from the{" "}
                    <Link
                      href="/admin"
                      className="font-semibold text-teal-700 underline decoration-teal-300 underline-offset-2 hover:text-teal-800"
                    >
                      Clinic Desk
                    </Link>
                    .
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              {confirmed ? (
                <div className="py-4 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-teal-50 text-teal-600 ring-8 ring-teal-50/50">
                    <CheckCircle2 className="h-9 w-9" />
                  </div>
                  <h3 className="mt-5 text-2xl font-bold tracking-tight text-slate-900">
                    Appointment Request Confirmed
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
                    Thank you,{" "}
                    <span className="font-semibold text-slate-900">
                      {confirmed.patientName}
                    </span>
                    . Your visit request has been recorded under reference{" "}
                    <span className="font-mono font-semibold text-teal-700">
                      {confirmed.referenceCode}
                    </span>
                    .
                  </p>

                  <div className="mt-6 grid gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-5 text-left sm:grid-cols-2">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                        Service
                      </p>
                      <p className="mt-1 text-sm font-semibold text-slate-900">
                        {confirmed.serviceTitle}
                      </p>
                      <p className="text-xs font-medium text-teal-700">
                        Estimated: {confirmed.servicePriceLabel}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                        Specialist
                      </p>
                      <p className="mt-1 text-sm font-semibold text-slate-900">
                        {confirmed.doctorName}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                        Date &amp; Time
                      </p>
                      <p className="mt-1 text-sm font-semibold text-slate-900">
                        {formatDisplayDate(confirmed.date)} ·{" "}
                        {confirmed.timeSlot}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                        Clinic Address
                      </p>
                      <p className="mt-1 text-sm text-slate-700">
                        {CLINIC_INFO.address}
                      </p>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
                    <a
                      href={getWhatsAppUrl(
                        `Hi Aurelia Dental Studio, I just booked ${confirmed.serviceTitle} with ${confirmed.doctorName} on ${formatDisplayDate(confirmed.date)} at ${confirmed.timeSlot} (Ref: ${confirmed.referenceCode}).`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-700"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Confirm on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={handleBookAnother}
                      className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
                    >
                      Book Another Visit
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  className="space-y-5"
                  noValidate
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">
                        Book an Appointment
                      </h3>
                      <p className="text-xs text-slate-500">
                        Takes less than 60 seconds · No payment required online
                      </p>
                    </div>
                    {activeService && (
                      <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700">
                        {activeService.priceLabel} · {activeService.duration}
                      </span>
                    )}
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="patientName" className="clinic-label">
                        Full Name *
                      </label>
                      <input
                        id="patientName"
                        type="text"
                        placeholder="e.g. Aditi Kulkarni"
                        className="clinic-input"
                        {...register("patientName")}
                      />
                      {errors.patientName && (
                        <p className="mt-1 text-xs font-medium text-red-600">
                          {errors.patientName.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="phone" className="clinic-label">
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        placeholder="+91 98000 00123"
                        className="clinic-input"
                        {...register("phone")}
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs font-medium text-red-600">
                          {errors.phone.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="clinic-label">
                      Email Address *
                    </label>
                    <input
                      id="email"
                      type="email"
                      placeholder="aditi@example.com"
                      className="clinic-input"
                      {...register("email")}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs font-medium text-red-600">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="serviceId" className="clinic-label">
                        Dental Service *
                      </label>
                      <select
                        id="serviceId"
                        className="clinic-input"
                        {...register("serviceId")}
                      >
                        {DENTAL_SERVICES.map((service) => (
                          <option key={service.id} value={service.id}>
                            {service.title} ({service.priceLabel})
                          </option>
                        ))}
                      </select>
                      {errors.serviceId && (
                        <p className="mt-1 text-xs font-medium text-red-600">
                          {errors.serviceId.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="doctorId" className="clinic-label">
                        Preferred Specialist *
                      </label>
                      <select
                        id="doctorId"
                        className="clinic-input"
                        {...register("doctorId")}
                      >
                        {DOCTORS.map((doctor) => (
                          <option key={doctor.id} value={doctor.id}>
                            {doctor.name}
                          </option>
                        ))}
                      </select>
                      {errors.doctorId && (
                        <p className="mt-1 text-xs font-medium text-red-600">
                          {errors.doctorId.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="date" className="clinic-label">
                      Preferred Date *
                    </label>
                    <input
                      id="date"
                      type="date"
                      min={minDate}
                      className="clinic-input"
                      {...register("date")}
                    />
                    {errors.date && (
                      <p className="mt-1 text-xs font-medium text-red-600">
                        {errors.date.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <span className="clinic-label">Preferred Time Slot *</span>
                    <div className="grid grid-cols-3 gap-2">
                      {TIME_SLOTS.map((slot) => {
                        const isSelected = activeTimeSlot === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() =>
                              setValue("timeSlot", slot, {
                                shouldValidate: true,
                              })
                            }
                            className={`rounded-xl border px-2 py-2.5 text-xs font-semibold transition-colors sm:text-sm ${
                              isSelected
                                ? "border-teal-600 bg-teal-600 text-white"
                                : "border-slate-200 bg-white text-slate-700 hover:border-teal-300 hover:bg-teal-50"
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                    {errors.timeSlot && (
                      <p className="mt-1 text-xs font-medium text-red-600">
                        {errors.timeSlot.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="notes" className="clinic-label">
                      Notes or Concerns{" "}
                      <span className="font-normal text-slate-400">
                        (optional)
                      </span>
                    </label>
                    <textarea
                      id="notes"
                      rows={3}
                      placeholder="Sensitivity, prior X-rays, or questions for the doctor..."
                      className="clinic-input resize-none"
                      {...register("notes")}
                    />
                    {errors.notes && (
                      <p className="mt-1 text-xs font-medium text-red-600">
                        {errors.notes.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex w-full items-center justify-center rounded-xl bg-teal-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-700 disabled:opacity-60"
                  >
                    {isSubmitting
                      ? "Saving request..."
                      : "Confirm Appointment Request"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
