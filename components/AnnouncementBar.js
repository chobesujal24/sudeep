"use client";

/*
 * AnnouncementBar — Static trust badge strip.
 * Replaces the continuous marquee: no duplication for screen readers,
 * no motion, compact single row on mobile.
 */

const announcements = [
  "ISO 9001:2015 Certified",
  "MSME & Udyam Registered",
  "Projects Delivered PAN India",
  "BIS Certified LED Products",
  "GeM Approved Supplier",
  "7+ Years of Excellence",
  "Trusted by BHEL, NTPC, Indian Railways",
];

export default function AnnouncementBar() {
  return (
    <div className="announcement-bar relative z-[60] min-h-8 flex items-center justify-center px-4 py-1.5" aria-label="Company announcements">
      <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 list-none m-0 p-0">
        {announcements.map((text, i) => (
          <li
            key={i}
            className={`inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-green-200/90 whitespace-nowrap ${i > 2 ? "hidden md:inline-flex" : ""}`}
          >
            <span className="w-1 h-1 rounded-full bg-green-400/70 shrink-0" aria-hidden="true" />
            {text}
          </li>
        ))}
      </ul>
    </div>
  );
}
