import Link from "next/link";
import { Landmark, ClipboardList, ShieldCheck, FileCheck, Award, BadgeCheck, Factory } from "lucide-react";

export const metadata = {
  title: "Certifications — ISO 9001:2015 & BIS Licences",
  description:
    "Verify Sudeep Engineers' credentials: ISO 9001:2015 (KDACQ202404085), four BIS CRS licences for LED street lights, flood lights, highbay luminaires and LED drivers, registered trademark, MSME/Udyam and GST registration. Certificate PDFs downloadable for tender submission.",
  alternates: { canonical: "https://sudeepengineers.com/certifications" },
};

/* Every number, date and scope below is transcribed from the certificate PDFs
   stored in /public/certifications so tender evaluators can verify them. */

const CREDENTIALS = [
  {
    icon: BadgeCheck,
    title: "ISO 9001:2015 — Quality Management System",
    status: "Certified",
    authority: "KVQA Certification Services Pvt. Ltd.",
    certificateNo: "KDACQ202404085",
    scope:
      "Manufacturer of LED Luminaires, Solar Products, Solar Water Heater & Related Products",
    issued: "15 April 2024",
    validUntil: "14 April 2027 (subject to surveillance audits)",
    verification: "Certificate status verifiable at www.kvqa.in",
    file: "ISO CERTIFICATE.pdf",
    fileLabel: "Download ISO 9001:2015 certificate (PDF)",
  },
  {
    icon: Award,
    title: "BIS CRS Licence — LED Street Lights",
    status: "Licensed",
    authority: "Bureau of Indian Standards (CRS Scheme)",
    certificateNo: "R-71015989",
    scope: "LED Luminaires for Road and Street Lighting · IS 10322 (Part 5/Sec 3): 2012",
    issued: "17 May 2021",
    models: "SELMN-W24, W30, W36, W40, W60, W90, W100, W120, W150, W200 (brand: SUDEEP)",
    file: "BIS CERTIFICATE SUDEEP STREET LIGHT.pdf",
    fileLabel: "Download BIS street light licence (PDF)",
  },
  {
    icon: Award,
    title: "BIS CRS Licence — LED Flood Lights",
    status: "Licensed",
    authority: "Bureau of Indian Standards (CRS Scheme)",
    certificateNo: "R-71029483",
    scope: "LED Flood Lights · IS 10322 (Part 5/Sec 5): 2013",
    issued: "21 November 2023",
    models: "SEFLDW50, 100, 120, 150, 200, 250, 300, 400, 500, 600 (brand: SUDEEP)",
    file: "BIS CERTIFICATE SUDEEP Flood Light.pdf",
    fileLabel: "Download BIS flood light licence (PDF)",
  },
  {
    icon: Award,
    title: "BIS CRS Licence — LED Highbay Luminaires",
    status: "Licensed",
    authority: "Bureau of Indian Standards (CRS Scheme)",
    certificateNo: "R-71028037",
    scope: "Fixed General Purpose LED Luminaires · IS 10322 (Part 5/Sec 1): 2012",
    issued: "25 August 2023",
    models: "SEHBLW80, 100, 110, 120, 140, 150, 180, 200, 240, 250 (brand: SUDEEP)",
    file: "BIS CERTIFICATE SUDEEP HIBAY LIGHTS.pdf",
    fileLabel: "Download BIS highbay licence (PDF)",
  },
  {
    icon: Award,
    title: "BIS CRS Licence — LED Drivers / Controlgear",
    status: "Licensed",
    authority: "Bureau of Indian Standards (CRS Scheme)",
    certificateNo: "R-71029130",
    scope: "AC Supplied Electronic Controlgear for LED Modules · IS 15885 (Part 2/Sec 13): 2012",
    issued: "26 October 2023",
    models: "SELCGW24, 36, 50, 72, 100, 120, 150, 200, 250, 300 (brand: SUDEEP)",
    file: "BIS CERTIFICATE SUDEEP LED DRIVER .pdf",
    fileLabel: "Download BIS LED driver licence (PDF)",
  },
  {
    icon: Landmark,
    title: "MSME / Udyam Registration",
    status: "Registered",
    authority: "Ministry of MSME, Government of India",
    scope:
      "Micro enterprise registration under the Udyam scheme — qualifies Sudeep Engineers for government tender participation, GeM listing and MSME procurement preferences.",
    file: null,
  },
  {
    icon: ClipboardList,
    title: "GST Registration",
    status: "Active",
    authority: "Goods and Services Tax Network, Government of India",
    scope:
      "GST-compliant invoicing on every supply, enabling input tax credit for business and government buyers and supporting inter-state project execution.",
    file: null,
  },
  {
    icon: ShieldCheck,
    title: "Registered Trademark — SUDEEP (Class 11)",
    status: "Registered",
    authority: "Trade Marks Registry, Government of India (Mumbai)",
    certificateNo: "4912662",
    scope:
      "Class 11 goods: street lights, flood lights, LED drivers, light panels, LED bulbs and LED tube lights.",
    issued: "19 March 2021",
    file: "TRADEMARK CERTIFICATE.pdf",
    fileLabel: "Download trademark registration certificate (PDF)",
  },
];

