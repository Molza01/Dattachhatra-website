"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { NavigationLink } from "./navigation-link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";

import { project } from "@/data/project";

import { mainNavigation } from "@/data/site-routes";

export function SiteNavigation() {
  const pathname = usePathname();
  const header = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const brand = useRef<HTMLAnchorElement>(null);
  const destination = useRef<HTMLElement | null>(null);
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [architectureActive, setArchitectureActive] = useState(false);

  useEffect(() => {
    const siteHeader = header.current;
    const main = document.getElementById("main");
    if (pathname !== "/" || !siteHeader || !main) return;
    let opening: Element | null = null;
    let heroObserver: IntersectionObserver | undefined;
    let frame = 0;
    let activeLine = 0;

    function updateArchitecture() {
      frame = 0;
      const section = document.getElementById("architecture");
      setArchitectureActive(Boolean(section && section.getBoundingClientRect().top <= activeLine));
    }
    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(updateArchitecture);
    }
    function measure() {
      if (!siteHeader) return;
      const headerHeight = Math.ceil(siteHeader.getBoundingClientRect().height);
      activeLine = headerHeight + 24;
      const hero = document.querySelector("#top.hero");
      if (hero !== opening) {
        heroObserver?.disconnect();
        opening = hero;
        if (hero) {
          heroObserver = new IntersectionObserver(([entry]) => setSolid(entry.intersectionRatio <= 0.15), {
            rootMargin: `-${headerHeight}px 0px 0px 0px`,
            threshold: 0.15,
          });
          heroObserver.observe(hero);
        }
      }
      scheduleUpdate();
    }

    // Pinning and streamed route content can change the destination's position after navigation.
    const size = new ResizeObserver(measure);
    size.observe(siteHeader);
    size.observe(main);
    measure();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    return () => {
      size.disconnect();
      heroObserver?.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1100px)");
    const collapseMenu = () => {
      if (desktop.matches && dialog.current?.open) dialog.current.close();
    };
    desktop.addEventListener("change", collapseMenu);
    return () => desktop.removeEventListener("change", collapseMenu);
  }, []);

  function current(href: string) {
    if (pathname === "/") {
      if (href === "/#architecture" && architectureActive) return "location";
      if (href === "/" && !architectureActive) return "page";
      return undefined;
    }
    return href === pathname ? "page" : undefined;
  }

  function showMenu() {
    dialog.current?.showModal();
    setOpen(true);
    closeButton.current?.focus();
  }

  function followLink(event: MouseEvent<HTMLAnchorElement>) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    destination.current = document.getElementById("main");
    dialog.current?.close();
  }

  function restoreFocus() {
    setOpen(false);
    const target = destination.current ?? (button.current?.getClientRects().length ? button.current : brand.current);
    destination.current = null;
    target?.focus({ preventScroll: true });
  }

  return (
    <header className="site-header" ref={header} data-solid={pathname !== "/" || solid}>
      <div className="site-header-inner">
        <NavigationLink className="site-wordmark" href="/" ref={brand} aria-label={`${project.name}, home`}>
          <span>Dattachhatra</span>
          <span>Commercial Tower</span>
        </NavigationLink>

        <nav className="site-desktop-nav" aria-label="Primary">
          {mainNavigation.map(({ text, href }) => <NavigationLink href={href} key={href} aria-current={current(href)}>{text}</NavigationLink>)}
        </nav>
        <NavigationLink className="site-desktop-cta" href="/enquiry" aria-current={current("/enquiry")}>
          Enquire Now <ArrowUpRight aria-hidden="true" size={15} strokeWidth={1.6} />
        </NavigationLink>

        <button
          aria-controls="site-menu"
          aria-expanded={open}
          aria-haspopup="dialog"
          className="site-menu-button"
          onClick={showMenu}
          ref={button}
          type="button"
        >
          <span>Menu</span><Menu aria-hidden="true" size={21} strokeWidth={1.7} />
        </button>
      </div>

      <dialog
        aria-labelledby="site-menu-title"
        className="site-menu"
        data-lenis-prevent
        id="site-menu"
        onClose={restoreFocus}
        ref={dialog}
      >
        <div className="site-menu-top">
          <p className="site-wordmark" id="site-menu-title">
            <span>Dattachhatra</span>
            <span>Commercial Tower</span>
          </p>
          <button
            aria-label="Close navigation"
            className="site-menu-close"
            onClick={() => dialog.current?.close()}
            ref={closeButton}
            type="button"
          >
            <X aria-hidden="true" size={24} strokeWidth={1.6} />
          </button>
        </div>
        <nav aria-label="Mobile" className="site-menu-nav">
          {mainNavigation.map(({ text, href }) => <NavigationLink href={href} key={href} aria-current={current(href)} onClick={followLink}>{text}</NavigationLink>)}
        </nav>
        <NavigationLink className="hero-cta site-menu-cta" href="/enquiry" aria-current={current("/enquiry")} onClick={followLink}>
          Enquire Now <ArrowUpRight aria-hidden="true" size={17} strokeWidth={1.6} />
        </NavigationLink>
      </dialog>
    </header>
  );
}
