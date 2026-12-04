"use client";
import { useSiteSettings } from "@/components/SiteSettingsProvider";
import { phoneHref, whatsappNumber } from "@/lib/siteSettings.mjs";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icons } from "./Icons";

export default function FloatingButtons() {
  const site = useSiteSettings();
  const [showTop, setShowTop] = useState(false);
  const [showActions, setShowActions] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 500);
      setShowActions(window.scrollY > 400);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="no-print">
      {/* Floating action buttons — appear once past the hero so they never cover the hero CTAs */}
      <AnimatePresence>
        {showActions && (
        <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        <motion.a
          href={`https://wa.me/${whatsappNumber(site.whatsapp)}?text=Hello%2C%20I%20need%20a%20quote%20for%20LED%20lighting`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-[52px] h-[52px] rounded-full bg-[#25d366] text-white flex items-center justify-center text-2xl shadow-[0_4px_15px_rgba(0,0,0,0.3)] no-underline"
          aria-label="WhatsApp"
          title="Chat on WhatsApp"
          whileTap={{ opacity: 0.8 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
        >
          <Icons.WhatsApp className="w-6 h-6" />
        </motion.a>
        <motion.a
          href={phoneHref(site.phone)}
          className="w-[52px] h-[52px] rounded-full bg-green-600 text-white flex items-center justify-center text-2xl shadow-[0_4px_15px_rgba(0,0,0,0.3)] no-underline"
          aria-label="Call us"
          title="Call us"
          whileTap={{ opacity: 0.8 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.05 }}
        >
          <Icons.Phone className="w-6 h-6" />
        </motion.a>
        </div>
        )}
      </AnimatePresence>

      {/* Back to top */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-[160px] right-6 z-30 w-[42px] h-[42px] rounded-full bg-[color:var(--color-bg-card)] border border-[color:var(--color-border)] text-[color:var(--color-text-secondary)] flex items-center justify-center text-lg cursor-pointer shadow-sm hover:border-[color:var(--color-primary)] hover:text-[color:var(--color-primary)] transition-colors"
            aria-label="Back to top"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <Icons.UpArrow className="w-5 h-5 pointer-events-none" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
