'use client';

import Link from 'next/link'
import { usePathname } from 'next/navigation';
import HeaderMobile from './headerMobile';
import { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faXmark } from '@fortawesome/free-solid-svg-icons';

export const navLinks = [
  { href: "/", label: "Inicio", testId: "inicio-link" },
  { href: "/bio", label: "Biografía", testId: "biography-link" },
  { href: "/results", label: "Resultados", testId: "results-link" },
  { href: "/calendar", label: "Calendario", testId: "calendar-link" },
  { href: "/records", label: "Mejores Tiempos", testId: "records-link" },
];

const Header = () => {
  const [openMobileMenu, setOpenMobileMenu] = useState<boolean>(false);
  const pathname = usePathname();

  const onMobileMenuHandler = () => {
    setOpenMobileMenu(prev => !prev)
  }

  // Close the menu after navigating to another page.
  useEffect(() => {
    setOpenMobileMenu(false);
  }, [pathname]);

  // Close on Escape and when switching to the desktop layout. A plain "resize"
  // listener is avoided because mobile browsers fire it when the toolbar hides.
  useEffect(() => {
    const close = () => setOpenMobileMenu(false);
    const onKeyDown = (e: KeyboardEvent) => e.key === "Escape" && close();
    const desktop = window.matchMedia?.("(min-width: 1024px)");
    desktop?.addEventListener("change", close);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      desktop?.removeEventListener("change", close);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50">
      <nav className="relative flex items-center justify-between bg-bgsecondary px-4 lg:h-16 h-14">

        <Link href="/" className="text-bgYellow font-black uppercase tracking-widest text-sm lg:text-base hover:opacity-75 transition-opacity">
          MATIAS VIDELA
        </Link>

        {/* Desktop nav */}
        <div id="desktop-menu" className="hidden lg:flex lg:items-center">
          <div className="flex items-center text-sm">
            {navLinks.map(({ href, label, testId }) => (
              <Link key={href} href={href} data-testid={testId} aria-current={pathname === href ? "page" : undefined} className="navItem">{label}</Link>
            ))}
          </div>
        </div>

        {/* Mobile hamburger */}
        <button
          data-testid="menu-btn"
          onClick={onMobileMenuHandler}
          aria-label={openMobileMenu ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={openMobileMenu}
          aria-controls="mobile-menu"
          className="lg:hidden flex items-center justify-center w-11 h-11 -mr-2 rounded-lg text-xl text-textHover active:bg-white/10"
        >
          <FontAwesomeIcon icon={openMobileMenu ? faXmark : faBars} />
        </button>

        {openMobileMenu && (
          <div
            aria-hidden
            onClick={() => setOpenMobileMenu(false)}
            className="lg:hidden fixed inset-0 top-14 bg-black/60"
          />
        )}
        <HeaderMobile open={openMobileMenu} links={navLinks} pathname={pathname} />

      </nav>
    </header>
  )
}
export default Header;
