"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { BrainCircuit, Camera, Grid2X2, CalendarDays } from "lucide-react";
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
      <header className="hero-header hero-animate">
        <div>
          <span className="hero-kicker">Nutrition intelligence platform</span>
          <h1 id="hero-title" ref={headlineRef}>
            Nutri<span>Pulse</span>
          </h1>
        </div>
        <p>
          Practical nutrition tools for meals, macros, and habits — with a little comic
          book energy.
        </p>
      </header>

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
              <span className="feature-arrow" aria-hidden="true">→</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
