"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const footerLinks = {
  Company: [
    { label: "About", href: "/#about" },
    { label: "Projects", href: "/#projects" },
    { label: "Process", href: "/#process" },
    { label: "Pricing", href: "/#pricing" },
    { label: "Portfolio", href: "/portfolio" },
  ],
  Services: [
    { label: "Software development", href: "/#solutions" },
    { label: "Cloud solutions", href: "/#solutions" },
    { label: "AI and ML", href: "/#solutions" },
    { label: "DevOps", href: "/#solutions" },
    { label: "IT consulting", href: "/#solutions" },
  ],
};

export default function Footer() {
  const pathname = usePathname();

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("/#") && pathname === "/") {
      const el = document.getElementById(href.slice(2));
      if (el) {
        e.preventDefault();
        el.scrollIntoView();
        window.history.pushState(null, "", href.slice(1));
      }
    }
  };

  return (
    <footer className="footer tone-forest">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link
              href="/"
              onClick={(e) => {
                if (pathname === "/") {
                  e.preventDefault();
                  window.scrollTo({ top: 0 });
                  window.history.pushState(null, "", "/");
                }
              }}
            >
              <Image src="/logo.png" alt="Dev Technology" width={159} height={64} style={{ height: 60, width: "auto", display: "block" }} />
            </Link>
            <p>Technology. Innovation. Digital Transformation.</p>
          </div>

          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h2>{section}</h2>
              <ul>
                {links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} onClick={(e) => handleLinkClick(e, l.href)}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h2>Contact</h2>
            <ul>
              <li><a href="mailto:arghayadasdev@gmail.com">arghayadasdev@gmail.com</a></li>
              <li><a href="tel:+917001982361">+91 7001982361</a></li>
              <li><a href="https://devtech.live">devtech.live</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-end">
          <span>© 2026 Dev Technology. All rights reserved.</span>
          <span>Available for new projects</span>
        </div>
      </div>
    </footer>
  );
}
