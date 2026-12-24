"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import scissorsKick from "../../image/scissors kick.jpg";
import ballInNet from "../../image/ball.jpg";
import awakeningSphere from "../../image/The digital Awakening.jpeg";
import digitalGlobe from "../../image/Digital Pratical.jpeg";
import deviceShowcaseOne from "../../image/digital floating device 1.jpeg";
import deviceShowcaseTwo from "../../image/digital floating device 2.jpeg";
import interfaceTexture from "../../image/website wire frame.jpg";
import lightTunnel from "../../image/blue light tunnel.jpg";
import temitopePortrait from "../../image/my pics.jpeg";
import en from "@/locales/en";
import fr from "@/locales/fr";
import es from "@/locales/es";
import { portfolio } from "@/config/portfolio";

const copy = { en, fr, es };
type Locale = keyof typeof copy;
const certificates = [
  { title: "Operating Systems Basics", file: "Operating_Systems_Basics_certificate_onikesamuel-gmail-com_1e877e0b-afbb-4c8d-96fa-d7c4e9c1561b.pdf" },
  { title: "Networking Devices and Initial Configuration", file: "Networking_Devices_and_Initial_Configuration_certificate_onikesamuel-gmail-com_e5ea31d4-7743-4763-a464-f8fcac49a82f.pdf" },
  { title: "C Essentials 1", file: "C_Essentials_1_certificate_onikesamuel-gmail-com_06df9d06-5e69-45c5-8cf2-c84f205aa175.pdf" },
];
function Arrow() { return <span aria-hidden="true">↗</span>; }

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  return reduced;
}

type TimelineBuilder = (timeline: gsap.core.Timeline) => void;
function usePinnedTimeline(sectionRef: React.RefObject<HTMLElement | null>, reducedMotion: boolean, build: TimelineBuilder) {
  const builderRef = useRef(build);
  builderRef.current = build;
  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "bottom bottom", scrub: true, invalidateOnRefresh: true },
      });
      builderRef.current(timeline);
    }, sectionRef);
    return () => context.revert();
  }, [reducedMotion, sectionRef]);
}

function LandingHero({ locale }: { locale: Locale }) {
  const sectionRef = useRef<HTMLElement>(null);
  const sphereRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const t = copy[locale];
  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !sphereRef.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap.fromTo(sphereRef.current, { yPercent: 0, scale: 1 }, { yPercent: 8, scale: 1.08, ease: "none", scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "bottom top", scrub: true, invalidateOnRefresh: true } });
    }, sectionRef);
    return () => context.revert();
  }, [reducedMotion]);
  return <section ref={sectionRef} className="hero landing-section" id="home" aria-labelledby="hero-title">
    <div className="hero-copy"><span className="eyebrow"><i/> {portfolio.role}</span><h1 id="hero-title">TEMITOPE<br/>SAMUEL <em>ONI</em></h1><p>{t.hero.intro}</p><div className="hero-actions"><a className="button button-primary" href="#work">{t.hero.work}<Arrow/></a><a className="button button-quiet" href="#contact">{t.nav.contact}<Arrow/></a></div><div className="hero-note"><span>01 / 13</span><i/> {t.hero.note}</div></div>
    <div className="hero-art"><div ref={sphereRef} className="hero-sphere" aria-hidden="true"><Image src={awakeningSphere} alt="" fill sizes="(max-width: 760px) 82vw, 48vw" priority /></div><figure className="hero-portrait"><Image src={temitopePortrait} alt="Temitope Samuel Oni" fill sizes="(max-width: 680px) 68vw, 32vw" priority /></figure><span className="hero-art-caption">Digital systems · thoughtful experiences</span></div>
    <div className="hero-bottom"><span>DESIGNING DIGITAL, WITH INTENTION</span><a href="#about">{t.hero.scroll} ↓</a></div>
  </section>;
}

