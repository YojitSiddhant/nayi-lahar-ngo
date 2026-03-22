import type { Metadata } from "next";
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
          <div className="site-shell footer-inner">
            <div className="footer-card footer-brand">
              <div className="footer-card-head">
                <span className="brand-mark footer-mark" aria-hidden="true">
                  NL
                </span>
                <h4>Nayi Lahar NGO</h4>
              </div>
              <p>Nayi Lahar - A New Journey</p>
              <p>
                Building educated, skilled, and environmentally responsible
                communities through structured programs and grassroots action.
              </p>
            </div>
            <div className="footer-card">
              <div className="footer-card-head">
                <h4>Quick Links</h4>
              </div>
              <div className="footer-links">
                {navItems.map((item) => (
                  <Link key={item.href} href={item.href} className="footer-quick-link">
                    <span className="footer-quick-link-icon" aria-hidden="true">
                      {(() => {
                        const Icon = quickLinkIcons[item.label as keyof typeof quickLinkIcons] ?? FiLink2;
                        return <Icon />;
                      })()}
                    </span>
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
            <div className="footer-card">
              <div className="footer-card-head">
                <h4>Programs</h4>
              </div>
              <div className="footer-links">
                <Link href="/programs">Education-4-You</Link>
                <Link href="/programs">English4You</Link>
                <Link href="/programs">Project Sameer</Link>
                <Link href="/donate">Support Us</Link>
              </div>
            </div>
            <div className="footer-card">
              <div className="footer-card-head">
                <h4>Contact</h4>
              </div>
              <p className="footer-contact-row footer-contact-row-location">
                <span className="footer-contact-icon footer-contact-icon-location" aria-hidden="true">
                  <FiMapPin />
                </span>
                <span className="footer-contact-text footer-contact-text-location">{contactInfo.address}</span>
              </p>
              {contactInfo.phones.map((phone) => (
                <p key={phone} className="footer-contact-row footer-contact-row-phone">
                  <span className="footer-contact-icon" aria-hidden="true">
                    <FiPhone />
                  </span>
                  <span className="footer-contact-text">{phone}</span>
                </p>
              ))}
              <p className="footer-contact-row footer-contact-row-mail">
                <span className="footer-contact-icon footer-contact-icon-mail" aria-hidden="true">
                  <FiMail />
                </span>
                <span className="footer-contact-text footer-contact-text-mail">{contactInfo.email}</span>
              </p>
            </div>
          </div>
          <div className="site-shell footer-bottom">
            <p>Copyright 2026 Nayi Lahar NGO. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
