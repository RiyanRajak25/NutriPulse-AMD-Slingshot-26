"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

type AppHeaderProps = {
  title: string;
  eyebrow?: string;
  backHref?: string;
  backLabel?: string;
};

export function AppHeader({
  title,
  eyebrow,
  backHref = "/",
  backLabel = "Base",
}: AppHeaderProps) {
  return (
    <header className="app-header">
      <Link href={backHref} className="back-button" aria-label={`Back to ${backLabel}`}>
        <ArrowLeft aria-hidden="true" size={20} />
        <span>{backLabel}</span>
      </Link>
      <div className="app-title-wrap">
        {eyebrow ? <span className="app-eyebrow">{eyebrow}</span> : null}
        <h1 className="app-title">{title}</h1>
      </div>
    </header>
  );
}
