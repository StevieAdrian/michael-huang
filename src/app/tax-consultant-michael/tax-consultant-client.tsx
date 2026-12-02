"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Award,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Phone,
  ChevronDown,
} from "lucide-react";
import { PageHero } from "@/features/home/components/page-hero";
import { RelatedServices } from "@/shared/components/related-services";
import { TestimonialCarousel } from "@/shared/components/testimonial-carousel";
import { PartnerCards } from "@/shared/components/partner-cards";
import { ArticleCards } from "@/shared/components/article-cards";
import { googleReviews } from "@/features/home/constants/reviews";
import { taxConsultantArticles } from "@/app/constants/tax-consultant-articles";
import {
  taxConsultantHero,
  taxConsultantServices,
  taxConsultantPartners,
  taxConsultantHighlights,
  taxConsultantContacts,
  taxConsultantFaqs,
  taxConsultantMapEmbedUrl,
} from "@/app/constants/tax-consultant";
import {
  TAX_CONSULTANT_WHATSAPP_URL,
  WHATSAPP_PHONE,
} from "@/app/constants/links";

export function TaxConsultantClientPage() {
  const [formData, setFormData] = useState({
    name: "",
    serviceType: "Kepatuhan & Pelaporan SPT",
  });

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Halo Michael, Anthony & Co. Tax Consultant, saya ${formData.name} ingin berkonsultasi mengenai ${formData.serviceType}.`;
    const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(
      message
    )}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="pb-24">
      <PageHero
        title={taxConsultantHero.title}
        subtitle={taxConsultantHero.subtitle}
        align={taxConsultantHero.align}
      />

      {/* Credentials & Overview Section */}
      <section className="py-12 md:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-card border border-border/50 rounded-3xl p-6 md:p-12 flex flex-col lg:flex-row gap-8 items-center shadow-lg">
            <div className="flex-1 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/30 text-gold text-xs md:text-sm font-bold uppercase tracking-wider">
                <Award className="w-4 h-4" /> One Stop Solution • Izin Praktik Tingkat C
              </div>
              <h2 className="text-2xl md:text-4xl font-display font-bold leading-tight">
                Mitra Strategis Kepatuhan & Perencanaan Pajak Anda
              </h2>
              <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
                <strong>Michael, Anthony & Co. Tax Consultant</strong> hadir
                sebagai bagian dari ekosistem <strong>One Stop Solution</strong>{" "}
                Dr. Michael — menyatukan layanan Konsultan Pajak berlisensi
                Tingkat C, Law Firm, Notaris, dan PPAT di bawah satu atap untuk
                memberikan kepastian hukum dan perpajakan bagi perusahaan lokal,
                PMA, UMKM, hingga Wajib Pajak Orang Pribadi.
              </p>
            </div>
            <div className="flex-1 w-full grid grid-cols-1 gap-4">
              {taxConsultantHighlights.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 bg-background/50 p-4 rounded-xl border border-border/50"
                >
                  <ShieldCheck className="w-6 h-6 text-gold shrink-0" />
                  <span className="font-semibold text-sm md:text-base">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Partner & License Spotlight */}
      <PartnerCards
        eyebrow="Partner & Lisensi Resmi"
        title="Partner Kami"
        subtitle="Kombinasi keahlian akuntansi, perpajakan tingkat tertinggi (Tingkat C — DJP), dan hukum bisnis dalam satu atap."
        partners={taxConsultantPartners}
        className="py-12 md:py-20 bg-card border-y border-border/50"
      />

      {/* Services Grid */}
      <section className="py-12 md:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-4xl font-display font-bold mb-3">
              Layanan Konsultasi Pajak
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-sm md:text-base">
              Pendampingan perpajakan menyeluruh untuk individu, perusahaan
              nasional, hingga entitas Penanaman Modal Asing (PMA).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {taxConsultantServices.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="p-6 md:p-7 rounded-2xl bg-card border border-border/50 hover:border-gold/35 hover:shadow-lg transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <service.icon className="w-6 h-6 text-gold" />
                </div>
                <h3 className="text-lg md:text-xl font-display font-bold mb-2.5">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {service.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation Form & CTA */}
      <section className="py-12 md:py-24 bg-card border-y border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl md:text-4xl font-display font-bold mb-4">
                Jadwalkan Konsultasi Perpajakan
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Diskusikan kebutuhan pelaporan pajak, strategi tax planning,
                atau penanganan pemeriksaan pajak Anda bersama tim konsultan
                pajak resmi kami.
              </p>

              <ul className="space-y-3 mb-8">
                {[
                  "Ditangani langsung oleh Konsultan Pajak Berlisensi Tingkat C",
                  "Kerahasiaan dokumen & laporan keuangan terjamin",
                  "Solusi terpadu dengan tim hukum, notaris & PPAT",
                ].map((item, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-3 text-sm md:text-base text-foreground"
                  >
                    <CheckCircle2 className="w-5 h-5 text-gold shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="space-y-3 mb-8">
                {taxConsultantContacts.map((contact, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm">
                    <contact.icon className="w-4 h-4 text-gold shrink-0" />
                    <span className="text-muted-foreground">
                      {contact.text}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={TAX_CONSULTANT_WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-gold text-primary-foreground font-bold rounded-xl text-sm hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all"
                >
                  Konsultasi via WhatsApp <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={`tel:+${WHATSAPP_PHONE}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-border hover:border-gold/50 text-foreground font-semibold rounded-xl text-sm transition-all"
                >
                  <Phone className="w-4 h-4" /> Hubungi Kami
                </a>
              </div>
            </div>

            <div className="glass-panel-gold rounded-3xl p-6 md:p-10">
              <h3 className="text-xl font-display font-bold mb-5">
                Formulir Konsultasi Cepat
              </h3>
              <form className="space-y-4" onSubmit={handleFormSubmit}>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">
                    Nama / Perusahaan
                  </label>
                  <input
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Masukkan Nama atau Nama Perusahaan"
                    className="w-full bg-background/50 border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-gold transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">
                    Kebutuhan Perpajakan
                  </label>
                  <select
                    value={formData.serviceType}
                    onChange={(e) =>
                      setFormData({ ...formData, serviceType: e.target.value })
                    }
                    className="w-full bg-background/50 border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-gold transition-colors text-foreground"
                  >
                    <option>Kepatuhan & Pelaporan SPT</option>
                    <option>Tax Planning & Advisory</option>
                    <option>Pendampingan SP2DK / Pemeriksaan Pajak</option>
                    <option>Keberatan & Banding Pajak</option>
                    <option>Tax Review & Konsultasi PMA</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full mt-2 bg-gradient-gold text-primary-foreground font-bold py-4 rounded-xl hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all active:scale-[0.98]"
                >
                  Kirim via WhatsApp
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-12 md:py-20 bg-background">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-4xl font-display font-bold mb-8 text-center">
            Kepercayaan Klien Ekosistem Kami
          </h2>
          <TestimonialCarousel items={googleReviews} />
        </div>
      </section>

      {/* Location Map */}
      <section className="py-12 bg-card border-y border-border/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-display font-bold mb-2">
              Lokasi Kantor Kami
            </h2>
            <p className="text-muted-foreground text-sm">
              Ruko Mutiara Taman Palem Blok C8 No 23-26, Cengkareng Timur,
              Jakarta Barat
            </p>
          </div>
          <div className="h-[320px] md:h-[400px] rounded-2xl overflow-hidden border border-border/50 shadow-xl">
            <iframe
              title="Peta Lokasi Michael, Anthony & Co. Tax Consultant"
              src={taxConsultantMapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-4xl font-display font-bold mb-3">
              FAQ Konsultan Pajak
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto text-sm md:text-base">
              Pertanyaan yang sering diajukan mengenai layanan perpajakan
              Michael, Anthony & Co. Tax Consultant.
            </p>
          </div>
          <div className="space-y-3">
            {taxConsultantFaqs.map((faq, i) => (
              <details
                key={i}
                className="bg-card border border-border/50 rounded-2xl overflow-hidden hover:border-gold/30 transition-colors group"
                name="tax-faq"
              >
                <summary className="flex items-center justify-between p-5 md:p-6 text-left gap-4 cursor-pointer list-none marker:hidden">
                  <span className="font-semibold text-base md:text-lg text-foreground">
                    {faq.q}
                  </span>
                  <ChevronDown className="w-5 h-5 text-gold shrink-0 transition-transform duration-300 group-open:rotate-180" />
                </summary>
                <div className="px-5 md:px-6 pb-6 text-muted-foreground text-sm md:text-base leading-relaxed border-t border-border/10 pt-4">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ArticleCards
        articles={taxConsultantArticles}
        basePath="/tax-consultant-michael"
        title="Artikel & Edukasi Perpajakan"
      />

      <RelatedServices currentPath="/tax-consultant-michael" />
    </div>
  );
}
