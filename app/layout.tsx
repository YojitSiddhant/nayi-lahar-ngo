import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { FiCamera, FiGift, FiGrid, FiHome, FiInfo, FiLink2, FiMail, FiMapPin, FiPhone, FiUsers } from "react-icons/fi";
import "./globals.css";
import { contactInfo, navItems } from "./site-data";
import SiteNav from "./site-nav";
import SmoothScroll from "./smooth-scroll";

export const metadata: Metadata = {
  title: "Nayi Lahar - A New Journey",
  description:
    "Nayi Lahar is an NGO focused on education, youth development, and environmental responsibility.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const quickLinkIcons = {
    Home: FiHome,
    About: FiInfo,
    Programs: FiGrid,
    Donate: FiGift,
    Gallery: FiCamera,
    Team: FiUsers,
    Contact: FiMail,
  } as const;

  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="color-scheme" content="light" />
        <meta name="supported-color-schemes" content="light" />
        <meta name="theme-color" content="#cfe3d1" />
      </head>
      <body>
        <SmoothScroll />
        <header className="site-header">
          <div className="header-shell header-inner">
            <Link href="/" className="brand-lockup">
              <span className="brand-mark" aria-hidden="true">
                NL
              </span>
              <span className="brand-copy">
                <strong>Nayi Lahar</strong>
                <span>A New Journey</span>
              </span>
            </Link>
            <SiteNav />
          </div>
        </header>
        <div className="page-frame">{children}</div>
        <footer className="site-footer">
          <div className="site-shell footer-shell">
            <div className="footer-hero">
              <div className="footer-brand-lockup">
                <span className="brand-mark footer-mark" aria-hidden="true">
                  NL
                </span>
                <div className="footer-brand-copy">
                  <h3>Nayi Lahar NGO</h3>
                  <p>Nayi Lahar - A New Journey</p>
                </div>
              </div>
              <p className="footer-hero-copy">
                Building educated, skilled, and environmentally responsible communities through
                structured programs, youth development, and grassroots action.
              </p>
            </div>
            <div className="footer-grid">
              <section className="footer-panel" aria-labelledby="footer-links-title">
                <h4 id="footer-links-title">Quick Links</h4>
                <div className="footer-link-list">
                  {navItems.map((item) => (
                    <Link key={item.href} href={item.href} className="footer-link-chip">
                      <span className="footer-link-chip-icon" aria-hidden="true">
                        {(() => {
                          const Icon = quickLinkIcons[item.label as keyof typeof quickLinkIcons] ?? FiLink2;
                          return <Icon />;
                        })()}
                      </span>
                      <span>{item.label}</span>
                    </Link>
                  ))}
                </div>
              </section>
              <section className="footer-panel" aria-labelledby="footer-programs-title">
                <h4 id="footer-programs-title">Programs</h4>
                <div className="footer-stack-links">
                  <Link href="/programs">Education-4-You</Link>
                  <Link href="/programs">English4You</Link>
                  <Link href="/programs">Project Sameer</Link>
                  <Link href="/donate">Support Us</Link>
                </div>
              </section>
              <section className="footer-panel" aria-labelledby="footer-contact-title">
                <h4 id="footer-contact-title">Contact</h4>
                <div className="footer-contact-list">
                  <div className="footer-contact-item">
                    <span className="footer-contact-badge" aria-hidden="true">
                      <FiMapPin />
                    </span>
                    <span>{contactInfo.address}</span>
                  </div>
                  {contactInfo.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s+/g, "")}`}
                      className="footer-contact-item footer-contact-link"
                    >
                      <span className="footer-contact-badge" aria-hidden="true">
                        <FiPhone />
                      </span>
                      <span>{phone}</span>
                    </a>
                  ))}
                  <a href={`mailto:${contactInfo.email}`} className="footer-contact-item footer-contact-link">
                    <span className="footer-contact-badge" aria-hidden="true">
                      <FiMail />
                    </span>
                    <span>{contactInfo.email}</span>
                  </a>
                </div>
              </section>
            </div>
          </div>
          <div className="site-shell footer-bottom">
            <p>Copyright 2026 Nayi Lahar NGO. All rights reserved.</p>
            <p>Education, youth growth, and environmental responsibility.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
