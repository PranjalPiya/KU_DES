"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Leaf, Menu, X } from "lucide-react";
import kuLogo from "../images/ku_logo.png";
import icimodLogo from "../images/ICIMOD_logo_Blue.png";
import senLogo from "../images/SEN_logo.png";

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Registration", href: "/registration" },
  { label: "Venue & Travel", href: "/venue" },
  { label: "Contact", href: "/contact" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [menuIsOpen, setMenuIsOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="partner-bar page-container">
        <Link
          href="/"
          className="university-brand"
          aria-label="Kathmandu University home"
          onClick={() => setMenuIsOpen(false)}
        >
          <Image className="ku-logo" src={kuLogo} alt="Kathmandu University logo" />
          <span className="brand-name">KATHMANDU<br />UNIVERSITY</span>
        </Link>

        <div className="department-brand">
          <span className="leaf-mark"><Leaf size={27} strokeWidth={1.8} /></span>
          <span>Department of<br />Environmental Science</span>
        </div>

        <Image className="partner-logo icimod-logo" src={icimodLogo} alt="ICIMOD" />
        <Image className="partner-logo small-earth-logo" src={senLogo} alt="The Small Earth Nepal" />
      </div>

      <nav
        className={`main-navigation${menuIsOpen ? " is-open" : ""}`}
        aria-label="Main navigation"
      >
        <div className="page-container navigation-inner">
          <button
            type="button"
            className="navigation-toggle"
            aria-label={menuIsOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuIsOpen}
            aria-controls="site-navigation-links"
            onClick={() => setMenuIsOpen((isOpen) => !isOpen)}
          >
            <span>{menuIsOpen ? "Close" : "Menu"}</span>
            {menuIsOpen ? (
              <X size={20} aria-hidden="true" />
            ) : (
              <Menu size={20} aria-hidden="true" />
            )}
          </button>

          <div className="navigation-links" id="site-navigation-links">
            {navigationLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`navigation-link${pathname === item.href ? " is-active" : ""}`}
                aria-current={pathname === item.href ? "page" : undefined}
                onClick={() => setMenuIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}
