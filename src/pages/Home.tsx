import { useMemo, useRef, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  motion,
  useMotionValue,
  useInView,
  useScroll,
  useSpring,
  useTransform,
  useAnimationFrame,
  useMotionTemplate,
  useVelocity,
  AnimatePresence,
  type MotionValue,
} from "framer-motion";
import {
  Compass,
  Store,
  ArrowRight,
  ArrowUpRight,
  Search,
  Quote,
  Star,
  Plus,
  Users,
  Landmark,
  Building2,
  Scroll,
  Leaf,
  Utensils,
  HeartHandshake,
  Route,
  MapPin,
  Coffee,
  ShoppingBag,
  Calendar,
  MousePointerClick,
  ShieldAlert,
} from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { Seo } from "@/components/Seo";
import { CtaOrnament } from "@/components/CtaOrnament";
import { LazyImage } from "@/components/LazyImage";
import { Rating } from "@/components/Rating";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/Reveal";
import { Counter } from "@/components/Counter";
import { SectionHeading, GoldDivider } from "@/components/ui";
import { GalleryLightbox } from "@/components/GalleryLightbox";
import { stats, whyJattari } from "@/data/stats";
import { places } from "@/data/places";
import { getMarketAvailability, markets } from "@/data/markets";
import { projects } from "@/data/projects";
import { testimonials } from "@/data/testimonials";
import {
  galleryItems,
  type GalleryCategory,
  type GallerySize,
} from "@/data/gallery";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";
import { getHeroProjectVisibility, type ProjectVisibility } from "@/pages/ButtonControl";

const iconMap: Record<string, typeof Users> = {
  Users,
  Store,
  Landmark,
  Building2,
  Scroll,
};

const heritageDust = [
  { left: "8%", top: "76%", delay: "0s" },
  { left: "19%", top: "33%", delay: "1.7s" },
  { left: "36%", top: "84%", delay: "3.2s" },
  { left: "61%", top: "21%", delay: "0.9s" },
  { left: "78%", top: "68%", delay: "2.4s" },
  { left: "93%", top: "41%", delay: "4.1s" },
];

const searchItems = [
  ...places.map((place) => ({
    label: place.name,
    type: "Place",
    path: `/explore/${place.slug}`,
    details: `${place.category} · ${place.short}`,
  })),
  ...markets.map((market) => ({
    label: market.name,
    type: "Market",
    path: `/markets-malls/${market.slug}`,
    details: `Market · ${market.address}`,
  })),
  ...projects.map((project) => ({
    label: project.title,
    type: "Project",
    path: `/projects/${project.slug}`,
    details: `Project · ${project.short}`,
  })),
];

export default function Home() {
  const [searchParams] = useSearchParams();
  const [visibility] = useState<ProjectVisibility>(() => getHeroProjectVisibility());
  const [showMap, setShowMap] = useState(() => searchParams.get("showProjects") === "1");

  useEffect(() => {
    if (visibility === "none") return;
    if (searchParams.get("showProjects") === "1") {
      setShowMap(true);
    }
    const openTimer = window.setTimeout(() => {
      setShowMap(true);
    }, 5000);
    const handleToggle = () => setShowMap((prev) => !prev);
    window.addEventListener("open-hero-projects", handleToggle);
    return () => {
      window.clearTimeout(openTimer);
      window.removeEventListener("open-hero-projects", handleToggle);
    };
  }, [visibility, searchParams]);

  useEffect(() => {
    if (!showMap) return;
    const closeTimer = window.setTimeout(() => {
      setShowMap(false);
    }, 5000);
    return () => window.clearTimeout(closeTimer);
  }, [showMap]);

  return (
    <>
      <Seo title="Jattari — Town & Community Portal" path="/" />
      <Hero showMap={showMap && visibility !== "none"} visibility={visibility} />
      <StatsBand />
      <AboutTeaser />
      <ExploreHighlights />
      <MarketsPreview />
      <FeaturedProjects />
      <WhyJattari />
      <Testimonials />
      <Gallery />
      <CtaBanner />
    </>
  );
}

function EmergencyTab({
  open,
  onToggle,
}: {
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      aria-label="Toggle Jattari Projects Map"
      className="fixed right-0 top-1/2 z-40 flex -translate-y-1/2 flex-col items-center gap-2 rounded-l-xl border border-r-0 border-gold/50 bg-royal-deep/95 px-2.5 py-4 text-gold shadow-gold-glow backdrop-blur-md transition hover:bg-gold hover:text-royal-deep hover:pr-3.5"
    >
      <ShieldAlert className="h-5 w-5 shrink-0" />
      <span
        className="text-xs font-bold uppercase tracking-[0.18em]"
        style={{ writingMode: "vertical-rl" }}
      >
        Explore Projects
      </span>
    </button>
  );
}

