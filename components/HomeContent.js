"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import FAQ from "@/components/FAQ";
import { supabase } from "@/lib/supabase";

/* One product grid, built from the live category list in Supabase.
   `meta` adds the wattage / height range an engineering buyer scans for. */
const categoryMeta = {
  "led-street-light": { meta: "24W – 200W · IP66 · IS 10322 (Pt 5/Sec 3)" },
  "led-flood-light": { meta: "50W – 1000W · IP65/66 · IS 10322 (Pt 5/Sec 5)" },
  "led-high-bay-light": { meta: "80W – 250W · warehouses & plants" },
  "solar-street-light": { meta: "All-in-one, integrated & split type" },
  "high-mast-pole": { meta: "15 m – 35 m · raising & lowering" },
  "octagonal-pole": { meta: "4 m – 12 m · hot-dip galvanised IS 4759" },
  "conical-pole": { meta: "Swaged & conical · IS 2713 / IS 2062" },
  "solar-high-mast": { meta: "Off-grid highmast for remote sites" },
  "led-tube-light": { meta: "Retrofit tubes · BIS-licensed drivers" },
  "stadium-mast": { meta: "Sports floodlighting masts & optics" },
};

/* Shown only if the category list cannot be loaded, so the section never renders empty. */
const fallbackCategories = [
  { slug: "led-street-light", name: "LED Street Lights", description: "Road and street lighting luminaires, 24W to 200W, IP66." },
  { slug: "led-flood-light", name: "LED Flood Lights", description: "Area and facade floodlighting, 50W to 1000W." },
  { slug: "led-high-bay-light", name: "LED Highbay Lights", description: "Warehouse and plant lighting, 80W to 250W." },
  { slug: "solar-street-light", name: "Solar Street Lights", description: "All-in-one, integrated and split-type solar systems." },
  { slug: "high-mast-pole", name: "High Mast Poles", description: "15 m to 35 m highmast with raising and lowering mechanism." },
  { slug: "octagonal-pole", name: "Octagonal & Conical Poles", description: "Galvanised poles 4 m to 12 m for street lighting." },
];

const clients = [
  { logo: "/iNDUSTRIES LOGO/BHEL.webp", name: "BHEL" },
  { logo: "/iNDUSTRIES LOGO/NTPC.webp", name: "NTPC" },
  { logo: "/iNDUSTRIES LOGO/RAIL.webp", name: "Indian Railways" },
  { logo: "/iNDUSTRIES LOGO/ongc.webp", name: "ONGC" },
  { logo: "/iNDUSTRIES LOGO/gail.webp", name: "GAIL" },
  { logo: "/iNDUSTRIES LOGO/image (5).webp", name: "SAIL" },
  { logo: "/iNDUSTRIES LOGO/IRCTC.webp", name: "IRCTC" },
  { logo: "/iNDUSTRIES LOGO/RVNL.webp", name: "RVNL" },
  { logo: "/iNDUSTRIES LOGO/nalco.webp", name: "NALCO" },
  { logo: "/iNDUSTRIES LOGO/IMG.webp", name: "HAL" },
  { logo: "/iNDUSTRIES LOGO/image (1).webp", name: "NPCIL" },
  { logo: "/iNDUSTRIES LOGO/image (2).webp", name: "Coal India" },
  { logo: "/iNDUSTRIES LOGO/image (3).webp", name: "BEL" },
  { logo: "/iNDUSTRIES LOGO/image (4).webp", name: "Munitions India" },
  { logo: "/iNDUSTRIES LOGO/image (6).webp", name: "HMT" },
  { logo: "/iNDUSTRIES LOGO/image (7).webp", name: "BPCL" },
  { logo: "/iNDUSTRIES LOGO/image (9).webp", name: "NMDC" },
  { logo: "/iNDUSTRIES LOGO/image (11).webp", name: "Ministry of Defence" },
  { logo: "/iNDUSTRIES LOGO/image (13).webp", name: "Goa Shipyard" },
  { logo: "/iNDUSTRIES LOGO/image (14).webp", name: "Cochin Shipyard" },
  { logo: "/iNDUSTRIES LOGO/image (15).webp", name: "IIT ISM Dhanbad" },
];

