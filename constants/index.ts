import type { DentalService, DoctorProfile } from "@/types";

export const CLINIC_INFO = {
  name: "Aurelia Dental Studio",
  tagline: "Modern boutique dentistry in the heart of Pune",
  city: "Pune, Maharashtra",
  address: "Suite 204, Lane 7, Koregaon Park, Pune 411001",
  phoneDisplay: "+91 98000 00120",
  phoneHref: "tel:+919800000120",
  email: "care@aureliadental.in",
  whatsappNumber: "919800000120",
  whatsappMessage:
    "Hi Aurelia Dental Studio, I would like to book a dental appointment in Koregaon Park.",
  googleMapsUrl: "https://maps.google.com/?q=Koregaon+Park+Lane+7+Pune",
  hours: [
    { day: "Monday – Friday", time: "9:30 AM – 8:00 PM" },
    { day: "Saturday", time: "10:00 AM – 6:00 PM" },
    { day: "Sunday", time: "10:30 AM – 2:00 PM (By Appointment)" },
  ],
};

export function getWhatsAppUrl(customMessage?: string): string {
  const message = encodeURIComponent(
    customMessage ?? CLINIC_INFO.whatsappMessage
  );
  return `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${message}`;
}

export const DENTAL_SERVICES: DentalService[] = [
  {
    id: "scaling-preventive",
    title: "Preventive Care & Scaling",
    category: "Preventive",
    priceInr: 1500,
    priceLabel: "₹1,500",
    duration: "45 mins",
    summary:
      "Comprehensive digital oral exam, ultrasonic plaque removal, gentle polishing, and personalized gum health guidance.",
    features: [
      "Low-radiation digital X-ray review",
      "Ultrasonic scaling & stain removal",
      "Enamel fluoride shield",
    ],
  },
  {
    id: "teeth-whitening",
    title: "In-Office Teeth Whitening",
    category: "Cosmetic",
    priceInr: 8500,
    priceLabel: "₹8,500",
    duration: "60 mins",
    summary:
      "Enamel-safe LED whitening designed for noticeably brighter smiles in a single visit with minimal sensitivity.",
    features: [
      "Up to 4–6 shades brighter in one session",
      "Desensitizing gel protection",
      "Take-home shade maintenance guide",
    ],
  },
  {
    id: "ceramic-crowns-implants",
    title: "Ceramic Crowns & Implants",
    category: "Restorative",
    priceInr: 28000,
    priceLabel: "₹28,000",
    duration: "2 visits",
    summary:
      "Metal-free zirconia crowns and biocompatible titanium implants crafted for natural aesthetics and lasting comfort.",
    features: [
      "3D intraoral scan — no messy impressions",
      "Natural shade-matched zirconia",
      "Long-term structural warranty",
    ],
  },
  {
    id: "clear-aligners",
    title: "Clear Aligners & Orthodontics",
    category: "Orthodontics",
    priceInr: 95000,
    priceLabel: "₹95,000",
    duration: "6–14 mos",
    summary:
      "Custom-mapped transparent aligners with digital smile preview and bi-monthly specialist progress checks.",
    features: [
      "Digital 3D smile simulation included",
      "Removable, discreet daily trays",
      "Flexible no-cost EMI plans available",
    ],
  },
];

export const DOCTORS: DoctorProfile[] = [
  {
    id: "dr-ananya-deshmukh",
    name: "Dr. Ananya Deshmukh",
    credentials: "BDS, MDS (Prosthodontics)",
    specialty: "Founder & Cosmetic Dentist",
    experience: "12+ years",
    image: "/assets/images/dr-ananya.png",
    bio: "Specializes in smile design, ceramic veneers, and full-mouth rehabilitation with a calm, minimally invasive approach.",
    languages: "English, Marathi, Hindi",
  },
  {
    id: "dr-rohan-kulkarni",
    name: "Dr. Rohan Kulkarni",
    credentials: "BDS, MDS (Orthodontics)",
    specialty: "Clear Aligner & Bite Specialist",
    experience: "10+ years",
    image: "/assets/images/dr-rohan.png",
    bio: "Certified aligner provider focused on digital treatment planning for teens and working professionals across Pune.",
    languages: "English, Marathi, Hindi",
  },
  {
    id: "dr-meera-nair",
    name: "Dr. Meera Nair",
    credentials: "BDS, MDS (Endodontics)",
    specialty: "Microscopic Root Canal Specialist",
    experience: "9+ years",
    image: "/assets/images/dr-meera.png",
    bio: "Known for painless single-sitting endodontic therapy and conservative tooth preservation using loupes magnification.",
    languages: "English, Hindi, Malayalam",
  },
  {
    id: "dr-vikram-joshi",
    name: "Dr. Vikram Joshi",
    credentials: "BDS, MDS (Oral Implantology)",
    specialty: "Implant & Preventive Surgeon",
    experience: "14+ years",
    image: "/assets/images/dr-vikram.png",
    bio: "Leads guided implant placement, wisdom tooth care, and preventive family dentistry with strict sterilization standards.",
    languages: "English, Marathi, Hindi",
  },
];

export const TIME_SLOTS = [
  "09:30 AM",
  "10:30 AM",
  "11:30 AM",
  "12:30 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM",
  "06:00 PM",
  "07:00 PM",
];