const OFFICIAL_DOCUMENTS = [
  { file: "ISO CERTIFICATE.pdf", title: "ISO 9001:2015 Certificate", meta: "No. KDACQ202404085 · KVQA" },
  { file: "BIS CERTIFICATE SUDEEP STREET LIGHT.pdf", title: "BIS Licence — Street Light", meta: "R-71015989 · IS 10322 (Pt 5/Sec 3)" },
  { file: "BIS CERTIFICATE SUDEEP Flood Light.pdf", title: "BIS Licence — Flood Light", meta: "R-71029483 · IS 10322 (Pt 5/Sec 5)" },
  { file: "BIS CERTIFICATE SUDEEP HIBAY LIGHTS.pdf", title: "BIS Licence — Highbay", meta: "R-71028037 · IS 10322 (Pt 5/Sec 1)" },
  { file: "BIS CERTIFICATE SUDEEP LED DRIVER .pdf", title: "BIS Licence — LED Driver", meta: "R-71029130 · IS 15885 (Pt 2/Sec 13)" },
  { file: "TRADEMARK CERTIFICATE.pdf", title: "Trademark Registration", meta: "TM No. 4912662 · Class 11" },
  { file: "SUDEEP BIFMA.pdf", title: "ANSI/BIFMA e3-2014 Level 1", meta: "No. MQCB89F24 · furniture sustainability" },
];

