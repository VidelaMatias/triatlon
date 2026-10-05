import Link from "next/link";

interface HeaderMobileProps {
  open: boolean;
  links: { href: string; label: string; testId: string }[];
  pathname: string | null;
}

const HeaderMobile = ({ open, links, pathname }: HeaderMobileProps) => {

  return (
    <div id="mobile-menu" className={`mobile-menu lg:hidden absolute inset-x-0 top-full bg-bgsecondary border-t border-white/10 shadow-xl ${open ? "" : "hidden"}`}>
      <ul>
        {links.map(({ href, label, testId }) => (
          <li key={href}>
            <Link href={href} data-testid={`${testId}-mobile`} aria-current={pathname === href ? "page" : undefined} className="navItemMobile">{label}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
export default HeaderMobile;
