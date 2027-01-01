"use client";

import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Brand } from "@/components/layout/Brand";
import { newlyDevelopedHref, newlyDevelopedProducts } from "@/data/newly-developed";
import { categories } from "@/data/products";
import { toolCategories } from "@/data/tool-categories";

type ProductNavItem = {
  label: string;
  /** Pages under this path belong to the group, so its submenu opens already expanded there. */
  section: string;
  children: [label: string, href: string][];
};

const productNav: ProductNavItem[] = [
  {
    label: "Newly Developed",
    section: "/newly-developed",
    children: [
      ["All Newly Developed", "/newly-developed"],
      ...newlyDevelopedProducts.map((product): [string, string] => [product.name, newlyDevelopedHref(product)]),
    ],
  },
  {
    label: "Our Products (Automotive Tools)",
    section: "/products",
    children: [
      ["All Automotive Tools", "/products#product-index"],
      ...categories.map(({ name, slug }): [string, string] => [name, `/products?family=${slug}#product-index`]),
    ],
  },
  {
    label: "Merchandising Products",
    section: "/tools",
    children: toolCategories.map(({ name, slug }): [string, string] => [name, `/tools/${slug}`]),
  },
];
const aboutLinks = [
  ["About Us", "/about"],
  ["Leadership", "/about#leadership"],
  ["Our History", "/about#history"],
  ["Certifications", "/about#certifications"],
  ["Display & Meeting Room", "/display-room"],
];
const links = [
  ["Manufacturing", "/manufacturing"],
  ["Quality", "/quality"],
  ["Catalogue", "/catalogue"],
  ["Trade Fairs", "/trade-fairs"],
  ["CSR", "/csr"],
  ["Contact", "/contact"],
];

/** The product group whose section the current page belongs to, so its submenu opens already expanded. */
function activeProductGroup(pathname: string): string | null {
  return productNav.find(({ section }) => pathname === section || pathname.startsWith(`${section}/`))?.label ?? null;
}

function ProductNavList({ expanded, onExpand, onNavigate }: { expanded: string | null; onExpand: (label: string | null) => void; onNavigate: () => void }) {
  return <>
    {productNav.map((item) => <div className="nav-group" key={item.label}>
      <button aria-expanded={expanded === item.label} className="nav-link nav-group-trigger" onClick={() => onExpand(expanded === item.label ? null : item.label)} type="button">
        {item.label} <ChevronDown aria-hidden size={14} />
      </button>
      {expanded === item.label && <div className="nav-group-links">
        {item.children.map(([label, href]) => <Link className="nav-link" href={href} key={label} onClick={onNavigate}>{label}</Link>)}
      </div>}
    </div>)}
  </>;
}

