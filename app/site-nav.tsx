"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  FiCamera,
  FiFileText,
  FiGift,
  FiGrid,
  FiHome,
  FiInfo,
  FiMail,
  FiMenu,
  FiX,
  FiUsers,
} from "react-icons/fi";
import { navItems } from "./site-data";

export default function SiteNav() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isMobileNav, setIsMobileNav] = useState(false);
  const iconMap = {
    Home: FiHome,
    About: FiInfo,
    Programs: FiGrid,
    Donate: FiGift,
    Gallery: FiCamera,
    Team: FiUsers,
    Contact: FiMail,
  } as const;

  const normalizePath = (value: string) =>
    value !== "/" && value.endsWith("/") ? value.slice(0, -1) : value;

  const currentPath = normalizePath(pathname || "/");
  const activeNavItem = navItems.find((item) => {
    const itemPath = normalizePath(item.href);

    return itemPath === "/"
      ? currentPath === "/"
      : currentPath === itemPath || currentPath.startsWith(`${itemPath}/`);
  });
  const mobileToggleLabel = isOpen ? "Close" : activeNavItem?.label ?? "Menu";

  useEffect(() => {
    setIsOpen(false);
  }, [currentPath]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 820px)");
    const updateMobileState = () => {
      const mobile = mediaQuery.matches;
      setIsMobileNav(mobile);

      if (!mobile) {
        setIsOpen(false);
      }
    };

    updateMobileState();
    mediaQuery.addEventListener("change", updateMobileState);

    return () => {
      mediaQuery.removeEventListener("change", updateMobileState);
    };
  }, []);

  return (
    <nav className="site-nav-shell" aria-label="Primary navigation">
      {isMobileNav ? (
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={isOpen}
          aria-controls="primary-nav"
          onClick={() => setIsOpen((value) => !value)}
        >
          <span className="nav-toggle-icon" aria-hidden="true">
            {isOpen ? <FiX /> : <FiMenu />}
          </span>
          <span className="nav-toggle-label">{mobileToggleLabel}</span>
        </button>
      ) : null}
      <div
        id="primary-nav"
        className={`site-nav${isOpen ? " site-nav-open" : ""}${isMobileNav ? " site-nav-mobile" : ""}`}
        hidden={isMobileNav && !isOpen}
      >
        {navItems.map((item) => {
          const itemPath = normalizePath(item.href);
          const isActive =
            itemPath === "/"
              ? currentPath === "/"
              : currentPath === itemPath || currentPath.startsWith(`${itemPath}/`);
          const Icon = iconMap[item.label as keyof typeof iconMap] ?? FiFileText;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`nav-link${isActive ? " nav-link-active" : ""}${item.label === "Contact" ? " nav-link-contact" : ""}`}
              aria-current={isActive ? "page" : undefined}
              data-active={isActive ? "true" : "false"}
              onClick={() => {
                if (isMobileNav) {
                  setIsOpen(false);
                }
              }}
            >
              <span className="nav-link-icon" aria-hidden="true">
                <Icon />
              </span>
              <span className="nav-link-label">{item.label}</span>
              {isActive ? <span className="nav-link-indicator" aria-hidden="true" /> : null}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
