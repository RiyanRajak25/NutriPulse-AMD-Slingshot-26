"use client";

import { useMemo } from "react";
import { Flame } from "lucide-react";
import Link from "next/link";
import { AppHeader } from "@/components/AppHeader";
import { PageShell } from "@/components/PageShell";

const WEEKS = 52;
const DAYS_PER_WEEK = 7;

function getScore(index: number) {
  if (index > 324) return 3 + ((index * 7) % 2);
  if (index > 210) return 2 + ((index * 3) % 3);
  return (index * 5 + index * index) % 5;
}

function getScoreLabel(score: number) {
  return ["No activity", "Low activity", "Building", "Strong", "Optimal"][score];
}

export default function HabitsPage() {
  const heatmap = useMemo(
    () =>
      Array.from({ length: WEEKS * DAYS_PER_WEEK }, (_, index) => ({
        index,
        score: getScore(index),
      })),
    [],
  );

  return (
    <PageShell>
      <AppHeader eyebrow="Consistency tracker" title="Habit Heatmap" backLabel="Back" />

      <section className="streak-banner" aria-label="Current streak">
        <Flame aria-hidden="true" size={30} fill="currentColor" />
        <div>
          <strong>64-day streak</strong>
          <span>Personal best</span>
        </div>
      </section>

      <section className="comic-card heatmap-card" aria-labelledby="heatmap-title">
        <div className="heatmap-heading">
          <div>
            <span className="section-kicker">Last 52 weeks</span>
            <h2 id="heatmap-title">Consistency map</h2>
          </div>
          <div className="heatmap-legend" aria-label="Activity intensity from low to optimal">
            <span>Low</span>
            {[0, 1, 2, 3, 4].map((score) => (
              <span key={score} className={`legend-cell score-${score}`} aria-hidden="true" />
            ))}
            <span>Optimal</span>
          </div>
        </div>

        <div className="heatmap-scroll" tabIndex={0} aria-label="Scrollable 52-week habit heatmap">
          <div className="heatmap-grid">
            {Array.from({ length: WEEKS }).map((_, weekIndex) => (
              <div className="heatmap-week" key={weekIndex} aria-label={`Week ${weekIndex + 1}`}>
                {Array.from({ length: DAYS_PER_WEEK }).map((__, dayIndex) => {
                  const item = heatmap[weekIndex * DAYS_PER_WEEK + dayIndex];
                  return (
                    <span
                      key={item.index}
                      className={`heatmap-cell score-${item.score}`}
                      title={`Day ${item.index + 1}: ${getScoreLabel(item.score)}`}
                      aria-label={`Day ${item.index + 1}: ${getScoreLabel(item.score)}`}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="insight-grid" aria-label="Habit insights">
        <article className="comic-card insight-card">
          <span className="section-kicker">Weekly synopsis</span>
          <h2>Strong momentum</h2>
          <p>
            Your most consistent days are clustered in the first half of the week. A
            simple weekend protein reminder can keep the streak balanced.
          </p>
        </article>

        <article className="comic-card achievement-card">
          <div className="achievement-icon" aria-hidden="true">
            <Flame size={44} fill="currentColor" />
          </div>
          <div>
            <span className="section-kicker">Achievement</span>
            <h2>Iron Reactor</h2>
            <p>Protein logged consistently for 30 days.</p>
          </div>
        </article>
      </section>

      <Link href="/canvas" className="text-link">Open the macro canvas</Link>
    </PageShell>
  );
}