const credentials = [
  { label: "ISO 9001:2015", value: "Cert. KDACQ202404085 · KVQA", href: "/certifications/ISO CERTIFICATE.pdf" },
  { label: "BIS — Street Lights", value: "Licence R-71015989", href: "/certifications/BIS CERTIFICATE SUDEEP STREET LIGHT.pdf" },
  { label: "BIS — Flood Lights", value: "Licence R-71029483", href: "/certifications/BIS CERTIFICATE SUDEEP Flood Light.pdf" },
  { label: "BIS — Highbay", value: "Licence R-71028037", href: "/certifications/BIS CERTIFICATE SUDEEP HIBAY LIGHTS.pdf" },
  { label: "BIS — LED Drivers", value: "Licence R-71029130", href: "/certifications/BIS CERTIFICATE SUDEEP LED DRIVER .pdf" },
];

export default function HomeContent() {
  const [categories, setCategories] = useState([]);
  const [categoryStatus, setCategoryStatus] = useState("loading");
  const [categoryRetry, setCategoryRetry] = useState(0);

  useEffect(() => {
    let active = true;
    async function fetchCategories() {
      setCategoryStatus("loading");
      try {
        const { data, error } = await supabase
          .from('categories')
          .select('*')
          .order('sequence', { ascending: true });
        if (error) throw error;
        if (active) {
          setCategories(data || []);
          setCategoryStatus("success");
        }
      } catch (err) {
        console.error("Failed to fetch featured categories:", err);
        if (active) setCategoryStatus("error");
      }
    }
    fetchCategories();
    return () => { active = false; };
  }, [categoryRetry]);

  const shownCategories = categoryStatus === "success" && categories.length > 0 ? categories : fallbackCategories;

  return (
    <>
      {/* ═══ PRODUCT RANGE (single grid) ═══ */}
      <section className="py-20 md:py-28 bg-white" id="products" aria-label="Product range">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-green-600 mb-4 block">What We Build</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight mb-4">Product Range &amp; Wattages</h2>
            <p className="text-slate-500 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
              Every family below is manufactured in-house at Waluj MIDC — PCB assembly, potting,
              ageing and photometric testing on the same line. Open a family for the full model list and datasheets.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-5">
            {shownCategories.map((cat, idx) => (
              <motion.div
                key={cat.id || cat.slug}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
              >
                <Link href={`/product/${cat.slug}`} className="group block bg-white rounded-xl border border-slate-100 hover:border-green-200 hover:shadow-lg transition-all duration-300 overflow-hidden hover:-translate-y-1 flex flex-col h-full">
                  <div className="aspect-[4/3] bg-slate-50 p-4 flex items-center justify-center relative">
                    <img
                      src={cat.image || "/placeholder-image.svg"}
                      alt={cat.name}
                      className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-500 mix-blend-multiply"
                      loading="lazy"
                      onError={(e) => { if (e.currentTarget.src !== "/placeholder-image.svg") e.currentTarget.src = "/placeholder-image.svg"; }}
                    />
                  </div>
                  <div className="p-4 bg-white flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-semibold text-sm md:text-base text-slate-900 mb-1 group-hover:text-green-700 transition-colors line-clamp-1">
                        {cat.name}
                      </h3>
                      <p className="text-slate-500 text-xs leading-relaxed line-clamp-2 mb-2">
                        {categoryMeta[cat.slug]?.meta || cat.description || "View details and specifications"}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-green-600 inline-flex items-center gap-1">
                      View <span className="hidden sm:inline">Models &amp; Specs</span> <span className="group-hover:translate-x-0.5 transition-transform">→</span>
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {categoryStatus === "error" && (
            <div role="status" className="mt-6 flex flex-col items-center gap-2">
              <span className="text-slate-500 text-sm">Showing our standard range — live catalogue temporarily unavailable.</span>
              <button type="button" onClick={() => setCategoryRetry((count) => count + 1)} className="text-green-700 font-semibold underline text-sm">Reload live catalogue</button>
            </div>
          )}

          <div className="text-center mt-12">
            <Link href="/product" className="inline-flex items-center gap-2 px-8 py-3.5 bg-slate-900 text-white text-sm font-semibold rounded-full hover:bg-slate-800 transition-colors no-underline">
              Browse All Products <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ CLIENTS — static logo grid ═══ */}
      <section className="py-20 md:py-28 bg-slate-50" id="clients" aria-label="Clients">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-green-600 mb-4 block">Our Clients</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight mb-4">
              {clients.length} PSUs &amp; Government Buyers
            </h2>
            <p className="text-slate-500 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
              Central PSUs, railways, defence undertakings, shipyards and municipal bodies source lighting
              from our Waluj MIDC plant. Work-completion references for any logo below are shared on request.
            </p>
          </motion.div>

          <ul className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-3 md:gap-4 list-none m-0 p-0">
            {clients.map((client, i) => (
              <li key={client.name} className="bg-white rounded-xl border border-slate-100 p-3 md:p-4 flex flex-col items-center justify-center gap-2.5 aspect-square hover:shadow-md hover:border-green-200 transition-all duration-300">
                <img
                  src={client.logo}
                  alt={`${client.name} logo`}
                  className="w-10 md:w-14 h-10 md:h-14 object-contain grayscale hover:grayscale-0 transition-all duration-300"
                  loading="lazy"
                  onError={(e) => { e.currentTarget.style.display = "none"; }}
                />
                <span className="text-slate-600 text-[9px] md:text-[10px] font-semibold uppercase tracking-wider text-center leading-tight">{client.name}</span>
              </li>
            ))}
          </ul>

          <p className="mt-8 text-center text-sm text-slate-500">
            Need a reference from your sector?{" "}
            <Link href="/contact" className="text-green-700 font-semibold hover:underline">Request a Quote</Link>{" "}
            and we will share matching project details with your enquiry.
          </p>
        </div>
      </section>

      {/* ═══ CREDENTIALS BAND ═══ */}
      <section className="py-16 bg-white border-y border-slate-100" aria-label="Certifications">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-green-600 mb-3 block">Compliance</span>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">Certificate &amp; Licence Numbers</h2>
            </div>
            <Link href="/certifications" className="text-sm font-bold text-green-700 hover:text-green-900 transition-colors no-underline">
              View all certificates &amp; scopes →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {credentials.map((c, i) => (
              <a
                key={i}
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group block bg-slate-50 rounded-xl border border-slate-100 p-5 hover:bg-white hover:border-green-200 hover:shadow-md transition-all duration-300 no-underline"
              >
                <div className="text-[11px] font-bold uppercase tracking-wider text-green-700 mb-1.5">{c.label}</div>
                <div className="font-mono text-sm font-semibold text-slate-800 mb-2">{c.value}</div>
                <div className="text-[11px] text-slate-500 font-medium group-hover:text-green-700 transition-colors">Open PDF →</div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FAQ ═══ */}
      <section className="py-20 md:py-28 bg-slate-50" aria-label="Project support and FAQ">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16">
          <div>
            <div className="mb-8">
              <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-green-600 mb-3 block">Our Approach</span>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">Built for Your Tender</h2>
            </div>
            <div className="bg-white rounded-2xl border border-slate-100 p-6 md:p-8">
              <p className="text-slate-600 leading-relaxed mb-4">
                Send the tender specification, BOQ or a drawing. We acknowledge every enquiry within 24 hours
                and return a technical proposal — wattage, lumen output, pole height, pole spacing and
                compliance documents — within 48 hours.
              </p>
              <ul className="space-y-2 text-sm text-slate-600 mb-6">
                <li className="flex gap-2"><span className="text-green-700 font-bold">✓</span> Datasheets and BIS licences attached with every proposal</li>
                <li className="flex gap-2"><span className="text-green-700 font-bold">✓</span> OEM / ODM builds against your specification</li>
                <li className="flex gap-2"><span className="text-green-700 font-bold">✓</span> GeM, MSME and GST documentation ready for vendor registration</li>
              </ul>
              <Link href="/contact" className="btn-primary no-underline">Request a Quote</Link>
            </div>
          </div>
          <div>
            <div className="mb-8">
              <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-slate-400 mb-3 block">Support</span>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">Frequently Asked Questions</h2>
            </div>
            <FAQ />
          </div>
        </div>
      </section>
    </>
  );
}
