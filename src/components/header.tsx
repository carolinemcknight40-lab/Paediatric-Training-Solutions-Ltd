"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowRight, BookOpen, ChevronDown, ClipboardCheck, Mail, Menu, ShieldCheck, Users, X } from "lucide-react";
import { navigation } from "@/data/content";
import styles from "./header.module.css";

const panels = {
  "/training": [
    { label: "Clinical Training Courses", description: "Explore the full training catalogue.", href: "/training", icon: BookOpen },
    { label: "Bespoke training", description: "Tailored programmes and flexible scheduling.", href: "/training#bespoke-training", icon: Users },
    { label: "Training enquiries", description: "Discuss practical training and competency assessment.", href: "/contact", icon: Mail },
  ],
  "/clinical-consultancy": [
    { label: "Clinical Consultancy", description: "Clinical governance, audits and CQC preparation.", href: "/clinical-consultancy", icon: ClipboardCheck },
    { label: "About Us", description: "Learn about Paediatric Training Solutions.", href: "/about-us", icon: Users },
    { label: "Contact Us", description: "Discuss your consultancy requirements.", href: "/contact", icon: Mail },
  ],
};

export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const root = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);
  useEffect(() => {
    if (open && toggle.current?.matches(":focus-visible")) {
      nav.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    }
  }, [open]);
  const pathname = usePathname();
  function close() { setActive(""); setOpen(false); }
  useEffect(() => {
    let wasScrolled = false;
    const update = () => {
      const next = window.scrollY > 24;
      if (next === wasScrolled) return;
      wasScrolled = next;
      setScrolled(next);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("pageshow", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("pageshow", update);
    };
  }, []);
  useEffect(() => {
    const outside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) close();
    };
    const media = window.matchMedia("(min-width: 1201px)");
    document.addEventListener("pointerdown", outside);
    media.addEventListener("change", close);
    window.addEventListener("popstate", close);
    return () => {
      document.removeEventListener("pointerdown", outside);
      media.removeEventListener("change", close);
      window.removeEventListener("popstate", close);
    };
  }, []);
  useEffect(() => {
    if (!open && !active) return;
    // Touch in WebKit can leave keyboard focus on the document body.
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      if (active) {
        root.current?.querySelector<HTMLButtonElement>('[aria-expanded="true"][data-disclosure]')?.focus();
        setActive("");
      } else {
        toggle.current?.focus();
        setOpen(false);
      }
    }
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [open, active]);
  return (
    <header ref={root} className={styles.header} data-scrolled={scrolled}
      onBlur={event => {
        // A touch tap can blur focus without transferring it before the click.
        if (open && !event.relatedTarget) return;
        if (!event.currentTarget.contains(event.relatedTarget)) close();
      }}>
      <div className={`container ${styles.shell}`}>
        <Link className={styles.brand} href="/" aria-label="Paediatric Training Solutions — Home" onClick={close}>
          <Image src="/images/branding/company-logo.webp" width={960} height={416} alt="Paediatric Training Solutions Ltd" sizes="(max-width: 1200px) 105px, 132px" priority className={styles.logo}/>
        </Link>
        <div className={styles.pill}>
          <nav ref={nav} id="main-nav" className={styles.nav} data-open={open} aria-label={open ? "Mobile navigation" : "Main navigation"}>
            {navigation.map(({label, href}, i) => {
              const links = panels[href as keyof typeof panels];
              const expanded = active === href;
              const current = pathname === href;
              const inTraining = href === "/training" && (pathname.startsWith("/training/") || pathname === "/medication-management");
              return <div className={styles.group} key={href} onBlur={event => {
                if (open && !event.relatedTarget) return;
                if (expanded && !event.currentTarget.contains(event.relatedTarget)) setActive("");
              }}>
                <div className={styles.row} data-current={current || inTraining}>
                  <Link href={href} aria-current={current ? "page" : inTraining ? "location" : undefined} onClick={close}>{label}</Link>
                  {links && <button type="button" data-disclosure aria-label={label + " options"} aria-expanded={expanded} aria-controls={`nav-panel-${i}`} onClick={() => setActive(expanded ? "" : href)}><ChevronDown size={14}/></button>}
                </div>
                {links && <div id={`nav-panel-${i}`} className={styles.panel} data-expanded={expanded} inert={!expanded}>
                  <div className={styles.panelTitle}>{href === "/training" ? <BookOpen size={19}/> : <ShieldCheck size={19}/>} {label}</div>
                  <div className={styles.links}>{links.map(({label: title, href: dest, description, icon: Icon}) =>
                    <Link href={dest} onClick={close} key={dest}><Icon size={19} strokeWidth={1.6}/><span><strong>{title}</strong><small>{description}</small></span></Link>
                  )}</div>
                </div>}
              </div>;
            })}
          </nav>
          <div className={styles.actions}>
            <Link href="/contact" className={styles.cta} onClick={close}>Book Training <ArrowRight size={15} aria-hidden="true" /></Link>
            <button type="button" className={styles.toggle} ref={toggle} aria-controls="main-nav" aria-expanded={open} aria-label={open ? "Close navigation" : "Open navigation"} onClick={() => {setOpen(!open); setActive("");}}>{open ? <X size={21}/> : <Menu size={21}/>}</button>
          </div>
        </div>
      </div>
    </header>
  );
}