export function Header({ logoAvailable }: { logoAvailable: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [expandedGroup, setExpandedGroup] = useState<string | null>(null);
  const productsMenuRef = useRef<HTMLDivElement>(null);
  const aboutMenuRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1101px)");
    const closeMenusOnDesktop = () => {
      if (desktop.matches) {
        setOpen(false);
        setProductsOpen(false);
        setAboutOpen(false);
      }
    };
    desktop.addEventListener("change", closeMenusOnDesktop);
    return () => desktop.removeEventListener("change", closeMenusOnDesktop);
  }, []);

  useEffect(() => {
    setOpen(false);
    setProductsOpen(false);
    setAboutOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open && !productsOpen && !aboutOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        setProductsOpen(false);
        setAboutOpen(false);
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open, productsOpen, aboutOpen]);

  useEffect(() => {
    if (!productsOpen && !aboutOpen) return;
    const closeOutsideMenu = (event: PointerEvent) => {
      if (!(event.target instanceof Node)) return;
      if (productsOpen && !productsMenuRef.current?.contains(event.target)) setProductsOpen(false);
      if (aboutOpen && !aboutMenuRef.current?.contains(event.target)) setAboutOpen(false);
    };
    document.addEventListener("pointerdown", closeOutsideMenu);
    return () => document.removeEventListener("pointerdown", closeOutsideMenu);
  }, [productsOpen, aboutOpen]);

  const productNavigationActive = activeProductGroup(pathname) !== null;
  const aboutNavigationActive = pathname === "/about" || pathname === "/display-room";
  const closeMenus = () => {
    setOpen(false);
    setProductsOpen(false);
    setAboutOpen(false);
  };

  return (
    <header className={`header${scrolled ? " scrolled" : ""}${open ? " menu-open" : ""}`}>
      <div className="shell header-inner">
        <button aria-controls="mobile-navigation" aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"} className="menu-toggle" onClick={() => {
          if (!open) setExpandedGroup(activeProductGroup(pathname));
          setOpen(!open);
        }} type="button">
          {open ? <X size={19} /> : <Menu size={19} />}
        </button>
        <Brand hasLogo={logoAvailable} />
        <nav aria-label="Main navigation" className="nav">
          <div className="nav-dropdown" ref={aboutMenuRef}>
            <button
              aria-controls="about-navigation"
              aria-expanded={aboutOpen}
              aria-haspopup="true"
              className="nav-link nav-dropdown-trigger"
              data-active={String(aboutNavigationActive)}
              onClick={() => setAboutOpen(!aboutOpen)}
              type="button"
            >
              About Us <ChevronDown aria-hidden size={13} />
            </button>
            {aboutOpen && <div className="nav-dropdown-menu" id="about-navigation">
              {aboutLinks.map(([label, href]) => <Link aria-current={pathname === href.split("#")[0] && (href === "/about" || href === "/display-room") ? "page" : undefined} className="nav-link" href={href} key={label} onClick={() => setAboutOpen(false)}>{label}</Link>)}
            </div>}
          </div>
          <div className="nav-dropdown" ref={productsMenuRef}>
            <button
              aria-controls="products-navigation"
              aria-expanded={productsOpen}
              aria-haspopup="true"
              className="nav-link nav-dropdown-trigger"
              data-active={String(productNavigationActive)}
              onClick={() => {
                if (!productsOpen) setExpandedGroup(activeProductGroup(pathname));
                setProductsOpen(!productsOpen);
              }}
              type="button"
            >
              Products <ChevronDown aria-hidden size={13} />
            </button>
            {productsOpen && <div className="nav-dropdown-menu products-dropdown-menu" id="products-navigation">
              <ProductNavList expanded={expandedGroup} onExpand={setExpandedGroup} onNavigate={closeMenus} />
            </div>}
          </div>
          {links.map(([label, href]) => <Link aria-current={pathname === href ? "page" : undefined} className="nav-link" href={href} key={href}>{label}</Link>)}
        </nav>
        <div className="header-actions">
          <Link className="btn btn-primary" href="/contact">Enquire</Link>
        </div>
      </div>
      <AnimatePresence>
        {open && <motion.nav animate={{ opacity: 1, y: 0 }} aria-label="Site menu" className="mobile-panel" exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }} id="mobile-navigation" initial={reduceMotion ? false : { opacity: 0, y: -8 }} transition={{ duration: reduceMotion ? 0 : .18 }}>
          {aboutLinks.map(([label, href]) => <Link aria-current={pathname === href ? "page" : undefined} className={`nav-link${href !== "/about" ? " nav-link-submenu" : ""}`} href={href} key={label} onClick={closeMenus}>{label}</Link>)}
          <span className="nav-link mobile-panel-heading">Products</span>
          <div className="mobile-product-nav">
            <ProductNavList expanded={expandedGroup} onExpand={setExpandedGroup} onNavigate={closeMenus} />
          </div>
          {links.map(([label, href]) => <Link aria-current={pathname === href ? "page" : undefined} className="nav-link" href={href} key={label} onClick={closeMenus}>{label}</Link>)}
          <Link className="btn btn-primary" href="/contact">Start an enquiry</Link>
        </motion.nav>}
      </AnimatePresence>
    </header>
  );
}

