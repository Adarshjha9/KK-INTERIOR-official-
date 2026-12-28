import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bath,
  BedDouble,
  Check,
  ChevronLeft,
  ChevronRight,
  CookingPot,
  DoorOpen,
  Hammer,
  House,
  Lamp,
  Layers3,
  Lightbulb,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Paintbrush,
  PanelTop,
  Pause,
  Phone,
  Play,
  Quote,
  Refrigerator,
  Ruler,
  ShieldCheck,
  Sparkles,
  Star,
  Utensils,
  X,
  Sofa,
  type LucideIcon,
} from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
  type TouchEvent,
} from "react";

import {
  GmailBrandLogo,
  InstagramBrandLogo,
  KkMonogramLogo,
  PhoneBrandLogo,
  WhatsAppBrandLogo,
} from "@/components/brand-assets";
import {
  aboutModal,
  completedProjects,
  getEmailHref,
  getGoogleReviewHref,
  getInstagramHandle,
  getInstagramHref,
  getPhoneHref,
  getWhatsAppHref,
  portfolioCategories,
  portfolioItems,
  propertyTypeOptions,
  reviewCards,
  serviceGroups,
  services,
  siteConfig,
} from "@/config/siteConfig";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { inquirySchema, type InquiryInput } from "@/lib/inquiry-schema";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
] as const;

const serviceIcons: Record<(typeof services)[number]["icon"], LucideIcon> = {
  appliance: Refrigerator,
  bath: Bath,
  bedroom: BedDouble,
  cabinetry: PanelTop,
  dining: Utensils,
  door: DoorOpen,
  decor: House,
  decorating: Lamp,
  painting: Paintbrush,
  kitchen: CookingPot,
  lighting: Lightbulb,
  living: Sofa,
};

const processSteps = [
  {
    number: "01",
    title: "Site measurement & consultation",
    description: "We begin with your space, your routines, and the details that matter to you.",
    icon: Ruler,
  },
  {
    number: "02",
    title: "Design concept & material selection",
    description: "A clear direction, coordinated materials, and a thoughtful plan for each room.",
    icon: Layers3,
  },
  {
    number: "03",
    title: "Execution by skilled team",
    description: "Our on-site team brings the work together, with supervision at every stage.",
    icon: Hammer,
  },
  {
    number: "04",
    title: "Precision finishing & handover",
    description: "We check the details, complete the finishing, and hand over a ready space.",
    icon: Sparkles,
  },
] as const;

const emptyInquiry: InquiryInput = {
  fullName: "",
  phoneNumber: "",
  service: "Kitchen design",
  propertyType: "2BHK",
  message: "",
};

type FormField = keyof InquiryInput;
type NoticeSetter = (message: string) => void;

function ContactTarget({
  href,
  children,
  className,
  label,
  newTab = false,
}: {
  href: string | null;
  children: ReactNode;
  className: string;
  label: string;
  newTab?: boolean;
}) {
  if (!href) {
    return (
      <span
        className={`${className} action-unavailable`}
        aria-label={`${label}; contact details are not available yet`}
        title={`${label} details have not been added yet.`}
      >
        {children}
      </span>
    );
  }

  return (
    <a
      className={className}
      href={href}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noopener noreferrer" : undefined}
      aria-label={label}
    >
      {children}
    </a>
  );
}

function BrandMark({ inverse = false }: { inverse?: boolean }) {
  return (
    <a
      className={`brand-mark${inverse ? " brand-mark-inverse" : ""}`}
      href="#home"
      aria-label={`${siteConfig.businessName} home`}
    >
      <KkMonogramLogo inverse={inverse} className="brand-monogram-svg" />
      <span className="brand-name-wrap">
        <span className="brand-name">K.K INTERIORS</span>
        <span className="brand-caption">{siteConfig.subtitle.toUpperCase()}</span>
      </span>
    </a>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  centered?: boolean;
}) {
  return (
    <div className={`section-heading${centered ? " section-heading-centered" : ""}`}>
      <p className="eyebrow">
        <span />
        {eyebrow}
      </p>
      <h2>{title}</h2>
      {description ? <p className="section-description">{description}</p> : null}
    </div>
  );
}

function SiteHeader({
  onUnavailable,
  onOpenAbout,
}: {
  onUnavailable: NoticeSetter;
  onOpenAbout: () => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const phoneHref = getPhoneHref();
  const whatsappHref = getWhatsAppHref();

  return (
    <header className="site-header">
      <div className="site-container header-inner">
        <BrandMark />
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) =>
            item.href === "#about" ? (
              <a
                key={item.href}
                href={item.href}
                onClick={(event) => {
                  event.preventDefault();
                  onOpenAbout();
                }}
              >
                {item.label}
              </a>
            ) : (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ),
          )}
        </nav>
        <div className="header-actions">
          <ContactTarget
            href={whatsappHref}
            className="header-whatsapp"
            label={`Chat with ${siteConfig.businessName} on WhatsApp`}
            newTab
          >
            <WhatsAppBrandLogo className="header-brand-svg" />
          </ContactTarget>
          <ContactTarget
            href={phoneHref}
            className="header-call"
            label={`Call ${siteConfig.businessName} at ${siteConfig.phoneNumber}`}
          >
            <Phone aria-hidden="true" />
            <span>Call now</span>
          </ContactTarget>
          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {menuOpen ? (
          <motion.nav
            className="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 18 }}
            transition={{ duration: 0.24 }}
          >
            {navigation.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(event) => {
                  setMenuOpen(false);
                  if (item.href === "#about") {
                    event.preventDefault();
                    onOpenAbout();
                  }
                }}
              >
                <span>{item.label}</span>
                <span className="mobile-nav-index">0{index + 1}</span>
              </a>
            ))}
            <p>Thoughtful interiors, handled end to end.</p>
            {phoneHref ? (
              <a
                href={phoneHref}
                className="mobile-nav-contact"
                onClick={() => setMenuOpen(false)}
                aria-label={`Call ${siteConfig.businessName} at ${siteConfig.phoneNumber}`}
              >
                <Phone aria-hidden="true" /> Call {siteConfig.phoneNumber}
              </a>
            ) : (
              <button
                type="button"
                className="mobile-nav-contact"
                onClick={() => {
                  setMenuOpen(false);
                  onUnavailable("Phone details are not available yet.");
                }}
                disabled
              >
                <Phone aria-hidden="true" /> Call now
              </button>
            )}
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

