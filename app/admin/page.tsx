"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Trash2,
  XCircle,
} from "lucide-react";

import { BrandLogo } from "@/components/BrandLogo";
import {
  deleteAppointment,
  loadAppointments,
  updateAppointmentStatus,
} from "@/lib/storage";
import { formatDisplayDate } from "@/lib/utils";
import type { Appointment, AppointmentStatus } from "@/types";

const STATUS_STYLES: Record<AppointmentStatus, string> = {
  scheduled: "bg-teal-50 text-teal-700 ring-teal-600/20",
  pending: "bg-amber-50 text-amber-700 ring-amber-600/20",
  cancelled: "bg-red-50 text-red-700 ring-red-600/20",
};

export default function AdminDeskPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setAppointments(loadAppointments());
    setLoaded(true);
  }, []);

  const handleStatusChange = (id: string, status: AppointmentStatus) => {
    const next = updateAppointmentStatus(id, status);
    setAppointments(next);
  };

  const handleDelete = (id: string) => {
    const next = deleteAppointment(id);
    setAppointments(next);
  };

  const counts = {
    scheduled: appointments.filter((a) => a.status === "scheduled").length,
    pending: appointments.filter((a) => a.status === "pending").length,
    cancelled: appointments.filter((a) => a.status === "cancelled").length,
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="container flex h-16 items-center justify-between gap-4 sm:h-20">
          <Link href="/">
            <BrandLogo />
          </Link>
          <div className="flex items-center gap-3">
            <span className="hidden rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700 sm:inline">
              Clinic Desk (Local Storage)
            </span>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Site
            </Link>
          </div>
        </div>
      </header>

      <main className="container py-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              Appointment Desk
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Manage patient appointment requests stored in your browser.
            </p>
          </div>
          <Link
            href="/#book"
            className="inline-flex items-center justify-center rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-700"
          >
            + New Booking
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
              <CheckCircle2 className="h-4 w-4 text-teal-600" />
              Confirmed
            </div>
            <p className="mt-2 text-3xl font-bold text-slate-900">
              {counts.scheduled}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
              <Clock className="h-4 w-4 text-amber-600" />
              Pending
            </div>
            <p className="mt-2 text-3xl font-bold text-slate-900">
              {counts.pending}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
              <XCircle className="h-4 w-4 text-red-600" />
              Cancelled
            </div>
            <p className="mt-2 text-3xl font-bold text-slate-900">
              {counts.cancelled}
            </p>
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {!loaded ? (
            <div className="p-10 text-center text-sm text-slate-500">
              Loading appointments...
            </div>
          ) : appointments.length === 0 ? (
            <div className="p-12 text-center">
              <Calendar className="mx-auto h-10 w-10 text-slate-300" />
              <p className="mt-3 text-sm font-semibold text-slate-700">
                No appointments recorded yet
              </p>
              <Link
                href="/#book"
                className="mt-4 inline-flex rounded-xl bg-teal-600 px-4 py-2 text-sm font-semibold text-white"
              >
                Create First Booking
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] divide-y divide-slate-200 text-left text-sm">
                <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-5 py-3.5">Ref &amp; Patient</th>
                    <th className="px-5 py-3.5">Service</th>
                    <th className="px-5 py-3.5">Doctor</th>
                    <th className="px-5 py-3.5">Date &amp; Time</th>
                    <th className="px-5 py-3.5">Status</th>
                    <th className="px-5 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {appointments.map((apt) => (
                    <tr key={apt.id} className="hover:bg-slate-50/70">
                      <td className="px-5 py-4">
                        <p className="font-semibold text-slate-900">
                          {apt.patientName}
                        </p>
                        <p className="text-xs text-slate-500">
                          {apt.referenceCode} · {apt.phone}
                        </p>
                      </td>
                      <td className="px-5 py-4">
                        <p className="font-medium text-slate-800">
                          {apt.serviceTitle}
                        </p>
                        <p className="text-xs text-teal-700">
                          {apt.servicePriceLabel}
                        </p>
                      </td>
                      <td className="px-5 py-4 text-slate-700">
                        {apt.doctorName}
                      </td>
                      <td className="px-5 py-4">
                        <p className="font-medium text-slate-800">
                          {formatDisplayDate(apt.date)}
                        </p>
                        <p className="text-xs text-slate-500">{apt.timeSlot}</p>
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold capitalize ring-1 ring-inset ${STATUS_STYLES[apt.status]}`}
                        >
                          {apt.status}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-2">
                          {apt.status !== "scheduled" && (
                            <button
                              type="button"
                              onClick={() =>
                                handleStatusChange(apt.id, "scheduled")
                              }
                              className="rounded-lg bg-teal-50 px-2.5 py-1.5 text-xs font-semibold text-teal-700 hover:bg-teal-100"
                            >
                              Confirm
                            </button>
                          )}
                          {apt.status !== "cancelled" && (
                            <button
                              type="button"
                              onClick={() =>
                                handleStatusChange(apt.id, "cancelled")
                              }
                              className="rounded-lg bg-amber-50 px-2.5 py-1.5 text-xs font-semibold text-amber-700 hover:bg-amber-100"
                            >
                              Cancel
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => handleDelete(apt.id)}
                            aria-label={`Delete appointment for ${apt.patientName}`}
                            className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
