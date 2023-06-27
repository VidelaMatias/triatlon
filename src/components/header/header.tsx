import Image from 'next/image'
import logo from './../../images/tria_logo.png'
import Link from 'next/link'
export default function Header() {
  return (
    <nav className="flex items-center justify-between flex-wrap layout-background p-3">
      <div className="flex items-center flex-shrink-0 text-white mr-6">
        <a href="/" aria-label="home">
          <Image src={logo} alt="logo" width={150} />
        </a>
      </div>
      <div className="block lg:hidden">
        <button className="flex items-center px-3 py-2 border rounded text-teal-200 border-teal-400 hover:text-white hover:border-white">
          <svg className="fill-current h-3 w-3" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><title>Menu</title><path d="M0 3h20v2H0V3zm0 6h20v2H0V9zm0 6h20v2H0v-2z" /></svg>
        </button>
      </div>
      <div className="w-full hidden justify-end flex-grow lg:flex lg:items-center lg:w-auto">
        <div className="text-md">
          <Link href="/bio" className="block mt-4 lg:inline-block lg:mt-0 text-teal-200 hover:text-white mr-4">
            Biografía
          </Link>
          <Link href="/results" className="block mt-4 lg:inline-block lg:mt-0 text-teal-200 hover:text-white mr-4">
            Resultados
          </Link>
          <Link href="/calendar" className="block mt-4 lg:inline-block lg:mt-0 text-teal-200 hover:text-white">
            Calendario
          </Link>
        </div>
      </div>
    </nav>
  )
}
