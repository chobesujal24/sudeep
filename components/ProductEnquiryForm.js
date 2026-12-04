"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useSiteSettings } from "@/components/SiteSettingsProvider";
import { phoneHref, whatsappNumber } from "@/lib/siteSettings.mjs";
import { Icons } from "./Icons";

/*
 * Sticky enquiry panel for product detail pages.
 * The product is pre-filled; the lead lands in the same Supabase `leads`
 * table as the contact form, with the model, quantity and site location
 * in the message so the sales engineer can price it without a follow-up call.
 */
export default function ProductEnquiryForm({ productName, categoryName }) {
  const site = useSiteSettings();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const form = e.currentTarget;
    const fd = new FormData(form);
    const quantity = fd.get("quantity") || "—";
    const location = fd.get("location") || "—";
    const organisation = fd.get("organisation") || "—";
    const notes = fd.get("notes") || "";

    const leadData = {
      name: fd.get("name"),
      phone: fd.get("phone"),
      email: fd.get("email") || "—",
      message:
        `[Product enquiry] ${productName} (${categoryName}) | ` +
        `Qty: ${quantity} | Site: ${location} | Organisation: ${organisation}` +
        (notes ? ` | Notes: ${notes}` : ""),
    };

    try {
      const { error: sbError } = await supabase.from("leads").insert([leadData]);
      if (sbError) throw sbError;
      setSubmitted(true);
      form.reset();
      setTimeout(() => setSubmitted(false), 6000);
    } catch (err) {
      console.error("Error submitting product enquiry:", JSON.stringify(err, null, 2));
      setError("We could not send your enquiry. Please call or WhatsApp us instead.");
    } finally {
      setLoading(false);
    }
  };

  const waText = encodeURIComponent(`Hello, I need a quotation for ${productName}.`);

  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
      <div className="bg-slate-900 px-5 py-4">
        <h2 className="text-white font-bold text-sm uppercase tracking-wider mb-1">Request a Quote</h2>
        <p className="text-slate-400 text-xs leading-relaxed">
          Acknowledged in 24 hrs · technical proposal with datasheet in 48 hrs.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="p-5 space-y-3.5">
        <div className="bg-green-50 border border-green-200 rounded-lg px-3 py-2.5">
          <span className="block text-[10px] font-bold uppercase tracking-wider text-green-800 mb-0.5">Product</span>
          <span className="block text-sm font-semibold text-slate-900 leading-snug">{productName}</span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="enq-qty" className="block text-[11px] font-semibold text-slate-600 mb-1">Quantity</label>
            <input
              id="enq-qty" name="quantity" type="text" inputMode="numeric" placeholder="e.g. 120 nos"
              className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-green-600 focus:ring-1 focus:ring-green-600/20 placeholder:text-slate-400"
            />
          </div>
          <div>
            <label htmlFor="enq-loc" className="block text-[11px] font-semibold text-slate-600 mb-1">Site / City</label>
            <input
              id="enq-loc" name="location" type="text" placeholder="e.g. Nashik, MH"
              className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-green-600 focus:ring-1 focus:ring-green-600/20 placeholder:text-slate-400"
            />
          </div>
        </div>

        <div>
          <label htmlFor="enq-name" className="block text-[11px] font-semibold text-slate-600 mb-1">Your name *</label>
          <input
            id="enq-name" name="name" type="text" required placeholder="Full name"
            className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-green-600 focus:ring-1 focus:ring-green-600/20 placeholder:text-slate-400"
          />
        </div>

        <div>
          <label htmlFor="enq-org" className="block text-[11px] font-semibold text-slate-600 mb-1">Organisation</label>
          <input
            id="enq-org" name="organisation" type="text" placeholder="Company / department / PSU"
            className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-green-600 focus:ring-1 focus:ring-green-600/20 placeholder:text-slate-400"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="enq-phone" className="block text-[11px] font-semibold text-slate-600 mb-1">Phone *</label>
            <input
              id="enq-phone" name="phone" type="tel" required placeholder="Mobile number"
              className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-green-600 focus:ring-1 focus:ring-green-600/20 placeholder:text-slate-400"
            />
          </div>
          <div>
            <label htmlFor="enq-email" className="block text-[11px] font-semibold text-slate-600 mb-1">Email</label>
            <input
              id="enq-email" name="email" type="email" placeholder="For the proposal"
              className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-green-600 focus:ring-1 focus:ring-green-600/20 placeholder:text-slate-400"
            />
          </div>
        </div>

        <div>
          <label htmlFor="enq-notes" className="block text-[11px] font-semibold text-slate-600 mb-1">Specification notes</label>
          <textarea
            id="enq-notes" name="notes" rows={3} placeholder="Wattage, mounting height, pole spacing, tender no…"
            className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-green-600 focus:ring-1 focus:ring-green-600/20 placeholder:text-slate-400 resize-y"
          />
        </div>

        {error && (
          <div role="alert" className="bg-red-50 border border-red-200 rounded-lg p-3 text-red-600 text-xs text-center">
            ⚠️ {error}
          </div>
        )}
        {submitted && (
          <div role="status" className="bg-green-50 border border-green-200 rounded-lg p-3 text-green-700 font-medium text-xs text-center">
            ✅ Enquiry received. We acknowledge within 24 hours.
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full px-5 py-3 rounded-lg bg-green-700 text-white font-bold text-sm uppercase tracking-wider hover:bg-green-800 transition-colors border-none cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {loading ? "Sending…" : "Request a Quote"}
        </button>

        <div className="grid grid-cols-2 gap-3 pt-1">
          <a
            href={`https://wa.me/${whatsappNumber(site.whatsapp)}?text=${waText}`}
            target="_blank" rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-[#25D366] text-white text-xs font-bold uppercase tracking-wide hover:bg-[#20BE5A] transition-colors no-underline"
          >
            <Icons.WhatsApp className="w-3.5 h-3.5" /> WhatsApp
          </a>
          <a
            href={phoneHref(site.phone)}
            className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg border border-slate-300 text-slate-800 text-xs font-bold uppercase tracking-wide hover:border-green-700 hover:text-green-700 transition-colors no-underline"
          >
            <Icons.Phone className="w-3.5 h-3.5" /> Call
          </a>
        </div>
      </form>
    </div>
  );
}