function FootballSequence({ locale }: { locale: Locale }) {
  const sectionRef = useRef<HTMLElement>(null);
  const playerRef = useRef<HTMLDivElement>(null);
  const netRef = useRef<HTMLDivElement>(null);
  const ballRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const t = copy[locale].football;

  usePinnedTimeline(sectionRef, reducedMotion, timeline => {
    if (!playerRef.current || !netRef.current || !ballRef.current) return;
    timeline.fromTo(playerRef.current, { scale: 1.02, xPercent: 0, yPercent: 0 }, { scale: 1.17, xPercent: -1.4, yPercent: -1.2, duration: 0.62 }, 0);
    timeline.fromTo(ballRef.current, { x: 0, y: 0, scale: 0.28, opacity: 0, rotation: -18 }, { x: "17vw", y: "24vh", scale: 1.08, opacity: 1, rotation: 18, duration: 0.76 }, 0);
    timeline.fromTo(netRef.current, { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 0.42 }, ">-=0.08");
    timeline.to(ballRef.current, { opacity: 0, scale: 1.34, duration: 0.1 }, ">-=0.1");
  });

  return <section ref={sectionRef} className={`football-section${reducedMotion ? " is-still" : ""}`} id="football-story" aria-labelledby="football-title">
    <div className="football-stage">
      <div className="kick-frame" ref={playerRef}>
        <Image src={scissorsKick} alt={t.kickAlt} fill sizes="100vw" priority={false} />
      </div>
      <div className="net-frame" ref={netRef}>
        <Image src={ballInNet} alt={t.netAlt} fill sizes="100vw" />
      </div>
      <div className="football-shade" aria-hidden="true" />
      <div className="football-heading"><span className="section-kicker">{t.eyebrow}</span><h2 id="football-title">{t.title}</h2><p>{t.intro}</p></div>
      <div className="travel-ball" ref={ballRef} aria-hidden="true"><Image src={ballInNet} alt="" fill sizes="120px" /></div>
      <div className="football-footer"><span>{t.sequenceLabel}</span><span>{t.scrollHint} ↓</span></div>
      <p className="sr-only">{t.staticSummary}</p>
    </div>
  </section>;
}
void FootballSequence;

function DigitalAwakening({ locale }: { locale: Locale }) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  const t = copy[locale].awakening;
  const about = copy[locale].about;

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        setVideoReady(true);
        observer.disconnect();
      }
    }, { rootMargin: "240px" });
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [reducedMotion]);

  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section || reducedMotion) return;
    const observer = new IntersectionObserver(entries => {
      if (entries[0]?.isIntersecting) void video.play().catch(() => undefined);
      else video.pause();
    }, { threshold: 0.08 });
    observer.observe(section);
    return () => observer.disconnect();
  }, [videoReady, reducedMotion]);

  return <section ref={sectionRef} id="inspiration" className="awakening-section inspiration-section" aria-labelledby="awakening-title">
    <div className="awakening-stage">
      <div className="awakening-light" aria-hidden="true" />
      <div className="awakening-video-poster"><Image src={awakeningSphere} alt="" fill sizes="100vw" /></div>
      {videoReady && !reducedMotion && <video ref={videoRef} className="awakening-video" muted playsInline loop preload="none" poster={awakeningSphere.src} aria-label={t.videoLabel}><source src="/media/blue-digital-particles.mp4" type="video/mp4" /></video>}
      <div className="awakening-sphere" aria-hidden="true"><Image src={awakeningSphere} alt="" fill sizes="(max-width: 700px) 80vw, 45vw" /></div>
      <div className="awakening-copy"><span className="section-kicker">02 — {about.inspirationTitle}</span><h2 id="awakening-title">{about.inspirationTitle}.</h2><p>{locale === "en" ? portfolio.inspiration : about.inspiration}</p></div>
      <span className="scene-index">02 / 13</span>
    </div>
  </section>;
}

