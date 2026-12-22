import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import { getSiteSettings } from "@/lib/getSiteSettings";
import { phoneHref, phoneNumbers, whatsappNumber } from "@/lib/siteSettings.mjs";
import { jsonForHtml } from "@/lib/sanitizeBlogHtml.mjs";

export const metadata = {
  title: "Contact Us - Get a Free Quote for Engineering Services",
  description:
    "Contact Sudeep Engineers for LED lighting and solar infrastructure quotes. Visit us at Waluj MIDC, Aurangabad or call for inquiries.",
  keywords: [
    "contact sudeep engineers",
    "led light manufacturer contact",
    "solar street light quote",
    "led manufacturer aurangabad contact",
    "oem led lighting quote india",
  ],
  alternates: { canonical: "https://sudeepengineers.com/contact" },
  openGraph: {
    title: "Contact Sudeep Engineers — Get a Free Quote",
    description:
      "Reach out for LED street light, flood light, solar street light, and pole manufacturing quotes. Factory in Waluj MIDC, Aurangabad.",
    images: [{ url: "/logo.png", width: 400, height: 400, alt: "Sudeep Engineers Logo" }],
  },
};

export default async function ContactPage() {
  const site = await getSiteSettings();
  const numbers = phoneNumbers(site);
  const contactInfo = [
  {
    icon: <MapPin color="currentColor" size={24} />,
    title: "Visit Our Facility",
    content: site.address,
  },
  {
    icon: <Phone color="currentColor" size={24} />,
    title: "Call Us",
    content: numbers,
    links: numbers.map((number) => phoneHref(number)),
  },
  {
    icon: <Mail color="currentColor" size={24} />,
    title: "Email Us",
    content: site.email,
    link: `mailto:${site.email}`,
  },
  {
    icon: <MessageCircle color="currentColor" size={24} />,
    title: "WhatsApp",
    content: "Chat with us on WhatsApp",
    link: `https://wa.me/${whatsappNumber(site.whatsapp)}?text=Hello%20Sudeep%20Engineers%2C%20I%20have%20an%20enquiry`,
  },
];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonForHtml({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://sudeepengineers.com" },
              { "@type": "ListItem", position: 2, name: "Contact", item: "https://sudeepengineers.com/contact" },
            ],
          }),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonForHtml({
            "@context": "https://schema.org",
            "@type": "Organization",
            "@id": "https://sudeepengineers.com/#organization",
            name: "Sudeep Engineers",
            url: "https://sudeepengineers.com",
            contactPoint: numbers.map((number) => ({
              "@type": "ContactPoint",
              telephone: number,
              contactType: "sales",
              email: site.email,
              areaServed: "IN",
              availableLanguage: ["English", "Hindi", "Marathi"],
            })),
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
            <span>/</span><span className="text-[color:var(--color-foreground)]">Contact</span>
          </nav>
          <h1 className="text-[clamp(2rem,4vw,3rem)] font-heading font-extrabold mb-4 text-[color:var(--color-foreground)]"
            style={{ animation: "fade-in-up 0.6s ease forwards" }}>
            Get in <span className="text-[color:var(--color-primary)]">Touch</span>
          </h1>
          <p className="text-[color:var(--color-text-secondary)] opacity-80 text-lg max-w-[600px]"
            style={{ animation: "fade-in-up 0.6s ease 0.1s forwards", opacity: 0 }}>
            Ready to discuss your project? Contact us for a free consultation and competitive quote.
          </p>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-20 bg-[color:var(--color-bg-secondary)]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactInfo.map((info, i) => (
              <div key={i} className={`glass-card p-6 animate-on-scroll delay-${i + 1}`}>
                <div className="w-12 h-12 rounded-lg bg-green-600/10 border border-green-600/15 flex items-center justify-center text-green-500 mb-4 [&>svg]:w-6 [&>svg]:h-6">
                  {info.icon}
                </div>
                <h3 className="font-heading font-semibold text-sm mb-2">{info.title}</h3>
                {info.links ? (
                  <div className="space-y-1">
                    {info.links.map((link, linkIndex) => (
                      <a key={link} href={link} className="block text-[color:var(--color-text-secondary)] text-sm no-underline hover:text-green-500 transition-colors">
                        {info.content[linkIndex]}
                      </a>
                    ))}
                  </div>
                ) : info.link ? (
                  <a href={info.link} className="text-[color:var(--color-text-secondary)] text-sm no-underline hover:text-green-500 transition-colors" target={info.link.startsWith("http") ? "_blank" : undefined} rel={info.link.startsWith("http") ? "noopener noreferrer" : undefined}>
                    {info.content}
                  </a>
                ) : (
                  <p className="text-[color:var(--color-text-secondary)] text-sm whitespace-pre-line">{info.content}</p>
                )}
              </div>
            ))}
          </div>

          {/* Form + Map */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="animate-on-scroll">
              <h2 className="font-heading font-bold text-2xl mb-2">Send Us a Message</h2>
              <p className="text-[color:var(--color-text-secondary)] text-sm mb-6">
                Fill out the form below and we&apos;ll get back to you within 24 hours.
              </p>
              <ContactForm />
            </div>

            {/* Map */}
            <div className="animate-on-scroll delay-2">
              <h2 className="font-heading font-bold text-2xl mb-2">Our Location</h2>
              <p className="text-[color:var(--color-text-secondary)] text-sm mb-6">
                 Manufacturing facility in Waluj MIDC, Aurangabad. We are specialists in LED and Solar projects.
              </p>
              <div className="rounded-2xl overflow-hidden border border-[color:var(--color-border)] h-[450px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3751.7!2d75.34!3d19.87!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDUyJzEyLjAiTiA3NcKwMjAnMzUu9JF!5e0!3m2!1sen!2sin!4v1"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  title="Sudeep Engineers - Waluj MIDC, Aurangabad"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Online Presence (Marketplaces) */}
      <section className="py-12 bg-[color:var(--color-background)] border-t border-[color:var(--color-border)]">
        <div className="max-w-7xl mx-auto px-6 text-center animate-on-scroll">
          <h2 className="font-heading font-bold text-2xl mb-2">Official Government Partner</h2>
          <p className="text-[color:var(--color-text-secondary)] text-sm mb-8">
            Registered OEM supplier on India&apos;s Government e-Marketplace.
          </p>
          
          <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8">
            {/* GeM */}
            <a 
              href="https://mkp.gem.gov.in/browse_nodes/browse_list#!/categories_for_brand?brand=SUDEEP" 
              target="_blank" rel="noopener noreferrer"
              className="group flex flex-col items-center justify-center p-5 rounded-xl transition-all duration-300 bg-white border border-[color:var(--color-border)] hover:border-[color:var(--color-primary)]/30 shadow-sm w-full md:w-auto hover:shadow-md h-[104px]"
            >
              <img src="/gem-official.svg" alt="GeM Marketplace" className="w-[130px] h-[50px] object-contain mb-2" />
              <span className="text-gray-400 text-[10px] font-bold uppercase tracking-widest group-hover:text-[#212529] transition-colors">Registered OEM</span>
            </a>
          </div>
        </div>
      </section>

      {/* Business Hours */}
      <section className="py-16 bg-[color:var(--color-bg-secondary)] border-t border-[color:var(--color-border)]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center animate-on-scroll">
            <h2 className="font-heading font-bold text-2xl mb-6">Business Hours</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto">
              <div className="glass-card p-6 text-center">
                <h4 className="font-semibold text-sm mb-2">Monday - Friday</h4>
                <p className="text-green-500 font-bold">9:00 AM - 6:00 PM</p>
              </div>
              <div className="glass-card p-6 text-center">
                <h4 className="font-semibold text-sm mb-2">Saturday</h4>
                <p className="text-green-500 font-bold">9:00 AM - 2:00 PM</p>
              </div>
              <div className="glass-card p-6 text-center">
                <h4 className="font-semibold text-sm mb-2">Sunday</h4>
                <p className="text-[color:var(--color-text-muted)] font-bold">Closed</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
