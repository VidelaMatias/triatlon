'use client';

import Image from 'next/image';
import logo from '@/images/logo.jpg';
import logoName from '@/images/logoName.png'
import Link from 'next/link'

const Header = () => {

  const toggle = () => {
    const menu = document.querySelector(".mobile-menu");
    menu!.classList.toggle("hidden");
  }

  return (
    <header className=''>
      {/* <Link href={'/'} className='bg-primary block'>
        <Image src={logoName} className='m-auto' alt={'Logo Nombre'} width={200} />
      </Link> */}
      <nav className="flex items-center justify-between flex-wrap bg-bgsecondary p-2 lg:h-16 h-12">
        <div className="block lg:hidden">
          <button data-testid="menu-btn" onClick={toggle} className="flex items-center px-3 py-2 border rounded text-textPrimary border-textPrimary hover:text-textPrimary hover:border-textPrimary">
            <svg className="fill-current h-3 w-3" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><title>Menu</title><path d="M0 3h20v2H0V3zm0 6h20v2H0V9zm0 6h20v2H0v-2z" /></svg>
          </button>
        </div>


        <div id="mobile-menu" className="hidden mobile-menu bg-bgsecondary hover:text-textSecondary text-center w-36 left-0 absolute top-12 rounded-br-md">
          <ul>
            <li><Link href="/" data-testid="inicio-link-mobile" className="block text-sm px-2 text-textPrimary py-4 hover:text-textSecondary transition duration-300">Inicio</Link></li>
            <li><Link href="/bio" data-testid="biography-link-mobile" className="block text-sm px-2 text-textPrimary py-4 hover:text-textSecondary transition duration-300">Biografía</Link></li>
            <li><Link href="/results" data-testid="results-link-mobile" className="block text-sm px-2 py-4 text-textPrimary hover:text-textSecondary transition duration-300">Resultados</Link></li>
            <li><Link href="/calendar" data-testid="calendar-link-mobile" className="block text-sm px-2 py-4 text-textPrimary hover:text-textSecondary transition duration-300">Calendario</Link></li>
            <li><Link href="/records" data-testid="records-link-mobile" className="block text-sm px-2 py-4 text-textPrimary hover:text-textSecondary transition duration-300">Tiempos</Link></li>
          </ul>
        </div>

        <div id="desktop-menu" className="w-full hidden justify-center flex-grow lg:flex lg:items-center lg:w-auto">
          <div className="text-md">
            <Link href="/" data-testid="inicio-link" className="block mt-4 lg:inline-block lg:mt-0 text-textPrimary font-medium hover:text-textSecondary mr-4">
              Inicio
            </Link>
            <Link href="/bio" data-testid="biography-link" className="block mt-4 lg:inline-block lg:mt-0 text-textPrimary font-medium hover:text-textSecondary mr-4">
              Biografía
            </Link>
            <Link href="/results" data-testid="results-link" className="block mt-4 lg:inline-block lg:mt-0 text-textPrimary  font-medium hover:text-textSecondary mr-4">
              Resultados
            </Link>
            <Link href="/calendar" data-testid="calendar-link" className="block mt-4 lg:inline-block lg:mt-0 text-textPrimary font-medium hover:text-textSecondary mr-4">
              Calendario
            </Link>
            <Link href="/records" data-testid="records-link" className="block mt-4 lg:inline-block font-medium lg:mt-0 text-textPrimary hover:text-textSecondary">
              Mejores Tiempos
            </Link>
          </div>
        </div>
      </nav>
    </header>

  )
}
export default Header;