function WebsiteCreationSequence({ locale }: { locale: Locale }) {
  const sectionRef = useRef<HTMLElement>(null);
  const wireRef = useRef<HTMLDivElement>(null);
  const polishedRef = useRef<HTMLDivElement>(null);
  const codeRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const t = copy[locale].creation;
  usePinnedTimeline(sectionRef, reducedMotion, timeline => {
    if (wireRef.current) timeline.fromTo(wireRef.current, { opacity: 1, scale: 1 }, { opacity: 0.12, scale: 0.98, duration: 0.72 }, 0);
    if (polishedRef.current) timeline.fromTo(polishedRef.current, { opacity: 0, yPercent: 6 }, { opacity: 1, yPercent: 0, duration: 0.72 }, 0);
    if (codeRef.current) timeline.fromTo(codeRef.current, { opacity: 0.85, xPercent: 0 }, { opacity: 0.28, xPercent: -2, duration: 0.72 }, 0);
  });
  return <section ref={sectionRef} className={`creation-sequence${reducedMotion ? " is-still" : ""}`} id="creation-story" aria-labelledby="creation-title">
    <div className="creation-stage">
      <div className="creation-copy"><span className="section-kicker">05 — {t.eyebrow}</span><h2 id="creation-title">{t.title}</h2><p>{t.text}</p></div>
      <div className="creation-art" aria-label={t.title}>
        <div className="creation-code" ref={codeRef} aria-hidden="true"><span>const</span> experience = <b>&quot;made with intention&quot;</b><br/><i>layout</i>.<em>adapt</em>({`{ mobile: true }`})<br/><span>return</span> <strong>&lt;UsefulWebsite /&gt;</strong></div>
        <div className="creation-browser creation-wireframe" ref={wireRef} aria-hidden="true"><div className="creation-browser-top"><i/><i/><i/><b>YOUR WEBSITE</b></div><div className="creation-skeleton-nav"><i/><i/><i/><i/></div><div className="creation-skeleton-hero"><i/><i/><i/><b/></div><div className="creation-skeleton-cards"><i/><i/><i/></div></div>
        <div className="creation-browser creation-polished" ref={polishedRef}><div className="creation-browser-top"><i/><i/><i/><b>YOUR WEBSITE</b></div><div className="creation-ui"><div className="creation-ui-nav"><b>STUDIO / DIGITAL</b><span>Work&nbsp;&nbsp; About&nbsp;&nbsp; Contact</span></div><div className="creation-ui-hero"><small>DESIGN · DEVELOPMENT · DETAIL</small><strong>Build something<br/><em>worth exploring.</em></strong><p>Clear ideas, thoughtful design, made for people.</p><span>DISCOVER MORE&nbsp; ↗</span></div><div className="creation-ui-cards"><i/><i/><i/></div></div></div>
      </div>
      <div className="creation-steps"><span>{t.stageOne}</span><i/><span>{t.stageTwo}</span><i/><span>{t.stageThree}</span></div><span className="scene-index">05 / 13</span>
    </div>
  </section>;
}

function TransformationScene({ locale }: { locale: Locale }) {
  const sectionRef = useRef<HTMLElement>(null);
  const wireRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const t = copy[locale].transformation;
  usePinnedTimeline(sectionRef, reducedMotion, timeline => {
    if (wireRef.current) timeline.fromTo(wireRef.current, { scale: 1.08, opacity: 0.8 }, { scale: 1.22, opacity: 0.26, duration: 1 }, 0);
    if (panelRef.current) timeline.fromTo(panelRef.current, { yPercent: 20, rotateX: 8, opacity: 0 }, { yPercent: 0, rotateX: 0, opacity: 1, duration: 0.55 }, 0);
  });
  return <section ref={sectionRef} id="interface-story" className={`transformation-section${reducedMotion ? " is-still" : ""}`} aria-labelledby="transformation-title">
    <div className="transformation-stage"><div className="transformation-text"><span className="section-kicker">{t.eyebrow}</span><h2 id="transformation-title">{t.title}</h2><p>{t.text}</p></div>
      <div className="transformation-art"><div className="transformation-wave" ref={wireRef}><Image src={interfaceTexture} alt={t.wireLabel} fill sizes="(max-width: 700px) 96vw, 58vw" /></div><div className="interface-panel" ref={panelRef}><div className="interface-top"><span/><span/><span/><b>EXPERIENCE / 01</b></div><div className="interface-body"><div className="interface-rail"><i/><i/><i/><i/></div><div className="interface-layout"><small>DESIGN SYSTEM · RESPONSIVE UI</small><strong>Ideas into<br/><em>something useful.</em></strong><p>Clear structure. Considered details. A helpful next step.</p><span className="interface-action">EXPLORE THE EXPERIENCE　↗</span><div className="interface-cards"><i/><i/><i/></div></div></div><span className="interface-label">{t.interfaceLabel}</span></div></div>
      <div className="transformation-steps"><span>{t.stageOne}</span><i/><span>{t.stageTwo}</span><i/><span>{t.stageThree}</span></div><span className="scene-index">07 / 13</span>
    </div>
  </section>;
}