export default function CertificationsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://sudeepengineers.com" },
              { "@type": "ListItem", position: 2, name: "Certifications", item: "https://sudeepengineers.com/certifications" },
            ],
          }),
        }}
      />

      {/* Page Hero */}
      <section className="pt-32 pb-16 relative overflow-hidden bg-[color:var(--color-background)]">
        <div className="absolute -top-[30%] -right-[20%] w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(21,128,61,0.06) 0%, transparent 70%)" }} />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <nav aria-label="Breadcrumb" className="text-xs text-[color:var(--color-text-muted)] mb-6 flex gap-2">
            <Link href="/" className="hover:text-[color:var(--color-accent)] no-underline text-[color:var(--color-text-muted)]">Home</Link>
            <span>/</span><span className="text-[color:var(--color-foreground)]">Certifications</span>
          </nav>
          <h1 className="text-[clamp(2rem,4vw,3rem)] font-heading font-extrabold mb-4 text-[color:var(--color-foreground)]"
            style={{ animation: "fade-in-up 0.6s ease forwards" }}>
            Certifications &amp; <span className="text-[color:var(--color-primary)]">Test Credentials</span>
          </h1>
          <p className="text-[color:var(--color-text-secondary)] text-lg max-w-[720px]"
            style={{ animation: "fade-in-up 0.6s ease 0.1s forwards", opacity: 0 }}>
            Certificate numbers, issuing authorities and product scopes for every credential we claim —
            so your tender committee can verify them before you shortlist us.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="btn-primary no-underline">Request a Quote</Link>
            <a href={`tel:+919922996236`} className="btn-secondary no-underline">Call / WhatsApp +91 99229 96236</a>
          </div>
        </div>
      </section>

      {/* Verified credentials */}
      <section className="py-20 bg-[color:var(--color-section)]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12 animate-on-scroll">
            <span className="inline-flex items-center gap-2 bg-[color:var(--color-primary)]/10 border border-[color:var(--color-primary)]/20 rounded-full px-4 py-1 text-[0.8rem] font-semibold text-[color:var(--color-primary)] uppercase tracking-wider mb-4">
              Verifiable
            </span>
            <h2 className="text-[clamp(1.8rem,4vw,2.5rem)] font-heading font-bold mb-3 text-[color:var(--color-foreground)]">
              ISO &amp; BIS <span className="text-[color:var(--color-primary)]">Credentials</span>
            </h2>
            <p className="text-[color:var(--color-text-secondary)] text-lg max-w-2xl">
              Manufacturing unit: Plot No. 20, Gut No. 170, CIDCO Walujmahanagar-1, Mahavir Nagar,
              Jijau Nagar, Aurangabad, Maharashtra 431136.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {CREDENTIALS.map((cert, idx) => {
              const Icon = cert.icon;
              return (
                <article
                  key={idx}
                  className={`bg-[color:var(--color-bg-card)] border border-[color:var(--color-border)] rounded-xl p-7 md:p-8 hover:border-[color:var(--color-primary)]/30 hover:shadow-lg transition-all duration-300 animate-on-scroll delay-${(idx % 5) + 1}`}
                >
                  <div className="flex items-start gap-5 mb-5">
                    <div className="w-14 h-14 rounded-full bg-[color:var(--color-primary)]/5 border border-[color:var(--color-primary)]/10 flex items-center justify-center shrink-0">
                      <Icon color="#15803d" size={26} strokeWidth={1.5} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-heading font-bold text-lg leading-snug text-[color:var(--color-foreground)]">
                        {cert.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2 mt-2">
                        <span className="bg-green-700/10 text-green-800 border border-green-700/20 rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider">
                          {cert.status}
                        </span>
                        {cert.certificateNo && (
                          <span className="font-mono text-[11px] font-bold text-slate-600 bg-slate-100 border border-slate-200 rounded px-2 py-0.5">
                            No. {cert.certificateNo}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <dl className="space-y-2.5 text-sm">
                    {cert.authority && (
                      <div className="flex gap-3">
                        <dt className="w-28 shrink-0 font-semibold text-slate-500 uppercase text-[11px] tracking-wider pt-0.5">Issued by</dt>
                        <dd className="flex-1 text-[color:var(--color-text-secondary)]">{cert.authority}</dd>
                      </div>
                    )}
                    <div className="flex gap-3">
                      <dt className="w-28 shrink-0 font-semibold text-slate-500 uppercase text-[11px] tracking-wider pt-0.5">Scope</dt>
                      <dd className="flex-1 text-[color:var(--color-text-secondary)]">{cert.scope}</dd>
                    </div>
                    {cert.models && (
                      <div className="flex gap-3">
                        <dt className="w-28 shrink-0 font-semibold text-slate-500 uppercase text-[11px] tracking-wider pt-0.5">Models</dt>
                        <dd className="flex-1 text-[color:var(--color-text-secondary)] font-mono text-[13px]">{cert.models}</dd>
                      </div>
                    )}
                    {cert.issued && (
                      <div className="flex gap-3">
                        <dt className="w-28 shrink-0 font-semibold text-slate-500 uppercase text-[11px] tracking-wider pt-0.5">Issued</dt>
                        <dd className="flex-1 text-[color:var(--color-text-secondary)]">{cert.issued}</dd>
                      </div>
                    )}
                    {cert.validUntil && (
                      <div className="flex gap-3">
                        <dt className="w-28 shrink-0 font-semibold text-slate-500 uppercase text-[11px] tracking-wider pt-0.5">Valid until</dt>
                        <dd className="flex-1 text-[color:var(--color-text-secondary)]">{cert.validUntil}</dd>
                      </div>
                    )}
                    {cert.verification && (
                      <div className="flex gap-3">
                        <dt className="w-28 shrink-0 font-semibold text-slate-500 uppercase text-[11px] tracking-wider pt-0.5">Verify</dt>
                        <dd className="flex-1 text-[color:var(--color-text-secondary)]">{cert.verification}</dd>
                      </div>
                    )}
                  </dl>

                  {cert.file && (
                    <a
                      href={`/certifications/${cert.file}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[color:var(--color-primary)] hover:text-green-900 transition-colors no-underline"
                    >
                      <FileCheck size={18} strokeWidth={1.75} />
                      {cert.fileLabel}
                    </a>
                  )}
                </article>
              );
            })}
          </div>

          <p className="mt-8 text-sm text-[color:var(--color-text-muted)] max-w-3xl">
            BIS licence numbers above can be cross-checked on the BIS CRS portal (crsbis.in). Certified copies,
            test reports and current licence status are shared with your tender documents on request — write to
            us and we will send the full compliance pack within one working day.
          </p>
        </div>
      </section>

      {/* In-house quality control — clearly labelled as an internal process */}
      <section className="py-16 bg-[color:var(--color-background)] border-t border-[color:var(--color-border)]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-4">
                <Factory color="#15803d" size={26} strokeWidth={1.5} />
                <h2 className="font-heading font-bold text-2xl text-[color:var(--color-foreground)]">
                  In-house quality control
                </h2>
              </div>
              <p className="text-[color:var(--color-text-secondary)] leading-relaxed">
                These are our own factory processes, not third-party certifications. They run on every batch
                that leaves the Waluj MIDC line.
              </p>
            </div>
            <ul className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                "Incoming material inspection on LED chips, drivers and housings",
                "In-process checks at SMT, assembly and potting stages",
                "Burn-in and ageing test before dispatch",
                "Photometric and power-factor verification against the declared datasheet",
                "IP and thermal design review for outdoor and highbay luminaires",
                "Serial-number traceability on every dispatched fixture",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-[color:var(--color-text-secondary)] bg-[color:var(--color-section)] border border-[color:var(--color-border)] rounded-lg px-4 py-3">
                  <span className="text-[color:var(--color-primary)] font-bold mt-0.5 shrink-0">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Document downloads */}
      <section className="py-20 bg-[color:var(--color-section)] border-t border-[color:var(--color-border)]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14 animate-on-scroll">
            <h2 className="text-[clamp(1.8rem,4vw,2.5rem)] font-heading font-bold mb-4 text-[color:var(--color-foreground)]">
              Download the <span className="text-[color:var(--color-primary)]">Documents</span>
            </h2>
            <p className="text-[color:var(--color-text-secondary)] text-lg max-w-lg mx-auto">
              Open PDFs — attach them directly to your tender or vendor-registration file.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {OFFICIAL_DOCUMENTS.map((doc, i) => (
              <a
                key={i}
                href={`/certifications/${doc.file}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex items-center gap-4 p-5 bg-[color:var(--color-bg-card)] border border-[color:var(--color-border)] rounded-xl hover:border-[color:var(--color-primary)]/40 hover:shadow-lg transition-all duration-300 animate-on-scroll delay-${(i % 5) + 1} no-underline`}
              >
                <div className="w-11 h-11 rounded-lg bg-[color:var(--color-primary)]/10 flex items-center justify-center text-[color:var(--color-primary)] shrink-0 group-hover:bg-[color:var(--color-primary)] group-hover:text-white transition-all duration-300">
                  <FileCheck size={22} strokeWidth={1.5} />
                </div>
                <div className="min-w-0">
                  <h3 className="text-[15px] font-bold text-[color:var(--color-foreground)] group-hover:text-[color:var(--color-primary)] transition-colors mb-1">
                    {doc.title}
                  </h3>
                  <p className="text-[11px] text-[color:var(--color-text-muted)] font-medium truncate">{doc.meta}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ====== CTA ====== */}
      <section className="py-20 bg-[color:var(--color-background)] border-t border-[color:var(--color-border)]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="rounded-3xl p-12 md:p-16 text-center relative overflow-hidden animate-on-scroll" style={{ background: "linear-gradient(135deg, #14532d, #15803D, #14532d)" }}>
            <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "24px 24px" }} />
            <h2 className="text-[clamp(1.5rem,3vw,2.25rem)] font-heading font-bold text-white mb-4 relative z-10">
              Need the compliance pack for a tender?
            </h2>
            <p className="text-white/85 text-[1.05rem] mb-8 max-w-[560px] mx-auto relative z-10">
              Send us the tender number or specification. We acknowledge every enquiry within 24 hours and
              return a technical proposal with test documents in 48 hours.
            </p>
            <div className="relative z-10 flex flex-wrap items-center justify-center gap-4">
              <Link href="/contact" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-white text-green-800 font-bold hover:bg-green-50 transition-all no-underline">
                Request a Quote
              </Link>
              <a href="https://wa.me/919922996236?text=Hello%2C%20I%20need%20the%20compliance%20pack%20for%20a%20tender"
                target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-full border-2 border-white/70 text-white font-bold hover:bg-white/10 transition-all no-underline">
                Call / WhatsApp +91 99229 96236
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
