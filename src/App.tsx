import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Code2,
  GitBranch,
  GraduationCap,
  Layers3,
  Lightbulb,
  Mail,
  Menu,
  Palette,
  X,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { IconType } from "react-icons";
import {
  SiGithub,
  SiInstagram,
  SiTiktok,
  SiWhatsapp,
} from "react-icons/si";
import { Button } from "./components/ui/button";
import { GamesSection } from "./components/games/GamesSection";

const navigation = [
  { label: "Games", href: "#games" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Technologies", href: "#technologies" },
];

const learningAreas = [
  {
    icon: Palette,
    tag: "01 / VISUAL",
    title: "Interface design",
    text: "Exploring clear layouts, thoughtful details, and visual balance.",
  },
  {
    icon: Code2,
    tag: "02 / BUILD",
    title: "Web design",
    text: "Learning how HTML and CSS can turn an idea into a working page.",
  },
  {
    icon: Lightbulb,
    tag: "03 / THINK",
    title: "Creative problem-solving",
    text: "Breaking ideas into small steps and finding a useful way forward.",
  },
];

const principles = [
  {
    number: "01",
    title: "Stay curious",
    text: "Ask better questions before jumping into the first solution.",
  },
  {
    number: "02",
    title: "Keep it clear",
    text: "Make the useful thing easy to notice and the next step easy to take.",
  },
  {
    number: "03",
    title: "Learn by making",
    text: "Try ideas in small projects, learn from them, and keep improving.",
  },
];

const socialLinks = [
  {
    label: "WhatsApp",
    href: "https://wa.me/9779823882937?text=Hello%20Sangam!",
    icon: SiWhatsapp,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/sangam_6_78",
    icon: SiInstagram,
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@sangamholic8",
    icon: SiTiktok,
  },
  {
    label: "GitHub",
    href: "https://github.com/brothersangam5-blip",
    icon: SiGithub,
  },
];

function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reducedMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: reducedMotion ? 0.01 : 0.62, delay }}
    >
      {children}
    </motion.div>
  );
}

function SocialLink({
  label,
  href,
  icon: Icon,
  compact = false,
}: {
  label: string;
  href: string;
  icon: IconType;
  compact?: boolean;
}) {
  return (
    <a
      className={compact ? "social-link social-link-compact" : "social-link"}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
    >
      <Icon aria-hidden="true" size={compact ? 17 : 19} />
      {!compact && <span>{label}</span>}
      {compact && <ArrowUpRight aria-hidden="true" size={13} className="social-external" />}
    </a>
  );
}

