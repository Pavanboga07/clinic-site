"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Check,
  Clock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
} from "lucide-react";

import { BrandLogo } from "@/components/BrandLogo";
import { BookingSection } from "@/components/BookingSection";
import { ClinicHeader } from "@/components/ClinicHeader";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import {
  CLINIC_INFO,
  DENTAL_SERVICES,
  DOCTORS,
  getWhatsAppUrl,
} from "@/constants";

export function ClinicHomeClient() {
  const [selectedServiceId, setSelectedServiceId] = useState(
    DENTAL_SERVICES[0].id
  );
  const [selectedDoctorId, setSelectedDoctorId] = useState(DOCTORS[0].id);

  const jumpToBooking = (opts?: { serviceId?: string; doctorId?: string }) => {
    if (opts?.serviceId) setSelectedServiceId(opts.serviceId);
    if (opts?.doctorId) setSelectedDoctorId(opts.doctorId);
    const el = document.getElementById("book");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <ClinicHeader />

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-b from-teal-50/60 via-white to-white py-14 sm:py-20 lg:py-24">
          <div className="container">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1.5 text-xs font-semibold text-teal-800">
                  <MapPin className="h-3.5 w-3.5 text-teal-600" />
                  Koregaon Park, Pune · Accepting New Patients
                </div>

                <h1 className="mt-6 text-4xl font-bold leading-[1.12] tracking-tight text-slate-900 sm:text-5xl lg:text-[54px]">
                  Gentle, modern dentistry built around{" "}
                  <span className="text-teal-600">your comfort</span>.
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                  Aurelia Dental Studio pairs digital diagnostics with a calm
                  boutique environment. From preventive cleanings to clear
                  aligners and ceramic implants, every treatment plan is
                  explained clearly upfront in INR.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href="#book"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-700"
                  >
                    Book an Appointment
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href="#services"
                    className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
                  >
                    View Services &amp; Pricing
                  </a>
                </div>

                <div className="mt-10 grid grid-cols-3 gap-4 border-t border-slate-200 pt-6 sm:max-w-lg">
                  <div>
                    <p className="text-2xl font-bold text-slate-900">4.9/5</p>
                    <p className="mt-0.5 flex items-center gap-1 text-xs font-medium text-slate-500">
                      <Star className="h-3.5 w-3.5 fill-teal-600 text-teal-600" />
                      620+ reviews
                    </p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-slate-900">12+</p>
                    <p className="mt-0.5 text-xs font-medium text-slate-500">
                      Years experience
                    </p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-slate-900">4</p>
                    <p className="mt-0.5 text-xs font-medium text-slate-500">
                      MDS specialists
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative mx-auto max-w-xl">
                  <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-xl shadow-slate-200/60">
                    <Image
                      src="/assets/images/onboarding-img.png"
                      alt="Specialist team at Aurelia Dental Studio Pune"
                      width={900}
                      height={700}
                      priority
                      className="h-[340px] w-full object-cover object-center sm:h-[440px]"
                    />
                  </div>
                  <div className="mt-4 flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-md sm:absolute sm:-bottom-5 sm:-left-6 sm:mt-0 sm:max-w-xs">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-600 text-white">
                      <ShieldCheck className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        Class-B Autoclave Sterilization
                      </p>
                      <p className="text-xs text-slate-500">
                        European 7-step hygiene protocol
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="scroll-mt-20 py-16 sm:py-24">
          <div className="container">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-700">
                Treatments &amp; Fees
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Clear, upfront dental care in INR
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Every visit begins with a gentle digital assessment and an
                honest cost breakdown before we begin.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {DENTAL_SERVICES.map((service) => (
                <article
                  key={service.id}
                  className="clinic-card flex flex-col justify-between p-6 sm:p-7"
                >
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <span className="inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                          {service.category}
                        </span>
                        <h3 className="mt-3 text-xl font-bold text-slate-900">
                          {service.title}
                        </h3>
                      </div>
                      <div className="text-left sm:text-right">
                        <p className="text-2xl font-bold text-teal-700">
                          {service.priceLabel}
                        </p>
                        <p className="text-xs font-medium text-slate-500">
                          {service.duration}
                        </p>
                      </div>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {service.summary}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-4">
                      {service.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-sm text-slate-700"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => jumpToBooking({ serviceId: service.id })}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-teal-600 bg-white px-4 py-2.5 text-sm font-semibold text-teal-700 transition-colors hover:bg-teal-600 hover:text-white"
                    >
                      Book This Service
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Doctors Section */}
        <section
          id="doctors"
          className="scroll-mt-20 border-t border-slate-100 bg-white py-16 sm:py-24"
        >
          <div className="container">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-700">
                Our Specialists
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Experienced hands, calm conversations
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Meet the MDS-qualified doctors leading preventive, cosmetic,
                orthodontic, and restorative care in Pune.
              </p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {DOCTORS.map((doctor) => (
                <article
                  key={doctor.id}
                  className="clinic-card flex flex-col p-5 text-center"
                >
                  <div className="mx-auto h-24 w-24 overflow-hidden rounded-full border-2 border-teal-100 bg-slate-100">
                    <Image
                      src={doctor.image}
                      alt={doctor.name}
                      width={160}
                      height={160}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-slate-900">
                    {doctor.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-semibold text-teal-700">
                    {doctor.specialty}
                  </p>
                  <p className="mt-1 inline-flex items-center justify-center gap-1 text-xs text-slate-500">
                    <Award className="h-3.5 w-3.5 text-teal-600" />
                    {doctor.credentials} · {doctor.experience}
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                    {doctor.bio}
                  </p>
                  <p className="mt-3 text-xs text-slate-400">
                    {doctor.languages}
                  </p>
                  <button
                    type="button"
                    onClick={() => jumpToBooking({ doctorId: doctor.id })}
                    className="mt-4 w-full rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-teal-600"
                  >
                    Book with {doctor.name.split(" ")[1]}
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Booking Section */}
        <BookingSection
          selectedServiceId={selectedServiceId}
          selectedDoctorId={selectedDoctorId}
        />

        {/* Clinic Hours & Location */}
        <section
          id="hours"
          className="scroll-mt-20 border-t border-slate-100 bg-white py-16 sm:py-24"
        >
          <div className="container">
            <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2">
              <div className="rounded-3xl border border-slate-200 bg-white p-7 sm:p-9">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700">
                  <Clock className="h-3.5 w-3.5" />
                  Clinic Hours
                </span>
                <h2 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  Flexible slots for busy schedules
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Morning, evening, and weekend appointments available across
                  all four specialist suites.
                </p>

                <dl className="mt-7 divide-y divide-slate-100 border-y border-slate-100">
                  {CLINIC_INFO.hours.map((entry) => (
                    <div
                      key={entry.day}
                      className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-center"
                    >
                      <dt className="text-sm font-semibold text-slate-900">
                        {entry.day}
                      </dt>
                      <dd className="text-sm font-medium text-teal-700">
                        {entry.time}
                      </dd>
                    </div>
                  ))}
                </dl>

                <p className="mt-5 text-xs text-slate-500">
                  Same-day dental emergency support is prioritized daily for
                  registered patients.
                </p>
              </div>

              <div className="flex flex-col justify-between rounded-3xl bg-slate-900 p-7 text-white sm:p-9">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-teal-300">
                    <MapPin className="h-3.5 w-3.5" />
                    Visit Us in Pune
                  </span>
                  <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
                    Koregaon Park Studio
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    Located on quiet Lane 7 with dedicated basement parking,
                    elevator access, and lounge-style waiting rooms.
                  </p>

                  <div className="mt-7 space-y-4 text-sm">
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-teal-400" />
                      <span className="text-slate-200">
                        {CLINIC_INFO.address}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="h-5 w-5 shrink-0 text-teal-400" />
                      <a
                        href={CLINIC_INFO.phoneHref}
                        className="text-slate-200 hover:text-white"
                      >
                        {CLINIC_INFO.phoneDisplay}
                      </a>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mail className="h-5 w-5 shrink-0 text-teal-400" />
                      <a
                        href={`mailto:${CLINIC_INFO.email}`}
                        className="text-slate-200 hover:text-white"
                      >
                        {CLINIC_INFO.email}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={CLINIC_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center rounded-xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-500"
                  >
                    Open in Google Maps
                  </a>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center rounded-xl border border-slate-700 bg-slate-800 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-700"
                  >
                    Message Clinic
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-slate-50 py-10 pb-24 sm:pb-10">
        <div className="container flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <BrandLogo />
            <p className="mt-2 text-xs text-slate-500">
              {CLINIC_INFO.address} · {CLINIC_INFO.phoneDisplay}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-sm text-slate-600">
            <a href="#services" className="hover:text-teal-700">
              Services
            </a>
            <a href="#doctors" className="hover:text-teal-700">
              Doctors
            </a>
            <a href="#book" className="hover:text-teal-700">
              Book
            </a>
            <Link href="/admin" className="hover:text-teal-700">
              Clinic Desk
            </Link>
          </div>
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} Aurelia Dental Studio. All rights
            reserved.
          </p>
        </div>
      </footer>

      <WhatsAppButton />
    </div>
  );
}