function Hero({ showMap, visibility }: { showMap: boolean; visibility: ProjectVisibility }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 180]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduced ? 1 : 1.15]);

  const words = ["Discover", "the", "Heart", "of", "Jattari"];

  return (
    <section
      ref={ref}
      className="relative isolate flex min-h-screen items-center overflow-hidden"
    >
      <motion.div
        style={{ y, scale }}
        className="absolute inset-0 -z-10 h-full w-full"
      >
        <video
          autoPlay={!reduced}
          muted
          loop
          playsInline
          preload={reduced ? "none" : "metadata"}
          poster="/images/jattari-fort.jpg"
          aria-hidden="true"
          className="h-full w-full object-cover"
        >
          <source src="/videos/jattari-homepage.mp4" type="video/mp4" />
        </video>
        <div className="hero-gradient absolute inset-0" />
      </motion.div>

      {!reduced && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
          {[
            { left: "12%", top: "24%", delay: "0s" },
            { left: "31%", top: "72%", delay: "1.4s" },
            { left: "54%", top: "19%", delay: "2.8s" },
            { left: "76%", top: "43%", delay: "0.8s" },
            { left: "89%", top: "74%", delay: "2s" },
            { left: "66%", top: "83%", delay: "3.2s" },
          ].map((particle) => (
            <span
              key={particle.left}
              className="hero-particle"
              style={{
                left: particle.left,
                top: particle.top,
                animationDelay: particle.delay,
              }}
            />
          ))}
        </div>
      )}

      <div className="container-x relative z-10 py-32 sm:py-36">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="max-w-3xl lg:col-span-7">
            <h1 className="font-display text-5xl font-bold leading-[1.2] text-cream sm:text-6xl lg:text-7xl">
              {words.map((w, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 30, rotateX: -40 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{
                    duration: 0.7,
                    delay: 0.15 + i * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`mr-3 inline-block ${w === "Heart" ? "shimmer-text" : ""}`}
                >
                  {w}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="mt-6 max-w-xl text-lg text-cream/85"
            >
              A living town in the doab plains — where 14th-century fort ruins,
              bustling bazaars, sacred temples and a community-driven revival
              meet. Explore Jattari 334d.
            </motion.p>

            <HeroSearch />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <Link to="/explore" className="btn-gold">
                <Compass className="h-5 w-5" /> Explore Jattari
              </Link>
              <Link to="/markets-malls" className="btn-outline-white">
                <Store className="h-5 w-5" /> Nearby Markets
              </Link>
            </motion.div>
          </div>

          <div className="lg:col-span-5">
            <AnimatePresence>
              {showMap && (
                <motion.div
                  style={{ transformOrigin: "right center" }}
                  initial={{
                    opacity: 0,
                    clipPath: "inset(0% 0% 0% 100%)",
                    scaleX: 0.92,
                  }}
                  animate={{
                    opacity: 1,
                    clipPath: "inset(0% 0% 0% 0%)",
                    scaleX: 1,
                  }}
                  exit={{
                    opacity: 0,
                    clipPath: "inset(0% 0% 0% 100%)",
                    scaleX: 0.92,
                  }}
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                >
                  <HeroPremiumProjectCard visibility={visibility} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

const mapPins = [
  {
    id: "cafe",
    label: "Cafés & Food",
    icon: Coffee,
    pinPos: "left-[26%] top-[41%]",
  },
  {
    id: "market",
    label: "Markets & Shopping",
    icon: ShoppingBag,
    pinPos: "left-[55%] top-[30%]",
  },
  {
    id: "mela",
    label: "Events & Culture",
    icon: Calendar,
    pinPos: "left-[67%] top-[53%]",
  },
  {
    id: "anugrah-homes",
    label: "Anugrah Homes",
    icon: Building2,
    pinPos: "left-[42%] top-[63%]",
  },
];

const localHighlightPins = [
  {
    id: "anugrah-homes",
    title: "Anugrah Homes",
    subtitle: "Plots · Homes · Investment",
    image: "/images/projects/anugrah-homes.jpg",
    to: "https://www.anugrahhomes.com/",
    icon: Building2,
    pinPos: "left-[42%] top-[63%]",
    cardPos: "right-2 bottom-2 sm:right-0",
  },
];

const premiumHeroProjects = [
  {
    id: 'anugrah-homes',
    badge: 'Premium Residences',
    corridor: 'Jattari · Aligarh Growth Corridor',
    title: 'ANUGRAH HOMES',
    tagline: 'Modern Plotted & Residential Living',
    description:
      'Modern plotted & residential living with expressway connectivity, green avenues and community amenities.',
    tags: ['Expressway Access', 'Modern Infrastructure'],
    image: '/images/projects/anugrah-homes.jpg',
    href: 'https://www.anugrahhomes.com/',
  },
  {
    id: 'skyline-aero-homes',
    badge: 'Premium Residences',
    corridor: 'Yamuna Expressway · Jewar Airport Corridor',
    title: 'SKYLINE AERO HOMES',
    tagline: 'Luxury Plots Near Jewar Airport',
    description:
      'Gated plotted township near Noida International Airport with wide roads, landscaped greens and 24/7 security.',
    tags: ['Near Jewar Airport', 'Gated Township'],
    image: '/images/projects/skyline-aero-homes.jpg',
    href: 'https://www.skylineaerohomes.com/',
  },
];

function HeroPremiumProjectCard({ visibility }: { visibility: ProjectVisibility }) {
  const visibleProjects = useMemo(() => {
    if (visibility === 'anugrah') return premiumHeroProjects.filter((p) => p.id === 'anugrah-homes');
    if (visibility === 'skyline') return premiumHeroProjects.filter((p) => p.id === 'skyline-aero-homes');
    return premiumHeroProjects;
  }, [visibility]);

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (visibleProjects.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % visibleProjects.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [visibleProjects.length]);

  const current = visibleProjects[activeIndex % visibleProjects.length] ?? visibleProjects[0];

  return (
    <div className="mx-auto w-full max-w-[380px] overflow-hidden rounded-2xl border border-gold/70 bg-[#0d213f]/95 shadow-[0_24px_60px_rgba(0,0,0,0.75)] backdrop-blur-md lg:ml-auto lg:mr-0">
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          style={{ transformOrigin: 'right center' }}
          initial={{ opacity: 0, clipPath: 'inset(0% 0% 0% 100%)', scaleX: 0.92 }}
          animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', scaleX: 1 }}
          exit={{ opacity: 0, clipPath: 'inset(0% 0% 0% 100%)', scaleX: 0.92 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Top Header */}
          <div className="px-6 pb-4 pt-5 text-center">
            <div className="flex items-center justify-center gap-3">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold/70" />
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-gradient px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-royal-deep shadow">
                <Building2 className="h-3.5 w-3.5" />
                {current.badge}
              </span>
              <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold/70" />
            </div>
            <p className="mt-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-cream/85">
              {current.corridor}
            </p>
          </div>

          {/* Full-width Project Image */}
          <div className="relative h-44 w-full border-y border-gold/60 sm:h-48">
            <img
              src={current.image}
              alt={current.title}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Bottom Content */}
          <div className="p-6">
            <h2 className="font-display text-3xl font-bold tracking-wide text-gold">
              {current.title}
            </h2>
            <p className="mt-1 font-display text-lg font-semibold text-cream">
              {current.tagline}
            </p>
            <p className="mt-2.5 text-xs leading-relaxed text-cream/75 sm:text-sm">
              {current.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {current.tags.map((tag, idx) => (
                <span
                  key={tag}
                  className={`rounded-full border px-3 py-1 text-[11px] font-medium ${
                    idx === 0
                      ? 'border-gold/70 text-gold'
                      : 'border-cream/25 text-cream/80'
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-5 flex items-center justify-between">
              <a
                href={current.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-gold-gradient px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-royal-deep shadow-gold-glow transition hover:brightness-110"
              >
                Explore Project
                <ArrowUpRight className="h-4 w-4" />
              </a>

              {visibleProjects.length > 1 && (
                <div className="flex items-center gap-2">
                  {visibleProjects.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      aria-label={`Show ${item.title}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`h-2 rounded-full transition-all ${
                        idx === activeIndex ? 'w-6 bg-gold' : 'w-2 bg-cream/30 hover:bg-cream/50'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function HeroLocalHighlightsMap() {
  const [activeId, setActiveId] = useState<string>("anugrah-homes");

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.5 }}
      className="relative mx-auto w-full max-w-xl lg:ml-auto lg:mr-0"
    >
      {/* Header */}
      <div className="mb-4 text-center">
        <div className="flex items-center justify-center gap-3">
          <span className="hidden h-px w-10 bg-gradient-to-r from-transparent to-gold/70 sm:block" />
          <div className="inline-flex items-center gap-2">
            <MapPin className="h-5 w-5 text-gold drop-shadow-[0_0_8px_rgba(245,197,66,0.8)]" />
            <h2 className="font-display text-lg font-bold tracking-wide text-cream sm:text-xl">
              Projects in Jattari
            </h2>
          </div>
          <span className="hidden h-px w-10 bg-gradient-to-l from-transparent to-gold/70 sm:block" />
        </div>
        <p className="mt-1 text-xs text-cream/75 sm:text-sm">
          Residential townships, expressway corridors, and upcoming developments
          — all across Jattari.
        </p>
      </div>

      {/* Interactive 3D-style Map + Floating Sponsored Card */}
      <div className="relative h-[380px] w-full sm:h-[420px]">
        {/* Stylized Glowing 3D Map SVG */}
        <svg
          viewBox="0 0 540 380"
          className="h-full w-full drop-shadow-[0_26px_45px_rgba(0,0,0,0.85)]"
          style={{ transform: "perspective(950px) rotateX(16deg)" }}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="mapFill" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1e3a5f" stopOpacity="0.95" />
              <stop offset="50%" stopColor="#13233d" stopOpacity="0.97" />
              <stop offset="100%" stopColor="#091121" stopOpacity="0.99" />
            </linearGradient>
            <linearGradient id="mapEdge" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#b4831d" />
              <stop offset="50%" stopColor="#f5c542" />
              <stop offset="100%" stopColor="#9e7114" />
            </linearGradient>
            <pattern
              id="mapGrid"
              width="24"
              height="24"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 24 0 L 0 0 0 24"
                fill="none"
                stroke="#f5c542"
                strokeOpacity="0.08"
                strokeWidth="0.8"
              />
            </pattern>
            <filter id="goldGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4.5" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* 3D Extruded Base */}
          <path
            d="M72,185 C62,168 85,152 108,142 C125,134 128,114 152,106 C178,98 194,110 218,98 C245,84 275,88 302,104 C326,118 352,96 382,102 C412,108 424,132 452,146 C474,158 476,182 458,202 C442,218 446,242 422,258 C396,274 366,266 338,282 C310,298 274,308 242,296 C214,285 186,294 158,278 C134,264 106,262 88,242 C72,224 82,202 72,185 Z"
            transform="translate(0, 14)"
            fill="#060b16"
            stroke="url(#mapEdge)"
            strokeOpacity="0.5"
            strokeWidth="1.5"
          />

          {/* Main Map Surface */}
          <path
            d="M72,185 C62,168 85,152 108,142 C125,134 128,114 152,106 C178,98 194,110 218,98 C245,84 275,88 302,104 C326,118 352,96 382,102 C412,108 424,132 452,146 C474,158 476,182 458,202 C442,218 446,242 422,258 C396,274 366,266 338,282 C310,298 274,308 242,296 C214,285 186,294 158,278 C134,264 106,262 88,242 C72,224 82,202 72,185 Z"
            fill="url(#mapFill)"
            stroke="#f5c542"
            strokeWidth="2.5"
            filter="url(#goldGlow)"
          />

          {/* Subtle Topographic Grid Overlay */}
          <path
            d="M72,185 C62,168 85,152 108,142 C125,134 128,114 152,106 C178,98 194,110 218,98 C245,84 275,88 302,104 C326,118 352,96 382,102 C412,108 424,132 452,146 C474,158 476,182 458,202 C442,218 446,242 422,258 C396,274 366,266 338,282 C310,298 274,308 242,296 C214,285 186,294 158,278 C134,264 106,262 88,242 C72,224 82,202 72,185 Z"
            fill="url(#mapGrid)"
          />

          {/* Dashed Roads / Connections */}
          <g
            stroke="#f5c542"
            strokeOpacity="0.5"
            strokeWidth="1.5"
            strokeDasharray="5 5"
            fill="none"
          >
            <path d="M140,165 Q230,130 305,125" />
            <path d="M140,165 Q195,215 235,245" />
            <path d="M305,125 Q350,165 370,205" />
            <path d="M235,245 Q310,235 370,205" />
            <path d="M195,120 L295,260" />
          </g>

          {/* Center Town Label */}
          <text
            x="255"
            y="198"
            textAnchor="middle"
            className="fill-cream font-display text-[26px] font-bold tracking-wide"
            style={{ textShadow: "0 3px 12px rgba(0,0,0,0.9)" }}
          >
            Jattari
          </text>
        </svg>

        {/* Map Pins (Teardrop with Concentric Glow Rings) */}
        {mapPins.map((item) => {
          const Icon = item.icon;
          const isActive = activeId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveId(item.id)}
              onMouseEnter={() => setActiveId(item.id)}
              aria-label={item.label}
              className={`group absolute z-10 -translate-x-1/2 -translate-y-full transition-transform duration-300 ${item.pinPos} ${
                isActive ? "scale-110" : "hover:scale-105"
              }`}
            >
              {/* Concentric glowing rings on the map surface */}
              <span className="pointer-events-none absolute left-1/2 top-full -mt-1.5 h-5 w-12 -translate-x-1/2 rounded-full border border-gold/55 bg-gold/25 blur-[1px]" />
              <span className="pointer-events-none absolute left-1/2 top-full -mt-0.5 h-3 w-7 -translate-x-1/2 rounded-full bg-gold/70 blur-[3px]" />

              {/* Teardrop Pin */}
              <div className="relative flex h-11 w-11 items-center justify-center">
                <svg
                  viewBox="0 0 44 54"
                  className="h-12 w-10 drop-shadow-[0_6px_14px_rgba(245,197,66,0.55)]"
                >
                  <defs>
                    <linearGradient
                      id={`pin-${item.id}`}
                      x1="0%"
                      y1="0%"
                      x2="0%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#2a2210" />
                      <stop offset="100%" stopColor="#14110a" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M22,2 C10.95,2 2,10.95 2,22 C2,36.5 22,52 22,52 C22,52 42,36.5 42,22 C42,10.95 33.05,2 22,2 Z"
                    fill={`url(#pin-${item.id})`}
                    stroke="#f5c542"
                    strokeWidth="2.5"
                  />
                </svg>
                <Icon className="absolute top-2.5 h-4 w-4 text-gold" />
              </div>
            </button>
          );
        })}

        {/* Floating Sponsored Cards */}
        {localHighlightPins.map((item) => {
          const isActive = activeId === item.id;
          return (
            <a
              key={item.id}
              href={item.to}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setActiveId(item.id)}
              className={`absolute z-20 w-[185px] overflow-hidden rounded-xl border bg-royal-deep/90 backdrop-blur-md transition-all duration-300 sm:w-[210px] ${
                item.cardPos
              } ${
                isActive
                  ? "border-gold shadow-[0_0_22px_rgba(245,197,66,0.35)] scale-[1.03]"
                  : "border-gold/40 opacity-90 hover:border-gold hover:opacity-100"
              }`}
            >
              <div className="relative h-16 w-full overflow-hidden sm:h-20">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-royal-deep via-royal-deep/20 to-transparent" />
                <span className="absolute right-2 top-2 rounded-full bg-gold px-2 py-0.5 text-[10px] font-bold text-royal-deep shadow">
                  Sponsored
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 px-3 py-2">
                <div className="min-w-0">
                  <p className="truncate font-display text-xs font-bold text-cream sm:text-sm">
                    {item.title}
                  </p>
                  <p className="truncate text-[10px] text-cream/70">
                    {item.subtitle}
                  </p>
                </div>
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold text-royal-deep transition-transform group-hover:translate-x-0.5">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </a>
          );
        })}
      </div>

      {/* Bottom Tap to Explore Pill */}
      <div className="mt-2 flex justify-center">
        <Link
          to="/explore"
          className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-royal-deep/80 px-5 py-2 text-xs font-semibold text-cream shadow-[0_0_18px_rgba(245,197,66,0.2)] backdrop-blur-md transition hover:border-gold hover:bg-royal-deep sm:text-sm"
        >
          <MousePointerClick className="h-4 w-4 text-gold" />
          Tap to explore
        </Link>
      </div>
    </motion.div>
  );
}

function HeroSearch() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const matches = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return [];
    return searchItems
      .filter((item) =>
        `${item.label} ${item.type} ${item.type}s ${item.details}`
          .toLowerCase()
          .includes(term),
      )
      .slice(0, 5);
  }, [query]);

  const goTo = (path: string) => {
    setOpen(false);
    setQuery("");
    navigate(path);
  };

  return (
    <div
      className="relative mt-8 max-w-2xl"
      onBlur={(event) => {
        if (
          !event.currentTarget.contains(
            event.relatedTarget instanceof Node ? event.relatedTarget : null,
          )
        ) {
          setOpen(false);
        }
      }}
    >
      <form
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          if (matches[0]) goTo(matches[0].path);
          else setOpen(true);
        }}
        className="glass-gold flex items-center gap-2 rounded-2xl p-2 shadow-[0_16px_40px_rgba(11,31,75,0.2)]"
      >
        <Search className="ml-3 h-5 w-5 shrink-0 text-gold" />
        <input
          type="search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          placeholder="Search places, markets, projects"
          aria-label="Search places, markets, and projects"
          aria-expanded={open && query.trim().length > 0}
          aria-controls="hero-search-results"
          autoComplete="off"
          className="min-w-0 flex-1 bg-transparent px-2 py-3 text-sm text-cream outline-none placeholder:text-cream/60 sm:text-base"
        />
        <button
          type="submit"
          className="btn-gold !rounded-xl !px-4 !py-3"
          aria-label="Search"
        >
          <Search className="h-4 w-4 sm:hidden" />
          <span className="hidden sm:inline">Search</span>
        </button>
      </form>

      {open && query.trim() && (
        <div
          id="hero-search-results"
          role="listbox"
          className="absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-2xl border border-gold/30 bg-royal-deep/95 p-2 shadow-2xl backdrop-blur-xl"
        >
          {matches.length > 0 ? (
            matches.map((item) => (
              <button
                key={item.path}
                type="button"
                role="option"
                aria-selected="false"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => goTo(item.path)}
                className="flex w-full items-center justify-between gap-4 rounded-xl px-4 py-3 text-left transition hover:bg-white/10"
              >
                <span className="min-w-0">
                  <span className="block truncate font-semibold text-cream">
                    {item.label}
                  </span>
                  <span className="mt-0.5 block truncate text-xs text-cream/60">
                    {item.details}
                  </span>
                </span>
                <span className="shrink-0 text-xs uppercase tracking-wider text-gold">
                  {item.type}
                </span>
              </button>
            ))
          ) : (
            <p className="px-4 py-3 text-sm text-cream/70">
              No matches found. Try another search.
            </p>
          )}
        </div>
      )}
    </div>
  );
}