function DeviceShowcase({ locale }: { locale: Locale }) {
  const sectionRef = useRef<HTMLElement>(null);
  const firstRef = useRef<HTMLDivElement>(null);
  const secondRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const t = copy[locale].devices;
  usePinnedTimeline(sectionRef, reducedMotion, timeline => {
    if (firstRef.current) timeline.fromTo(firstRef.current, { xPercent: -12, yPercent: 12, rotateY: 13, scale: 0.82 }, { xPercent: 0, yPercent: 0, rotateY: -7, scale: 1, duration: 0.55 }, 0);
    if (secondRef.current) timeline.fromTo(secondRef.current, { xPercent: 15, yPercent: 8, rotateY: -12, scale: 0.8 }, { xPercent: 0, yPercent: 0, rotateY: 5, scale: 1, duration: 0.55 }, 0);
  });
  return <section ref={sectionRef} className={`devices-section${reducedMotion ? " is-still" : ""}`} aria-labelledby="devices-title">
    <div className="devices-stage"><div className="devices-copy"><span className="section-kicker">{t.eyebrow}</span><h2 id="devices-title">{t.title}</h2><p>{t.text}</p><span className="device-note">{t.note}</span></div>
      <div className="device-image device-one" ref={firstRef}><Image src={deviceShowcaseOne} alt={t.deviceOneAlt} fill sizes="(max-width: 700px) 90vw, 46vw" /></div>
      <div className="device-image device-two" ref={secondRef}><Image src={deviceShowcaseTwo} alt={t.deviceTwoAlt} fill sizes="(max-width: 700px) 88vw, 43vw" /></div><span className="scene-index">09 / 13</span>
    </div>
  </section>;
}

function VisionSection({ locale }: { locale: Locale }) {
  const t = copy[locale].vision;
  return <section id="vision" className="vision-section page-section normal-section" aria-labelledby="vision-title"><div className="vision-copy"><span className="section-kicker">10 — {t.eyebrow}</span><h2 id="vision-title">{t.title}</h2><p>{t.text}</p><ul>{t.points.map(point => <li key={point}>{point}</li>)}</ul></div></section>;
}

function ProjectIntroduction({ locale }: { locale: Locale }) {
  const t = copy[locale].work;
  return <section className="project-introduction page-section normal-section" id="work" aria-labelledby="work-intro-title"><span className="section-kicker">06 — {t.eyebrow}</span><h2 id="work-intro-title">{t.title}</h2><p>{t.intro}</p><a className="text-link" href="#projects">Explore the selected work <Arrow/></a></section>;
}

function DigitalGlobeScene({ locale }: { locale: Locale }) {
  const sectionRef = useRef<HTMLElement>(null);
  const globeRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const t = copy[locale].vision;
  usePinnedTimeline(sectionRef, reducedMotion, timeline => {
    if (globeRef.current) timeline.fromTo(globeRef.current, { scale: 0.74, yPercent: 13, rotate: -8, opacity: 0.45 }, { scale: 1.08, yPercent: -5, rotate: 0, opacity: 1, duration: 1 }, 0);
  });
  return <section ref={sectionRef} className={`globe-sequence${reducedMotion ? " is-still" : ""}`} aria-label={t.imageAlt}><div className="globe-stage"><div className="globe-image" ref={globeRef}><Image src={digitalGlobe} alt={t.imageAlt} fill sizes="(max-width: 760px) 82vw, 54vw" /></div><span className="globe-caption">11 — {t.title}</span></div></section>;
}

function ContactSection({ locale }: { locale: Locale }) {
  const t = copy[locale].final;
  return <section id="contact" className="contact-section page-section normal-section" aria-labelledby="contact-title"><span className="section-kicker">12 — {t.eyebrow}</span><h2 id="contact-title">{t.tagline}</h2><p>{t.text}</p><div className="contact-actions"><a className="button button-primary" href={`mailto:${portfolio.email}`}>Email · {portfolio.email}<Arrow/></a><a className="button button-quiet" href={portfolio.whatsapp.url} target="_blank" rel="noreferrer">WhatsApp · {portfolio.whatsapp.phone}<Arrow/></a></div></section>;
}

