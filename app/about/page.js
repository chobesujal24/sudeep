import Link from "next/link";
import Image from "next/image";
import { Settings, Wrench, Lightbulb, PenTool, TestTube, Factory, Target, Telescope } from "lucide-react";

export const metadata = {
  title: "About Us - LED Lighting & Solar Infrastructure",
  description:
    "Learn about Sudeep Engineers — a trusted MSME LED lighting and Solar Infrastructure manufacturer in Waluj MIDC, Aurangabad, Maharashtra. Established 2019.",
  keywords: [
    "about sudeep engineers",
    "led manufacturer aurangabad",
    "solar manufacturer maharashtra",
    "msme led company",
    "waluj midc manufacturer",
    "led lighting company india",
  ],
  alternates: { canonical: "https://sudeepengineers.com/about" },
  openGraph: {
    title: "About Sudeep Engineers | India's Leading Lighting Manufacturer",
    description:
      "Trusted LED lighting & Solar Infrastructure manufacturer in Waluj MIDC, Aurangabad since 2019.",
    images: [{ url: "/logo.png", width: 400, height: 400, alt: "Sudeep Engineers Logo" }],
  },
};

export default function AboutPage() {
  return (
    <>
      {/* Breadcrumb Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://sudeepengineers.com" },
              { "@type": "ListItem", position: 2, name: "About", item: "https://sudeepengineers.com/about" },
            ],
          }),
        }}
      />

      {/* Page Hero */}
      <section className="pt-32 pb-16 relative overflow-hidden bg-[color:var(--color-background)]">
        <div className="absolute -top-[30%] -right-[20%] w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(21,128,61,0.06) 0%, transparent 70%)" }} />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <nav className="text-xs text-[color:var(--color-text-muted)] mb-6 flex gap-2">
            <Link href="/" className="hover:text-[color:var(--color-accent)] no-underline text-[color:var(--color-text-muted)]">Home</Link>
            <span>/</span><span className="text-[color:var(--color-foreground)]">About</span>
          </nav>
          <h1 className="text-[clamp(2rem,4vw,3rem)] font-heading font-extrabold mb-4 text-[color:var(--color-foreground)]"
            style={{ animation: "fade-in-up 0.6s ease forwards" }}>
            About <span className="text-[color:var(--color-primary)]">SUDEEP ENGINEERS</span>
          </h1>
          <p className="text-[color:var(--color-text-secondary)] opacity-80 text-lg max-w-[600px]"
            style={{ animation: "fade-in-up 0.6s ease 0.1s forwards", opacity: 0 }}>
            Engineering excellence from the heart of Waluj MIDC, Aurangabad.
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 bg-[color:var(--color-section)]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-on-scroll">
              <span className="inline-flex items-center gap-2 bg-[color:var(--color-primary)]/10 border border-[color:var(--color-primary)]/20 rounded-full px-4 py-1 text-[0.8rem] font-semibold text-[color:var(--color-primary)] uppercase tracking-wider mb-4">
                Our Story
              </span>
              <h2 className="text-[clamp(1.5rem,3vw,2.25rem)] font-heading font-bold mb-4 text-[color:var(--color-foreground)]">
                Built on Precision, Driven by <span className="text-[color:var(--color-primary)]">Innovation</span>
              </h2>
              <p className="text-[color:var(--color-text-secondary)] opacity-80 leading-relaxed mb-4">
                Founded in 2019, Sudeep Engineers was established with a vision to provide
                world-class LED lighting and solar infrastructure services from the industrial heartland of
                Aurangabad. Starting as a small workshop in Waluj MIDC, we have grown into a
                trusted name in advanced commercial energy and illumination.
              </p>
              <p className="text-[color:var(--color-text-secondary)] opacity-80 leading-relaxed mb-4">
                Our journey began with a commitment to quality and customer satisfaction. Today, we
                serve clients across construction, infrastructure, industrial plants, sporting arenas,
                and government projects — delivering precision-engineered solutions that
                meet the highest global standards.
              </p>
              <p className="text-[color:var(--color-text-secondary)] opacity-80 leading-relaxed">
                As a registered MSME Micro Enterprise under the Udyam scheme, we combine the agility
                of a focused team with the capabilities of modern manufacturing technology.
              </p>
            </div>
            <div className="animate-on-scroll delay-2">
              <div className="rounded-2xl overflow-hidden border border-[#E2E8F0] h-[400px] relative">
                <Image src="/main/rajasthan-solar.webp" alt="Sudeep Engineers Solar Infrastructure" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Expertise */}
      <section className="py-20 bg-[color:var(--color-background)] border-t border-[color:var(--color-border)]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-[700px] mx-auto mb-14 animate-on-scroll">
            <span className="inline-flex items-center gap-2 bg-[color:var(--color-primary)]/10 border border-[color:var(--color-primary)]/20 rounded-full px-4 py-1 text-[0.8rem] font-semibold text-[color:var(--color-primary)] uppercase tracking-wider mb-4">
              Our Expertise
            </span>
            <h2 className="text-[clamp(1.8rem,4vw,2.5rem)] font-heading font-bold mb-4 text-[color:var(--color-foreground)]">
              Engineering <span className="text-[color:var(--color-primary)]">Expertise</span>
            </h2>
            <p className="text-[color:var(--color-text-secondary)] opacity-80 text-[1.05rem]">
              Deep domain knowledge across multiple engineering disciplines.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: <Settings className="w-6 h-6" />, title: "Infrastructure Engineering", desc: "Precision assembly of highmasts, lighting poles, and solar grid arrays." },
              { icon: <Wrench className="w-6 h-6" />, title: "Solar Systems", desc: "Heavy-duty structural solar mounting for commercial buildings and industrial grids." },
              { icon: <Lightbulb className="w-6 h-6" />, title: "Electrical Engineering", desc: "LED lighting design, PCB assembly, and electrical component manufacturing." },
              { icon: <PenTool className="w-6 h-6" />, title: "Design Engineering", desc: "CAD-based photometric design, prototyping, and layout planning." },
              { icon: <TestTube className="w-6 h-6" />, title: "Quality Engineering", desc: "Comprehensive quality control, luminance testing, and BIS compliance verification." },
              { icon: <Factory className="w-6 h-6" />, title: "Manufacturing Engineering", desc: "Process optimization, production planning, and lean manufacturing practices." },
            ].map((item, i) => (
              <div key={i} className={`bg-[color:var(--color-section)] border border-[color:var(--color-border)] rounded-xl p-8 animate-on-scroll delay-${(i % 5) + 1}`}>
                <div className="w-[52px] h-[52px] rounded-lg bg-[color:var(--color-primary)]/10 border border-[color:var(--color-primary)]/15 flex items-center justify-center text-[color:var(--color-primary)] text-2xl mb-5">
                  {item.icon}
                </div>
                <h3 className="font-heading font-bold text-lg mb-3 text-[color:var(--color-foreground)]">{item.title}</h3>
                <p className="text-[color:var(--color-text-secondary)] opacity-80 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Manufacturing Capabilities */}
      <section className="py-20 bg-[color:var(--color-section)]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-on-scroll delay-2">
              <div className="rounded-2xl overflow-hidden border border-[color:var(--color-border)] h-[400px] relative">
                <Image src="/main/solarpanels.webp" alt="LED Lighting Capabilities" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
              </div>
            </div>
            <div className="animate-on-scroll">
              <span className="inline-flex items-center gap-2 bg-[color:var(--color-primary)]/10 border border-[color:var(--color-primary)]/20 rounded-full px-4 py-1 text-[0.8rem] font-semibold text-[color:var(--color-primary)] uppercase tracking-wider mb-4">
                Our Capabilities
              </span>
              <h2 className="text-[clamp(1.5rem,3vw,2.25rem)] font-heading font-bold mb-6 text-[color:var(--color-foreground)]">
                Manufacturing <span className="text-[color:var(--color-primary)]">Capabilities</span>
              </h2>
              <ul className="space-y-4">
                {[
                  "Industrial LED Assembly",
                  "Optical Testing & Photometric Analysis",
                  "Smart Lighting Control Systems",
                  "Surface treatment & powder coating",
                  "LED PCB assembly & testing",
                  "Quality inspection laboratory",
                  "Solar EPC implementation",
                  "Custom tooling & fixtures",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-[color:var(--color-text-secondary)] opacity-80 text-sm">
                    <span className="text-[color:var(--color-accent)] font-bold mt-0.5 shrink-0">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Waluj MIDC Presence */}
      <section className="py-20 bg-[color:var(--color-background)] border-t border-[color:var(--color-border)]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-on-scroll">
              <span className="inline-flex items-center gap-2 bg-[color:var(--color-primary)]/10 border border-[color:var(--color-primary)]/20 rounded-full px-4 py-1 text-[0.8rem] font-semibold text-[color:var(--color-primary)] uppercase tracking-wider mb-4">
                Our Location
              </span>
              <h2 className="text-[clamp(1.5rem,3vw,2.25rem)] font-heading font-bold mb-4 text-[color:var(--color-foreground)]">
                Waluj MIDC, <span className="text-[color:var(--color-primary)]">Aurangabad</span>
              </h2>
              <p className="text-[color:var(--color-text-secondary)] opacity-80 leading-relaxed mb-4">
                Our manufacturing facility is strategically located in Waluj MIDC — one of the
                largest industrial areas in Aurangabad, Maharashtra. This prime location gives us
                access to excellent infrastructure, supply chains, and a skilled workforce.
              </p>
              <p className="text-[color:var(--color-text-secondary)] opacity-80 leading-relaxed mb-4">
                Waluj MIDC hosts over 2,000 industrial units including major automobile and
                engineering companies, making it ideal for our operations. Our
                proximity to key suppliers and logistics networks ensures efficient project delivery.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-4">
                {[
                  { label: "Industrial Units Nearby", val: "2,000+" },
                  { label: "Year Established", val: "2019" },
                  { label: "Facility Area (sq ft)", val: "10,000+" },
                  { label: "Location", val: "Waluj MIDC" },
                ].map((s, i) => (
                  <div key={i} className="bg-[color:var(--color-section)] border border-[color:var(--color-border)] rounded-xl p-4 text-center">
                    <h4 className="text-[color:var(--color-primary)] font-bold text-lg">{s.val}</h4>
                    <p className="text-[color:var(--color-text-muted)] text-xs font-medium uppercase mt-1 tracking-wide">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="animate-on-scroll delay-2">
              <div className="rounded-2xl overflow-hidden border border-[color:var(--color-border)] shadow-sm h-[400px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3751.7!2d75.34!3d19.87!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDUyJzEyLjAiTiA3NcKwMjAnMzU.5JRU!5e0!3m2!1sen!2sin!4v1"
                  width="100%" height="100%" style={{ border: 0 }} allowFullScreen="" loading="lazy"
                  title="Sudeep Engineers Location - Waluj MIDC, Aurangabad"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-[color:var(--color-section)]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[color:var(--color-background)] border border-[color:var(--color-border)] rounded-xl p-10 animate-on-scroll">
              <div className="w-14 h-14 rounded-lg bg-[color:var(--color-primary)]/10 border border-[color:var(--color-primary)]/15 flex items-center justify-center text-[color:var(--color-primary)] mb-6">
                <Target className="w-7 h-7" />
              </div>
              <h2 className="font-heading font-bold text-2xl mb-4 text-[color:var(--color-foreground)]">Our Mission</h2>
              <p className="text-[color:var(--color-text-secondary)] opacity-80 leading-relaxed">
                To deliver world-class LED lighting solutions and solar infrastructure that exceed
                customer expectations in quality, reliability, and value. We are committed to
                contributing to India&apos;s sustainable growth through precision manufacturing from
                our base in Waluj MIDC, Aurangabad.
              </p>
            </div>
            <div className="bg-[color:var(--color-background)] border border-[color:var(--color-border)] rounded-xl p-10 animate-on-scroll delay-2">
              <div className="w-14 h-14 rounded-lg bg-[color:var(--color-primary)]/10 border border-[color:var(--color-primary)]/15 flex items-center justify-center text-[color:var(--color-primary)] mb-6">
                <Telescope className="w-7 h-7" />
              </div>
              <h2 className="font-heading font-bold text-2xl mb-4 text-[color:var(--color-foreground)]">How We Are Registered</h2>
              <dl className="space-y-2.5 text-sm">
                {[
                  ["Constitution", "Proprietorship, established 4 June 2019, Aurangabad, Maharashtra"],
                  ["Udyam / MSME class", "Micro enterprise (FY 2024-25) — eligible for MSME tender preference"],
                  ["Major activity", "Manufacture of LED luminaires and solar power assemblies"],
                  ["Tax & procurement", "GST registered; GeM-listed seller for government buyers"],
                ].map(([label, value], i) => (
                  <div key={i} className="flex gap-3">
                    <dt className="w-32 shrink-0 font-semibold text-[color:var(--color-text-muted)] uppercase text-[11px] tracking-wider pt-0.5">{label}</dt>
                    <dd className="flex-1 text-[color:var(--color-text-secondary)]">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="text-[color:var(--color-text-secondary)] opacity-80 leading-relaxed mt-5 text-sm">
                Being an MSME is a buying advantage, not a limitation: you get purchase-preference
                pricing under public procurement rules, direct access to the owner-engineer on every
                order, and a factory small enough to re-tool for your specification within days.
                Certificate numbers and PDFs are on our{" "}
                <Link href="/certifications" className="text-[color:var(--color-primary)] font-semibold hover:underline">certifications page</Link>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ====== CTA ====== */}
      <section className="py-20 bg-[color:var(--color-section)] border-t border-[color:var(--color-border)]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="rounded-3xl p-12 md:p-16 text-center relative overflow-hidden animate-on-scroll" style={{ background: "linear-gradient(135deg, #047857, #059669, #047857)" }}>
            <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "24px 24px" }} />
            <h2 className="text-[clamp(1.5rem,3vw,2.25rem)] font-heading font-bold text-[#FFFFFF] mb-4 relative z-10">
              Partner with Sudeep Engineers
            </h2>
            <p className="text-[#FFFFFF]/90 text-[1.05rem] mb-8 max-w-[560px] mx-auto relative z-10">
              Send the specification, BOQ or tender number. We acknowledge within 24 hours and return a
              technical proposal with datasheets and compliance documents in 48 hours.
            </p>
            <div className="relative z-10 flex flex-wrap items-center justify-center gap-4">
              <Link href="/contact"
                className="inline-flex px-8 py-3.5 rounded-full bg-white text-green-800 font-bold hover:bg-slate-100 hover:shadow-lg transition-all no-underline">
                Request a Quote
              </Link>
              <a href="https://wa.me/919922996236?text=Hello%2C%20I%20want%20to%20discuss%20a%20lighting%20project"
                target="_blank" rel="noopener noreferrer"
                className="inline-flex px-8 py-3.5 rounded-full border-2 border-white/70 text-white font-bold hover:bg-white/10 transition-all no-underline">
                Call / WhatsApp +91 99229 96236
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
