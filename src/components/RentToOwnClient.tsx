"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Home,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  MapPin,
  Phone,
  MessageCircle,
  Search,
  ClipboardList,
  Calculator,
  Handshake,
  CalendarClock,
  FileCheck2,
  KeyRound,
  ChevronDown,
  Building2,
  Sparkles,
  Send,
  XCircle,
} from "lucide-react";
import { COMPANY_INFO } from "@/lib/constants";
import { getWhatsAppUrl } from "@/lib/utils";
import { getAttributionParams, trackVvmsEvent } from "@/lib/analytics";
import {
  RENT_TO_OWN_FLAGSHIP_PROPERTY,
  RENT_TO_OWN_STEPS,
  RENT_TO_OWN_FAQS,
} from "@/lib/rentToOwnData";

const STEP_ICONS = [
  Search,
  ClipboardList,
  Calculator,
  Handshake,
  CalendarClock,
  FileCheck2,
  KeyRound,
];

export default function RentToOwnClient() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Customer Registration Form State
  const [customerForm, setCustomerForm] = useState({
    fullName: "",
    mobile: "",
    currentLocation: "",
    currentRent: "",
    monthlyIncome: "",
    preferredLocation: "Anna Nagar, Gundur, Trichy",
    preferredType: "1 BHK Independent House",
    affordableInstalment: "",
    additionalNotes: "",
    consent: false,
  });
  const [customerSubmitting, setCustomerSubmitting] = useState(false);
  const [customerSubmitted, setCustomerSubmitted] = useState(false);
  const [customerError, setCustomerError] = useState("");

  // Owner Partnership Form State
  const [ownerForm, setOwnerForm] = useState({
    ownerName: "",
    mobile: "",
    propertyLocation: "",
    propertyType: "Independent House",
    expectedPrice: "",
    specialPriceWilling: "Yes",
    instalmentWilling: "Yes",
  });
  const [ownerSubmitting, setOwnerSubmitting] = useState(false);
  const [ownerSubmitted, setOwnerSubmitted] = useState(false);
  const [ownerError, setOwnerError] = useState("");

  const handleEnquireFlagshipHome = () => {
    setCustomerForm((prev) => ({
      ...prev,
      preferredLocation: RENT_TO_OWN_FLAGSHIP_PROPERTY.location,
      preferredType: `${RENT_TO_OWN_FLAGSHIP_PROPERTY.title} (Offer: ${RENT_TO_OWN_FLAGSHIP_PROPERTY.offerPrice})`,
      additionalNotes:
        prev.additionalNotes ||
        `Interested in ${RENT_TO_OWN_FLAGSHIP_PROPERTY.title} at ${RENT_TO_OWN_FLAGSHIP_PROPERTY.location} (${RENT_TO_OWN_FLAGSHIP_PROPERTY.offerPrice}).`,
    }));
    document.getElementById("customer-enquiry")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleCustomerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCustomerError("");
    if (
      !customerForm.fullName.trim() ||
      !customerForm.mobile.trim() ||
      !customerForm.currentLocation.trim()
    ) {
      setCustomerError("Please enter your full name, mobile number, and current location.");
      return;
    }
    if (!customerForm.consent) {
      setCustomerError("Please provide consent for VVMS to contact you regarding Rent to OWN.");
      return;
    }

    setCustomerSubmitting(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: customerForm.fullName.trim(),
          phone: customerForm.mobile.trim(),
          leadType: "Rent to Own - Customer Interest",
          propertyTitle: customerForm.preferredType,
          preferredLocality: customerForm.preferredLocation,
          budget: customerForm.affordableInstalment
            ? `Instalment: ${customerForm.affordableInstalment}/mo`
            : undefined,
          message: [
            `Current Location: ${customerForm.currentLocation}`,
            `Current Rent: ${customerForm.currentRent || "N/A"}`,
            `Monthly Income: ${customerForm.monthlyIncome || "Not specified"}`,
            `Affordable Monthly Instalment: ${customerForm.affordableInstalment || "N/A"}`,
            customerForm.additionalNotes ? `Notes: ${customerForm.additionalNotes}` : "",
          ]
            .filter(Boolean)
            .join(" | "),
          source: "RENT_TO_OWN_CUSTOMER",
          ...getAttributionParams(),
        }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || "Unable to submit registration.");
      }
      trackVvmsEvent("vvms_rent_to_own_customer_submit", {
        preferredLocation: customerForm.preferredLocation,
      });
      setCustomerSubmitted(true);
    } catch (err: unknown) {
      setCustomerError(err instanceof Error ? err.message : "Failed to submit. Please try again.");
    } finally {
      setCustomerSubmitting(false);
    }
  };

  const handleOwnerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setOwnerError("");
    if (
      !ownerForm.ownerName.trim() ||
      !ownerForm.mobile.trim() ||
      !ownerForm.propertyLocation.trim()
    ) {
      setOwnerError("Please enter owner name, mobile number, and property location.");
      return;
    }

    setOwnerSubmitting(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: ownerForm.ownerName.trim(),
          phone: ownerForm.mobile.trim(),
          leadType: "Rent to Own - Owner Partner",
          propertyTitle: ownerForm.propertyType,
          preferredLocality: ownerForm.propertyLocation.trim(),
          budget: ownerForm.expectedPrice || undefined,
          message: `Owner Partner Application | Expected Price: ${
            ownerForm.expectedPrice || "N/A"
          } | Special Price Willing: ${ownerForm.specialPriceWilling} | Direct Instalments Willing: ${
            ownerForm.instalmentWilling
          }`,
          source: "RENT_TO_OWN_OWNER",
          ...getAttributionParams(),
        }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || "Unable to submit partner application.");
      }
      trackVvmsEvent("vvms_rent_to_own_owner_submit", {
        propertyLocation: ownerForm.propertyLocation,
      });
      setOwnerSubmitted(true);
    } catch (err: unknown) {
      setOwnerError(err instanceof Error ? err.message : "Failed to submit. Please try again.");
    } finally {
      setOwnerSubmitting(false);
    }
  };

  const customerWhatsAppUrl = getWhatsAppUrl(
    COMPANY_INFO.whatsappRaw,
    `Hello VVMS Team, I would like to register my interest in VVMS Rent to OWN.\nName: ${
      customerForm.fullName || "[My Name]"
    }\nPreferred Home: ${customerForm.preferredType} (${customerForm.preferredLocation})\nCurrent Rent: ${
      customerForm.currentRent || "N/A"
    }`
  );

  return (
    <div className="min-h-screen bg-[#14161A] text-white">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#202020] via-[#17191E] to-[#14161A] border-b border-[#B78D42]/35">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F9DB5C]/10 border border-[#B78D42]/50 text-[#F9DB5C] text-xs font-black uppercase tracking-widest">
                <Sparkles className="w-3.5 h-3.5 text-[#22CDE1]" />
                <span>A VVMS Homeownership Initiative</span>
              </div>

              <div className="space-y-2">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white">
                  RENT TO{" "}
                  <span className="bg-gradient-to-r from-[#F6E785] via-[#F9DB5C] to-[#B78D42] bg-clip-text text-transparent">
                    OWN
                  </span>
                </h1>
                <p className="text-xl sm:text-2xl font-bold text-[#22CDE1]">
                  Your Rent. Your Future. Your Own Home.
                </p>
              </div>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                Paying rent every month? VVMS brings you an opportunity to move towards owning your
                own home through specially negotiated property prices and flexible instalment options.
              </p>

              <p className="text-xs sm:text-sm font-semibold text-[#F9DB5C]/90 italic">
                &ldquo;Why keep paying rent when you can take a step towards owning your own home?&rdquo;
              </p>

              <div className="flex flex-wrap gap-2.5 text-xs font-black">
                {[
                  "No Commission",
                  "No Brokerage",
                  "Affordable Homeownership Opportunity",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 border border-[#B78D42]/40 text-white"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#22CDE1]" />
                    <span>{tag}</span>
                  </span>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href="#flagship-home"
                  className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#F6E785] via-[#F9DB5C] to-[#B78D42] text-[#202020] font-black text-xs sm:text-sm uppercase tracking-wider shadow-gold hover:brightness-105 transition inline-flex items-center gap-2"
                >
                  <span>EXPLORE THE HOME</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#customer-enquiry"
                  className="px-6 py-3.5 rounded-xl bg-[#22CDE1]/15 hover:bg-[#22CDE1]/25 border border-[#22CDE1]/50 text-[#22CDE1] font-black text-xs sm:text-sm uppercase tracking-wider transition"
                >
                  REGISTER YOUR INTEREST
                </a>
              </div>
            </div>

            {/* Hero Home Image */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden border-2 border-[#B78D42]/60 shadow-2xl bg-[#202020]">
                <div className="relative aspect-[4/3]">
                  <Image
                    src={RENT_TO_OWN_FLAGSHIP_PROPERTY.image}
                    alt="Sample Compact Independent Home - VVMS Rent to OWN"
                    fill
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/75 border border-[#F9DB5C]/50 text-[10px] font-black uppercase tracking-wider text-[#F9DB5C]">
                    Sample Visual Illustration
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-black uppercase text-[#22CDE1] block">
                        Trichy Highlight
                      </span>
                      <div className="text-base sm:text-lg font-black text-white">
                        {RENT_TO_OWN_FLAGSHIP_PROPERTY.title}
                      </div>
                      <div className="text-xs text-slate-300">
                        {RENT_TO_OWN_FLAGSHIP_PROPERTY.location}
                      </div>
                    </div>
                    <div className="text-right bg-black/75 px-3 py-2 rounded-xl border border-[#F9DB5C]/50">
                      <span className="text-[10px] line-through text-slate-400 block">
                        {RENT_TO_OWN_FLAGSHIP_PROPERTY.referencePrice}
                      </span>
                      <span className="text-base sm:text-lg font-black text-[#F9DB5C]">
                        {RENT_TO_OWN_FLAGSHIP_PROPERTY.offerPrice}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 1.5 AEO QUICK DIRECT ANSWER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="rounded-2xl bg-[#1C1F26] border border-[#22CDE1]/35 p-5 sm:p-6">
          <h2 className="text-sm sm:text-base font-black text-[#22CDE1] mb-1.5">
            What is VVMS Rent to OWN?
          </h2>
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
            VVMS Rent to OWN is a no-commission, no-brokerage homeownership initiative by Veedu
            Veettumanai Santhai (VVMS) that helps renters in Trichy move toward owning a home
            through specially negotiated property prices and direct owner-agreed instalment
            arrangements.
          </p>
        </div>
      </section>

      {/* 2. FLAGSHIP PROPERTY – TRICHY */}
      <section id="flagship-home" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 scroll-mt-24">
        <div className="rounded-3xl bg-gradient-to-br from-[#20232B] via-[#1A1D24] to-[#14161A] border-2 border-[#B78D42]/60 p-6 sm:p-10 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-3">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/15">
                <Image
                  src={RENT_TO_OWN_FLAGSHIP_PROPERTY.image}
                  alt={`${RENT_TO_OWN_FLAGSHIP_PROPERTY.title} in ${RENT_TO_OWN_FLAGSHIP_PROPERTY.location}`}
                  fill
                  className="object-cover"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-black/80 text-[#F9DB5C] text-[10px] font-black uppercase tracking-wider border border-[#F9DB5C]/40">
                  Illustrative Sample Image
                </span>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                {RENT_TO_OWN_FLAGSHIP_PROPERTY.imageCaption}
              </p>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-[#22CDE1]">
                  <Home className="w-4 h-4" />
                  <span>Flagship Property – Trichy</span>
                </span>
                <h2 className="text-2xl sm:text-4xl font-black text-white">
                  {RENT_TO_OWN_FLAGSHIP_PROPERTY.title}
                </h2>
                <p className="text-sm sm:text-base text-slate-300 flex items-center gap-2 font-semibold">
                  <MapPin className="w-4 h-4 text-[#F9DB5C] flex-shrink-0" />
                  <span>{RENT_TO_OWN_FLAGSHIP_PROPERTY.location}</span>
                </p>
              </div>

              {/* Visual Price Comparison */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-2xl bg-[#14161A] border border-white/10 p-4">
                  <span className="text-[11px] font-bold uppercase text-slate-400 block">
                    Reference Property Price
                  </span>
                  <div className="text-xl sm:text-2xl font-black text-slate-400 line-through mt-1">
                    {RENT_TO_OWN_FLAGSHIP_PROPERTY.referencePrice}
                  </div>
                  <span className="text-xs text-slate-500">
                    ({RENT_TO_OWN_FLAGSHIP_PROPERTY.referencePriceShort})
                  </span>
                </div>

                <div className="rounded-2xl bg-gradient-to-b from-[#F9DB5C]/20 to-[#B78D42]/10 border-2 border-[#F9DB5C] p-4 shadow-gold">
                  <span className="text-[11px] font-black uppercase text-[#F9DB5C] block">
                    VVMS Special Offer Price
                  </span>
                  <div className="text-2xl sm:text-3xl font-black text-white mt-1">
                    {RENT_TO_OWN_FLAGSHIP_PROPERTY.offerPrice}
                  </div>
                  <span className="text-xs font-bold text-[#F9DB5C]">
                    ({RENT_TO_OWN_FLAGSHIP_PROPERTY.offerPriceShort})
                  </span>
                </div>

                <div className="rounded-2xl bg-[#22CDE1]/10 border border-[#22CDE1]/50 p-4">
                  <span className="text-[11px] font-black uppercase text-[#22CDE1] block">
                    Customer Savings
                  </span>
                  <div className="text-2xl sm:text-3xl font-black text-[#22CDE1] mt-1">
                    {RENT_TO_OWN_FLAGSHIP_PROPERTY.savings}
                  </div>
                  <span className="text-xs text-slate-300">Negotiated savings</span>
                </div>
              </div>

              <div className="rounded-2xl bg-white/5 border border-white/10 p-4 space-y-1.5">
                <div className="text-sm font-black text-[#F9DB5C]">
                  {RENT_TO_OWN_FLAGSHIP_PROPERTY.highlightNote}
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {RENT_TO_OWN_FLAGSHIP_PROPERTY.documentationNote}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleEnquireFlagshipHome}
                  className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#F6E785] via-[#F9DB5C] to-[#B78D42] text-[#202020] font-black text-xs sm:text-sm uppercase tracking-wider shadow-gold hover:brightness-105 transition inline-flex items-center gap-2"
                >
                  <span>ENQUIRE ABOUT THIS HOME</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={customerWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. RENT VS OWN – THE CUSTOMER PROPOSITION */}
      <section className="bg-[#1A1D23] border-y border-white/10 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-black uppercase tracking-widest text-[#22CDE1]">
              Rent vs Own
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-white">
              Every Month You Pay Rent. Why Not Explore Homeownership?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            <div className="rounded-3xl bg-[#20232B] border border-red-400/30 p-6 sm:p-8 space-y-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <h3 className="text-xl font-black text-red-300">RENTING</h3>
                <span className="text-xs font-bold text-slate-400">Conventional Tenancy</span>
              </div>
              <ul className="space-y-3.5 text-sm text-slate-300">
                {[
                  "Monthly rent payments.",
                  "No ownership created through ordinary rental payments.",
                  "Continued dependence on rental availability.",
                  "No long-term property ownership from the rent itself.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <XCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl bg-gradient-to-b from-[#252932] to-[#1C1F26] border-2 border-[#F9DB5C] p-6 sm:p-8 space-y-5 shadow-gold">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <h3 className="text-xl font-black text-[#F9DB5C]">VVMS RENT TO OWN</h3>
                <span className="px-2.5 py-0.5 rounded-full bg-[#22CDE1]/20 text-[#22CDE1] text-[10px] font-black uppercase">
                  Homeownership Path
                </span>
              </div>
              <ul className="space-y-3.5 text-sm text-slate-200">
                {[
                  "Opportunity to purchase a home at a specially negotiated price.",
                  "Direct instalment arrangement, subject to owner agreement.",
                  "A structured path towards homeownership.",
                  "Long-term asset ownership after completion of the legal purchase process.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#22CDE1] flex-shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. HOW RENT TO OWN WORKS (7 STEPS) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <span className="text-xs font-black uppercase tracking-widest text-[#F9DB5C]">
            Transparent 7-Step Journey
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-white">
            How VVMS Rent to OWN Works
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {RENT_TO_OWN_STEPS.map((item, idx) => {
            const Icon = STEP_ICONS[idx] || CheckCircle2;
            const isLastCentered = idx === RENT_TO_OWN_STEPS.length - 1;
            return (
              <div
                key={item.step}
                className={`rounded-2xl bg-[#1C1F26] border border-[#B78D42]/30 hover:border-[#22CDE1]/60 p-5 space-y-3 transition ${
                  isLastCentered ? "md:col-span-2 lg:col-span-3 lg:max-w-md lg:mx-auto w-full" : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-lg bg-[#F9DB5C]/15 text-[#F9DB5C] text-[10px] font-black uppercase tracking-wider">
                    {item.step}
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-[#22CDE1]/10 border border-[#22CDE1]/30 flex items-center justify-center">
                    <Icon className="w-4 h-4 text-[#22CDE1]" />
                  </div>
                </div>
                <h3 className="text-sm sm:text-base font-black text-white">{item.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. WHY VVMS RENT TO OWN? */}
      <section className="bg-[#1A1D23] border-y border-white/10 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl mx-auto text-center space-y-3">
            <span className="text-xs font-black uppercase tracking-widest text-[#22CDE1]">
              Why VVMS Rent to OWN?
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-white">
              More Than Finding a House. Helping You Own One.
            </h2>
            <p className="text-sm sm:text-base text-slate-300">
              VVMS aims to make homeownership more accessible through direct property-owner
              partnerships and customer-focused assistance.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              "Specially negotiated property prices.",
              "Direct property-owner partnerships.",
              "Flexible instalment possibilities, subject to agreement.",
              "Transparent property information.",
              "Customer-focused assistance.",
              "No commission or brokerage charged by VVMS under this initiative.",
            ].map((point) => (
              <div
                key={point}
                className="rounded-2xl bg-[#20232B] border border-white/10 p-5 flex items-start gap-3"
              >
                <ShieldCheck className="w-5 h-5 text-[#F9DB5C] flex-shrink-0 mt-0.5" />
                <span className="text-sm font-bold text-slate-200">{point}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FORMS: CUSTOMER REGISTRATION & PROPERTY OWNER PARTNERSHIP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Customer Enquiry Form */}
          <div
            id="customer-enquiry"
            className="lg:col-span-7 rounded-3xl bg-[#1C1F26] border-2 border-[#B78D42]/60 p-6 sm:p-8 space-y-6 scroll-mt-24 shadow-2xl"
          >
            <div className="space-y-1.5">
              <span className="text-xs font-black uppercase tracking-widest text-[#22CDE1]">
                For Renters &amp; Aspiring Homeowners
              </span>
              <h2 className="text-xl sm:text-3xl font-black text-white">
                Take Your First Step Towards Owning a Home.
              </h2>
            </div>

            <form onSubmit={handleCustomerSubmit} className="space-y-4 text-xs sm:text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={customerForm.fullName}
                    onChange={(e) => setCustomerForm({ ...customerForm, fullName: e.target.value })}
                    placeholder="Your full name"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#14161A] border border-white/15 text-white focus:outline-none focus:border-[#22CDE1]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Mobile Number *</label>
                  <input
                    type="tel"
                    required
                    value={customerForm.mobile}
                    onChange={(e) => setCustomerForm({ ...customerForm, mobile: e.target.value })}
                    placeholder="+91 98..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#14161A] border border-white/15 text-white focus:outline-none focus:border-[#22CDE1]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-300 mb-1">
                    Current Residential Location *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerForm.currentLocation}
                    onChange={(e) =>
                      setCustomerForm({ ...customerForm, currentLocation: e.target.value })
                    }
                    placeholder="e.g. K.K. Nagar, Trichy"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#14161A] border border-white/15 text-white focus:outline-none focus:border-[#22CDE1]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-300 mb-1">
                    Current Monthly Rent (₹)
                  </label>
                  <input
                    type="text"
                    value={customerForm.currentRent}
                    onChange={(e) =>
                      setCustomerForm({ ...customerForm, currentRent: e.target.value })
                    }
                    placeholder="e.g. ₹8,000"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#14161A] border border-white/15 text-white focus:outline-none focus:border-[#22CDE1]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-300 mb-1">
                    Monthly Household Income (Optional)
                  </label>
                  <input
                    type="text"
                    value={customerForm.monthlyIncome}
                    onChange={(e) =>
                      setCustomerForm({ ...customerForm, monthlyIncome: e.target.value })
                    }
                    placeholder="Optional"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#14161A] border border-white/15 text-white focus:outline-none focus:border-[#22CDE1]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-300 mb-1">
                    Approximate Affordable Monthly Instalment
                  </label>
                  <input
                    type="text"
                    value={customerForm.affordableInstalment}
                    onChange={(e) =>
                      setCustomerForm({ ...customerForm, affordableInstalment: e.target.value })
                    }
                    placeholder="e.g. ₹12,000"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#14161A] border border-white/15 text-white focus:outline-none focus:border-[#22CDE1]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-300 mb-1">
                    Preferred Property Location
                  </label>
                  <input
                    type="text"
                    value={customerForm.preferredLocation}
                    onChange={(e) =>
                      setCustomerForm({ ...customerForm, preferredLocation: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#14161A] border border-white/15 text-white focus:outline-none focus:border-[#22CDE1]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-300 mb-1">
                    Preferred Property Type
                  </label>
                  <input
                    type="text"
                    value={customerForm.preferredType}
                    onChange={(e) =>
                      setCustomerForm({ ...customerForm, preferredType: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#14161A] border border-white/15 text-white focus:outline-none focus:border-[#22CDE1]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-300 mb-1">
                  Additional Requirements
                </label>
                <textarea
                  rows={2}
                  value={customerForm.additionalNotes}
                  onChange={(e) =>
                    setCustomerForm({ ...customerForm, additionalNotes: e.target.value })
                  }
                  placeholder="Share any specific preferences or questions..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#14161A] border border-white/15 text-white focus:outline-none focus:border-[#22CDE1]"
                />
              </div>

              <label className="flex items-start gap-2.5 text-xs text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={customerForm.consent}
                  onChange={(e) => setCustomerForm({ ...customerForm, consent: e.target.checked })}
                  className="mt-0.5 accent-[#F9DB5C]"
                />
                <span>
                  I consent for Veedu Veettumanai Santhai (VVMS) to contact me via phone or WhatsApp
                  regarding Rent to OWN homeownership opportunities.
                </span>
              </label>

              {customerError && (
                <div className="p-3 rounded-xl bg-red-500/15 border border-red-500/40 text-red-300 text-xs font-bold">
                  {customerError}
                </div>
              )}

              {customerSubmitted && (
                <div className="p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                  <span>
                    Thank you! Your Rent to OWN registration has been received by the VVMS team.
                  </span>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  disabled={customerSubmitting}
                  className="flex-1 py-3.5 px-5 rounded-xl bg-gradient-to-r from-[#F6E785] via-[#F9DB5C] to-[#B78D42] text-[#202020] font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-gold"
                >
                  <Send className="w-4 h-4" />
                  <span>{customerSubmitting ? "Submitting..." : "REGISTER MY INTEREST"}</span>
                </button>
                <a
                  href={customerWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3.5 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </form>
          </div>

          {/* Property Owner Partnership Form */}
          <div
            id="owner-partner"
            className="lg:col-span-5 rounded-3xl bg-[#1C1F26] border border-[#22CDE1]/40 p-6 sm:p-8 space-y-5 scroll-mt-24"
          >
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-[#F9DB5C]">
                <Building2 className="w-4 h-4" />
                <span>Property Owner Partnership</span>
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-white">
                Are You a Property Owner? Partner with VVMS.
              </h2>
              <p className="text-xs text-slate-300 leading-relaxed">
                Join VVMS in creating affordable homeownership opportunities. If you are willing to
                offer specially negotiated property prices and structured instalment arrangements, we
                would like to connect with you.
              </p>
            </div>

            <form onSubmit={handleOwnerSubmit} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-bold text-slate-300 mb-1">Property Owner&apos;s Name *</label>
                <input
                  type="text"
                  required
                  value={ownerForm.ownerName}
                  onChange={(e) => setOwnerForm({ ...ownerForm, ownerName: e.target.value })}
                  placeholder="Owner full name"
                  className="w-full px-3 py-2.5 rounded-xl bg-[#14161A] border border-white/15 text-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Mobile Number *</label>
                  <input
                    type="tel"
                    required
                    value={ownerForm.mobile}
                    onChange={(e) => setOwnerForm({ ...ownerForm, mobile: e.target.value })}
                    placeholder="+91 98..."
                    className="w-full px-3 py-2.5 rounded-xl bg-[#14161A] border border-white/15 text-white"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Property Type</label>
                  <input
                    type="text"
                    value={ownerForm.propertyType}
                    onChange={(e) => setOwnerForm({ ...ownerForm, propertyType: e.target.value })}
                    placeholder="House / Villa / Plot"
                    className="w-full px-3 py-2.5 rounded-xl bg-[#14161A] border border-white/15 text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Property Location *</label>
                  <input
                    type="text"
                    required
                    value={ownerForm.propertyLocation}
                    onChange={(e) =>
                      setOwnerForm({ ...ownerForm, propertyLocation: e.target.value })
                    }
                    placeholder="Locality / City"
                    className="w-full px-3 py-2.5 rounded-xl bg-[#14161A] border border-white/15 text-white"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Expected Property Price</label>
                  <input
                    type="text"
                    value={ownerForm.expectedPrice}
                    onChange={(e) => setOwnerForm({ ...ownerForm, expectedPrice: e.target.value })}
                    placeholder="e.g. ₹17,00,000"
                    className="w-full px-3 py-2.5 rounded-xl bg-[#14161A] border border-white/15 text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">
                    Offer a Special Price?
                  </label>
                  <select
                    value={ownerForm.specialPriceWilling}
                    onChange={(e) =>
                      setOwnerForm({ ...ownerForm, specialPriceWilling: e.target.value })
                    }
                    className="w-full px-3 py-2.5 rounded-xl bg-[#14161A] border border-white/15 text-white font-bold"
                  >
                    <option value="Yes">Yes</option>
                    <option value="Open to Discuss">Open to Discuss</option>
                    <option value="No">No</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-300 mb-1">
                    Consider Direct Instalments?
                  </label>
                  <select
                    value={ownerForm.instalmentWilling}
                    onChange={(e) =>
                      setOwnerForm({ ...ownerForm, instalmentWilling: e.target.value })
                    }
                    className="w-full px-3 py-2.5 rounded-xl bg-[#14161A] border border-white/15 text-white font-bold"
                  >
                    <option value="Yes">Yes</option>
                    <option value="Open to Discuss">Open to Discuss</option>
                    <option value="No">No</option>
                  </select>
                </div>
              </div>

              {ownerError && (
                <div className="p-2.5 rounded-xl bg-red-500/15 border border-red-500/40 text-red-300 font-bold">
                  {ownerError}
                </div>
              )}

              {ownerSubmitted && (
                <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-bold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                  <span>Thank you! Our team will contact you to discuss a Rent to OWN partnership.</span>
                </div>
              )}

              <button
                type="submit"
                disabled={ownerSubmitting}
                className="w-full py-3.5 px-5 rounded-xl bg-[#22CDE1] hover:bg-[#1bb8cb] text-[#14161A] font-black uppercase tracking-wider transition"
              >
                {ownerSubmitting ? "Submitting..." : "BECOME A PROPERTY PARTNER"}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* 7. FAQ SECTION */}
      <section className="bg-[#1A1D23] border-y border-white/10 py-14 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-black uppercase tracking-widest text-[#F9DB5C]">
              Frequently Asked Questions
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-white">
              VVMS Rent to OWN – Questions &amp; Answers
            </h2>
          </div>

          <div className="space-y-3">
            {RENT_TO_OWN_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className="rounded-2xl bg-[#20232B] border border-white/10 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-bold text-sm text-white hover:bg-white/5 transition"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#F9DB5C] flex-shrink-0 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-white/5 pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. FINAL CTA SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="rounded-3xl bg-gradient-to-r from-[#202020] via-[#262932] to-[#202020] border-2 border-[#B78D42] p-8 sm:p-12 text-center space-y-5 shadow-2xl">
          <h2 className="text-2xl sm:text-4xl font-black text-white">
            Your Own Home May Be Closer Than You Think.
          </h2>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-slate-300">
            Don&apos;t just search for another rental house. Explore an opportunity to become a
            homeowner with VVMS.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href="#flagship-home"
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#F6E785] via-[#F9DB5C] to-[#B78D42] text-[#202020] font-black text-xs sm:text-sm uppercase tracking-wider shadow-gold"
            >
              EXPLORE RENT TO OWN
            </a>
            <Link
              href="/about#contact"
              className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-[#22CDE1]/50 text-[#22CDE1] font-black text-xs sm:text-sm uppercase tracking-wider inline-flex items-center gap-2 transition"
            >
              <Phone className="w-4 h-4" />
              <span>TALK TO VVMS</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
