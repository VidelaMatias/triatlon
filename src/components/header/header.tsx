'use client';

import Link from 'next/link'
import HeaderMobile from './headerMobile';
import { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars } from '@fortawesome/free-solid-svg-icons';

const Header = () => {
  const [openMobileMenu, setOpenMobileMenu] = useState<boolean>(false);

  const onMobileMenuHandler = () => {
    setOpenMobileMenu(!openMobileMenu)
  }

  const handleResize = () => {
    setOpenMobileMenu(false)
  };

  useEffect(() => {
    window.addEventListener("resize", handleResize);
    return () => { 
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <header>
      <nav className="flex items-center justify-between flex-wrap bg-bgsecondary p-2 lg:h-16 h-12">
        <div className="block lg:hidden">
          <button data-testid="menu-btn" onClick={onMobileMenuHandler} className="flex items-center px-3 py-2 border rounded text-textHover border-textHover hover:text-textPrimary hover:border-textPrimary">
            <FontAwesomeIcon icon={faBars} />
          </button>
        </div>

        {openMobileMenu &&
          <HeaderMobile></HeaderMobile>
        }

        <div id="desktop-menu" className="w-full hidden justify-center flex-grow lg:flex lg:items-center lg:w-auto">
          <div className="text-md">
            <Link href="/" data-testid="inicio-link" className="navItem">
              Inicio
            </Link>
            <Link href="/bio" data-testid="biography-link" className="navItem">
              Biografía
            </Link>
            <Link href="/results" data-testid="results-link" className="navItem">
              Resultados
            </Link>
            <Link href="/calendar" data-testid="calendar-link" className="navItem">
              Calendario
            </Link>
            <Link href="/records" data-testid="records-link" className="navItem">
              Mejores Tiempos
            </Link>
          </div> 
        </div>
      </nav>
    </header>

  )
}
export default Header;