function App() {
  const cursorGlow = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const pointer = window.matchMedia("(pointer: fine)");
    if (!pointer.matches) return;

    let frame = 0;
    const moveGlow = (event: PointerEvent) => {
      if (!cursorGlow.current) return;
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        cursorGlow.current?.style.setProperty("--cursor-x", `${event.clientX}px`);
        cursorGlow.current?.style.setProperty("--cursor-y", `${event.clientY}px`);
      });
    };

    window.addEventListener("pointermove", moveGlow, { passive: true });
    return () => {
      window.removeEventListener("pointermove", moveGlow);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <div className="cursor-glow" ref={cursorGlow} aria-hidden="true" />
      <header className="site-header">
        <div className="nav-inner">
          <a className="wordmark" href="#home" onClick={closeMenu}>
            Sangam<span>Yogi</span>
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map((item) => (
              <a href={item.href} key={item.label}>{item.label}</a>
            ))}
          </nav>
          <a className="nav-cta" href="#contact">
            Say hello <ArrowUpRight aria-hidden="true" size={14} />
          </a>
          <Button
            className="mobile-menu-button"
            variant="outline"
            size="icon"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </Button>
        </div>
        {menuOpen && (
          <motion.nav
            className="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            {navigation.map((item) => (
              <a href={item.href} key={item.label} onClick={closeMenu}>
                {item.label}<ArrowUpRight aria-hidden="true" size={15} />
              </a>
            ))}
            <a href="#contact" onClick={closeMenu}>Get in touch<ArrowUpRight size={15} /></a>
          </motion.nav>
        )}
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-content">
            <motion.div
              className="availability-pill"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="availability-dot" />
              Student · Tech enthusiast
            </motion.div>
            <motion.h1
              className="hero-title"
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.14 } } }}
            >
              <motion.span
                variants={{
                  hidden: { clipPath: "inset(0 100% 0 0)" },
                  visible: { clipPath: "inset(0 -5% 0 0)" },
                }}
                transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
              >
                Welcome to
              </motion.span>
              <motion.span
                className="hero-title-accent"
                variants={{
                  hidden: { clipPath: "inset(0 100% 0 0)" },
                  visible: { clipPath: "inset(0 -5% 0 0)" },
                }}
                transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
              >
                Sangam World.
              </motion.span>
            </motion.h1>
            <motion.p
              className="hero-description"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
            >
              I’m Sangam Yogi, a student learning to craft clean digital
              experiences through web design, code, and creative exploration.
            </motion.p>
            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
            >
              <a className="primary-link" href="#games">
                Play some games <ArrowRight aria-hidden="true" size={16} />
              </a>
              <a className="quiet-link" href="#contact">
                Get in touch <ArrowDownRight aria-hidden="true" size={16} />
              </a>
            </motion.div>
          </div>

          <motion.div
            className="hero-art-wrap"
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.25, ease: "easeOut" }}
          >
            <motion.div
              className="abstract-art"
              animate={{ y: [0, -12, 0], rotate: [0, 2, 0, -2, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              aria-label="Abstract purple sculptural form"
              role="img"
            >
              <div className="art-aura" />
              <div className="art-ring art-ring-outer" />
              <div className="art-ring art-ring-inner" />
              <div className="art-sculpture">
                <span className="sculpture-fold sculpture-fold-one" />
                <span className="sculpture-fold sculpture-fold-two" />
                <span className="sculpture-fold sculpture-fold-three" />
                <span className="sculpture-core" />
              </div>
              <span className="art-orbit-dot art-orbit-dot-one" />
              <span className="art-orbit-dot art-orbit-dot-two" />
            </motion.div>
            <div className="art-caption">
              <span>DESIGN</span><i /><span>CODE</span><i /><span>CURIOSITY</span>
            </div>
          </motion.div>

          <div className="hero-bottom">
            <span className="mono-label">CLASS 11 · NEPAL</span>
            <a href="#games" className="scroll-cue">
              Scroll to explore <span className="scroll-line" />
            </a>
            <span className="mono-label">LEARNING BY MAKING</span>
          </div>
        </section>

        <GamesSection />

        <section className="about-section section-pad" id="about">
          <div className="section-container about-layout">
            <Reveal className="about-copy">
              <p className="section-kicker">02 / A LITTLE ABOUT ME</p>
              <h2 className="section-title">Here’s Sangam.</h2>
              <p>
                I’m Sangam Yogi, a Class 11 student from Nepal with a growing
                interest in technology, web design, and creative problem-solving.
              </p>
              <p>
                I’m learning by building: exploring how layout, color, and code
                come together to make the web feel useful and welcoming.
              </p>
              <p>
                There’s always something new to try. I like keeping an open mind,
                asking questions, and improving one small detail at a time.
              </p>
              <div className="credential-list">
                <span>Class 11 student</span>
                <span>Web design learner</span>
                <span>HTML & CSS</span>
                <span>Learning by building</span>
              </div>
              <p className="name-variants">
                <span className="mono-label">COMMON NAME SEARCHES</span>
                <span>Sangam Yogi · SangamYogi · Sangam Yogee · Saangam Yogi</span>
              </p>
            </Reveal>
            <Reveal className="about-visual" delay={0.12}>
              <div className="about-photo-frame">
                <div className="about-photo-glow" />
                <img
                  src="https://i.ibb.co/JRwVwFw8/1786196110358.png"
                  alt="Sangam Yogi"
                  loading="lazy"
                />
                <span className="photo-tag">SANGAM YOGI / NEPAL</span>
              </div>
              <motion.div
                className="floating-stack-card"
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
              >
                <p className="mono-label">CURRENT TOOLKIT</p>
                <div className="stack-items">
                  <span><Code2 size={15} /> HTML</span>
                  <span><Layers3 size={15} /> CSS</span>
                  <span><Palette size={15} /> UI design</span>
                  <span><GitBranch size={15} /> GitHub</span>
                </div>
              </motion.div>
            </Reveal>
          </div>
        </section>

        <section className="services-section section-pad" id="services">
          <div className="section-container">
            <Reveal className="section-heading-row">
              <div>
                <p className="section-kicker">03 / AREAS I’M EXPLORING</p>
                <h2 className="section-title">What I’m learning.</h2>
              </div>
              <p className="section-aside">
                I’m at the beginning of the journey, building foundations and
                finding the parts of digital craft that make me curious.
              </p>
            </Reveal>
            <div className="service-grid">
              {learningAreas.map((area, index) => {
                const Icon = area.icon;
                return (
                  <Reveal key={area.title} delay={index * 0.08}>
                    <motion.article
                      className="service-card"
                      whileHover={{ y: -4 }}
                      transition={{ duration: 0.2 }}
                    >
                      <p className="mono-label">{area.tag}</p>
                      <div className="service-icon"><Icon size={20} /></div>
                      <h3>{area.title}</h3>
                      <p>{area.text}</p>
                      <ArrowUpRight className="service-arrow" size={17} />
                    </motion.article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <section className="technology-section section-pad" id="technologies">
          <div className="section-container">
            <Reveal className="technology-heading">
              <p className="section-kicker">04 / THE BUILDING BLOCKS</p>
              <h2 className="section-title">Tools I’m growing with.</h2>
            </Reveal>
            <div className="technology-grid">
              {[
                { name: "HTML", icon: Code2 },
                { name: "CSS", icon: Layers3 },
                { name: "UI Design", icon: Palette },
                { name: "GitHub", icon: GitBranch },
                { name: "Creative ideas", icon: Lightbulb },
                { name: "Learning", icon: GraduationCap },
              ].map(({ name, icon: Icon }, index) => (
                <Reveal key={name} delay={index * 0.045}>
                  <div className="technology-item">
                    <Icon aria-hidden="true" size={23} strokeWidth={1.5} />
                    <span>{name}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="approach-section section-pad">
          <div className="section-container">
            <Reveal className="section-heading-row">
              <div>
                <p className="section-kicker">05 / MY APPROACH</p>
                <h2 className="section-title">Small steps. Real progress.</h2>
              </div>
              <p className="section-aside">
                A simple way I try to keep every experiment thoughtful, useful,
                and open to improvement.
              </p>
            </Reveal>
            <div className="principle-grid">
              {principles.map((principle, index) => (
                <Reveal key={principle.number} delay={index * 0.08}>
                  <article className="principle-card">
                    <span className="mono-label">{principle.number} / PRINCIPLE</span>
                    <h3>{principle.title}</h3>
                    <p>{principle.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="contact-glow" aria-hidden="true" />
          <Reveal className="contact-content">
            <p className="section-kicker">06 / LET’S CONNECT</p>
            <h2>Let’s make something<br /><span>meaningful.</span></h2>
            <p className="contact-description">
              Have an idea, a question, or just want to say hello? I’d love to hear from you.
            </p>
            <a className="primary-link contact-button" href="mailto:brothersangam5@gmail.com">
              Start a conversation <ArrowRight aria-hidden="true" size={17} />
            </a>
            <p className="response-note">ALWAYS HAPPY TO CONNECT AND LEARN</p>
          </Reveal>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand">
            <a className="wordmark" href="#home">Sangam<span>Yogi</span></a>
            <p>Student · Tech enthusiast · Digital creator</p>
          </div>
          <div className="footer-socials" aria-label="Social profiles">
            {socialLinks.map((social) => (
              <SocialLink key={social.label} {...social} compact />
            ))}
            <a className="social-link social-link-compact" href="mailto:brothersangam5@gmail.com" aria-label="Email Sangam">
              <Mail aria-hidden="true" size={17} />
              <ArrowUpRight aria-hidden="true" size={13} className="social-external" />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Sangam Yogi</span>
          <a href="#home">Back to top ↑</a>
          <span>NEPAL · DIGITAL CREATOR</span>
        </div>
      </footer>

      <a className="floating-contact" href="https://wa.me/9779823882937?text=Hello%20Sangam!" target="_blank" rel="noopener noreferrer" aria-label="Message Sangam on WhatsApp">
        <SiWhatsapp size={18} />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}

export default App;
