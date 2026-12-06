import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Instagram, ChevronLeft, ChevronRight } from "lucide-react";

const offices = [
  {
    label: "Main Office",
    address: "Old Tehsil Road, Opp. Red Cross Market, Jhajjar (HR.)",
    mapUrl:
      "https://www.google.com/maps/place/VZN+Architect/@28.6042136,76.6496567,17z/data=!3m1!4b1!4m6!3m5!1s0x390d71005e25ed7d:0xe2bc0a2235d51b99!8m2!3d28.6042136!4d76.6496567!16s%2Fg%2F11_1wf5vph?hl=en-GB&entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D",
  },
  {
    label: "Branch Office",
    address:
      "Mahaveer Market, Near Cooperative Bank, Opp. Mini Sachivalaya, Dadri Toye, Jhajjar (HR.)",
    mapUrl:
      "https://www.google.com/maps/place/VZN+Architect/@28.5078024,76.7472682,17z/data=!3m1!4b1!4m6!3m5!1s0x390d6d326f31573f:0x8cabe8ea949021f6!8m2!3d28.5078024!4d76.7472682!16s%2Fg%2F11nqf481vd?entry=ttu&g_ep=EgoyMDI2MDYxNi4wIKXMDSoASAFQAw%3D%3D",
  },
];

export function Contact() {
  return (
    <section id="contact" className="relative py-28 lg:py-40 bg-surface overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-5">
            <div className="h-px w-10 bg-gold" />
            <span className="text-[11px] uppercase tracking-[0.35em] text-gold">Get in Touch</span>
            <div className="h-px w-10 bg-gold" />
          </div>
          <h2 className="font-display font-light text-4xl sm:text-5xl lg:text-6xl">
            Let's design something <span className="italic text-gold-gradient">exceptional</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-10 lg:gap-14 items-stretch">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="flex flex-col justify-between space-y-6"
          >
            <div className="space-y-6">
              <InfoRow icon={Phone} label="Phone" value="+91 89500 78109" href="tel:8950078109" />
              <InfoRow
                icon={Mail}
                label="Email"
                value="veersingh11919@gmail.com"
                href="mailto:veersingh11919@gmail.com"
              />
              <InfoRow
                icon={Instagram}
                label="Instagram"
                value="@vznarchitect.jhajjar"
                href="https://www.instagram.com/vznarchitect.jhajjar"
              />
              <OfficeCarousel />
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href="tel:8950078109"
                className="group inline-flex items-center gap-3 bg-gold-gradient px-8 py-4 text-sm uppercase tracking-[0.2em] text-gold-foreground hover:gold-glow transition-all duration-500"
              >
                Call Studio
              </a>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="flex items-center justify-center md:justify-end"
          >
            <div className="relative w-full max-w-[380px] aspect-square overflow-hidden border border-gold/20 shadow-2xl group bg-surface">
              <iframe
                title="VZN Architect location map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.851028158772!2d76.64972159999999!3d28.6042456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d71005e25ed7d%3A0xe2bc0a2235d51b99!2sVZN%20Architect!5e0!3m2!1sen!2sin!4v1796564698398!5m2!1sen!2sin"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="absolute inset-0 pointer-events-none border border-gold/10 group-hover:border-gold/30 transition-colors" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function InfoRow({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: React.ComponentType<{ size?: number; className?: string; strokeWidth?: number }>;
  label: string;
  value: string;
  href?: string;
}) {
  const Wrap: React.ElementType = href ? "a" : "div";
  return (
    <Wrap
      href={href}
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel="noopener noreferrer"
      className="group flex items-start gap-5 p-5 border border-gold/15 hover:border-gold/50 hover:bg-background transition-all duration-500"
    >
      <div className="shrink-0 w-11 h-11 grid place-items-center border border-gold/40 text-gold group-hover:bg-gold group-hover:text-gold-foreground transition-colors">
        <Icon size={18} strokeWidth={1.4} />
      </div>
      <div className="min-w-0">
        <div className="text-[10px] uppercase tracking-[0.25em] text-gold mb-1">{label}</div>
        <div className="text-sm text-foreground leading-relaxed break-words">{value}</div>
      </div>
    </Wrap>
  );
}

function OfficeCarousel() {
  const [idx, setIdx] = useState(0);

  const next = useCallback(() => setIdx((i) => (i + 1) % offices.length), []);
  const prev = useCallback(() => setIdx((i) => (i - 1 + offices.length) % offices.length), []);

  // Auto-rotate every 5 seconds
  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  const office = offices[idx];

  return (
    <div className="relative">
      <a
        href={office.mapUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-start gap-5 p-5 border border-gold/15 hover:border-gold/50 hover:bg-background transition-all duration-500"
      >
        <div className="shrink-0 w-11 h-11 grid place-items-center border border-gold/40 text-gold group-hover:bg-gold group-hover:text-gold-foreground transition-colors">
          <MapPin size={18} strokeWidth={1.4} />
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-[10px] uppercase tracking-[0.25em] text-gold mb-1">
            {office.label}
          </div>
          <div className="text-sm text-foreground leading-relaxed break-words">
            {office.address}
          </div>
        </div>
      </a>

      {/* Navigation controls */}
      <div className="flex items-center justify-between mt-2 px-1">
        <div className="flex gap-2">
          {offices.map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === idx ? "w-6 bg-gold" : "w-1.5 bg-gold/25"
              }`}
              aria-label={`Go to office ${i + 1}`}
            />
          ))}
        </div>
        <div className="flex gap-1">
          <button
            onClick={prev}
            className="w-7 h-7 grid place-items-center border border-gold/25 text-gold/60 hover:text-gold hover:border-gold/50 transition-colors"
            aria-label="Previous office"
          >
            <ChevronLeft size={14} />
          </button>
          <button
            onClick={next}
            className="w-7 h-7 grid place-items-center border border-gold/25 text-gold/60 hover:text-gold hover:border-gold/50 transition-colors"
            aria-label="Next office"
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
