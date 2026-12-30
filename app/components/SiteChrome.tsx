'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';

const navigationItems = [
  { label: 'Services', href: '/services', sectionId: 'services' },
  { label: 'Fleet', href: '/fleet', sectionId: 'fleet' },
  { label: 'Experience', href: '/experience', sectionId: 'experience' },
  { label: 'Business', href: '/business', sectionId: 'business' },
  { label: 'Locations', href: '/locations' },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== '/') {
      setActiveSection(null);
      return;
    }

    const sections = navigationItems.flatMap((item) => {
      if (!item.sectionId) return [];
      const section = document.getElementById(item.sectionId);
      return section ? [section] : [];
    });
    const intersectionRatios = new Map<Element, number>();

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => intersectionRatios.set(entry.target, entry.intersectionRatio));
      const visibleSection = sections
        .filter((section) => (intersectionRatios.get(section) ?? 0) > 0)
        .sort((first, second) => (intersectionRatios.get(second) ?? 0) - (intersectionRatios.get(first) ?? 0))[0];
      setActiveSection(visibleSection?.id ?? null);
    }, { rootMargin: '-25% 0px -60% 0px', threshold: [0, 0.1, 0.25, 0.5] });

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <nav className="nav">
      <Link className="brand" href="/" aria-current={pathname === '/' ? 'page' : undefined}>
        <Image className="brand-logo" src="/pearl-luxe-logo.png" alt="Pearl Luxe Chauffeur and Boat Service Across Uganda" width={2172} height={724} priority />
      </Link>
      <div className={`navlinks${menuOpen ? ' navlinks-open' : ''}`}>
        {navigationItems.map(({ label, href, sectionId }) => {
          const activeRoute = pathname === href || pathname.startsWith(`${href}/`);
          const activeHomeSection = pathname === '/' && activeSection === sectionId;
          const active = activeRoute || activeHomeSection;

          return (
            <Link
              className={active ? 'active' : undefined}
              href={href}
              key={href}
              aria-current={activeRoute ? 'page' : activeHomeSection ? 'location' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </Link>
          );
        })}
      </div>
      <div className="navright">
        <Link className="navlogin" href="/account" aria-current={pathname === '/account' ? 'page' : undefined}>My account</Link>
        <Link className="navcta" href="/#book">Book now <ArrowRight size={15} /></Link>
        <button
          className="nav-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </nav>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Link className="brand" href="/">
        <Image className="brand-logo" src="/pearl-luxe-logo.png" alt="Pearl Luxe Chauffeur and Boat Service Across Uganda" width={2172} height={724} />
      </Link>
      <p>Premium chauffeur service across Uganda.</p>
      <div className="footerlinks">
        <Link href="/services">Services</Link>
        <Link href="/fleet">Fleet</Link>
        <Link href="/locations">Locations</Link>
        <Link href="/offers">Offers</Link>
        <Link href="/business">Business</Link>
        <Link href="/rewards">Pearl Luxe Circle</Link>
        <Link href="/app">App updates</Link>
        <Link href="/account">Guest account</Link>
        <Link href="/admin">Operations portal</Link>
      </div>
    </footer>
  );
}
