"use client";

import { useEffect, useRef, useState } from "react";
import { AlertTriangle, Camera, RotateCcw, ScanLine } from "lucide-react";
import gsap from "gsap";
import { AppHeader } from "@/components/AppHeader";
import { PageShell } from "@/components/PageShell";
import { getScanResult } from "@/lib/nutrition";
import type { MacroResult } from "@/types/nutrition";

export default function ScannerPage() {
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState<MacroResult | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleScan = () => {
    if (scanning) return;
    setScanning(true);
    setResult(null);

    timeoutRef.current = setTimeout(() => {
      setScanning(false);
      setResult(getScanResult());
      gsap.fromTo(
        ".scan-result",
        { scale: 0.94, opacity: 0, y: 12 },
        { scale: 1, opacity: 1, y: 0, duration: 0.45, ease: "back.out(1.5)" },
      );
    }, 1600);
  };

  return (
    <PageShell>
      <AppHeader eyebrow="Nutrition tool" title="Ocular AI Scanner" backLabel="Back" />

      <section className="scanner-grid" aria-label="Meal scanner">
        <div className="comic-card scanner-card">
          <div className="card-heading">
            <span className="status-dot" aria-hidden="true" />
            <h2>Target lock</h2>
          </div>

          <div className={`scanner-viewport${scanning ? " is-scanning" : ""}`}>
            <div className="scanner-grid-lines" aria-hidden="true" />
            <span className="reticle reticle-tl" aria-hidden="true" />
            <span className="reticle reticle-tr" aria-hidden="true" />
            <span className="reticle reticle-bl" aria-hidden="true" />
            <span className="reticle reticle-br" aria-hidden="true" />

            <div className="scanner-target" aria-live="polite">
              <Camera aria-hidden="true" size={56} strokeWidth={2.2} />
              {scanning ? <strong>Analyzing meal</strong> : <strong>Ready to scan</strong>}
            </div>
            {scanning ? <div className="scan-beam" aria-hidden="true" /> : null}
          </div>

          <button
            type="button"
            onClick={handleScan}
            disabled={scanning}
            className="primary-action scanner-action"
          >
            {scanning ? (
              <>
                <ScanLine aria-hidden="true" size={22} />
                Executing scan
              </>
            ) : (
              <>
                <Camera aria-hidden="true" size={22} />
                {result ? "Scan again" : "Fire scanner"}
              </>
            )}
          </button>
        </div>

        <div className="result-column" aria-live="polite">
          {!result ? (
            <div className="comic-card empty-result">
              <AlertTriangle aria-hidden="true" size={64} />
              <h2>{scanning ? "Signal acquired" : "Waiting for target"}</h2>
              <p>
                {scanning
                  ? "The demo scanner is estimating macro data."
                  : "Run a scan to reveal nutritional intelligence."}
              </p>
            </div>
          ) : (
            <article className="comic-card scan-result">
              <div className="match-banner">
                <p>Match found</p>
                <h2>{result.label}</h2>
                <span>{result.confidence}% confidence</span>
              </div>

              <h3>Clinical data</h3>
              <dl className="macro-list">
                <div><dt>Calories</dt><dd>{result.calories} kcal</dd></div>
                <div className="protein"><dt>Protein</dt><dd>{result.protein}g</dd></div>
                <div className="carbs"><dt>Carbs</dt><dd>{result.carbs}g</dd></div>
                <div className="fat"><dt>Fat</dt><dd>{result.fat}g</dd></div>
              </dl>

              <button type="button" className="secondary-action" onClick={() => setResult(null)}>
                <RotateCcw aria-hidden="true" size={20} />
                Clear result
              </button>
            </article>
          )}
        </div>
      </section>
    </PageShell>
  );
}