function FinalTunnel({ locale }: { locale: Locale }) {
  const sectionRef = useRef<HTMLElement>(null);
  const tunnelRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const t = copy[locale].final;
  usePinnedTimeline(sectionRef, reducedMotion, timeline => {
    if (tunnelRef.current) timeline.fromTo(tunnelRef.current, { scale: 1.02 }, { scale: 1.24, duration: 1 }, 0);
    if (copyRef.current) timeline.fromTo(copyRef.current, { yPercent: 10, opacity: 0.35 }, { yPercent: 0, opacity: 1, duration: 0.45 }, 0);
  });
  return <section ref={sectionRef} id="final-tunnel" className={`final-tunnel${reducedMotion ? " is-still" : ""}`} aria-labelledby="final-title"><div className="tunnel-stage"><div className="tunnel-image" ref={tunnelRef}><Image src={lightTunnel} alt={t.tunnelAlt} fill sizes="100vw" /></div><div className="tunnel-shade"/><div className="final-copy" ref={copyRef}><span className="section-kicker">13 — The next chapter</span><h2 id="final-title">TEMITOPE SAMUEL ONI</h2><p className="final-tagline">{t.tagline}</p><div className="final-socials"><a href={`mailto:${portfolio.email}`}>{portfolio.email}<Arrow/></a><a href={portfolio.whatsapp.url} target="_blank" rel="noreferrer">WhatsApp · {portfolio.whatsapp.phone}<Arrow/></a>{portfolio.socials.filter(item => item.url).map(item => <a key={item.label} href={item.url} target="_blank" rel="noreferrer">{item.label}<Arrow/></a>)}</div></div></div></section>;
}

function CreatorSection({ locale }: { locale: Locale }) {
  const t = copy[locale].about;
  const translated = locale !== "en";
  return <section id="about" className="creator-section page-section" aria-labelledby="about-title"><div className="section-heading"><div><span className="section-kicker">04 — {t.eyebrow}</span><h2 id="about-title">{t.title}</h2></div><span className="creator-role">{portfolio.role}</span></div>
    <div className="creator-layout"><figure className="creator-portrait"><Image src={temitopePortrait} alt={`${portfolio.name} — front-end developer`} fill sizes="(max-width: 700px) 90vw, 35vw"/><figcaption>{portfolio.name}<span>{portfolio.role}</span></figcaption></figure>
      <div className="creator-copy"><p className="creator-bio">{translated ? t.text : portfolio.bio}</p><blockquote>{copy[locale].creator.quote}</blockquote><div className="creator-notes"><article><span className="section-kicker">{t.goalTitle}</span><p>{translated ? t.goal : portfolio.goal}</p></article></div></div>
    </div>
    <section className="certifications" aria-labelledby="certifications-title"><div className="certifications-heading"><span className="section-kicker">Cisco Networking Academy</span><h3 id="certifications-title">Certifications</h3></div><div className="certificate-grid">{certificates.map(certificate => { const href = `/certificates/${encodeURIComponent(certificate.file)}`; return <article className="certificate-card" key={certificate.file}><div className="certificate-artwork"><iframe src={`${href}#toolbar=0&navpanes=0&view=FitH`} title={`${certificate.title} — Cisco Networking Academy certificate`} loading="lazy" /></div><div className="certificate-card-copy"><h4>{certificate.title}</h4><p>Cisco Networking Academy</p><a className="text-link" href={href} target="_blank" rel="noreferrer">View Certificate <Arrow/></a></div></article>; })}</div></section>
  </section>;
}

function ExpertiseSection({ locale }: { locale: Locale }) {
  const t = copy[locale].expertise;
  return <section id="expertise" className="expertise-section page-section" aria-labelledby="expertise-title"><div className="section-heading"><div><span className="section-kicker">03 — {t.eyebrow}</span><h2 id="expertise-title">{t.title}</h2></div><p>{t.intro}</p></div><ul className="expertise-grid">{portfolio.skills.map((skill,index)=>{const translatedIndex=en.expertise.items.indexOf(skill);return <li key={skill}><span>0{index+1}</span><b>{translatedIndex>=0?t.items[translatedIndex]:skill}</b><i aria-hidden="true"/></li>})}</ul></section>;
}

