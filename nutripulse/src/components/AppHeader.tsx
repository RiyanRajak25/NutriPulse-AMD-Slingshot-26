"use client";

import Link from "next/link";
import { Activity, ArrowLeft, LayoutDashboard } from "lucide-react";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/scanner", label: "Scanner" },
  { href: "/coach", label: "AI Coach" },
  { href: "/canvas", label: "Meal planner" },
  { href: "/habits", label: "Habits" },
];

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
  const pathname = usePathname();

  return (
    <header className="app-header">
      <div className="product-bar">
        <Link href="/" className="brand-link" aria-label="NutriPulse dashboard">
          <span className="brand-mark"><Activity aria-hidden="true" size={19} /></span>
          <span>nutri<span>pulse</span></span>
        </Link>
        <nav className="primary-nav" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className={pathname === item.href ? "nav-link active" : "nav-link"}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link href="/" className="dashboard-link">
          <LayoutDashboard aria-hidden="true" size={17} />
          <span>Dashboard</span>
        </Link>
      </div>
      <div className="page-heading">
        <Link
          href={backHref}
          className="back-button"
          aria-label={backHref === "/" ? "Back to dashboard" : `Back to ${backLabel}`}
        >
          <ArrowLeft aria-hidden="true" size={18} />
          <span>{backLabel}</span>
        </Link>
        <div className="app-title-wrap">
          {eyebrow ? <span className="app-eyebrow">{eyebrow}</span> : null}
          <h1 className="app-title">{title}</h1>
        </div>
      </div>
    </header>
  );
}