function StatsBand() {
  return (
    <section
      id="stats"
      className="relative overflow-hidden bg-maroon-gradient py-14"
    >
      <div className="pointer-events-none absolute inset-0 opacity-20">
        <div className="absolute left-1/4 top-0 h-40 w-40 rounded-full bg-gold blur-3xl animate-aurora" />
        <div
          className="absolute right-1/4 bottom-0 h-40 w-40 rounded-full bg-gold blur-3xl animate-aurora"
          style={{ animationDelay: "4s" }}
        />
      </div>
      <div className="container-x relative">
        <StaggerGroup className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-5">
          {stats.map((s) => {
            const Icon = iconMap[s.icon] || Users;
            return (
              <StaggerItem key={s.label} className="text-center">
                <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl border border-gold/40 bg-white/10 text-gold">
                  <Icon className="h-6 w-6" />
                </div>
                <p className="font-display text-3xl font-bold text-cream sm:text-4xl">
                  <Counter value={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-1 text-sm text-cream/75">{s.label}</p>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}

type AboutImageLayerProps = {
  positionClass: string;
  src: string;
  alt: string;
  scrollY: MotionValue<number>;
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
  index: number;
  reducedMotion: boolean;
};

function AboutImageLayer({
  positionClass,
  src,
  alt,
  scrollY,
  mouseX,
  mouseY,
  index,
  reducedMotion,
}: AboutImageLayerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <motion.div
      ref={ref}
      className={`about-image-scroll-layer ${positionClass}`}
      style={{ y: scrollY }}
    >
      <motion.div
        className="about-image-mouse-layer"
        style={{ x: mouseX, y: mouseY }}
      >
        <motion.div
          className="about-image-frame"
          initial={
            reducedMotion ? { opacity: 0 } : { clipPath: "inset(100% 0 0 0)" }
          }
          animate={
            reducedMotion
              ? { opacity: isInView ? 1 : 0 }
              : { clipPath: isInView ? "inset(0% 0 0 0)" : "inset(100% 0 0 0)" }
          }
          transition={{
            duration: reducedMotion ? 0.35 : 1,
            delay: reducedMotion || !isInView ? 0 : index * 0.25,
            ease: [0.2, 0.8, 0.2, 1],
          }}
        >
          <motion.div
            className="about-image-ken-burns"
            initial={reducedMotion ? false : { scale: 1.08 }}
            animate={{ scale: reducedMotion || !isInView ? 1.08 : 1 }}
            transition={{
              duration: reducedMotion ? 0 : 8,
              delay: reducedMotion || !isInView ? 0 : index * 0.25,
              ease: [0.2, 0.8, 0.2, 1],
            }}
          >
            <LazyImage
              src={src}
              alt={alt}
              aspect="h-full w-full"
              className="h-full w-full"
              imgClassName="about-image-object"
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

function AboutTeaser() {
  const reducedMotion = usePrefersReducedMotion();
  const [desktopMotionEnabled, setDesktopMotionEnabled] = useState(false);
  const compositionRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLOListElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const copyInView = useInView(copyRef, { once: true, amount: 0.25 });
  const timelineInView = useInView(timelineRef, { once: true, amount: 0.25 });
  const pointerXBase = useMotionValue(0);
  const pointerYBase = useMotionValue(0);
  const pointerX = useSpring(pointerXBase, { stiffness: 90, damping: 22 });
  const pointerY = useSpring(pointerYBase, { stiffness: 90, damping: 22 });
  const ctaXBase = useMotionValue(0);
  const ctaYBase = useMotionValue(0);
  const ctaX = useSpring(ctaXBase, { stiffness: 260, damping: 18 });
  const ctaY = useSpring(ctaYBase, { stiffness: 260, damping: 18 });
  const { scrollYProgress } = useScroll({
    target: compositionRef,
    offset: ["start end", "end start"],
  });
  const canParallax = desktopMotionEnabled && !reducedMotion;
  const fortScrollY = useTransform(
    scrollYProgress,
    [0, 1],
    canParallax ? [20, -20] : [0, 0],
  );
  const lakeScrollY = useTransform(
    scrollYProgress,
    [0, 1],
    canParallax ? [-12, 12] : [0, 0],
  );
  const bazaarScrollY = useTransform(
    scrollYProgress,
    [0, 1],
    canParallax ? [24, -24] : [0, 0],
  );
  const fortMouseX = useTransform(pointerX, (value) => value * 10);
  const fortMouseY = useTransform(pointerY, (value) => value * 10);
  const lakeMouseX = useTransform(pointerX, (value) => value * -16);
  const lakeMouseY = useTransform(pointerY, (value) => value * -16);
  const bazaarMouseX = useTransform(pointerX, (value) => value * 22);
  const bazaarMouseY = useTransform(pointerY, (value) => value * 22);
  const badgeMouseX = useTransform(pointerX, (value) => value * -6);
  const badgeMouseY = useTransform(pointerY, (value) => value * -6);

  useEffect(() => {
    const media = window.matchMedia(
      "(min-width: 768px) and (hover: hover) and (pointer: fine)",
    );
    const update = () => setDesktopMotionEnabled(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const onCompositionMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!canParallax || !compositionRef.current) return;
    const bounds = compositionRef.current.getBoundingClientRect();
    pointerXBase.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 2);
    pointerYBase.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 2);
  };

  const onCompositionMouseLeave = () => {
    pointerXBase.set(0);
    pointerYBase.set(0);
  };

  const onCtaMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!canParallax || !ctaRef.current) return;
    const bounds = ctaRef.current.getBoundingClientRect();
    ctaXBase.set((event.clientX - (bounds.left + bounds.width / 2)) * 0.18);
    ctaYBase.set((event.clientY - (bounds.top + bounds.height / 2)) * 0.18);
  };

  const resetCtaMagnet = () => {
    ctaXBase.set(0);
    ctaYBase.set(0);
  };

  const imageLayers = [
    {
      id: "fort",
      positionClass: "about-image-fort",
      src: "/images/jattari-fort.jpg",
      alt: "Stone archway and historic walls at Jattari Fort Ruins",
      scrollY: fortScrollY,
      mouseX: fortMouseX,
      mouseY: fortMouseY,
    },
    {
      id: "lake",
      positionClass: "about-image-lake",
      src: "/images/jattari-lake.jpg",
      alt: "Birds over the revived Jattari lake and wetland",
      scrollY: lakeScrollY,
      mouseX: lakeMouseX,
      mouseY: lakeMouseY,
    },
    {
      id: "bazaar",
      positionClass: "about-image-bazaar",
      src: "/images/chaat-galli.jpg",
      alt: "Vendors and shoppers along Jattari’s lively Chaat Galli bazaar",
      scrollY: bazaarScrollY,
      mouseX: bazaarMouseX,
      mouseY: bazaarMouseY,
    },
  ];

  const timeline = [
    "14th-century fort ruins and a signed 2 km heritage trail",
    "A revived wetland hosting 40+ migratory bird species",
    "Cooperatives, skill programmes and a volunteer heritage society",
  ];

  return (
    <section className="about-teaser-section relative bg-cream py-24">
      <div className="about-story-mandala" aria-hidden="true">
        <svg viewBox="0 0 700 700" fill="none">
          <g stroke="currentColor" strokeWidth="1.2">
            <circle cx="350" cy="350" r="118" />
            <circle cx="350" cy="350" r="188" />
            <circle cx="350" cy="350" r="270" />
            {Array.from({ length: 12 }, (_, index) => (
              <path
                key={index}
                d="M350 80 C405 145 405 225 350 280 C295 225 295 145 350 80Z"
                transform={`rotate(${index * 30} 350 350)`}
              />
            ))}
          </g>
        </svg>
      </div>

      {!reducedMotion && (
        <div className="about-gold-dust" aria-hidden="true">
          {heritageDust.map((particle) => (
            <span
              key={particle.left}
              className="about-gold-particle"
              style={{
                left: particle.left,
                top: particle.top,
                animationDelay: particle.delay,
              }}
            />
          ))}
        </div>
      )}

      <div className="container-x about-teaser-layout">
        <div
          ref={compositionRef}
          className="about-image-composition"
          onMouseMove={onCompositionMouseMove}
          onMouseLeave={onCompositionMouseLeave}
        >
          <div className="about-image-canvas">
            {imageLayers.map((layer, index) => (
              <AboutImageLayer
                key={layer.id}
                {...layer}
                index={index}
                reducedMotion={reducedMotion}
              />
            ))}
          </div>
          <motion.div
            className="about-heritage-badge"
            style={{ x: badgeMouseX, y: badgeMouseY }}
            role="img"
            aria-label="700 plus years of heritage"
          >
            <motion.svg
              className="about-heritage-ring"
              viewBox="0 0 160 160"
              initial={reducedMotion ? false : { rotate: 0 }}
              animate={reducedMotion ? { rotate: 0 } : { rotate: 360 }}
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : { duration: 18, repeat: Infinity, ease: "linear" }
              }
              aria-hidden="true"
            >
              <defs>
                <path
                  id="about-heritage-ring-path"
                  d="M80 80m-61 0a61 61 0 1 1 122 0a61 61 0 1 1-122 0"
                />
              </defs>
              <text>
                <textPath href="#about-heritage-ring-path" startOffset="0%">
                  700+ YEARS OF HERITAGE • 700+ YEARS OF HERITAGE •
                </textPath>
              </text>
            </motion.svg>
            <span className="about-heritage-count">
              <Counter value={700} suffix="+" duration={1600} />
            </span>
          </motion.div>
        </div>

        <div ref={copyRef} className="about-teaser-copy">
          <span className="about-story-label">Our story</span>
          <h2 className="about-story-heading">
            <span className="about-heading-mask">
              <motion.span
                initial={reducedMotion ? { opacity: 0 } : { y: "110%" }}
                animate={
                  reducedMotion
                    ? { opacity: copyInView ? 1 : 0 }
                    : {
                        opacity: copyInView ? 1 : 0,
                        y: copyInView ? 0 : "110%",
                      }
                }
                transition={{
                  duration: reducedMotion ? 0.35 : 0.8,
                  ease: [0.2, 0.8, 0.2, 1],
                }}
              >
                A town where
              </motion.span>
            </span>
            <span className="about-heading-mask">
              <motion.span
                className="gold-text about-heading-shimmer"
                initial={
                  reducedMotion
                    ? { opacity: 0 }
                    : { y: "110%", backgroundPosition: "0% 50%" }
                }
                animate={
                  reducedMotion
                    ? { opacity: copyInView ? 1 : 0 }
                    : {
                        y: copyInView ? 0 : "110%",
                        backgroundPosition: copyInView ? "100% 50%" : "0% 50%",
                      }
                }
                transition={{
                  duration: reducedMotion ? 0.35 : 0.9,
                  delay: reducedMotion ? 0 : 0.15,
                  ease: [0.2, 0.8, 0.2, 1],
                }}
              >
                heritage lives on
              </motion.span>
            </span>
          </h2>
          <motion.svg
            className="about-story-divider"
            viewBox="0 0 240 24"
            fill="none"
            aria-hidden="true"
          >
            <motion.path
              d="M120 12H4"
              initial={reducedMotion ? false : { pathLength: 0 }}
              animate={
                reducedMotion || copyInView
                  ? { pathLength: 1 }
                  : { pathLength: 0 }
              }
              transition={{
                duration: reducedMotion ? 0 : 0.8,
                ease: "easeOut",
              }}
            />
            <path d="M120 5L127 12L120 19L113 12L120 5Z" fill="currentColor" />
            <motion.path
              d="M120 12H236"
              initial={reducedMotion ? false : { pathLength: 0 }}
              animate={
                reducedMotion || copyInView
                  ? { pathLength: 1 }
                  : { pathLength: 0 }
              }
              transition={{
                duration: reducedMotion ? 0 : 0.8,
                ease: "easeOut",
              }}
            />
          </motion.svg>
          <p className="about-story-description">
            Founded by Jat clans in the medieval doab plains, Jattari grew
            around a stone fort, a sacred pond and a bazaar that still trades
            today. Now it is writing its next chapter: reviving its lake, going
            solar, and putting its old quarters on the cultural map.
          </p>
        </div>

        <ol ref={timelineRef} className="about-story-timeline">
          <motion.li
            className="about-timeline-line"
            initial={reducedMotion ? false : { scaleY: 0 }}
            animate={{ scaleY: reducedMotion || timelineInView ? 1 : 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.8, ease: "easeOut" }}
            aria-hidden="true"
          />
          {timeline.map((item, index) => (
            <li key={item} className="about-timeline-item">
              <motion.span
                className="about-timeline-node"
                initial={
                  reducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0, rotate: 45 }
                }
                animate={
                  reducedMotion
                    ? { opacity: timelineInView ? 1 : 0 }
                    : {
                        opacity: timelineInView ? 1 : 0,
                        scale: timelineInView ? 1 : 0,
                        rotate: 45,
                      }
                }
                transition={
                  reducedMotion
                    ? { duration: 0.3, delay: index * 0.12 }
                    : {
                        type: "spring",
                        stiffness: 320,
                        damping: 18,
                        delay: 0.8 + index * 0.25,
                      }
                }
                aria-hidden="true"
              />
              <motion.span
                className="about-timeline-copy"
                initial={
                  reducedMotion ? { opacity: 0 } : { opacity: 0, x: -14 }
                }
                animate={{
                  opacity: timelineInView ? 1 : 0,
                  x: reducedMotion || timelineInView ? 0 : -14,
                }}
                transition={{
                  duration: reducedMotion ? 0.3 : 0.45,
                  delay: reducedMotion ? index * 0.12 : 0.8 + index * 0.25,
                  ease: "easeOut",
                }}
              >
                {item}
              </motion.span>
            </li>
          ))}
        </ol>

        <div className="about-teaser-cta">
          <motion.div
            ref={ctaRef}
            className="about-cta-magnet"
            style={{ x: ctaX, y: ctaY }}
            onMouseMove={onCtaMouseMove}
            onMouseLeave={resetCtaMagnet}
          >
            <Link to="/jattari-334d" className="btn-maroon about-story-link">
              Read about Jattari 334d <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ExploreHighlights() {
  const attractions = places.slice(0, 5);
  const [active, setActive] = useState(0);

  return (
    <section className="bg-white pt-24 dark:bg-royal-deep/40">
      <div className="container-x pb-12">
        <SectionHeading
          eyebrow="Explore"
          title={
            <>
              Top <span className="gold-text">Attractions</span> in Jattari
            </>
          }
          subtitle="Heritage ruins, sacred shrines, a serene wetland and an unforgettable food street — start your journey here."
        />
      </div>
      <div className="attraction-panels" onMouseLeave={() => setActive(0)}>
        {attractions.map((place, index) => (
          <Link
            to={`/explore/${place.slug}`}
            key={place.slug}
            className={`attraction-panel ${active === index ? "is-active" : ""}`}
            style={{ backgroundImage: `url("${place.image}")` }}
            onMouseEnter={() => setActive(index)}
            onFocus={() => setActive(index)}
          >
            <div className="attraction-shade" />
            <span className="attraction-number">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="attraction-vertical-title">{place.name}</span>
            <div className="attraction-copy">
              <span className="image-kicker">{place.category}</span>
              <h3 className="font-display">{place.name}</h3>
              <p>{place.short}</p>
              {place.rating !== undefined && (
                <span className="attraction-meta">
                  {place.rating.toFixed(1)} ★
                </span>
              )}
              <span className="editorial-link">
                Explore <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </Link>
        ))}
      </div>
      <div className="container-x py-10 text-center">
        <Link to="/explore" className="editorial-link">
          View all places <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}

function MarketsPreview() {
  return (
    <section
      id="markets-preview"
      className="bg-cream/60 pt-24 dark:bg-royal-deep/30"
    >
      <div className="container-x pb-12">
        <SectionHeading
          eyebrow="Nearby"
          title={
            <>
              Markets & <span className="gold-text">Malls</span>
            </>
          }
          subtitle="From a centuries-old bazaar to modern malls and a Sunday farmers market."
        />
      </div>
      <ScrollStory
        slides={markets.slice(0, 5).map((market) => ({
          title: market.name,
          image: market.image,
          category: market.type,
          status: `${market.rating === undefined ? "Not rated" : `${market.rating.toFixed(1)} ★`}  ·  ${getMarketAvailability(market).label}`,
          description: market.description,
          href: `/markets-malls/${market.slug}`,
        }))}
        label="Market stories"
      />
      <div className="container-x py-10 text-center">
        <Link to="/markets-malls" className="editorial-link">
          All markets & malls <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}

function FeaturedProjects() {
  const reducedMotion = usePrefersReducedMotion();
  const positions = [
    { left: "50%", transform: "translateX(-50%)", zIndex: 30, opacity: 1 },
    {
      left: "0",
      transform: "scale(0.86) rotate(-4deg)",
      zIndex: 10,
      opacity: 0.72,
    },
    {
      right: "0",
      transform: "scale(0.86) rotate(4deg)",
      zIndex: 20,
      opacity: 0.72,
    },
  ];

  return (
    <section
      id="featured-projects"
      className="bg-white pt-24 dark:bg-royal-deep/40"
    >
      <div className="container-x pb-12">
        <SectionHeading
          eyebrow="Development"
          title={
            <>
              Featured <span className="gold-text">Projects</span>
            </>
          }
          subtitle="Smart roads, rooftop solar, a revived lake and community cooperatives shaping Jattari's future."
        />
        <div className="project-stack-deck mt-12">
          {projects.slice(0, 3).map((project, index) => {
            const position = positions[index];
            return (
              <motion.article
                key={project.slug}
                className="project-stack-card"
                style={{
                  left: position.left,
                  right: position.right,
                  zIndex: position.zIndex,
                  transform: position.transform,
                  opacity: position.opacity,
                }}
                initial={reducedMotion ? false : { opacity: 0 }}
                whileInView={
                  reducedMotion ? undefined : { opacity: position.opacity }
                }
                viewport={
                  reducedMotion ? undefined : { once: true, amount: 0.2 }
                }
                transition={{
                  duration: 0.55,
                  delay: reducedMotion ? 0 : index * 0.12,
                }}
              >
                <Link
                  to={`/projects/${project.slug}`}
                  aria-label={`View ${project.title}`}
                >
                  <div className="absolute inset-0">
                    <LazyImage
                      src={project.image}
                      alt={project.title}
                      aspect="h-full w-full"
                      className="h-full w-full"
                      imgClassName="project-stack-image"
                    />
                  </div>
                  <div className="project-stack-overlay" />
                  <div className="project-stack-copy">
                    <span className="image-kicker">
                      {project.category} <span className="text-gold">·</span>{" "}
                      {project.status}
                    </span>
                    <h3 className="mt-3 font-display text-3xl font-semibold leading-tight text-white sm:text-4xl">
                      {project.title}
                    </h3>
                    <p className="mt-3 line-clamp-3 text-sm text-white/85">
                      {project.short}
                    </p>
                    <div className="mt-5 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-white/80">
                      <span>Progress</span>
                      <span>{project.progress}%</span>
                    </div>
                    <div className="mt-2 h-px bg-white/40">
                      <div
                        className="h-full bg-gold"
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                    <span className="editorial-link mt-5 text-gold-bright">
                      View Details <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </motion.article>
            );
          })}
        </div>
      </div>
      <div className="container-x py-10 text-center">
        <Link to="/projects" className="editorial-link">
          All projects <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}

interface StorySlide {
  title: string;
  image: string;
  category: string;
  status: string;
  description: string;
  href: string;
  progress?: number;
}

function ScrollStory({
  slides,
  label,
}: {
  slides: StorySlide[];
  label: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", `${(-100 * (slides.length - 1)) / slides.length}%`],
  );
  const barScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      ref={ref}
      aria-label={label}
      className={`story-scroll ${reduced ? "story-reduced" : ""}`}
      style={{ height: reduced ? undefined : `${slides.length * 100}vh` }}
    >
      <div className="story-sticky">
        <motion.div className="story-track" style={{ x: reduced ? 0 : x }}>
          {slides.map((slide) => (
            <article key={slide.href} className="story-slide">
              <img
                src={slide.image}
                alt=""
                className="story-slide-image"
                loading="lazy"
                decoding="async"
              />
              <div className="story-slide-overlay" />
              <div className="story-slide-copy">
                <span className="image-kicker">
                  {slide.category} <span className="text-gold">·</span>{" "}
                  {slide.status}
                </span>
                <h3 className="font-display">{slide.title}</h3>
                <p>{slide.description}</p>
                {slide.progress !== undefined && (
                  <div className="story-progress">
                    <span>Progress</span>
                    <span>{slide.progress}%</span>
                    <div className="story-progress-track">
                      <i style={{ width: `${slide.progress}%` }} />
                    </div>
                  </div>
                )}
                <Link to={slide.href} className="editorial-link">
                  View Details <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <Link
                to={slide.href}
                aria-label={`View ${slide.title}`}
                className="story-slide-hitarea"
              />
            </article>
          ))}
        </motion.div>
        <div className="story-scroll-progress" aria-hidden="true">
          <motion.span style={{ scaleX: reduced ? 0 : barScale }} />
        </div>
      </div>
    </section>
  );
}

const whyIconMap: Record<string, typeof Users> = {
  Landmark,
  Store,
  Leaf,
  Utensils,
  HeartHandshake,
  Route,
};

const whyOrbitPositionClasses = [
  "why-orbit-button-1",
  "why-orbit-button-2",
  "why-orbit-button-3",
  "why-orbit-button-4",
  "why-orbit-button-5",
  "why-orbit-button-6",
];

function WhyJattari() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = usePrefersReducedMotion();
  const reasonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeReason = whyJattari[activeIndex];
  const ActiveIcon = whyIconMap[activeReason.icon] || Star;

  return (
    <section className="why-medallion-section">
      <div className="container-x relative z-10 flex min-h-screen flex-col justify-center py-16 sm:py-20">
        <header className="text-center">
          <span className="section-eyebrow mx-auto text-gold-dark">
            Why Jattari
          </span>
          <h2 className="mt-2 font-display text-4xl font-bold leading-tight text-royal-deep sm:text-5xl lg:text-6xl">
            A town worth <span className="gold-text">discovering</span>
          </h2>
          <motion.svg
            className="mx-auto mt-5 block h-7 w-56 text-gold-dark"
            viewBox="0 0 224 28"
            fill="none"
            aria-hidden="true"
          >
            <motion.path
              d="M4 14H101M123 14H220"
              stroke="currentColor"
              strokeWidth="1"
              initial={reducedMotion ? false : { pathLength: 0 }}
              whileInView={reducedMotion ? undefined : { pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
            <path d="M112 7L119 14L112 21L105 14L112 7Z" fill="currentColor" />
          </motion.svg>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-charcoal/75 sm:text-lg">
            Six reasons this doab-plains town deserves a spot on your itinerary.
          </p>
        </header>

        <div className="why-medallion-stage">
          <div className="why-medallion-glow" aria-hidden="true" />
          <div className="why-mandala" aria-hidden="true">
            <svg viewBox="0 0 800 800" fill="none">
              <g stroke="currentColor" strokeWidth="1.2">
                <circle cx="400" cy="400" r="118" />
                <circle cx="400" cy="400" r="176" />
                <circle cx="400" cy="400" r="250" />
                <circle cx="400" cy="400" r="322" />
                {Array.from({ length: 12 }, (_, index) => (
                  <g key={index} transform={`rotate(${index * 30} 400 400)`}>
                    <path d="M400 78 C458 146 458 226 400 282 C342 226 342 146 400 78Z" />
                    <path d="M400 112 C426 173 426 222 400 265 C374 222 374 173 400 112Z" />
                    <path d="M400 42V118" />
                  </g>
                ))}
              </g>
            </svg>
          </div>
          <svg
            className="why-medallion-orbit"
            viewBox="0 0 1000 620"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="500" cy="310" r="214" />
            <circle cx="500" cy="310" r="236" />
            <path d="M500 20V74M500 546V600M202 155L248 181M752 439L798 465M202 465L248 439M752 181L798 155" />
          </svg>

          <div className="why-medallion-core">
            <span className="why-medallion-star" aria-hidden="true">
              ✦
            </span>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeIndex}
                id="why-medallion-content"
                role="tabpanel"
                aria-labelledby={`why-reason-tab-${activeIndex}`}
                tabIndex={0}
                className="why-medallion-content"
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: reducedMotion ? 0 : 0.25 }}
              >
                <span className="why-medallion-number">
                  {String(activeIndex + 1).padStart(2, "0")}
                </span>
                <ActiveIcon
                  className="why-medallion-icon"
                  strokeWidth={1.4}
                  aria-hidden="true"
                />
                <h3 className="font-display text-2xl font-semibold text-royal-deep sm:text-3xl">
                  {activeReason.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/75 dark:text-royal-deep/75 sm:text-base">
                  {activeReason.text}
                </p>
                <Link to="/explore" className="why-medallion-link">
                  Explore Jattari <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>

          <div
            className="why-orbit-nav"
            role="tablist"
            aria-label="Reasons to visit Jattari"
          >
            {whyJattari.map((f, index) => {
              const Icon = whyIconMap[f.icon] || Star;
              return (
                <button
                  key={f.title}
                  ref={(element) => {
                    reasonRefs.current[index] = element;
                  }}
                  type="button"
                  role="tab"
                  id={`why-reason-tab-${index}`}
                  aria-controls="why-medallion-content"
                  aria-selected={activeIndex === index}
                  tabIndex={activeIndex === index ? 0 : -1}
                  className={`why-orbit-button ${whyOrbitPositionClasses[index]}`}
                  onClick={() => setActiveIndex(index)}
                  onKeyDown={(event) => {
                    let nextIndex: number | null = null;
                    if (
                      event.key === "ArrowRight" ||
                      event.key === "ArrowDown"
                    ) {
                      nextIndex = (index + 1) % whyJattari.length;
                    } else if (
                      event.key === "ArrowLeft" ||
                      event.key === "ArrowUp"
                    ) {
                      nextIndex =
                        (index - 1 + whyJattari.length) % whyJattari.length;
                    } else if (event.key === "Home") {
                      nextIndex = 0;
                    } else if (event.key === "End") {
                      nextIndex = whyJattari.length - 1;
                    }
                    if (nextIndex !== null) {
                      event.preventDefault();
                      setActiveIndex(nextIndex);
                      reasonRefs.current[nextIndex]?.focus();
                    }
                  }}
                >
                  <span className="why-orbit-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <Icon
                    className="why-orbit-icon"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span className="why-orbit-title">{f.title}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const [index, setIndex] = useState(0);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const t = setInterval(
      () => setIndex((i) => (i + 1) % testimonials.length),
      5000,
    );
    return () => clearInterval(t);
  }, [reduced]);

  const t = testimonials[index];

  return (
    <section className="relative overflow-hidden bg-maroon-gradient py-20">
      <div className="pointer-events-none absolute inset-0 opacity-20">
        <div className="absolute left-1/3 top-10 h-44 w-44 rounded-full bg-gold blur-3xl animate-aurora" />
      </div>
      <div className="container-x relative">
        <SectionHeading
          eyebrow="Voices"
          light
          title={
            <>
              What People <span className="gold-text">Say</span>
            </>
          }
        />
        <div className="mx-auto mt-10 max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.5 }}
              className="glass-gold rounded-2xl p-8 text-center"
            >
              <Quote className="mx-auto h-10 w-10 text-gold" />
              <p className="mt-4 text-lg italic text-cream/90">"{t.quote}"</p>
              <div className="mt-6 flex items-center justify-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  loading="lazy"
                  decoding="async"
                  className="h-12 w-12 rounded-full border-2 border-gold object-cover"
                />
                <div className="text-left">
                  <p className="font-semibold text-cream">{t.name}</p>
                  <p className="text-xs text-cream/70">{t.role}</p>
                </div>
                <Rating value={t.rating} />
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="mt-6 flex justify-center gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Testimonial ${i + 1}`}
                className={`h-2.5 rounded-full transition-all ${
                  i === index
                    ? "w-8 bg-gold"
                    : "w-2.5 bg-cream/30 hover:bg-cream/60"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const galleryCategories: Array<"All" | GalleryCategory> = [
  "All",
  "Heritage",
  "Food",
  "Nature",
  "Religious",
  "Markets",
  "Culture",
];

const galleryParticles = [
  { left: "7%", top: "74%", delay: "0s" },
  { left: "18%", top: "34%", delay: "1.8s" },
  { left: "35%", top: "86%", delay: "3.2s" },
  { left: "52%", top: "18%", delay: "0.9s" },
  { left: "68%", top: "72%", delay: "2.5s" },
  { left: "83%", top: "41%", delay: "4.1s" },
  { left: "94%", top: "83%", delay: "1.2s" },
];

function getGalleryPlacements(
  sizes: Array<GallerySize | "load-more">,
  columns: number,
) {
  const occupied: boolean[][] = [];

  return sizes.map((size) => {
    const columnSpan =
      size === "load-more"
        ? columns === 4
          ? 3
          : columns
        : size === "hero" || size === "wide"
          ? Math.min(2, columns)
          : 1;
    const rowSpan =
      size === "tall"
        ? 2
        : size === "hero" && columns === 4
          ? 3
          : size === "hero"
            ? 2
            : 1;

    for (let row = 0; ; row += 1) {
      let placement: { row: number; column: number } | null = null;
      for (let column = 0; column <= columns - columnSpan; column += 1) {
        let isFree = true;
        for (let rowOffset = 0; rowOffset < rowSpan && isFree; rowOffset += 1) {
          for (
            let columnOffset = 0;
            columnOffset < columnSpan;
            columnOffset += 1
          ) {
            if (occupied[row + rowOffset]?.[column + columnOffset]) {
              isFree = false;
              break;
            }
          }
        }
        if (isFree) {
          placement = { row, column };
          break;
        }
      }

      if (!placement) continue;
      for (let rowOffset = 0; rowOffset < rowSpan; rowOffset += 1) {
        if (!occupied[row + rowOffset])
          occupied[row + rowOffset] = Array(columns).fill(false);
        for (
          let columnOffset = 0;
          columnOffset < columnSpan;
          columnOffset += 1
        ) {
          occupied[row + rowOffset][placement.column + columnOffset] = true;
        }
      }
      return placement;
    }
  });
}

function GalleryTile({
  item,
  number,
  index,
  waveDelay,
  gridInView,
  reducedMotion,
  hoverCapable,
  dimmed,
  onOpen,
  onHoverChange,
  onCursorMove,
}: {
  item: (typeof galleryItems)[number];
  number: number;
  index: number;
  waveDelay: number;
  gridInView: boolean;
  reducedMotion: boolean;
  hoverCapable: boolean;
  dimmed: boolean;
  onOpen: () => void;
  onHoverChange: (id: string | null) => void;
  onCursorMove: (x: number, y: number) => void;
}) {
  const tileRef = useRef<HTMLElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const pointerFrame = useRef<number | null>(null);
  const pointerPosition = useRef({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springRotateX = useSpring(rotateX, { stiffness: 260, damping: 28 });
  const springRotateY = useSpring(rotateY, { stiffness: 260, damping: 28 });
  const pointerXTarget = useMotionValue(0.5);
  const pointerYTarget = useMotionValue(0.5);
  const pointerX = useSpring(pointerXTarget, { stiffness: 260, damping: 28 });
  const pointerY = useSpring(pointerYTarget, { stiffness: 260, damping: 28 });
  const imageX = useTransform(
    pointerX,
    [0, 1],
    reducedMotion ? [0, 0] : [7, -7],
  );
  const imageY = useTransform(
    pointerY,
    [0, 1],
    reducedMotion ? [0, 0] : [7, -7],
  );
  const glareX = useTransform(pointerX, [0, 1], [0, 100]);
  const glareY = useTransform(pointerY, [0, 1], [0, 100]);
  const glare = useMotionTemplate`radial-gradient(110px circle at ${glareX}% ${glareY}%, rgba(255, 248, 231, 0.3), transparent 100%)`;
  const { scrollYProgress } = useScroll({
    target: tileRef,
    offset: ["start end", "end start"],
  });
  const imageScrollY = useTransform(
    scrollYProgress,
    [0, 1],
    reducedMotion ? [0, 0] : index % 2 === 0 ? [-20, 20] : [20, -20],
  );

  useEffect(
    () => () => {
      if (pointerFrame.current !== null)
        window.cancelAnimationFrame(pointerFrame.current);
    },
    [],
  );

  const handlePointerMove = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (!hoverCapable || reducedMotion) return;
    pointerPosition.current = { x: event.clientX, y: event.clientY };
    if (pointerFrame.current !== null) return;
    pointerFrame.current = window.requestAnimationFrame(() => {
      pointerFrame.current = null;
      const bounds = buttonRef.current?.getBoundingClientRect();
      if (!bounds) return;
      const x = Math.max(
        0,
        Math.min(1, (pointerPosition.current.x - bounds.left) / bounds.width),
      );
      const y = Math.max(
        0,
        Math.min(1, (pointerPosition.current.y - bounds.top) / bounds.height),
      );
      pointerXTarget.set(x);
      pointerYTarget.set(y);
      rotateX.set((0.5 - y) * 10);
      rotateY.set((x - 0.5) * 12);
      onCursorMove(pointerPosition.current.x, pointerPosition.current.y);
    });
  };

  const handlePointerEnter = () => {
    if (!hoverCapable || reducedMotion) return;
    setIsHovered(true);
    onHoverChange(item.id);
  };

  const handlePointerLeave = () => {
    if (!hoverCapable) return;
    if (pointerFrame.current !== null)
      window.cancelAnimationFrame(pointerFrame.current);
    pointerFrame.current = null;
    setIsHovered(false);
    pointerXTarget.set(0.5);
    pointerYTarget.set(0.5);
    rotateX.set(0);
    rotateY.set(0);
    onHoverChange(null);
  };

  return (
    <motion.article
      ref={tileRef}
      layout
      initial={{
        opacity: 0,
        scale: reducedMotion ? 1 : 0.96,
        clipPath: reducedMotion ? "inset(0 0 0 0)" : "inset(100% 0 0 0)",
      }}
      animate={{
        opacity: gridInView ? 1 : 0,
        scale: gridInView ? 1 : reducedMotion ? 1 : 0.96,
        clipPath: gridInView
          ? "inset(0 0 0 0)"
          : reducedMotion
            ? "inset(0 0 0 0)"
            : "inset(100% 0 0 0)",
      }}
      exit={{
        opacity: 0,
        scale: reducedMotion ? 1 : 0.9,
        transition: { duration: reducedMotion ? 0.12 : 0.22 },
      }}
      transition={{
        layout: reducedMotion
          ? { duration: 0.01 }
          : { type: "spring", stiffness: 260, damping: 28 },
        clipPath: {
          duration: reducedMotion ? 0 : 0.8,
          ease: [0.2, 0.8, 0.2, 1],
          delay: waveDelay,
        },
        opacity: {
          duration: reducedMotion ? 0.25 : 0.45,
          delay: reducedMotion ? 0 : waveDelay,
        },
        scale: {
          type: "spring",
          stiffness: 260,
          damping: 28,
          delay: reducedMotion ? 0 : waveDelay,
        },
      }}
      className={`gallery-bento-tile gallery-bento-${item.size} ${dimmed ? "gallery-tile--dimmed" : ""}`}
    >
      <motion.button
        ref={buttonRef}
        type="button"
        className="gallery-tile-button"
        aria-label={`View ${item.title}, ${item.category}`}
        onClick={onOpen}
        onPointerMove={handlePointerMove}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        style={{
          rotateX: reducedMotion ? 0 : springRotateX,
          rotateY: reducedMotion ? 0 : springRotateY,
          scale: isHovered && !reducedMotion ? 1.03 : 1,
          transformPerspective: 700,
          opacity: dimmed ? 0.55 : 1,
        }}
      >
        <motion.div
          className="gallery-tile-image-scroll"
          style={{ y: imageScrollY }}
        >
          <motion.div
            className="gallery-tile-image-parallax"
            style={{ x: imageX, y: imageY }}
          >
            <div className="gallery-tile-image-zoom">
              {!hasFailed && (
                <motion.img
                  layoutId={`gallery-image-${item.id}`}
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  onLoad={() => setIsLoaded(true)}
                  onError={() => setHasFailed(true)}
                  className={`gallery-tile-photo ${isLoaded ? "is-loaded" : ""}`}
                />
              )}
            </div>
          </motion.div>
        </motion.div>
        <span className="gallery-tile-index" aria-hidden="true">
          {String(number).padStart(2, "0")}
        </span>
        <motion.div
          aria-hidden="true"
          className="gallery-tile-glare"
          style={{ background: glare }}
          animate={{ opacity: isHovered && !reducedMotion ? 1 : 0 }}
          transition={{ duration: 0.2 }}
        />
        <div className="gallery-tile-caption">
          <span className="gallery-tile-category">{item.category}</span>
          <span className="gallery-tile-title">{item.title}</span>
          <ArrowUpRight className="gallery-tile-arrow" aria-hidden="true" />
        </div>
        <svg
          className="gallery-tile-border"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <motion.rect
            x="1"
            y="1"
            width="98"
            height="98"
            rx="4"
            fill="none"
            stroke="#F5C542"
            strokeWidth="1.5"
            strokeDasharray="392"
            initial={{ strokeDashoffset: reducedMotion ? 0 : 392 }}
            animate={{
              strokeDashoffset: gridInView ? 0 : reducedMotion ? 0 : 392,
            }}
            transition={{
              duration: reducedMotion ? 0 : 0.6,
              delay: reducedMotion ? 0 : waveDelay + 0.8,
            }}
          />
        </svg>
      </motion.button>
    </motion.article>
  );
}

function GalleryMarquee({ reducedMotion }: { reducedMotion: boolean }) {
  const marqueeRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [loopWidth, setLoopWidth] = useState(0);
  const [paused, setPaused] = useState(false);
  const inView = useInView(marqueeRef, { once: false });
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const speed = useTransform(
    scrollVelocity,
    (value) => 1 + Math.min(Math.abs(value) / 1400, 1.3),
  );
  const x = useMotionValue(0);
  const words = [
    "Heritage",
    "Food",
    "Nature",
    "Religious",
    "Markets",
    "Culture",
  ];

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const measure = () => setLoopWidth(track.scrollWidth / 2);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  useAnimationFrame((_, delta) => {
    if (reducedMotion || paused || !inView || loopWidth === 0) return;
    const nextX = x.get() - delta * 0.035 * speed.get();
    x.set(nextX <= -loopWidth ? nextX + loopWidth : nextX);
  });

  return (
    <div
      ref={marqueeRef}
      className="gallery-marquee"
      aria-label="Gallery themes: Heritage, Food, Nature, Religious, Markets and Culture"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <motion.div
        ref={trackRef}
        className="gallery-marquee-track"
        style={{ x }}
      >
        {[0, 1].map((copy) => (
          <div
            className="gallery-marquee-group"
            key={copy}
            aria-hidden={copy === 1}
          >
            {words.map((word) => (
              <span className="gallery-marquee-word" key={`${copy}-${word}`}>
                {word}
                <span aria-hidden="true">◆</span>
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

function Gallery() {
  const reducedMotion = usePrefersReducedMotion();
  const [searchParams, setSearchParams] = useSearchParams();
  const [visibleCount, setVisibleCount] = useState(8);
  const [columns, setColumns] = useState(4);
  const [hoverCapable, setHoverCapable] = useState(false);
  const [hoveredTileId, setHoveredTileId] = useState<string | null>(null);
  const [cursorVisible, setCursorVisible] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const cursorXTarget = useMotionValue(-100);
  const cursorYTarget = useMotionValue(-100);
  const cursorX = useSpring(cursorXTarget, { stiffness: 240, damping: 26 });
  const cursorY = useSpring(cursorYTarget, { stiffness: 240, damping: 26 });
  const categoryParam = searchParams.get("cat");
  const activeCategory =
    galleryCategories.find(
      (category) =>
        category !== "All" &&
        category.toLowerCase() === categoryParam?.toLowerCase(),
    ) ?? "All";
  const filteredItems = useMemo(
    () =>
      galleryItems.filter(
        (item) => activeCategory === "All" || item.category === activeCategory,
      ),
    [activeCategory],
  );
  const visibleItems = useMemo(
    () => filteredItems.slice(0, visibleCount),
    [filteredItems, visibleCount],
  );
  const hasMore = visibleItems.length < filteredItems.length;
  const gridPlacements = useMemo(() => {
    const sizes: Array<GallerySize | "load-more"> = visibleItems.map(
      (item) => item.size,
    );
    if (hasMore) sizes.push("load-more");
    return getGalleryPlacements(sizes, columns);
  }, [columns, hasMore, visibleItems]);
  const sectionInView = useInView(sectionRef, { once: false, amount: 0.01 });
  const sectionHasEntered = useInView(sectionRef, { once: true, amount: 0.01 });
  const gridInView = useInView(gridRef, { once: true, amount: 0.08 });
  const { scrollYProgress } = useScroll({
    target: gridRef,
    offset: ["start end", "end start"],
  });

  useEffect(() => {
    const updateColumns = () => {
      setColumns(
        window.innerWidth < 768 ? 2 : window.innerWidth < 1024 ? 3 : 4,
      );
    };
    const hoverMedia = window.matchMedia("(hover: hover) and (pointer: fine)");
    const updateHoverCapability = () => setHoverCapable(hoverMedia.matches);
    updateColumns();
    updateHoverCapability();
    window.addEventListener("resize", updateColumns);
    hoverMedia.addEventListener("change", updateHoverCapability);
    return () => {
      window.removeEventListener("resize", updateColumns);
      hoverMedia.removeEventListener("change", updateHoverCapability);
    };
  }, []);

  useEffect(() => setVisibleCount(8), [activeCategory]);
  useEffect(() => setLightboxIndex(null), [activeCategory]);

  const selectCategory = (category: "All" | GalleryCategory) => {
    setSearchParams(
      (current) => {
        const nextParams = new URLSearchParams(current);
        if (category === "All") nextParams.delete("cat");
        else nextParams.set("cat", category.toLowerCase());
        return nextParams;
      },
      { replace: true },
    );
  };

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex = index;
    if (event.key === "ArrowRight" || event.key === "ArrowDown")
      nextIndex = (index + 1) % galleryCategories.length;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex =
        (index - 1 + galleryCategories.length) % galleryCategories.length;
    } else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = galleryCategories.length - 1;
    else return;
    event.preventDefault();
    selectCategory(galleryCategories[nextIndex]);
    tabRefs.current[nextIndex]?.focus();
  };

  const handleHoverChange = (id: string | null) => {
    setHoveredTileId(id);
    setCursorVisible(id !== null && !reducedMotion);
  };

  const handleCursorMove = (x: number, y: number) => {
    cursorXTarget.set(x - 28);
    cursorYTarget.set(y - 28);
  };

  const openItem = (item: (typeof galleryItems)[number]) => {
    setLightboxIndex(
      filteredItems.findIndex((galleryItem) => galleryItem.id === item.id),
    );
  };

  return (
    <section
      ref={sectionRef}
      className="gallery-section relative overflow-hidden py-24"
    >
      <svg className="gallery-mandala" viewBox="0 0 600 600" aria-hidden="true">
        <circle cx="300" cy="300" r="118" />
        <circle cx="300" cy="300" r="196" />
        <circle cx="300" cy="300" r="272" />
        <path d="M300 24v552M24 300h552M105 105l390 390M495 105 105 495" />
        <path d="M300 100c54 58 54 142 0 200-54-58-54-142 0-200Zm0 200c54 58 54 142 0 200-54-58-54-142 0-200Z" />
        <path d="M100 300c58-54 142-54 200 0-58 54-142 54-200 0Zm200 0c58-54 142-54 200 0-58 54-142 54-200 0Z" />
      </svg>
      {sectionInView && !reducedMotion && (
        <div className="gallery-particles" aria-hidden="true">
          {galleryParticles.map((particle, index) => (
            <span
              key={index}
              style={{
                left: particle.left,
                top: particle.top,
                animationDelay: particle.delay,
              }}
            />
          ))}
        </div>
      )}

      <div className="container-x gallery-container relative">
        <header className="gallery-heading">
          <p className="gallery-eyebrow">Gallery</p>
          <h2 className="font-display">
            <span className="gallery-title-mask">
              <motion.span
                initial={reducedMotion ? { opacity: 0 } : { y: "110%" }}
                animate={
                  sectionHasEntered
                    ? reducedMotion
                      ? { opacity: 1 }
                      : { y: 0 }
                    : reducedMotion
                      ? { opacity: 0 }
                      : { y: "110%" }
                }
                transition={{
                  duration: reducedMotion ? 0.25 : 0.8,
                  ease: [0.2, 0.8, 0.2, 1],
                }}
              >
                Moments of
              </motion.span>
            </span>
            <span className="gallery-title-mask">
              <motion.span
                className="gallery-title-jattari gold-text"
                initial={reducedMotion ? { opacity: 0 } : { y: "110%" }}
                animate={
                  sectionHasEntered
                    ? reducedMotion
                      ? { opacity: 1 }
                      : { y: 0 }
                    : reducedMotion
                      ? { opacity: 0 }
                      : { y: "110%" }
                }
                transition={{
                  duration: reducedMotion ? 0.25 : 0.8,
                  delay: reducedMotion ? 0 : 0.12,
                  ease: [0.2, 0.8, 0.2, 1],
                }}
              >
                Jattari
              </motion.span>
            </span>
          </h2>
          <motion.div
            className="gallery-ornamental-divider"
            initial={{ scaleX: reducedMotion ? 1 : 0 }}
            animate={{ scaleX: reducedMotion || sectionHasEntered ? 1 : 0 }}
            transition={{
              duration: reducedMotion ? 0 : 0.9,
              ease: [0.2, 0.8, 0.2, 1],
              delay: reducedMotion ? 0 : 0.2,
            }}
            aria-hidden="true"
          >
            <span />
            <i />
            <span />
          </motion.div>
          <p className="gallery-subtitle">
            A visual journey through Jattari’s heritage, faith, food and
            everyday life.
          </p>
          <div className="gallery-scroll-progress" aria-hidden="true">
            <motion.span style={{ scaleX: scrollYProgress }} />
          </div>
        </header>

        <div
          className="gallery-filters"
          role="tablist"
          aria-label="Filter gallery by category"
        >
          {galleryCategories.map((category, index) => {
            const count =
              category === "All"
                ? galleryItems.length
                : galleryItems.filter((item) => item.category === category)
                    .length;
            const selected = activeCategory === category;
            return (
              <button
                key={category}
                ref={(element) => {
                  tabRefs.current[index] = element;
                }}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="jattari-gallery-grid"
                tabIndex={selected ? 0 : -1}
                className={`gallery-filter ${selected ? "is-active" : ""}`}
                onClick={() => selectCategory(category)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
              >
                {selected && (
                  <motion.span
                    layoutId="gallery-active-filter"
                    className="gallery-filter-indicator"
                    transition={{
                      layout: reducedMotion
                        ? { duration: 0.01 }
                        : { type: "spring", stiffness: 260, damping: 28 },
                    }}
                  />
                )}
                <span className="gallery-filter-label">{category}</span>
                <span className="gallery-filter-count">{count}</span>
              </button>
            );
          })}
        </div>

        <motion.div
          id="jattari-gallery-grid"
          ref={gridRef}
          className="gallery-bento-grid"
        >
          <AnimatePresence initial={false}>
            {visibleItems.map((item, index) => {
              const placement = gridPlacements[index];
              return (
                <GalleryTile
                  key={item.id}
                  item={item}
                  number={
                    galleryItems.findIndex(
                      (galleryItem) => galleryItem.id === item.id,
                    ) + 1
                  }
                  index={index}
                  waveDelay={
                    placement ? (placement.row + placement.column) * 0.09 : 0
                  }
                  gridInView={gridInView}
                  reducedMotion={reducedMotion}
                  hoverCapable={hoverCapable}
                  dimmed={Boolean(
                    hoveredTileId &&
                    hoveredTileId !== item.id &&
                    hoverCapable &&
                    !reducedMotion,
                  )}
                  onOpen={() => openItem(item)}
                  onHoverChange={handleHoverChange}
                  onCursorMove={handleCursorMove}
                />
              );
            })}
            {hasMore && (
              <motion.button
                key="gallery-load-more"
                type="button"
                className="gallery-load-more"
                aria-label={`Load ${Math.min(4, filteredItems.length - visibleItems.length)} more gallery images`}
                layout
                initial={{ opacity: 0, scale: reducedMotion ? 1 : 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: reducedMotion ? 1 : 0.9 }}
                transition={{
                  layout: reducedMotion
                    ? { duration: 0.01 }
                    : { type: "spring", stiffness: 260, damping: 28 },
                  opacity: { duration: 0.3 },
                }}
                onClick={() =>
                  setVisibleCount((count) =>
                    Math.min(count + 4, filteredItems.length),
                  )
                }
              >
                <motion.span
                  className="gallery-load-more-icon"
                  animate={
                    reducedMotion
                      ? {}
                      : { rotate: [0, 90, 180, 270, 360], scale: [1, 1.08, 1] }
                  }
                  transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
                >
                  <Plus aria-hidden="true" />
                </motion.span>
                <span>Load more</span>
                <small>
                  {filteredItems.length - visibleItems.length} moments remain
                </small>
              </motion.button>
            )}
          </AnimatePresence>
        </motion.div>

        <GalleryMarquee reducedMotion={reducedMotion} />
      </div>

      <motion.div
        className="gallery-cursor"
        style={{ x: cursorX, y: cursorY }}
        animate={{
          opacity: cursorVisible && !reducedMotion ? 1 : 0,
          scale: cursorVisible && !reducedMotion ? 1 : 0.7,
        }}
        transition={{ duration: 0.18 }}
        aria-hidden="true"
      >
        View
      </motion.div>
      <GalleryLightbox
        items={filteredItems}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNav={setLightboxIndex}
        reducedMotion={reducedMotion}
      />
    </section>
  );
}

function CtaBanner() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-maroon via-royal to-royal-deep py-20">
      <CtaOrnament className="pointer-events-none absolute inset-0 h-full w-full text-gold" />
      <div className="container-x relative text-center">
        <Reveal>
          <h2 className="font-display text-4xl font-bold text-cream sm:text-5xl text-balance">
            Plan Your Visit to <span className="shimmer-text">Jattari</span>
          </h2>
          <GoldDivider className="my-6" />
          <p className="mx-auto max-w-2xl text-lg text-cream/85">
            Whether you come for the heritage walk, the chaat galli, or a quiet
            morning by the lake — Jattari welcomes you with open arms and golden
            mornings.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/explore" className="btn-gold">
              <Compass className="h-5 w-5" /> Explore
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
