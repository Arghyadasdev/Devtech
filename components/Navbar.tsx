"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "/#services", label: "Services" },
  { href: "/#projects", label: "Projects" },
  { href: "/#process", label: "Process" },
  { href: "/#about", label: "About" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/portfolio", label: "Portfolio" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState("");
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mark the section crossing the middle of the viewport as current.
  useEffect(() => {
    if (pathname !== "/") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id;
          if (entry.isIntersecting) setSection(id);
          else setSection((current) => (current === id ? "" : current));
        }
      },
      { rootMargin: "-45% 0px -54% 0px" }
    );
    document.querySelectorAll("main > section[id]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  // The open menu covers the page, so hold the page still behind it.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const wide = window.matchMedia("(min-width: 901px)");
    const onWide = () => wide.matches && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setOpen(false);
    if (href.startsWith("/#") && pathname === "/") {
      const el = document.getElementById(href.slice(2));
      if (el) {
        e.preventDefault();
        el.scrollIntoView();
        window.history.pushState(null, "", href.slice(1));
      }
    }
  };

  const current = (href: string) => {
    if (href === pathname) return "page" as const;
    return pathname === "/" && href === `/#${section}` ? ("location" as const) : undefined;
  };

  return (
    <nav className="nav" data-solid={scrolled || open} aria-label="Main">
      <div className="container nav-bar">
        <Link
          href="/"
          className="nav-logo"
          onClick={(e) => {
            setOpen(false);
            if (pathname === "/") {
              e.preventDefault();
              window.scrollTo({ top: 0 });
              window.history.pushState(null, "", "/");
            }
          }}
        >
          <Image src="/logo.png" alt="Dev Technology" width={127} height={51} priority />
        </Link>

        <div className="nav-links">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} aria-current={current(l.href)} onClick={(e) => handleNavClick(e, l.href)}>
              {l.label}
            </Link>
          ))}
        </div>

        <Link href="/#contact" onClick={(e) => handleNavClick(e, "/#contact")} className="btn-violet">
          Start a project
        </Link>

        <button
          type="button"
          className="nav-toggle"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="nav-sheet">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} aria-current={current(l.href)} onClick={(e) => handleNavClick(e, l.href)}>
              {l.label}
            </Link>
          ))}
          <Link href="/#contact" onClick={(e) => handleNavClick(e, "/#contact")} className="btn-violet">
            Start a project
          </Link>
        </div>
      )}
    </nav>
  );
}
