
import { Translation } from './types';

export interface PriceItem {
  label: string;
  price: string;
  note?: string;
}

export const RATE_LIST: { category: string; items: PriceItem[] }[] = [
  {
    category: "Printing & Xerox",
    items: [
      { label: "Xerox (Black & White)", price: "₹1", note: "per page" },
      { label: "Xerox (Color)", price: "₹5", note: "per page" },
      { label: "PDF/WhatsApp Print (B&W)", price: "₹2", note: "per page" },
      { label: "PDF/WhatsApp Print (Color)", price: "₹5", note: "per page" },
      { label: "Scanning", price: "₹10", note: "per page" },
    ]
  },
  {
    category: "Lamination & Photos",
    items: [
      { label: "Lamination (A4 Regular)", price: "₹10" },
      { label: "Lamination (A4 Premium)", price: "₹20" },
      { label: "Lamination (ID Card)", price: "₹50" },
      { label: "Passport Photo (6/8 Copies)", price: "₹60" },
    ]
  }
];

export const SERVICE_GROUPS = [
  {
    title: "Identity & Citizen",
    icon: "fa-id-card-clip",
    items: [
      { name: "Aadhaar Update/Correction", icon: "fa-fingerprint" },
      { name: "PAN Card Apply", icon: "fa-address-card" },
      { name: "Voter ID Services", icon: "fa-check-to-slot" },
      { name: "Passport Online", icon: "fa-passport" },
      { name: "Driving Licence", icon: "fa-car" },
      { name: "Ration Card", icon: "fa-wheat-awn" }
    ]
  },
  {
    title: "Health Services",
    icon: "fa-hand-holding-medical",
    items: [
      { name: "Ayushman Bharat Card", icon: "fa-heart-pulse" },
      { name: "ABHA Health ID", icon: "fa-id-badge" },
      { name: "Hospital Appointment", icon: "fa-calendar-check" }
    ]
  },
  {
    title: "Certificates",
    icon: "fa-file-contract",
    items: [
      { name: "Income Certificate", icon: "fa-indian-rupee-sign" },
      { name: "Caste Certificate", icon: "fa-people-group" },
      { name: "Domicile Certificate", icon: "fa-house-user" },
      { name: "Birth/Death Certificate", icon: "fa-file-signature" }
    ]
  },
  {
    title: "Government & Job",
    icon: "fa-briefcase",
    items: [
      { name: "All Online Forms", icon: "fa-pen-to-square" },
      { name: "Job Applications", icon: "fa-user-graduate" },
      { name: "Scholarship Forms", icon: "fa-graduation-cap" },
      { name: "PM Kisan", icon: "fa-tractor" },
      { name: "Pension Schemes", icon: "fa-person-cane" },
      { name: "Udyam (MSME)", icon: "fa-building" }
    ]
  },
  {
    title: "Banking & Finance",
    icon: "fa-building-columns",
    items: [
      { name: "AEPS Withdrawal", icon: "fa-hand-holding-dollar" },
      { name: "Mini ATM Services", icon: "fa-credit-card" },
      { name: "Bank Account Opening", icon: "fa-piggy-bank" },
      { name: "Money Transfer", icon: "fa-money-bill-transfer" },
      { name: "Insurance Services", icon: "fa-shield-halved" }
    ]
  },
  {
    title: "Typing & Docs",
    icon: "fa-keyboard",
    items: [
      { name: "Eng/Hindi/Mar Typing", icon: "fa-font" },
      { name: "Application Writing", icon: "fa-file-lines" },
      { name: "Affidavit Drafting", icon: "fa-gavel" },
      { name: "Resume / Biodata", icon: "fa-user-tie" }
    ]
  },
  {
    title: "Utility Services",
    icon: "fa-receipt",
    items: [
      { name: "Electricity Bill", icon: "fa-bolt" },
      { name: "Mobile/DTH Recharge", icon: "fa-mobile-screen" },
      { name: "Gas & Water Bill", icon: "fa-droplet" }
    ]
  }
];

export const TRANSLATIONS: Translation = {
  heroTitle: {
    en: "Najam Online Workshop",
    hi: "नजम ऑनलाइन वर्कशॉप"
  },
  heroSubtitle: {
    en: "According to you",
    hi: "आपके अनुसार"
  },
  owner: {
    en: "Syed Mahrooz Husain",
    hi: "सैयद महरूज़ हुसैन"
  },
  contactUs: {
    en: "Contact Us",
    hi: "संपर्क करें"
  },
  ourServices: {
    en: "CSC Services",
    hi: "सीएससी सेवाएं"
  },
  visitUs: {
    en: "Visit Us",
    hi: "हमारे पास आएं"
  },
  phone: {
    en: "Call Us",
    hi: "फ़ोन करें"
  },
  email: {
    en: "Email",
    hi: "ईमेल"
  },
  address: {
    en: "Shop Location",
    hi: "दुकान का पता"
  },
  aiSupport: {
    en: "Workshop AI",
    hi: "वर्कशॉप एआई"
  },
  typeMessage: {
    en: "Ask about rates or docs...",
    hi: "रेट या दस्तावेज़ों के बारे में पूछें..."
  }
};
