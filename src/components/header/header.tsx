'use client';

import Link from 'next/link'
import HeaderMobile from './headerMobile';
import { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars } from '@fortawesome/free-solid-svg-icons';

const Header = () => {
  const [openMobileMenu, setOpenMobileMenu] = useState<boolean>(false);

  const onMobileMenuHandler = () => {
    setOpenMobileMenu(prev => !prev)
  }

  useEffect(() => {
    const handleResize = () => setOpenMobileMenu(false);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <header>
      <nav className="flex items-center justify-between bg-bgsecondary px-4 py-2 lg:h-16 h-12">

        {/* Brand + mobile hamburger */}
        <div className="flex items-center gap-3">
          <button
            data-testid="menu-btn"
            onClick={onMobileMenuHandler}
            className="lg:hidden flex items-center px-2 py-1.5 border rounded text-textHover border-textHover hover:text-textPrimary hover:border-textPrimary"
          >
            <FontAwesomeIcon icon={faBars} />
          </button>
          <Link href="/" className="text-bgYellow font-black uppercase tracking-widest text-sm lg:text-base hover:opacity-75 transition-opacity">
            MATIAS VIDELA
          </Link>
        </div>

        {openMobileMenu && <HeaderMobile />}

        {/* Desktop nav */}
        <div id="desktop-menu" className="hidden lg:flex lg:items-center">
          <div className="flex items-center text-sm">
            <Link href="/" data-testid="inicio-link" className="navItem">Inicio</Link>
            <Link href="/bio" data-testid="biography-link" className="navItem">Biografía</Link>
            <Link href="/results" data-testid="results-link" className="navItem">Resultados</Link>
            <Link href="/calendar" data-testid="calendar-link" className="navItem">Calendario</Link>
            <Link href="/records" data-testid="records-link" className="navItem">Mejores Tiempos</Link>
          </div>
        </div>

      </nav>
    </header>
  )
}
export default Header;