function ProjectSection({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const projectCount = String(portfolio.projects.length).padStart(2, "0");

  return <section className="work-section page-section normal-section" id="projects" aria-labelledby="work-title">
    <div className="section-heading"><div><span className="section-kicker">08 — {t.work.eyebrow}</span><h2 id="work-title">{t.work.title}</h2></div><p>{t.work.intro}</p></div>
    <div className="projects-list">{portfolio.projects.map((project, index) => {
      const details = t.project.items[index];
      const realImage = project.id === "nikky-empire" || project.id === "hemjay-gadgets";
      const previewLabel = project.id === "nikky-empire" ? t.work.realPreview : project.id === "hemjay-gadgets" ? t.work.hemjayPreview : t.work.mockup;
      return <article className={`project-card project-${project.id}`} key={project.id}>
        <a className="project-visual-link" href={project.link} target="_blank" rel="noreferrer" aria-label={`${t.project.visit}: ${project.name}`}>
          <Preview id={project.id} name={project.name} label={previewLabel} realImage={realImage}/>
        </a>
        <div className="project-copy" id={`${project.id}-details`}>
          <div className="project-meta"><span>{project.number} / {details.type}</span><span>{project.status}</span></div>
          <h3>{project.name}</h3>
          <p className="project-description">{details.description}</p>
          <div className="project-details"><div><span>{t.project.role}</span><p>{details.role}</p></div><div><span>{t.project.challenge}</span><p>{details.challenge}</p></div></div>
          <div className="project-feature-row"><span>{t.project.features}</span><ul>{details.features.map(feature => <li key={feature}>{feature}</li>)}</ul></div>
          <div className="project-actions"><a className="text-link" href={project.link} target="_blank" rel="noreferrer">{t.project.visit}<Arrow/></a><span className="project-index">{project.number} / {projectCount}</span></div>
        </div>
      </article>;
    })}</div>
  </section>;
}
function Preview({ id, name, label, realImage = false }: { id: string; name: string; label: string; realImage?: boolean }) {
  return <div className={`project-preview preview-${id}`} role="img" aria-label={`${name} — ${label}`}>
    {realImage && <Image className="real-project-image" src={id === "hemjay-gadgets" ? "/project-screenshots/hemjay-gadgets.png" : "/project-screenshots/nikky-empire.png"} alt="" fill sizes="(max-width: 700px) 92vw, 50vw" />}
    <div className="mock-window"><div className="mock-bar"><i/><i/><i/><span>{id === "on-campus" ? "oncampus / community" : id === "nikky-empire" ? "nikky empire / care" : id === "hemjay-gadgets" ? "hemjay gadgets / smartphones" : "nexus / research"}</span></div>
      {id === "on-campus" ? <div className="campus-mock"><aside><b>on<span>campus</span></b><i>◦　Home</i><i>⌘　Communities</i><i>✉　Messages</i></aside><div><small>GOOD MORNING, ADA</small><h4>Find your people.<br/><em>Make campus yours.</em></h4><div className="mock-post"><b>SC　Science &amp; Culture</b><p>What are you looking forward to this semester?</p><small>♡ 28　　○ 12 replies</small></div></div></div> : id === "nikky-empire" ? <div className="beauty-mock"><header>NIKKY <em>EMPIRE</em><small>SHOP　 SERVICES　 BAG (0)</small></header><div className="beauty-copy"><small>CARE THAT FEELS LIKE YOU</small><h4>Hair care,<br/><em>with intention.</em></h4><p>Thoughtful essentials for your routine.</p><b>EXPLORE THE SHOP　→</b></div><div className="bottle"><i/><span>NE<br/><small>BOTANICAL<br/>HAIR OIL</small></span></div></div> : id === "hemjay-gadgets" ? <div className="hemjay-mock"><header>HEMJAY GADGETS<small>SMARTPHONES · ACCESSORIES</small></header><div className="hemjay-copy"><small>TECH FOR EVERYDAY LIFE</small><h4>Find your next<br/><em>favourite device.</em></h4><p>Explore products and make an enquiry.</p><b>EXPLORE GADGETS　→</b></div><div className="gadget-display" aria-hidden="true"><span className="gadget-phone"><i/><b>H</b></span><span className="gadget-earbuds"><i/><i/><b/></span><span className="gadget-watch"><i/><b/></span></div></div> : <div className="nexus-mock"><header>NEXUS <span>RESEARCH</span><b>PROTOTYPE</b></header><h4>Market research</h4><small>Illustrative workspace / no live trading</small><div className="metric-row"><i>WATCHLIST <b>08 assets</b></i><i>MODE <b>Research</b></i><i>STATUS <b>Prototype</b></i></div><svg viewBox="0 0 600 130" aria-hidden="true"><path d="M0 95H600M0 60H600M0 25H600"/><path className="chart" d="M0 100 C55 96 70 60 120 75 S180 96 220 57 S270 73 320 42 S390 65 430 38 S490 57 530 25 S570 40 600 13"/></svg></div>}
    </div><span className="mock-label">{label}</span>
  </div>;
}

export default function Home() {
  const [locale, setLocale] = useState<Locale>("en");
  const [theme, setTheme] = useState<"dark" | "light">("light");
  const [menuOpen, setMenuOpen] = useState(false);
  const t = copy[locale];
  useEffect(() => {
    const savedLocale = localStorage.getItem("portfolio-locale") as Locale | null;
    const savedTheme = localStorage.getItem("portfolio-theme");
    if (savedLocale && savedLocale in copy) setLocale(savedLocale);
    if (savedTheme === "light" || savedTheme === "dark") setTheme(savedTheme);
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);
  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = t.meta.title.replace("[Your Name]", portfolio.name);
    document.querySelector('meta[name="description"]')?.setAttribute("content", t.meta.description.replace("[Your Name]", portfolio.name));
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", document.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", t.meta.description.replace("[Your Name]", portfolio.name));
    document.querySelector('meta[name="twitter:title"]')?.setAttribute("content", document.title);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute("content", t.meta.description.replace("[Your Name]", portfolio.name));
  }, [locale, t]);
  const changeLocale = (value: string) => { if (value in copy) { setLocale(value as Locale); localStorage.setItem("portfolio-locale", value); setMenuOpen(false); } };
  return <>
    <a className="skip-link" href="#main">{t.accessibility.skip}</a>
    <header className="site-header"><a className="brand" href="#home" aria-label={`${portfolio.name} — ${t.nav.home}`}><span className="brand-mark">TS</span><span>{portfolio.name}</span></a>
      <nav className={`main-nav${menuOpen ? " is-open" : ""}`} aria-label={t.nav.main}>{[["#expertise",t.nav.expertise],["#about",t.nav.about],["#work",t.nav.work],["#contact",t.nav.contact]].map(([href,label])=><a key={href} href={href} onClick={()=>setMenuOpen(false)}>{label}</a>)}</nav>
      <div className="header-tools"><label className="language-control"><span className="sr-only">{t.nav.language}</span><select value={locale} onChange={e=>changeLocale(e.target.value)}><option value="en">EN</option><option value="fr">FR</option><option value="es">ES</option></select></label><button className="theme-control" type="button" onClick={()=>setTheme(theme === "dark" ? "light" : "dark")} aria-label={theme === "dark" ? t.accessibility.themeLight : t.accessibility.themeDark} title={t.nav.theme}>{theme === "dark" ? "◐" : "☼"}</button><button className="menu-control" type="button" onClick={()=>setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label={menuOpen ? t.nav.closeMenu : t.nav.menu}><span/><span/></button></div>
    </header>
    <main id="main">
      <LandingHero locale={locale}/>
      <DigitalAwakening locale={locale}/>
      <ExpertiseSection locale={locale}/>
      <CreatorSection locale={locale}/>
      <WebsiteCreationSequence locale={locale}/>
      <ProjectIntroduction locale={locale}/>
      <TransformationScene locale={locale}/>
      <ProjectSection locale={locale}/>
      <DeviceShowcase locale={locale}/>
      <VisionSection locale={locale}/>
      <DigitalGlobeScene locale={locale}/>
      <ContactSection locale={locale}/>
      <FinalTunnel locale={locale}/>
    </main>
    <footer className="site-footer page-section"><a className="brand" href="#home"><span className="brand-mark">TS</span><span>{portfolio.name}</span></a><div className="footer-copy"><span>{portfolio.role}</span><span>Created by ZERA HUB</span><span>© {new Date().getFullYear()} {portfolio.name}. {t.footer.rights}</span></div><div className="social-links"><a href={`mailto:${portfolio.email}`}>{portfolio.email}<Arrow/></a><a href={portfolio.whatsapp.url} target="_blank" rel="noreferrer">WhatsApp · {portfolio.whatsapp.phone}<Arrow/></a>{portfolio.socials.filter(item=>item.url).map(item=><a href={item.url} key={item.label} target="_blank" rel="noreferrer">{item.label}<Arrow/></a>)}</div></footer>
  </>;
}
