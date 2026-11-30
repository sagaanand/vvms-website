"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Globe,
  ShieldCheck,
  ArrowRight,
  MapPin,
  Phone,
  MessageCircle,
  X,
  Clock,
  Camera,
  Video,
  Layout,
  Send,
} from "lucide-react";
import { Youtube } from "@/components/icons/YoutubeIcon";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}
import { COMPANY_INFO } from "@/lib/constants";
import { getWhatsAppUrl } from "@/lib/utils";
import { getAttributionParams, trackVvmsEvent } from "@/lib/analytics";
import {
  PROMOTION_PACKAGES,
  PROMOTION_CHANNELS,
  PromotionPackageItem,
} from "@/lib/promotionPackagesData";

export default function PromotionPackagesClient() {
  const [selectedPkg, setSelectedPkg] = useState<PromotionPackageItem>(
    PROMOTION_PACKAGES[1]
  );
  const [modalOpen, setModalOpen] = useState(false);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    propertyType: PROMOTION_PACKAGES[1].defaultPropertyType,
    location: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const openEnquiryForPackage = (pkg: PromotionPackageItem) => {
    setSelectedPkg(pkg);
    setSubmitted(false);
    setErrorMsg("");
    trackVvmsEvent("vvms_promotion_package_select", { packageCode: pkg.code, packageTitle: pkg.title });
    setForm((prev) => ({
      ...prev,
      propertyType: pkg.defaultPropertyType,
      message:
        prev.message ||
        `I am interested in ${pkg.fullTitle} (${pkg.price}). Please share the next steps for property promotion.`,
    }));
    setModalOpen(true);
  };

  const buildWhatsAppHref = (pkg: PromotionPackageItem) => {
    const lines = [
      `Hello VVMS Team, I would like to enquire about *${pkg.fullTitle}* (${pkg.price}).`,
      form.name ? `Name: ${form.name}` : "",
      form.phone ? `Mobile: ${form.phone}` : "",
      form.propertyType ? `Property Type: ${form.propertyType}` : "",
      form.location ? `Property Location: ${form.location}` : "",
      form.message ? `Message: ${form.message}` : "",
    ].filter(Boolean);
    return getWhatsAppUrl(COMPANY_INFO.whatsappRaw, lines.join("\n"));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    if (!form.name.trim() || !form.phone.trim() || !form.location.trim()) {
      setErrorMsg("Please fill in your name, mobile number, and property location.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          phone: form.phone.trim(),
          leadType: "Promotion Package Inquiry",
          selectedPackage: `${selectedPkg.fullTitle} (${selectedPkg.price})`,
          propertyTitle: form.propertyType.trim(),
          preferredLocality: form.location.trim(),
          message:
            form.message.trim() ||
            `Enquiry for ${selectedPkg.fullTitle} (${selectedPkg.price})`,
          source: "PROMOTION_PACKAGES",
          ...getAttributionParams(),
        }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || "Unable to submit enquiry.");
      }

      trackVvmsEvent("vvms_promotion_package_submit", {
        packageCode: selectedPkg.code,
        packageTitle: selectedPkg.title,
      });
      setSubmitted(true);
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error ? err.message : "Failed to submit enquiry. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const renderChannelIcon = (id: string) => {
    switch (id) {
      case "youtube":
        return <Youtube className="w-6 h-6 text-red-400" />;
      case "instagram":
        return <InstagramIcon className="w-6 h-6 text-pink-400" />;
      case "facebook":
        return <FacebookIcon className="w-6 h-6 text-blue-400" />;
      default:
        return <Globe className="w-6 h-6 text-[#22CDE1]" />;
    }
  };

  return (
    <div className="min-h-screen bg-[#14161A] text-white">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#202020] via-[#17191E] to-[#14161A] border-b border-[#B78D42]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F9DB5C]/10 border border-[#B78D42]/50 text-[#F9DB5C] text-xs font-black uppercase tracking-widest">
            <ShieldCheck className="w-3.5 h-3.5 text-[#22CDE1]" />
            <span>VVMS Digital Property Marketing</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white">
            Promote Your Property with{" "}
            <span className="bg-gradient-to-r from-[#F6E785] via-[#F9DB5C] to-[#B78D42] bg-clip-text text-transparent">
              VVMS
            </span>
          </h1>

          <p className="text-lg sm:text-2xl font-bold text-[#22CDE1]">
            Give your property the digital visibility it deserves.
          </p>

          <p className="max-w-3xl mx-auto text-sm sm:text-base text-slate-300 leading-relaxed">
            From individual houses and residential layouts to rental properties, VVMS offers
            dedicated digital promotion solutions through YouTube, Instagram, Facebook and our
            website.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#packages"
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#F6E785] via-[#F9DB5C] to-[#B78D42] text-[#202020] font-black text-xs sm:text-sm uppercase tracking-wider shadow-gold hover:brightness-105 transition inline-flex items-center gap-2"
            >
              <span>View Promotion Packages</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className="px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-[#22CDE1]/40 text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition"
            >
              <Phone className="w-4 h-4 text-[#22CDE1]" />
              <span>{COMPANY_INFO.phone}</span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. Promotion Packages Grid */}
      <section id="packages" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 space-y-2">
          <span className="text-xs font-black uppercase tracking-widest text-[#22CDE1]">
            Choose Your Promotion Plan
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-white">
            Transparent Property Promotion Packages
          </h2>
          <p className="text-sm text-slate-400">
            Select the package tailored to your property category and connect with our media team.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {PROMOTION_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={`relative rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition duration-300 hover:-translate-y-1 ${
                pkg.featured
                  ? "bg-gradient-to-b from-[#252830] to-[#1A1D24] border-2 border-[#F9DB5C] shadow-[0_20px_50px_-12px_rgba(249,219,92,0.22)]"
                  : "bg-[#1C1F26] border border-[#B78D42]/35 hover:border-[#22CDE1]/60"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-[11px] font-black uppercase tracking-widest text-[#22CDE1]">
                    {pkg.code}
                  </span>
                  {pkg.badge && (
                    <span
                      className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                        pkg.featured
                          ? "bg-[#F9DB5C] text-[#202020]"
                          : "bg-white/10 text-slate-200 border border-white/10"
                      }`}
                    >
                      {pkg.badge}
                    </span>
                  )}
                </div>

                <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                  {pkg.title}
                </h3>

                <div className="mt-4 pb-5 border-b border-white/10">
                  <div className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-[#F6E785] via-[#F9DB5C] to-[#B78D42] bg-clip-text text-transparent">
                    {pkg.price}
                  </div>
                  <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {pkg.description}
                  </p>
                </div>

                <div className="pt-5 space-y-3">
                  <span className="text-[11px] font-black uppercase tracking-wider text-slate-400 block">
                    Includes
                  </span>
                  <ul className="space-y-2.5">
                    {pkg.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                        <CheckCircle2 className="w-4 h-4 text-[#22CDE1] flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-7 mt-6 border-t border-white/10 space-y-2.5">
                <button
                  type="button"
                  onClick={() => openEnquiryForPackage(pkg)}
                  className={`w-full py-3.5 px-5 rounded-xl font-black text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition ${
                    pkg.featured
                      ? "bg-gradient-to-r from-[#F6E785] via-[#F9DB5C] to-[#B78D42] text-[#202020] shadow-gold hover:brightness-105"
                      : "bg-[#22CDE1] hover:bg-[#1bb8cb] text-[#14161A]"
                  }`}
                >
                  <span>Enquire Now</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Digital Promotion Advantage Section */}
      <section className="bg-[#1A1D23] border-y border-white/10 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-black uppercase tracking-widest text-[#F9DB5C]">
              The Digital Promotion Advantage
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-white">
              Four Major Channels Combined Into One Solution
            </h2>
            <p className="text-sm sm:text-base text-slate-300">
              VVMS brings together video storytelling, visual social reach, community sharing, and a
              dedicated web showcase so your property stands out across multiple digital touchpoints.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROMOTION_CHANNELS.map((ch, idx) => (
              <div
                key={ch.id}
                className="rounded-2xl bg-[#20232B] border border-white/10 hover:border-[#B78D42]/60 p-6 space-y-3 transition"
              >
                <div className="flex items-center justify-between">
                  <div className={`w-12 h-12 rounded-xl border flex items-center justify-center ${ch.accent}`}>
                    {renderChannelIcon(ch.id)}
                  </div>
                  <span className="text-xs font-black text-slate-500">0{idx + 1}</span>
                </div>
                <div>
                  <span className="text-[10px] font-black uppercase tracking-wider text-[#22CDE1]">
                    {ch.tagline}
                  </span>
                  <h3 className="text-lg font-black text-white mt-0.5">{ch.name}</h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {ch.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Exclusive Property Landing Page Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#22CDE1]/10 border border-[#22CDE1]/30 text-[#22CDE1] text-xs font-black uppercase tracking-wider">
              <Layout className="w-3.5 h-3.5" />
              <span>Dedicated Web Showcase</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-black text-white leading-tight">
              Your Own{" "}
              <span className="text-[#F9DB5C]">Exclusive Property Landing Page</span>
            </h2>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Every promoted property receives its own dedicated web page on the VVMS platform
              featuring relevant property information, photographs, videos, location details, and
              direct enquiry options—subject to the information supplied by the client.
            </p>

            <div className="space-y-3 pt-1">
              {[
                { icon: Camera, text: "Structured gallery of client-supplied property photographs" },
                { icon: Video, text: "Embedded YouTube property walkthrough & visual presentation" },
                { icon: MapPin, text: "Clear locality highlights, road access & location overview" },
                { icon: Clock, text: "Remains active for 3–6 months, as per agreed package terms" },
              ].map((item) => (
                <div key={item.text} className="flex items-start gap-3 text-xs sm:text-sm text-slate-200">
                  <item.icon className="w-4 h-4 text-[#F9DB5C] flex-shrink-0 mt-0.5" />
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Sample Landing Page Mockup */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-[#1C1F26] border-2 border-[#B78D42]/50 shadow-2xl overflow-hidden">
              {/* Browser Top Chrome */}
              <div className="bg-[#111318] px-4 py-3 border-b border-white/10 flex items-center justify-between gap-3">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                </div>
                <div className="flex-1 max-w-md mx-auto px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-[10px] sm:text-xs text-slate-400 font-mono truncate text-center">
                  veeduveettumanaisanthai.in/properties/your-property-showcase
                </div>
                <span className="px-2 py-0.5 rounded bg-[#22CDE1]/15 text-[#22CDE1] text-[10px] font-black uppercase">
                  Sample Preview
                </span>
              </div>

              {/* Mockup Body */}
              <div className="p-5 sm:p-7 space-y-5">
                <div className="rounded-2xl bg-gradient-to-r from-[#252933] to-[#1B1E25] border border-white/10 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1.5">
                    <span className="px-2.5 py-0.5 rounded bg-[#F9DB5C] text-[#202020] text-[10px] font-black uppercase tracking-wider inline-block">
                      Sponsored Property Showcase
                    </span>
                    <h3 className="text-lg sm:text-xl font-black text-white">
                      Sample Exclusive Property Page
                    </h3>
                    <p className="text-xs text-slate-400 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#22CDE1]" />
                      <span>Location Details • Photos • Video Walkthrough</span>
                    </p>
                  </div>
                  <div className="px-4 py-2.5 rounded-xl bg-[#22CDE1]/15 border border-[#22CDE1]/40 text-center">
                    <span className="text-[10px] font-bold text-slate-300 block">Active Window</span>
                    <span className="text-sm font-black text-[#22CDE1]">3–6 Months</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="rounded-xl bg-white/5 border border-white/10 p-3 text-center space-y-1">
                    <Camera className="w-5 h-5 text-[#F9DB5C] mx-auto" />
                    <div className="text-xs font-bold text-white">Photo Gallery</div>
                    <div className="text-[10px] text-slate-400">Client-supplied visuals</div>
                  </div>
                  <div className="rounded-xl bg-white/5 border border-white/10 p-3 text-center space-y-1">
                    <Youtube className="w-5 h-5 text-red-400 mx-auto" />
                    <div className="text-xs font-bold text-white">Video Embed</div>
                    <div className="text-[10px] text-slate-400">YouTube showcase</div>
                  </div>
                  <div className="rounded-xl bg-white/5 border border-white/10 p-3 text-center space-y-1">
                    <MessageCircle className="w-5 h-5 text-emerald-400 mx-auto" />
                    <div className="text-xs font-bold text-white">Direct Enquiry</div>
                    <div className="text-[10px] text-slate-400">Call &amp; WhatsApp CTA</div>
                  </div>
                </div>

                <div className="rounded-xl bg-[#111318] border border-white/10 p-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs text-slate-300">
                    Shareable single link for WhatsApp, Instagram Bio, Facebook &amp; YouTube descriptions.
                  </div>
                  <button
                    type="button"
                    onClick={() => openEnquiryForPackage(PROMOTION_PACKAGES[1])}
                    className="px-4 py-2 rounded-lg bg-[#F9DB5C] text-[#202020] font-black text-xs uppercase tracking-wider"
                  >
                    Book Your Page
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Bottom Direct Enquiry Section */}
      <section className="bg-[#1A1D23] border-t border-white/10 py-14 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#20232B] border border-[#B78D42]/45 p-6 sm:p-10 space-y-6 shadow-2xl">
            <div className="text-center space-y-2">
              <span className="text-xs font-black uppercase tracking-widest text-[#22CDE1]">
                Get Started Today
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white">
                Enquire About a Promotion Package
              </h2>
              <p className="text-xs sm:text-sm text-slate-300">
                Select your package below and send your property details directly to the VVMS team.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {PROMOTION_PACKAGES.map((pkg) => {
                  const active = selectedPkg.id === pkg.id;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => {
                        setSelectedPkg(pkg);
                        setForm((p) => ({ ...p, propertyType: pkg.defaultPropertyType }));
                      }}
                      className={`p-3 rounded-xl border text-left transition ${
                        active
                          ? "bg-[#F9DB5C]/15 border-[#F9DB5C] text-white"
                          : "bg-[#14161A] border-white/10 text-slate-300 hover:border-white/30"
                      }`}
                    >
                      <div className="text-[10px] font-black text-[#22CDE1]">{pkg.code}</div>
                      <div className="font-black text-xs mt-0.5">{pkg.title}</div>
                      <div className="font-black text-[#F9DB5C] text-sm mt-1">{pkg.price}</div>
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-300 mb-1.5">Customer Name *</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your full name"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#14161A] border border-white/15 text-white focus:outline-none focus:border-[#22CDE1]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-300 mb-1.5">Mobile Number *</label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#14161A] border border-white/15 text-white focus:outline-none focus:border-[#22CDE1]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-300 mb-1.5">Property Type *</label>
                  <input
                    type="text"
                    required
                    value={form.propertyType}
                    onChange={(e) => setForm({ ...form, propertyType: e.target.value })}
                    placeholder="House / Layout / Rental"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#14161A] border border-white/15 text-white focus:outline-none focus:border-[#22CDE1]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-300 mb-1.5">Property Location *</label>
                  <input
                    type="text"
                    required
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    placeholder="e.g. K.K. Nagar, Trichy"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#14161A] border border-white/15 text-white focus:outline-none focus:border-[#22CDE1]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-300 mb-1.5">Enquiry Message</label>
                <textarea
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share brief property details or preferred schedule..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#14161A] border border-white/15 text-white focus:outline-none focus:border-[#22CDE1]"
                />
              </div>

              {errorMsg && (
                <div className="p-3 rounded-xl bg-red-500/15 border border-red-500/40 text-red-300 text-xs font-bold">
                  {errorMsg}
                </div>
              )}

              {submitted && (
                <div className="p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                  <span>
                    Enquiry submitted for {selectedPkg.fullTitle}. Our VVMS team will contact you shortly!
                  </span>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 py-3.5 px-5 rounded-xl bg-gradient-to-r from-[#F6E785] via-[#F9DB5C] to-[#B78D42] text-[#202020] font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-gold"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? "Submitting..." : `Submit ${selectedPkg.code} Enquiry`}</span>
                </button>

                <a
                  href={buildWhatsAppHref(selectedPkg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3.5 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Package Enquiry Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg rounded-3xl bg-[#1C1F26] border-2 border-[#B78D42] p-6 sm:p-7 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[11px] font-black uppercase tracking-wider text-[#22CDE1] block">
                  {selectedPkg.code} • {selectedPkg.price}
                </span>
                <h3 className="text-lg sm:text-xl font-black text-white">
                  Enquire: {selectedPkg.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300"
                aria-label="Close enquiry modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-bold text-slate-300 mb-1">Selected Package</label>
                <input
                  type="text"
                  readOnly
                  value={`${selectedPkg.fullTitle} (${selectedPkg.price})`}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#111318] border border-[#F9DB5C]/40 text-[#F9DB5C] font-black"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Customer Name *</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full px-3 py-2.5 rounded-xl bg-[#14161A] border border-white/15 text-white"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Mobile Number *</label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98..."
                    className="w-full px-3 py-2.5 rounded-xl bg-[#14161A] border border-white/15 text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Property Type *</label>
                  <input
                    type="text"
                    required
                    value={form.propertyType}
                    onChange={(e) => setForm({ ...form, propertyType: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#14161A] border border-white/15 text-white"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Property Location *</label>
                  <input
                    type="text"
                    required
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    placeholder="City / Locality"
                    className="w-full px-3 py-2.5 rounded-xl bg-[#14161A] border border-white/15 text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-300 mb-1">Enquiry Message</label>
                <textarea
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#14161A] border border-white/15 text-white"
                />
              </div>

              {errorMsg && (
                <div className="p-2.5 rounded-xl bg-red-500/15 border border-red-500/40 text-red-300 font-bold">
                  {errorMsg}
                </div>
              )}

              {submitted && (
                <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-bold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                  <span>Enquiry received! You can also message us directly on WhatsApp below.</span>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-[#F6E785] via-[#F9DB5C] to-[#B78D42] text-[#202020] font-black uppercase tracking-wider shadow-gold"
                >
                  {submitting ? "Submitting..." : "Send Enquiry"}
                </button>
                <a
                  href={buildWhatsAppHref(selectedPkg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black uppercase tracking-wider inline-flex items-center justify-center gap-1.5"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
