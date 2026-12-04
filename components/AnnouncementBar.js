"use client";
import { useSiteSettings } from "@/components/SiteSettingsProvider";
import { phoneHref, whatsappNumber } from "@/lib/siteSettings.mjs";
import { Icons } from "./Icons";
import { Mail } from "lucide-react";

/*
 * TopBar — one slim contact + trust strip above the navbar.
 * Replaces the previous two-band header (badge ticker + utility row):
 * contacts on the left, credential badges on the right, single 36px row.
 */

const trustBadges = [
  "ISO 9001:2015",
  "BIS Licensed",
  "GeM Registered",
  "20+ PSU Clients",
];

export default function AnnouncementBar() {
  const site = useSiteSettings();
  const waHref = `https://wa.me/${whatsappNumber(site.whatsapp)}?text=Hello%2C%20I%20need%20a%20quote%20for%20LED%20lighting`;

  return (
    <div
      className="relative z-[60] text-emerald-50/85"
      style={{ background: "linear-gradient(90deg, #04291e, #065f46 55%, #04291e)" }}
      aria-label="Contact details and certifications"
    >
      <div className="max-w-[1400px] mx-auto px-5 lg:px-8 h-9 flex items-center justify-between gap-6">
        {/* Contacts */}
        <div className="flex items-center gap-4 md:gap-5 min-w-0 text-[11.5px] font-medium">
          <a
            href={`mailto:${site.email}`}
            className="hidden md:inline-flex items-center gap-1.5 hover:text-white transition-colors no-underline"
          >
            <Mail className="w-3.5 h-3.5 text-emerald-400/90" strokeWidth={1.75} />
            {site.email}
          </a>
          <span className="hidden md:block w-px h-3.5 bg-white/15" aria-hidden="true" />
          <a
            href={phoneHref(site.phone)}
            className="inline-flex items-center gap-1.5 font-semibold tracking-wide hover:text-white transition-colors no-underline"
          >
            <Icons.Phone className="w-3.5 h-3.5 text-emerald-400/90" />
            <span className="hidden sm:inline">{site.phone}</span>
            <span className="sm:hidden">Call</span>
          </a>
          <span className="w-px h-3.5 bg-white/15" aria-hidden="true" />
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold tracking-wide hover:text-white transition-colors no-underline"
          >
            <Icons.WhatsApp className="w-3.5 h-3.5 text-[#25d366]" />
            <span className="hidden sm:inline">WhatsApp</span>
            <span className="sm:hidden">Chat</span>
          </a>
        </div>

        {/* Trust badges */}
        <ul className="hidden lg:flex items-center gap-3 list-none m-0 p-0 text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-200/75">
          {trustBadges.map((badge, i) => (
            <li key={badge} className="flex items-center gap-3 whitespace-nowrap">
              {i > 0 && <span className="w-1 h-1 rounded-full bg-emerald-400/50" aria-hidden="true" />}
              {badge}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
