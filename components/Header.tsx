"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { CtaPair } from "@/components/CtaPair";
import { Icon } from "@/components/Icon";
import { Logo } from "@/components/Logo";
import { primaryNav, services } from "@/lib/site";

function isCurrent(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [seenPath, setSeenPath] = useState(pathname);
  const panelRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const servicesButtonRef = useRef<HTMLButtonElement>(null);
  const servicesMenuRef = useRef<HTMLUListElement>(null);
  const panelId = useId();
  const servicesMenuId = useId();

  if (seenPath !== pathname) {
    setSeenPath(pathname);
    setMenuOpen(false);
    setServicesOpen(false);
  }

  useEffect(() => {
    document.body.classList.toggle("nav-open", menuOpen);
    const shell = document.querySelector(".site-shell");
    if (shell) shell.toggleAttribute("inert", menuOpen);
    return () => {
      document.body.classList.remove("nav-open");
      shell?.removeAttribute("inert");
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const panel = panelRef.current;
    if (!panel) return;
    const getItems = () =>
      Array.from(panel.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"));
    const items = getItems();
    items[0]?.focus();

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;
      const list = getItems();
      const first = list[0];
      const last = list[list.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape" && servicesOpen) {
        setServicesOpen(false);
        servicesButtonRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [servicesOpen]);

  return (
    <header className="site-header">
      <div className="wrap header-bar">
        <Link href="/" className="logo-link" aria-label="Moura Construction Group, home">
          <Logo variant="header" />
        </Link>

        <nav className="desktop-nav" aria-label="Primary">
          <ul>
            {primaryNav.map((item) =>
              item.children ? (
                <li
                  key={item.href}
                  className={servicesOpen ? "nav-services is-open" : "nav-services"}
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                      setServicesOpen(false);
                    }
                  }}
                >
                  <Link
                    href={item.href}
                    aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                  <button
                    ref={servicesButtonRef}
                    type="button"
                    className="services-toggle"
                    aria-expanded={servicesOpen}
                    aria-controls={servicesMenuId}
                    aria-label="Show service pages"
                    onClick={() => setServicesOpen((open) => !open)}
                    onKeyDown={(event) => {
                      if (event.key === "ArrowDown") {
                        event.preventDefault();
                        setServicesOpen(true);
                        requestAnimationFrame(() => {
                          servicesMenuRef.current?.querySelector("a")?.focus();
                        });
                      }
                    }}
                  >
                    <span className="caret" aria-hidden="true" />
                  </button>
                  <div className="submenu" hidden={!servicesOpen}>
                    <ul id={servicesMenuId} ref={servicesMenuRef}>
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            aria-current={pathname === child.href ? "page" : undefined}
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="header-cta">
          <CtaPair />
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls={panelId}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Icon name={menuOpen ? "x-lg" : "list"} />
        </button>
      </div>

      <div
        id={panelId}
        ref={panelRef}
        className="mobile-panel"
        hidden={!menuOpen}
      >
        <nav aria-label="Mobile">
          <ul>
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
                >
                  {item.label}
                </Link>
                {item.children ? (
                  <ul className="mobile-sub">
                    {services.map((service) => (
                      <li key={service.href}>
                        <Link
                          href={service.href}
                          aria-current={pathname === service.href ? "page" : undefined}
                        >
                          {service.navLabel}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
