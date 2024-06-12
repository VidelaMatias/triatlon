import Link from "next/link";

const HeaderMobile = () => {

  return (
    <div id="mobile-menu" className="mobile-menu bg-bgsecondary hover:text-textHover text-center w-36 left-0 absolute top-11 rounded-br-md">
      <ul>
        <li><Link href="/" data-testid="inicio-link-mobile" className="navItemMobile">Inicio</Link></li>
        <li><Link href="/bio" data-testid="biography-link-mobile" className="navItemMobile">Biografía</Link></li>
        <li><Link href="/results" data-testid="results-link-mobile" className="navItemMobile">Resultados</Link></li>
        <li><Link href="/calendar" data-testid="calendar-link-mobile" className="navItemMobile">Calendario</Link></li>
        <li><Link href="/records" data-testid="records-link-mobile" className="navItemMobile">Tiempos</Link></li>
      </ul>
    </div>
  )
}
export default HeaderMobile;