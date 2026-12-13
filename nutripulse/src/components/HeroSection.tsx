"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import {
  Activity,
  ArrowUpRight,
  BrainCircuit,
  CalendarDays,
  Camera,
  Check,
  Grid2X2,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

const FEATURES = [
  {
    href: "/scanner",
    title: "Vision Scanner",
    description: "Identify a meal and review estimated nutrition.",
    icon: Camera,
  },
  {
    href: "/coach",
    title: "AI Coach",
    description: "Get concise guidance for balanced daily choices.",
    icon: BrainCircuit,
  },
  {
    href: "/canvas",
    title: "Macro Canvas",
    description: "Build a plate and understand its macro totals.",
    icon: Grid2X2,
  },
  {
    href: "/habits",
    title: "Habit Heatmap",
    description: "See your consistency over the past 52 weeks.",
    icon: CalendarDays,
  },
];

export default function HeroSection() {
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    gsap.fromTo(
      ".hero-animate",
      { y: 24, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.08, duration: 0.55, ease: "power3.out" },
    );
    gsap.fromTo(
      headlineRef.current,
      { y: -12, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" },
    );
  }, []);

  return (
    <section className="hero-section" aria-labelledby="hero-title">
      <header className="home-topbar hero-animate">
        <Link href="/" className="brand-link" aria-label="NutriPulse home">
          <span className="brand-mark"><Activity aria-hidden="true" size={19} /></span>
          <span>nutri<span>pulse</span></span>
        </Link>
        <div className="topbar-status"><span /> Your wellness workspace</div>
        <Link className="topbar-cta" href="/scanner">
          Start a scan <ArrowUpRight aria-hidden="true" size={17} />
        </Link>
      </header>

      <div className="hero-header hero-animate">
        <div className="hero-copy">
          <span className="hero-kicker"><Sparkles aria-hidden="true" size={14} /> A smarter way to eat well</span>
          <h1 id="hero-title" ref={headlineRef}>
            Good nutrition,<br /><span>in your rhythm.</span>
          </h1>
          <p>
            Understand what&apos;s on your plate, build habits that stick, and make
            confident choices — one meal at a time.
          </p>
          <div className="hero-actions">
            <Link href="/canvas" className="hero-primary-action">
              Plan a meal <ArrowUpRight aria-hidden="true" size={18} />
            </Link>
            <Link href="/habits" className="hero-secondary-action">
              View your progress
            </Link>
          </div>
        </div>

        <div className="daily-card" aria-label="Daily nutrition overview">
          <div className="daily-card-top">
            <div>
              <span className="daily-label">Today&apos;s overview</span>
              <strong>Daily nutrition</strong>
            </div>
            <span className="daily-date">TODAY</span>
          </div>
          <div className="daily-progress">
            <div className="progress-ring" aria-label="72 percent of daily energy goal">
              <span><strong>72%</strong><small>of goal</small></span>
            </div>
            <div className="energy-total">
              <strong>1,440 <small>kcal</small></strong>
              <span>of 2,000 kcal target</span>
              <div className="energy-track"><span /></div>
            </div>
          </div>
          <div className="daily-macros">
            <div><span className="macro-dot protein-dot" /><span>Protein</span><strong>82g</strong></div>
            <div><span className="macro-dot carbs-dot" /><span>Carbs</span><strong>148g</strong></div>
            <div><span className="macro-dot fats-dot" /><span>Fats</span><strong>46g</strong></div>
          </div>
          <div className="daily-card-foot"><Check aria-hidden="true" size={15} /> 3 of 4 daily habits on track</div>
        </div>
      </div>

      <div className="section-heading hero-animate">
        <div>
          <span className="section-kicker">Your toolkit</span>
          <h2>Everything you need, in one place</h2>
        </div>
        <span className="section-note">A little progress adds up.</span>
      </div>

      <div className="feature-grid">
        {FEATURES.map((feature) => {
          const Icon = feature.icon;
          return (
            <Link className="feature-card hero-animate" href={feature.href} key={feature.href}>
              <div className="feature-icon" aria-hidden="true">
                <Icon size={28} />
              </div>
              <div>
                <h2>{feature.title}</h2>
                <p>{feature.description}</p>
              </div>
              <span className="feature-arrow" aria-hidden="true"><ArrowUpRight size={20} /></span>
            </Link>
          );
        })}
      </div>
      <footer className="home-footer hero-animate">
        <span>Small steps. Stronger habits.</span>
        <span className="footer-dot" />
        <span>Designed for your everyday wellness.</span>
      </footer>
    </section>
  );
}