function Hero({ onUnavailable }: { onUnavailable: NoticeSetter }) {
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [sceneIndex, setSceneIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 72]);
  const heroScene = siteConfig.heroScenes[sceneIndex] ?? siteConfig.heroScenes[0];
  const whatsappHref = getWhatsAppHref(
    `Hello, I'd like to book a free site visit with ${siteConfig.businessName}.`,
  );

  useEffect(() => {
    if (reducedMotion === true) {
      setPlaying(false);
    } else if (reducedMotion === false) {
      setPlaying(true);
    }
  }, [reducedMotion]);

  useEffect(() => {
    if (siteConfig.heroVideoUrl || !playing || reducedMotion) return;
    const timer = window.setInterval(() => {
      setSceneIndex((current) => (current + 1) % siteConfig.heroScenes.length);
    }, 6800);
    return () => window.clearInterval(timer);
  }, [playing, reducedMotion]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !siteConfig.heroVideoUrl) return;
    if (playing && !reducedMotion) {
      void video.play().catch(() => setPlaying(false));
    } else {
      video.pause();
    }
  }, [playing, reducedMotion]);

  const chooseScene = (index: number) => {
    setSceneIndex(index);
    setPlaying(false);
  };

  return (
    <section className="hero-section" id="home" ref={heroRef}>
      <div className="hero-media" aria-hidden="true">
        {siteConfig.heroVideoUrl ? (
          <video
            ref={videoRef}
            className="hero-video"
            autoPlay={playing && !reducedMotion}
            muted
            loop
            playsInline
            preload="auto"
            poster={heroScene?.src}
            aria-label="Interior design film"
          >
            <source src={siteConfig.heroVideoUrl} type="video/mp4" />
          </video>
        ) : (
          <AnimatePresence mode="sync">
            {heroScene ? (
              <motion.img
                key={heroScene.src}
                className="hero-image"
                src={heroScene.src}
                alt={heroScene.alt}
                width="2400"
                height="1500"
                fetchPriority={sceneIndex === 0 ? "high" : "low"}
                initial={reducedMotion ? false : { opacity: 0, scale: 1.035 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{ y: reducedMotion ? 0 : parallaxY }}
                exit={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 1.015 }}
                transition={{ duration: 1.25, ease: [0.2, 0.65, 0.2, 1] }}
              />
            ) : null}
          </AnimatePresence>
        )}
        <div className="hero-scrim" />
      </div>
      <div className="hero-grain" aria-hidden="true" />
      <div className="site-container hero-content">
        <motion.div
          className="hero-copy"
          initial={reducedMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08 }}
        >
          <p className="hero-kicker">
            <span /> GREATER NOIDA WEST · GHAZIABAD
          </p>
          <h1>
            Complete interiors.
            <br />
            <em>Material to finishing.</em>
          </h1>
          <p className="hero-description">
            End-to-end residential &amp; commercial interiors across Greater Noida West and
            Ghaziabad — quality materials and skilled craftsmen handled seamlessly by{" "}
            {siteConfig.businessName}.
          </p>
          <div className="hero-actions">
            <a className="button button-light" href="#contact">
              Book free site visit <ArrowUpRight aria-hidden="true" />
            </a>
            <a className="button button-glass" href="#services">
              Explore services <ArrowDown aria-hidden="true" />
            </a>
          </div>
          <div className="hero-trust">
            <span className="hero-stars" aria-label="5 out of 5 stars">
              ★★★★★
            </span>
            <span>
              <strong>{siteConfig.rating}</strong> Google rated
            </span>
            <span className="trust-divider" />
            <span>{siteConfig.reviewCount} reviews</span>
            <span className="trust-divider" />
            <span>With material &amp; skilled team</span>
          </div>
        </motion.div>
        <div className="hero-side-note" aria-hidden="true">
          <span>DESIGNED WITH CARE</span>
          <span className="hero-side-line" />
          <span>BUILT TO LAST</span>
        </div>
      </div>
      <div className="hero-bottom site-container">
        <a
          className="hero-scroll"
          href="#about"
          aria-label={`Scroll to learn about ${siteConfig.businessName}`}
        >
          <span className="scroll-dot" />
          <span>SCROLL TO EXPLORE</span>
        </a>
        <div className="hero-controls" aria-label="Hero scene controls">
          <button
            type="button"
            className="hero-control-button"
            onClick={() => setPlaying((current) => !current)}
            aria-label={playing ? "Pause hero scenes" : "Play hero scenes"}
            title={playing ? "Pause scenes" : "Play scenes"}
          >
            {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
            <span>{playing ? "Pause scenes" : "Play scenes"}</span>
          </button>
          {!siteConfig.heroVideoUrl ? (
            <>
              <button
                type="button"
                className="hero-arrow"
                aria-label="Previous interior scene"
                onClick={() =>
                  chooseScene(
                    (sceneIndex + siteConfig.heroScenes.length - 1) % siteConfig.heroScenes.length,
                  )
                }
              >
                <ArrowLeft aria-hidden="true" />
              </button>
              <span className="hero-scene-count">
                0{sceneIndex + 1} / 0{siteConfig.heroScenes.length}
              </span>
              <button
                type="button"
                className="hero-arrow"
                aria-label="Next interior scene"
                onClick={() => chooseScene((sceneIndex + 1) % siteConfig.heroScenes.length)}
              >
                <ArrowRight aria-hidden="true" />
              </button>
            </>
          ) : null}
          {!whatsappHref ? (
            <button
              type="button"
              className="hero-whatsapp-shortcut"
              onClick={() => onUnavailable("WhatsApp details are not available yet.")}
            >
              <MessageCircle aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </div>
    </section>
  );
}

function AboutSection({ onOpenAbout }: { onOpenAbout: () => void }) {
  const reducedMotion = useReducedMotion();
  const projectsCount = aboutModal.projectsCompleted.trim();

  return (
    <section
      className="about-compact-section"
      id="about"
      aria-label={`About ${aboutModal.brandName}`}
    >
      <div className="site-container">
        <motion.div
          className="about-compact-card"
          initial={reducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5 }}
        >
          <div className="about-compact-media">
            <img
              src={aboutModal.photo}
              alt={`${aboutModal.ownerName || aboutModal.brandName} portrait`}
              className="about-compact-photo"
              loading="lazy"
            />
            <KkMonogramLogo className="about-compact-badge-logo" />
          </div>

          <div className="about-compact-copy">
            <p className="eyebrow">
              <span /> ABOUT US · {aboutModal.location.toUpperCase()}
            </p>
            <h2 className="about-compact-title">{aboutModal.brandName}</h2>
            <p className="about-compact-bio">{aboutModal.bio}</p>
            {projectsCount ? (
              <span className="about-project-pill">{projectsCount}+ Projects Completed</span>
            ) : null}
          </div>

          <div className="about-compact-action">
            <button type="button" className="button button-dark" onClick={onOpenAbout}>
              View Profile <ArrowUpRight aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function AboutModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const reducedMotion = useReducedMotion();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [zoomedProject, setZoomedProject] = useState<{
    title: string;
    src: string;
    alt: string;
  } | null>(null);

  const projectsCount = aboutModal.projectsCompleted.trim();
  const ownerName = aboutModal.ownerName.trim();
  const instagramUrl = aboutModal.contacts.instagram.trim();
  const validInstagram = /^https:\/\//.test(instagramUrl) ? instagramUrl : null;
  const phoneHref = `tel:+91${aboutModal.contacts.phone.replace(/\D/g, "")}`;
  const emailHref = `mailto:${aboutModal.contacts.email}`;

  useEffect(() => {
    if (!open) {
      setZoomedProject(null);
      return;
    }

    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (zoomedProject) {
          setZoomedProject(null);
        } else {
          onClose();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [open, onClose, zoomedProject]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="about-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="about-modal-title"
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.div
            className="about-modal-card"
            initial={reducedMotion ? false : { opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              ref={closeButtonRef}
              type="button"
              className="about-modal-close"
              onClick={onClose}
              aria-label="Close About profile"
            >
              <X aria-hidden="true" />
            </button>

            <div className="about-modal-profile">
              <div className="about-modal-avatar-wrap">
                <img
                  src={aboutModal.photo}
                  alt={`${ownerName || aboutModal.brandName} portrait`}
                  className="about-modal-avatar"
                />
              </div>
              <div className="about-modal-identity">
                <h2 id="about-modal-title">{aboutModal.brandName}</h2>
                {ownerName ? <p className="about-modal-owner">{ownerName}</p> : null}
                <p className="about-modal-location">
                  <MapPin aria-hidden="true" /> {aboutModal.location}
                </p>
                {projectsCount ? (
                  <span className="about-project-pill">{projectsCount}+ Projects Completed</span>
                ) : null}
              </div>
            </div>

            <p className="about-modal-bio">{aboutModal.bio}</p>

            <div className="about-modal-work">
              <p className="about-modal-subhead">Featured Work</p>
              <div className="about-modal-grid">
                {aboutModal.featuredProjects.slice(0, 4).map((project) => (
                  <button
                    key={project.title}
                    type="button"
                    className="about-modal-thumb"
                    onClick={() => setZoomedProject(project)}
                    aria-label={`Preview ${project.title}`}
                  >
                    <img src={project.src} alt={project.alt} loading="lazy" />
                    <span>{project.title}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="about-modal-contacts">
              <p className="about-modal-subhead">Connect Directly</p>
              <div className="about-modal-contact-row">
                <a
                  href={phoneHref}
                  className="about-modal-contact-btn"
                  aria-label={`Call ${aboutModal.brandName} at ${aboutModal.contacts.phone}`}
                >
                  <PhoneBrandLogo className="about-modal-brand-svg" />
                  <span>Call</span>
                </a>
                <a
                  href={aboutModal.contacts.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="about-modal-contact-btn"
                  aria-label={`WhatsApp ${aboutModal.brandName}`}
                >
                  <WhatsAppBrandLogo className="about-modal-brand-svg" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={emailHref}
                  className="about-modal-contact-btn"
                  aria-label={`Email ${aboutModal.contacts.email}`}
                >
                  <GmailBrandLogo className="about-modal-brand-svg" />
                  <span>Email</span>
                </a>
                {validInstagram ? (
                  <a
                    href={validInstagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="about-modal-contact-btn"
                    aria-label={`Follow ${aboutModal.brandName} on Instagram`}
                  >
                    <InstagramBrandLogo className="about-modal-brand-svg" />
                    <span>Instagram</span>
                  </a>
                ) : (
                  <span
                    className="about-modal-contact-btn about-modal-contact-dormant"
                    aria-disabled="true"
                  >
                    <InstagramBrandLogo className="about-modal-brand-svg" />
                    <span>Soon</span>
                  </span>
                )}
              </div>
            </div>
          </motion.div>

          <AnimatePresence>
            {zoomedProject ? (
              <motion.div
                className="about-zoom-backdrop"
                initial={reducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                onMouseDown={(event) => {
                  event.stopPropagation();
                  if (event.target === event.currentTarget) setZoomedProject(null);
                }}
              >
                <motion.div
                  className="about-zoom-panel"
                  initial={reducedMotion ? false : { scale: 0.94, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.96, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <button
                    type="button"
                    className="about-zoom-close"
                    onClick={() => setZoomedProject(null)}
                    aria-label="Close image preview"
                  >
                    <X aria-hidden="true" />
                  </button>
                  <img src={zoomedProject.src} alt={zoomedProject.alt} />
                  <p>{zoomedProject.title}</p>
                </motion.div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function ProcessSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="section process-section" id="process">
      <div className="site-container">
        <SectionHeading
          eyebrow="A CLEARER WAY TO CREATE"
          title="From first conversation to final finish."
          description="A calm, considered process with one team looking after the whole journey."
          centered
        />
        <div className="process-track process-track-horizontal" aria-hidden="true">
          <motion.span
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: reducedMotion ? 0 : 1.25, ease: "easeOut" }}
          />
        </div>
        <div className="process-track process-track-vertical" aria-hidden="true">
          <motion.span
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: reducedMotion ? 0 : 1.25, ease: "easeOut" }}
          />
        </div>
        <div className="process-grid">
          {processSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.article
                className="process-step"
                key={step.number}
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
              >
                <span className="process-step-number">{step.number}</span>
                <span className="process-icon">
                  <Icon aria-hidden="true" />
                </span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ServicesSection({ onUnavailable }: { onUnavailable: NoticeSetter }) {
  const [activeGroup, setActiveGroup] = useState<(typeof serviceGroups)[number]>(serviceGroups[0]);
  const reducedMotion = useReducedMotion();
  const visibleServices = services.filter(
    (service) => activeGroup === "All (12)" || service.group === activeGroup,
  );

  const inquire = (serviceName: string) => {
    const href = getWhatsAppHref(
      `Hello, I'd like to enquire about ${serviceName} with ${siteConfig.businessName}.`,
    );
    if (!href) {
      onUnavailable(
        "WhatsApp details are not available yet. You can still send an enquiry through the contact form.",
      );
      return;
    }
    window.open(href, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="section services-section" id="services">
      <div className="site-container">
        <div className="services-heading-row">
          <SectionHeading
            eyebrow="THE COMPLETE INTERIOR"
            title="A thoughtful answer for every room."
            description="From the first selection to the final brushstroke, every service can be part of one seamless plan."
          />
          <span className="service-count">
            <strong>12</strong>
            <span>
              core
              <br />
              services
            </span>
          </span>
        </div>
        <div className="filter-tabs service-filters" role="group" aria-label="Filter services">
          {serviceGroups.map((group) => (
            <button
              type="button"
              key={group}
              className={activeGroup === group ? "filter-tab filter-tab-active" : "filter-tab"}
              aria-pressed={activeGroup === group}
              onClick={() => setActiveGroup(group)}
            >
              {group}
            </button>
          ))}
        </div>
        <motion.div layout className="services-grid">
          <AnimatePresence mode="popLayout">
            {visibleServices.map((service, index) => {
              const Icon = serviceIcons[service.icon];
              return (
                <motion.article
                  layout
                  key={service.name}
                  className="service-card"
                  initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.32,
                    delay: index < 4 ? index * 0.035 : 0,
                  }}
                  {...(!reducedMotion ? { whileHover: { y: -4 } } : {})}
                >
                  <div className="service-photo-wrap">
                    <img
                      src={service.image}
                      alt={service.alt}
                      width="1000"
                      height="720"
                      loading="lazy"
                    />
                    <span className="service-icon">
                      <Icon aria-hidden="true" />
                    </span>
                  </div>
                  <div className="service-card-copy">
                    <span className="service-category">{service.group}</span>
                    <h3>{service.name}</h3>
                    <p>{service.description}</p>
                    <button
                      type="button"
                      className="service-inquire"
                      onClick={() => inquire(service.name)}
                    >
                      Inquire on WhatsApp <ArrowUpRight aria-hidden="true" />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
        <div className="ceiling-feature">
          <div className="ceiling-feature-image">
            <img
              src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1500&q=85"
              alt="Warmly illuminated living room with a crafted ceiling and layered light"
              width="1500"
              height="900"
              loading="lazy"
            />
          </div>
          <div className="ceiling-feature-copy">
            <p className="eyebrow">
              <span /> A SIGNATURE DETAIL
            </p>
            <h3>
              Wooden false ceiling.
              <br />
              <em>Complete end-to-end interiors.</em>
            </h3>
            <p>
              Warm timber detail, considered lighting, and the skilled hands to bring it all
              together.
            </p>
            <button
              type="button"
              className="button button-dark"
              onClick={() => inquire("Wooden False Ceiling")}
            >
              Request a quick quote <ArrowUpRight aria-hidden="true" />
            </button>
          </div>
          <span className="ceiling-feature-index" aria-hidden="true">
            KK / 12
          </span>
        </div>
      </div>
    </section>
  );
}

function BeforeAfterSection() {
  const [reveal, setReveal] = useState(52);
  const reducedMotion = useReducedMotion();

  return (
    <section className="section comparison-section" aria-labelledby="comparison-title">
      <div className="site-container comparison-layout">
        <div className="comparison-copy">
          <p className="eyebrow">
            <span /> A ROOM, REIMAGINED
          </p>
          <h2 id="comparison-title">See what a considered finish can do.</h2>
          <p>
            Move the divider to reveal a design-led interior. Every material and trade, thoughtfully
            brought together.
          </p>
          <div className="comparison-prompt">
            <ArrowRight aria-hidden="true" /> Drag to reveal transformation
          </div>
          <p className="comparison-source-note">
            Illustrative Unsplash photography, shown for inspiration rather than as a{" "}
            {siteConfig.businessName} project.
          </p>
          <a className="text-link" href="#contact">
            Talk through your space <ArrowRight aria-hidden="true" />
          </a>
        </div>
        <div className="comparison-frame">
          <img
            className="comparison-after"
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=88"
            alt="Finished warm contemporary living room after interior design and finishing"
            width="1800"
            height="1200"
            loading="lazy"
          />
          <div
            className="comparison-before-layer"
            style={{ clipPath: `inset(0 ${100 - reveal}% 0 0)` }}
          >
            <img
              src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1800&q=85"
              alt="Unfinished architectural interior before the final design finishes"
              width="1800"
              height="1200"
              loading="lazy"
            />
          </div>
          <span className="comparison-label comparison-label-before">Before</span>
          <span className="comparison-label comparison-label-after">After</span>
          <div className="comparison-divider" style={{ left: `${reveal}%` }} aria-hidden="true">
            <span>
              <ArrowLeft />
              <ArrowRight />
            </span>
          </div>
          <input
            className="comparison-range"
            type="range"
            min="5"
            max="95"
            value={reveal}
            onChange={(event) => setReveal(Number(event.currentTarget.value))}
            aria-label="Drag to reveal the completed interior"
            aria-valuetext={`Showing ${reveal}% before and ${100 - reveal}% after`}
            style={{ transition: reducedMotion ? "none" : undefined }}
          />
        </div>
      </div>
    </section>
  );
}

function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState<(typeof portfolioCategories)[number]>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const reducedMotion = useReducedMotion();
  const visiblePhotos = portfolioItems.filter(
    (photo) => activeCategory === "All" || photo.category === activeCategory,
  );
  const selectedPhoto = selectedIndex === null ? undefined : visiblePhotos[selectedIndex];
  const instagramHref = getInstagramHref();
  const reviewImagesAreInspiration = true;

  useEffect(() => {
    if (selectedIndex === null) return;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedIndex(null);
      if (event.key === "ArrowRight") {
        setSelectedIndex((current) => ((current ?? 0) + 1) % visiblePhotos.length);
      }
      if (event.key === "ArrowLeft") {
        setSelectedIndex((current) =>
          current === null ? 0 : (current - 1 + visiblePhotos.length) % visiblePhotos.length,
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [selectedIndex, visiblePhotos.length]);

  const nextPhoto = () =>
    setSelectedIndex((current) => ((current ?? 0) + 1) % visiblePhotos.length);
  const previousPhoto = () =>
    setSelectedIndex((current) =>
      current === null ? 0 : (current - 1 + visiblePhotos.length) % visiblePhotos.length,
    );

  return (
    <section className="section portfolio-section" id="projects">
      <div className="site-container">
        <div className="portfolio-heading-row">
          <SectionHeading
            eyebrow="SPACES THAT FEEL LIKE YOU"
            title="A visual language for every room."
            description="Explore a few thoughtful directions for the rooms and details that make a home."
          />
          <span className="portfolio-index">COLLECTED / 01—08</span>
        </div>
        <div
          className="filter-tabs portfolio-filters"
          role="group"
          aria-label="Filter interior inspiration"
        >
          {portfolioCategories.map((category) => (
            <button
              type="button"
              key={category}
              className={
                activeCategory === category ? "filter-tab filter-tab-active" : "filter-tab"
              }
              aria-pressed={activeCategory === category}
              onClick={() => {
                setActiveCategory(category);
                setSelectedIndex(null);
              }}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="portfolio-grid">
          {visiblePhotos.map((photo, index) => (
            <motion.button
              type="button"
              className={`portfolio-card ${photo.shape}`}
              key={photo.title}
              onClick={() => setSelectedIndex(index)}
              aria-label={`View image: ${photo.title}`}
              {...(!reducedMotion ? { whileHover: { y: -3 } } : {})}
              initial={reducedMotion ? false : { opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: Math.min(index, 4) * 0.06 }}
            >
              <img src={photo.src} alt={photo.alt} width="1400" height="1000" loading="lazy" />
              <span className="portfolio-card-shade" />
              <span className="portfolio-card-caption">
                <span>{photo.category}</span>
                <strong>{photo.title}</strong>
              </span>
              <span className="portfolio-open">
                <ArrowUpRight aria-hidden="true" />
              </span>
            </motion.button>
          ))}
        </div>
        {reviewImagesAreInspiration ? (
          <p className="image-source-note">
            Interior photography is sourced from Unsplash for visual inspiration; it is not
            presented as {siteConfig.businessName} client project photography.
          </p>
        ) : null}
        <div className="instagram-banner">
          <div className="instagram-icon">
            <InstagramBrandLogo className="instagram-brand-svg" />
          </div>
          <div className="instagram-copy">
            <p className="eyebrow">
              <span /> FOLLOW ALONG
            </p>
            <h3>See our latest work on Instagram.</h3>
            <p>More thoughtful spaces, details, and ideas from {siteConfig.businessName}.</p>
          </div>
          {instagramHref ? (
            <a
              href={instagramHref}
              className="button button-dark instagram-link"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Follow ${siteConfig.businessName} on Instagram`}
            >
              Follow on Instagram <ArrowUpRight aria-hidden="true" />
            </a>
          ) : (
            <span className="instagram-unavailable" aria-disabled="true">
              Coming soon
            </span>
          )}
        </div>
      </div>
      <AnimatePresence>
        {selectedPhoto ? (
          <motion.div
            className="lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={`Image viewer: ${selectedPhoto.title}`}
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setSelectedIndex(null);
            }}
          >
            <motion.div
              className="lightbox-panel"
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.25 }}
            >
              <button
                ref={closeButtonRef}
                className="lightbox-close"
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close image viewer"
              >
                <X aria-hidden="true" />
              </button>
              <button
                className="lightbox-nav lightbox-previous"
                type="button"
                onClick={previousPhoto}
                aria-label="Previous image"
              >
                <ChevronLeft aria-hidden="true" />
              </button>
              <img src={selectedPhoto.src} alt={selectedPhoto.alt} width="1400" height="1000" />
              <button
                className="lightbox-nav lightbox-next"
                type="button"
                onClick={nextPhoto}
                aria-label="Next image"
              >
                <ChevronRight aria-hidden="true" />
              </button>
              <div className="lightbox-caption">
                <span>{selectedPhoto.category}</span>
                <strong>{selectedPhoto.title}</strong>
                <span>
                  {(selectedIndex ?? 0) + 1} / {visiblePhotos.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}

function CompletedProjectsSlideshow() {
  const reducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [playing, setPlaying] = useState(true);
  const [paused, setPaused] = useState(false);
  const [interactionTick, setInteractionTick] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const total = completedProjects.length;
  const activeProject = completedProjects[activeIndex] ?? completedProjects[0];

  const goTo = useCallback(
    (index: number, nextDirection?: number) => {
      const normalized = ((index % total) + total) % total;
      setDirection(nextDirection ?? (index >= activeIndex ? 1 : -1));
      setActiveIndex(normalized);
      setInteractionTick((tick) => tick + 1);
    },
    [activeIndex, total],
  );

  const goNext = useCallback(() => goTo(activeIndex + 1, 1), [activeIndex, goTo]);
  const goPrev = useCallback(() => goTo(activeIndex - 1, -1), [activeIndex, goTo]);

  useEffect(() => {
    if (!playing || paused || reducedMotion) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((current) => (current + 1) % total);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [playing, paused, reducedMotion, total, interactionTick]);

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
    setPaused(true);
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const startX = touchStartX.current;
    const endX = event.changedTouches[0]?.clientX ?? null;
    touchStartX.current = null;
    setPaused(false);
    if (startX === null || endX === null) return;
    const delta = startX - endX;
    if (Math.abs(delta) > 40) {
      if (delta > 0) goNext();
      else goPrev();
    }
  };

  return (
    <section
      className="section completed-projects-section"
      id="completed-projects"
      aria-roledescription="carousel"
      aria-label="Completed projects slideshow"
    >
      <div className="site-container">
        <div className="completed-heading-row">
          <SectionHeading
            eyebrow="OUR REAL WORK"
            title="Completed projects."
            description="A look at real interiors crafted and delivered by K.K Interiors across Greater Noida West and Ghaziabad."
          />
          <div className="completed-meta-controls">
            <span className="completed-counter">
              0{activeIndex + 1} / 0{total}
            </span>
            <button
              type="button"
              className="completed-play-toggle"
              onClick={() => setPlaying((current) => !current)}
              aria-label={playing ? "Pause project slideshow" : "Play project slideshow"}
            >
              {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
              <span>{playing ? "Pause" : "Auto-slide"}</span>
            </button>
          </div>
        </div>

        <div
          className="completed-slider"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="completed-stage" aria-live="polite">
            <AnimatePresence initial={false} mode="wait" custom={direction}>
              {activeProject ? (
                <motion.figure
                  key={activeProject.id}
                  className="completed-slide"
                  initial={reducedMotion ? false : { opacity: 0, x: direction > 0 ? 48 : -48 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={
                    reducedMotion ? { opacity: 1 } : { opacity: 0, x: direction > 0 ? -48 : 48 }
                  }
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                >
                  <img
                    src={activeProject.src}
                    alt=""
                    aria-hidden="true"
                    className="completed-slide-backdrop"
                  />
                  <div className="completed-slide-scrim" aria-hidden="true" />
                  <img
                    src={activeProject.src}
                    alt={activeProject.alt}
                    className="completed-slide-image"
                    loading="eager"
                  />
                  <figcaption className="completed-slide-caption">
                    <span className="completed-slide-category">{activeProject.category}</span>
                    <h3>{activeProject.title}</h3>
                    <p>{activeProject.description}</p>
                  </figcaption>
                </motion.figure>
              ) : null}
            </AnimatePresence>

            <button
              type="button"
              className="completed-arrow completed-arrow-prev"
              onClick={goPrev}
              aria-label="Previous completed project"
            >
              <ChevronLeft aria-hidden="true" />
            </button>
            <button
              type="button"
              className="completed-arrow completed-arrow-next"
              onClick={goNext}
              aria-label="Next completed project"
            >
              <ChevronRight aria-hidden="true" />
            </button>
          </div>

          <div className="completed-dots" role="tablist" aria-label="Choose completed project">
            {completedProjects.map((project, index) => (
              <button
                key={project.id}
                type="button"
                role="tab"
                aria-selected={index === activeIndex}
                aria-label={`Show project ${index + 1}: ${project.title}`}
                className={`completed-dot${index === activeIndex ? " completed-dot-active" : ""}`}
                onClick={() => goTo(index)}
              />
            ))}
          </div>

          <div className="completed-thumbs" aria-label="Project photo thumbnails">
            {completedProjects.map((project, index) => (
              <button
                key={project.id}
                type="button"
                className={`completed-thumb${index === activeIndex ? " completed-thumb-active" : ""}`}
                onClick={() => goTo(index)}
                aria-label={`View ${project.title}`}
                aria-current={index === activeIndex ? "true" : undefined}
              >
                <img src={project.src} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ReviewsSection({ onUnavailable }: { onUnavailable: NoticeSetter }) {
  const reviewHref = getGoogleReviewHref();
  const reducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [interactionTick, setInteractionTick] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const total = reviewCards.length;

  const goTo = useCallback(
    (index: number) => {
      setActiveIndex(((index % total) + total) % total);
      setInteractionTick((tick) => tick + 1);
    },
    [total],
  );

  const goNext = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);
  const goPrev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);

  useEffect(() => {
    if (paused || reducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % total);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [paused, reducedMotion, total, interactionTick]);

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
    setPaused(true);
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const startX = touchStartX.current;
    const endX = event.changedTouches[0]?.clientX ?? null;
    touchStartX.current = null;
    setPaused(false);
    if (startX === null || endX === null) return;
    const delta = startX - endX;
    if (Math.abs(delta) > 40) {
      if (delta > 0) goNext();
      else goPrev();
    }
  };

  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;

  return (
    <section
      className="section reviews-section"
      id="reviews"
      aria-roledescription="carousel"
      aria-label="Client testimonials"
    >
      <div className="site-container">
        <div className="reviews-heading">
          <div>
            <p className="eyebrow">
              <span /> KIND WORDS, SHARED
            </p>
            <h2>
              Made with care.
              <br />
              <em>Remembered in the details.</em>
            </h2>
          </div>
          <div className="rating-summary">
            <span className="rating-number">{siteConfig.rating}</span>
            <span className="rating-stars" aria-label="5 out of 5 stars">
              ★★★★★
            </span>
            <span>Google rated</span>
          </div>
        </div>

        <div
          className="testimonial-slider"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <button
            type="button"
            className="slider-arrow slider-arrow-prev"
            onClick={goPrev}
            aria-label="Previous testimonial"
          >
            <ChevronLeft aria-hidden="true" />
          </button>

          <div className="testimonial-stage" aria-live="polite">
            {reviewCards.map((review, index) => {
              let positionClass = "testimonial-slide-hidden";
              if (index === activeIndex) positionClass = "testimonial-slide-active";
              else if (index === prevIndex) positionClass = "testimonial-slide-prev";
              else if (index === nextIndex) positionClass = "testimonial-slide-next";

              return (
                <article
                  key={review.id}
                  className={`review-card testimonial-slide ${positionClass}`}
                  aria-hidden={index !== activeIndex}
                  onClick={index !== activeIndex ? () => goTo(index) : undefined}
                >
                  <Quote aria-hidden="true" className="review-quote-icon" />
                  <div className="review-card-top">
                    <div className="review-stars" aria-label={`${review.rating} out of 5 stars`}>
                      {"★".repeat(review.rating)}
                    </div>
                    <span className="review-index">
                      0{index + 1} / 0{total}
                    </span>
                  </div>
                  <blockquote>“{review.quote}”</blockquote>
                  <div className="review-card-meta">
                    <div className="review-source">
                      <span className="google-g" aria-hidden="true">
                        G
                      </span>
                      <div>
                        <strong className="review-client">{review.clientName}</strong>
                        <span className="review-project">{review.projectType}</span>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <button
            type="button"
            className="slider-arrow slider-arrow-next"
            onClick={goNext}
            aria-label="Next testimonial"
          >
            <ChevronRight aria-hidden="true" />
          </button>
        </div>

        <div className="testimonial-dots" role="tablist" aria-label="Choose testimonial">
          {reviewCards.map((review, index) => (
            <button
              key={review.id}
              type="button"
              role="tab"
              aria-selected={index === activeIndex}
              aria-label={`Show testimonial ${index + 1}`}
              className={`testimonial-dot${index === activeIndex ? " testimonial-dot-active" : ""}`}
              onClick={() => goTo(index)}
            />
          ))}
        </div>

        <div className="reviews-footer">
          <span>Source: Google Business Profile</span>
          {reviewHref ? (
            <a className="text-link" href={reviewHref} target="_blank" rel="noopener noreferrer">
              Leave a review on Google <ArrowUpRight aria-hidden="true" />
            </a>
          ) : (
            <button
              type="button"
              className="text-link review-unavailable"
              onClick={() => onUnavailable("The Google review link is not available yet.")}
              title="Google review link has not been added yet."
            >
              Leave a review on Google <ArrowUpRight aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

function ContactCard({
  href,
  logo,
  title,
  detail,
  action,
  label,
  newTab,
  dormantNote,
}: {
  href: string | null;
  logo: ReactNode;
  title: string;
  detail: string;
  action: string;
  label: string;
  newTab?: boolean;
  dormantNote?: string;
}) {
  const contents = (
    <>
      <span className="contact-card-logo" aria-hidden="true">
        {logo}
      </span>
      <span className="contact-card-content">
        <strong>{title}</strong>
        <span>{detail}</span>
        {href ? (
          <span className="contact-card-action">
            {action} <ArrowUpRight aria-hidden="true" />
          </span>
        ) : (
          <span className="contact-card-status">{dormantNote ?? "Coming soon"}</span>
        )}
      </span>
    </>
  );

  return href ? (
    <a
      className="contact-card"
      href={href}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noopener noreferrer" : undefined}
      aria-label={label}
    >
      {contents}
    </a>
  ) : (
    <div
      className="contact-card contact-card-dormant"
      aria-disabled="true"
      aria-label={`${title} — ${dormantNote ?? "Coming soon"}`}
    >
      {contents}
    </div>
  );
}

function ContactSection({ notice }: { notice: string }) {
  const [form, setForm] = useState<InquiryInput>(emptyInquiry);
  const [errors, setErrors] = useState<Partial<Record<FormField, string>>>({});
  const [formMessage, setFormMessage] = useState("");
  const reducedMotion = useReducedMotion();
  const phoneHref = getPhoneHref();
  const whatsappHref = getWhatsAppHref();
  const emailHref = getEmailHref();
  const instagramHref = getInstagramHref();
  const instagramHandle = getInstagramHandle();

  const updateField = <K extends FormField>(key: K, value: InquiryInput[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      const updated = { ...current };
      delete updated[key];
      return updated;
    });
    setFormMessage("");
  };

  const sendInquiry = (channel: "email" | "whatsapp") => {
    const result = inquirySchema.safeParse(form);
    if (!result.success) {
      const nextErrors: Partial<Record<FormField, string>> = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0];
        if (
          (field === "fullName" ||
            field === "phoneNumber" ||
            field === "service" ||
            field === "propertyType" ||
            field === "message") &&
          !nextErrors[field]
        ) {
          nextErrors[field] = issue.message;
        }
      }
      setErrors(nextErrors);
      setFormMessage("Please check the highlighted fields before continuing.");
      return;
    }

    const safeInquiry = result.data;
    const message = [
      `Hello ${siteConfig.businessName},`,
      "I'd like to request a free site visit.",
      "",
      `Name: ${safeInquiry.fullName}`,
      `Phone: ${safeInquiry.phoneNumber}`,
      `Service: ${safeInquiry.service}`,
      `Property type: ${safeInquiry.propertyType}`,
      `Message: ${safeInquiry.message || "Not provided"}`,
    ].join("\n");

    if (channel === "email") {
      const href = getEmailHref(`Interior Design Inquiry — ${safeInquiry.service}`, message);
      if (!href) {
        setFormMessage("Email details are not connected yet. Choose WhatsApp or try again later.");
        return;
      }
      window.location.href = href;
      setFormMessage("Your email draft is ready. Review it and press Send in your email app.");
      return;
    }

    const href = getWhatsAppHref(message);
    if (!href) {
      setFormMessage("WhatsApp details are not connected yet. Choose email or try again later.");
      return;
    }
    window.open(href, "_blank", "noopener,noreferrer");
    setFormMessage("WhatsApp opened with your enquiry. Review the details and press Send there.");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    sendInquiry("whatsapp");
  };

  return (
    <section className="section contact-section" id="contact">
      <div className="site-container">
        <div className="contact-intro">
          <div>
            <p className="eyebrow">
              <span /> LET'S MAKE ROOM FOR BETTER
            </p>
            <h2>
              A thoughtful space
              <br />
              <em>starts with a conversation.</em>
            </h2>
          </div>
          <p>
            Tell us what you have in mind. We’ll take it from first measure to the finishing
            touches.
          </p>
        </div>
        <div className="contact-layout">
          <div className="contact-direct">
            <div className="contact-subhead">
              <span>01 / REACH US DIRECTLY</span>
              <span className="contact-rule" />
            </div>
            <ContactCard
              href={phoneHref}
              logo={<PhoneBrandLogo className="brand-logo-svg" />}
              title="Call directly"
              detail={siteConfig.phoneNumber}
              action="Open phone dialer"
              label={`Call ${siteConfig.businessName} at ${siteConfig.phoneNumber}`}
            />
            <ContactCard
              href={whatsappHref}
              logo={<WhatsAppBrandLogo className="brand-logo-svg" />}
              title="Chat on WhatsApp"
              detail={siteConfig.phoneNumber}
              action="Start a conversation"
              label={`Chat with ${siteConfig.businessName} on WhatsApp`}
              newTab
            />
            <ContactCard
              href={emailHref}
              logo={<GmailBrandLogo className="brand-logo-svg" />}
              title="Email us"
              detail={siteConfig.emailAddress}
              action="Open email app"
              label={`Email ${siteConfig.businessName} at ${siteConfig.emailAddress}`}
            />
            <ContactCard
              href={instagramHref}
              logo={<InstagramBrandLogo className="brand-logo-svg" />}
              title="Instagram"
              detail={instagramHandle ?? "Follow us on Instagram"}
              action="View Instagram profile"
              label={`Follow ${siteConfig.businessName} on Instagram`}
              dormantNote="Coming soon"
              newTab
            />
            <div className="hours-note">
              <span className="hours-dot" />
              <span>
                <strong>Business hours</strong>
                <br />
                {siteConfig.businessHours}
              </span>
            </div>
            <p className="contact-location-note">
              <MapPin aria-hidden="true" /> Serving Greater Noida West &amp; Ghaziabad
            </p>
          </div>

          <motion.div
            className="inquiry-card"
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inquiry-card-heading">
              <span className="inquiry-number">02</span>
              <div>
                <p className="eyebrow">A FEW DETAILS</p>
                <h3>Tell us about your space.</h3>
              </div>
            </div>
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-grid">
                <label className="form-label" htmlFor="fullName">
                  Full name <span aria-hidden="true">*</span>
                  <input
                    id="fullName"
                    name="fullName"
                    autoComplete="name"
                    value={form.fullName}
                    onChange={(event) => updateField("fullName", event.currentTarget.value)}
                    className="form-field"
                    maxLength={90}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? "fullName-error" : undefined}
                    placeholder="Your name"
                  />
                  {errors.fullName ? (
                    <span className="field-error" id="fullName-error">
                      {errors.fullName}
                    </span>
                  ) : null}
                </label>
                <label className="form-label" htmlFor="phoneNumber">
                  Phone number <span aria-hidden="true">*</span>
                  <input
                    id="phoneNumber"
                    name="phoneNumber"
                    autoComplete="tel"
                    type="tel"
                    value={form.phoneNumber}
                    onChange={(event) => updateField("phoneNumber", event.currentTarget.value)}
                    className="form-field"
                    maxLength={20}
                    aria-invalid={Boolean(errors.phoneNumber)}
                    aria-describedby={errors.phoneNumber ? "phoneNumber-error" : undefined}
                    placeholder="+91 78277 96064"
                  />
                  {errors.phoneNumber ? (
                    <span className="field-error" id="phoneNumber-error">
                      {errors.phoneNumber}
                    </span>
                  ) : null}
                </label>
                <div className="form-label">
                  Select service <span aria-hidden="true">*</span>
                  <Select
                    value={form.service}
                    onValueChange={(value) =>
                      updateField("service", value as InquiryInput["service"])
                    }
                  >
                    <SelectTrigger
                      className="form-field form-select"
                      aria-label="Select service"
                      aria-invalid={Boolean(errors.service)}
                    >
                      <SelectValue placeholder="Choose a service" />
                    </SelectTrigger>
                    <SelectContent>
                      {services.map((service) => (
                        <SelectItem key={service.name} value={service.name}>
                          {service.name}
                        </SelectItem>
                      ))}
                      <SelectItem value="Full Home Interior">Full Home Interior</SelectItem>
                      <SelectItem value="Wooden False Ceiling">Wooden False Ceiling</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.service ? <span className="field-error">{errors.service}</span> : null}
                </div>
                <div className="form-label">
                  Property type <span aria-hidden="true">*</span>
                  <Select
                    value={form.propertyType}
                    onValueChange={(value) =>
                      updateField("propertyType", value as InquiryInput["propertyType"])
                    }
                  >
                    <SelectTrigger
                      className="form-field form-select"
                      aria-label="Property type"
                      aria-invalid={Boolean(errors.propertyType)}
                    >
                      <SelectValue placeholder="Choose property type" />
                    </SelectTrigger>
                    <SelectContent>
                      {propertyTypeOptions.map((option) => (
                        <SelectItem key={option} value={option}>
                          {option}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.propertyType ? (
                    <span className="field-error">{errors.propertyType}</span>
                  ) : null}
                </div>
                <label className="form-label form-label-wide" htmlFor="message">
                  Message <span className="optional-label">(optional)</span>
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={(event) => updateField("message", event.currentTarget.value)}
                    className="form-field form-textarea"
                    maxLength={800}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    placeholder="A little about your project, timeline, or ideas…"
                    rows={3}
                  />
                  {errors.message ? (
                    <span className="field-error" id="message-error">
                      {errors.message}
                    </span>
                  ) : null}
                </label>
              </div>
              <div className="form-actions">
                <button
                  type="button"
                  className="button button-outline"
                  onClick={() => sendInquiry("email")}
                >
                  <Mail aria-hidden="true" /> Send message
                </button>
                <button type="submit" className="button button-dark">
                  <MessageCircle aria-hidden="true" /> Send on WhatsApp
                </button>
              </div>
              <p className="form-privacy-note">
                Your message opens in your email or WhatsApp app; review it there before sending.
              </p>
              {formMessage ? (
                <p className="form-message" role="status">
                  {formMessage}
                </p>
              ) : null}
              {notice ? (
                <p className="form-message form-message-site" role="status">
                  {notice}
                </p>
              ) : null}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SiteFooter() {
  const phoneHref = getPhoneHref();
  const whatsappHref = getWhatsAppHref();
  const emailHref = getEmailHref();
  const instagramHref = getInstagramHref();

  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="footer-main">
          <div className="footer-brand-column">
            <BrandMark inverse />
            <p>
              {siteConfig.businessName} — complete end-to-end interior design with quality materials
              &amp; skilled craftsmen.
            </p>
            <div className="footer-socials" aria-label="Contact and social links">
              <ContactTarget
                href={phoneHref}
                className="footer-social"
                label={`Call ${siteConfig.businessName}`}
              >
                <PhoneBrandLogo className="footer-brand-svg" />
              </ContactTarget>
              <ContactTarget
                href={whatsappHref}
                className="footer-social"
                label={`WhatsApp ${siteConfig.businessName}`}
                newTab
              >
                <WhatsAppBrandLogo className="footer-brand-svg" />
              </ContactTarget>
              <ContactTarget
                href={emailHref}
                className="footer-social"
                label={`Email ${siteConfig.businessName}`}
              >
                <GmailBrandLogo className="footer-brand-svg" />
              </ContactTarget>
              {instagramHref ? (
                <a
                  className="footer-social"
                  href={instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow ${siteConfig.businessName} on Instagram`}
                >
                  <InstagramBrandLogo className="footer-brand-svg" />
                </a>
              ) : (
                <span
                  className="footer-social footer-social-dormant"
                  aria-disabled="true"
                  title="Instagram coming soon"
                >
                  <InstagramBrandLogo className="footer-brand-svg" />
                </span>
              )}
            </div>
          </div>
          <div className="footer-links-column">
            <p className="footer-column-title">EXPLORE</p>
            {navigation.slice(1).map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </div>
          <div className="footer-address-column">
            <p className="footer-column-title">FIND US</p>
            <p className="footer-address">
              <MapPin aria-hidden="true" />
              {siteConfig.address}
            </p>
            <div className="footer-direct-links">
              {phoneHref ? (
                <a
                  href={phoneHref}
                  className="footer-direct-link"
                  aria-label={`Call ${siteConfig.businessName} at ${siteConfig.phoneNumber}`}
                >
                  <Phone aria-hidden="true" /> {siteConfig.phoneNumber}
                </a>
              ) : null}
              {emailHref ? (
                <a
                  href={emailHref}
                  className="footer-direct-link"
                  aria-label={`Email ${siteConfig.businessName}`}
                >
                  <Mail aria-hidden="true" /> {siteConfig.emailAddress}
                </a>
              ) : null}
            </div>
            <p className="footer-hours">{siteConfig.businessHours}</p>
          </div>
          <div className="footer-map-column">
            <div className="map-frame">
              <iframe
                title={`Map showing ${siteConfig.businessName} in Ghaziabad, Uttar Pradesh`}
                src={`https://www.google.com/maps?q=${encodeURIComponent(siteConfig.address)}&output=embed`}
                width="600"
                height="340"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <a
              className="directions-link"
              href={siteConfig.googleMapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Get directions <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 {siteConfig.businessName}. All rights reserved.</span>
          <span>{siteConfig.category}</span>
          <a href="#home">
            Back to top <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

function FloatingActions({ onUnavailable }: { onUnavailable: NoticeSetter }) {
  const phoneHref = getPhoneHref();
  const whatsappHref = getWhatsAppHref();

  return (
    <>
      <div className="mobile-action-bar" aria-label="Quick contact actions">
        <ContactTarget
          href={phoneHref}
          className="mobile-action"
          label={`Call ${siteConfig.businessName}`}
        >
          <Phone aria-hidden="true" />
          <span>Call</span>
        </ContactTarget>
        <ContactTarget
          href={whatsappHref}
          className="mobile-action mobile-action-chat"
          label={`Chat with ${siteConfig.businessName} on WhatsApp`}
          newTab
        >
          <WhatsAppBrandLogo className="mobile-wa-svg" />
          <span>WhatsApp</span>
        </ContactTarget>
        <a className="mobile-action mobile-action-quote" href="#contact">
          <Sparkles aria-hidden="true" />
          <span>Get quote</span>
        </a>
      </div>
      {whatsappHref ? (
        <a
          className="desktop-whatsapp-float"
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat with ${siteConfig.businessName} on WhatsApp`}
        >
          <span className="whatsapp-pulse" />
          <WhatsAppBrandLogo className="floating-whatsapp-svg" />
          <span className="float-tooltip">Chat on WhatsApp</span>
        </a>
      ) : (
        <button
          type="button"
          className="desktop-whatsapp-float desktop-whatsapp-disabled"
          aria-label="WhatsApp details are not available yet"
          title="WhatsApp details have not been added yet."
          onClick={() => onUnavailable("WhatsApp details are not available yet.")}
        >
          <WhatsAppBrandLogo className="floating-whatsapp-svg" />
        </button>
      )}
    </>
  );
}

export function KkInteriorSite() {
  const [notice, setNotice] = useState("");
  const [aboutOpen, setAboutOpen] = useState(false);
  const noticeTimer = useRef<number | null>(null);
  const reducedMotion = useReducedMotion();

  const notify = (message: string) => {
    setNotice(message);
    if (noticeTimer.current !== null) window.clearTimeout(noticeTimer.current);
    noticeTimer.current = window.setTimeout(() => setNotice(""), 5200);
  };

  useEffect(
    () => () => {
      if (noticeTimer.current !== null) window.clearTimeout(noticeTimer.current);
    },
    [],
  );

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader onUnavailable={notify} onOpenAbout={() => setAboutOpen(true)} />
      <main id="main-content">
        <Hero onUnavailable={notify} />
        <AboutSection onOpenAbout={() => setAboutOpen(true)} />
        <ProcessSection />
        <ServicesSection onUnavailable={notify} />
        <BeforeAfterSection />
        <PortfolioSection />
        <CompletedProjectsSlideshow />
        <ReviewsSection onUnavailable={notify} />
        <ContactSection notice={notice} />
      </main>
      <SiteFooter />
      <FloatingActions onUnavailable={notify} />
      <AboutModal open={aboutOpen} onClose={() => setAboutOpen(false)} />
      <AnimatePresence>
        {notice ? (
          <motion.div
            className="site-notice"
            role="status"
            initial={reducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 5 }}
            transition={{ duration: 0.2 }}
          >
            <span className="notice-check">
              <Check aria-hidden="true" />
            </span>
            {notice}
            <button type="button" onClick={() => setNotice("")} aria-label="Dismiss message">
              <X aria-hidden="true" />
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
