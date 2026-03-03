import { Bus, Car, CreditCard, MapPin, Moon, Phone, Sun } from "lucide-react";
import { type Variants, motion } from "motion/react";
import { useState } from "react";
import { SiGooglepay, SiPaytm, SiPhonepe, SiWhatsapp } from "react-icons/si";

/* ─────────────────────────────────────────────
   Design tokens references:
   Light: primary = deep navy oklch(0.29 0.13 265)
   Dark:  primary = cyan      oklch(0.78 0.13 210)
   whatsapp  = green       oklch(0.64 0.2 145)
   upi       = purple      oklch(0.5 0.2 280)
   location  = teal        oklch(0.52 0.16 195)
───────────────────────────────────────────── */

const PHONE = "8899694141";
const PHONE_HREF = `tel:${PHONE}`;
const WA_HREF = "https://wa.me/918899694141";
const UPI_HREF = "upi://pay?pa=8899694141@upi&pn=Vijay%20Travels&cu=INR";
const GEO_HREF = "geo:0,0?q=वकील रोड नई मंडी मुजफ्फरनगर";

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45 },
  },
};

/* ─── Pill badge ─── */
function Badge({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-600 ${className}`}
    >
      {children}
    </span>
  );
}

/* ─── Action link button ─── */
function ActionButton({
  href,
  children,
  variant = "primary",
  external = false,
  dataOcid,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "whatsapp" | "upi" | "location";
  external?: boolean;
  dataOcid?: string;
}) {
  const base =
    "btn-lift inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-700 leading-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring select-none";

  const variants: Record<string, string> = {
    primary: "bg-primary text-primary-foreground hover:bg-primary/90",
    whatsapp: "bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp/90",
    upi: "bg-upi text-upi-foreground hover:bg-upi/90",
    location: "bg-location text-location-foreground hover:bg-location/90",
  };

  return (
    <a
      href={href}
      data-ocid={dataOcid}
      className={`${base} ${variants[variant]}`}
      {...(external ? { rel: "noopener noreferrer", target: "_blank" } : {})}
    >
      {children}
    </a>
  );
}

/* ─── Booking card shell ─── */
function BookingCard({
  children,
  dataOcid,
}: {
  children: React.ReactNode;
  dataOcid?: string;
}) {
  return (
    <motion.div
      variants={cardVariants}
      data-ocid={dataOcid}
      className="card-hover relative rounded-2xl bg-card shadow-card overflow-hidden flex flex-col gap-5 p-6"
    >
      {/* Top accent line */}
      <div className="absolute inset-x-0 top-0 h-1 bg-primary rounded-t-2xl" />
      {children}
    </motion.div>
  );
}

/* ─── Section header inside card ─── */
function CardHeader({
  icon,
  title,
  subtitle,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="flex items-start gap-4 pt-1">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-2xl">
        {icon}
      </div>
      <div>
        <h2 className="text-lg font-800 text-foreground leading-tight">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-0.5 text-sm text-muted-foreground">{subtitle}</p>
        )}
      </div>
    </div>
  );
}

/* ─── Animated Road Strip ─── */
function RoadStrip() {
  return (
    <div className="road" aria-hidden="true">
      <span className="road-car">🚗</span>
    </div>
  );
}

/* ══════════════════════════════════════════
   MAIN APP
══════════════════════════════════════════ */
export default function App() {
  const [isDark, setIsDark] = useState(false);

  return (
    <div
      className={`min-h-screen bg-background font-sans flex flex-col${isDark ? " dark" : ""}`}
    >
      {/* ── Twinkling Stars (dark mode only) ── */}
      <div className="stars" aria-hidden="true" />

      {/* ── HEADER ── */}
      <header className="sticky top-0 z-50 flex items-center justify-between px-5 py-4 bg-primary shadow-header">
        <div className="flex items-center gap-2">
          <span className="text-2xl leading-none" aria-hidden="true">
            🚖
          </span>
          <span className="text-lg font-800 text-primary-foreground tracking-tight">
            Vijay Travels
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Dark / Light Mode Toggle */}
          <button
            type="button"
            data-ocid="header.toggle"
            onClick={() => setIsDark((prev) => !prev)}
            className="btn-lift flex items-center gap-1.5 rounded-full bg-primary-foreground/15 hover:bg-primary-foreground/25 px-3 py-1.5 text-xs font-700 text-primary-foreground transition-colors"
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {isDark ? (
              <>
                <Sun size={13} strokeWidth={2.5} />
                Light
              </>
            ) : (
              <>
                <Moon size={13} strokeWidth={2.5} />
                Dark
              </>
            )}
          </button>

          <a
            href={PHONE_HREF}
            data-ocid="header.phone_link"
            className="btn-lift flex items-center gap-1.5 rounded-xl bg-primary-foreground/15 hover:bg-primary-foreground/25 px-3 py-2 text-sm font-700 text-primary-foreground"
          >
            <Phone size={14} strokeWidth={2.5} />
            {PHONE}
          </a>
        </div>
      </header>

      {/* ── HERO BAND ── */}
      <div className="bg-primary px-5 pb-8 pt-2">
        <p className="text-center text-sm text-primary-foreground/70 font-500 tracking-wide">
          Your trusted travel partner in Muzaffarnagar
        </p>
      </div>

      {/* ── ANIMATED ROAD STRIP ── */}
      <RoadStrip />

      {/* ── CARDS GRID ── */}
      <main className="flex-1 px-4 py-2 -mt-0">
        <div className="mx-auto w-full max-w-[900px]">
          <motion.div
            className="grid grid-cols-1 gap-4 md:grid-cols-2"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* ── 1. CAR BOOKING ── */}
            <BookingCard dataOcid="car_booking.card">
              <CardHeader
                icon={<Car className="h-6 w-6 text-primary" />}
                title="Car Booking"
                subtitle="Comfortable rides for every journey"
              />
              {/* Vehicle type badges */}
              <div className="flex flex-wrap gap-2">
                {["Sedan", "SUV", "Hatchback"].map((type) => (
                  <Badge
                    key={type}
                    className="bg-primary/10 text-primary font-600"
                  >
                    {type}
                  </Badge>
                ))}
              </div>
              {/* Action buttons */}
              <div className="flex flex-wrap gap-3 mt-1">
                <ActionButton
                  href={PHONE_HREF}
                  variant="primary"
                  dataOcid="car_booking.primary_button"
                >
                  <Phone size={15} strokeWidth={2.5} />
                  Call Now
                </ActionButton>
                <ActionButton
                  href={WA_HREF}
                  variant="whatsapp"
                  external
                  dataOcid="car_booking.secondary_button"
                >
                  <SiWhatsapp size={15} />
                  WhatsApp Booking
                </ActionButton>
              </div>
            </BookingCard>

            {/* ── 2. BUS BOOKING ── */}
            <BookingCard dataOcid="bus_booking.card">
              <CardHeader
                icon={<Bus className="h-6 w-6 text-primary" />}
                title="Bus Booking"
                subtitle="All India Bus Service"
              />
              <div className="flex flex-wrap gap-2">
                {["AC Sleeper", "Non-AC", "Volvo", "Mini Bus"].map((type) => (
                  <Badge
                    key={type}
                    className="bg-primary/10 text-primary font-600"
                  >
                    {type}
                  </Badge>
                ))}
              </div>
              <div className="flex flex-wrap gap-3 mt-1">
                <ActionButton
                  href={PHONE_HREF}
                  variant="primary"
                  dataOcid="bus_booking.primary_button"
                >
                  🎟️ Book Now
                </ActionButton>
              </div>
            </BookingCard>

            {/* ── 3. PAYMENT OPTIONS ── */}
            <BookingCard dataOcid="payment.card">
              <CardHeader
                icon={<CreditCard className="h-6 w-6 text-primary" />}
                title="Payment Options"
                subtitle="Fast, secure digital payments"
              />
              {/* Payment brand badges */}
              <div className="flex flex-wrap gap-2">
                <Badge className="bg-primary/10 text-foreground gap-1.5 font-600">
                  <SiGooglepay className="text-[#4285F4]" size={18} />
                  Google Pay
                </Badge>
                <Badge className="bg-primary/10 text-foreground gap-1.5 font-600">
                  <SiPhonepe className="text-[#5f259f]" size={15} />
                  PhonePe
                </Badge>
                <Badge className="bg-primary/10 text-foreground gap-1.5 font-600">
                  <SiPaytm className="text-[#00BAF2]" size={15} />
                  Paytm
                </Badge>
              </div>
              <div className="flex flex-wrap gap-3 mt-1">
                <ActionButton
                  href={UPI_HREF}
                  variant="upi"
                  dataOcid="payment.primary_button"
                >
                  📲 Pay via UPI
                </ActionButton>
              </div>
            </BookingCard>

            {/* ── 4. ADDRESS ── */}
            <BookingCard dataOcid="address.card">
              <CardHeader
                icon={<MapPin className="h-6 w-6 text-primary" />}
                title="Our Location"
                subtitle="Find us in Muzaffarnagar"
              />
              <div className="flex items-start gap-3 rounded-xl bg-secondary/50 p-4">
                <MapPin
                  className="mt-0.5 shrink-0 text-primary"
                  size={18}
                  strokeWidth={2.5}
                />
                <p
                  lang="hi"
                  className="text-base font-600 text-foreground leading-relaxed"
                >
                  वकील रोड, नई मंडी,
                  <br />
                  मुजफ्फरनगर, उत्तर प्रदेश
                </p>
              </div>
              <div className="flex flex-wrap gap-3 mt-1">
                <ActionButton
                  href={GEO_HREF}
                  variant="location"
                  dataOcid="address.primary_button"
                >
                  🗺️ Open Location
                </ActionButton>
              </div>
            </BookingCard>
          </motion.div>
        </div>
      </main>

      {/* ── FOOTER ── */}
      <footer className="bg-primary mt-6 py-5 px-4 text-center shadow-[0_-2px_8px_oklch(0.18_0.1_265/0.15)]">
        <p className="text-sm text-primary-foreground/80 font-500">
          © {new Date().getFullYear()} Vijay Travels | All Rights Reserved
        </p>
        <p className="mt-1 text-xs text-primary-foreground/50">
          Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            className="underline underline-offset-2 hover:text-primary-foreground/80 transition-colors"
            rel="noopener noreferrer"
            target="_blank"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
