
"use client";
import { ReactNode } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faPhone } from '@fortawesome/free-solid-svg-icons';

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-[1em] h-[1em]" aria-hidden>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const contacts: { label: string; value: string; href: string; icon: ReactNode; external?: boolean }[] = [
  { label: "Email", value: "matividela.exa@gmail.com", href: "mailto:matividela.exa@gmail.com", icon: <FontAwesomeIcon icon={faEnvelope} /> },
  { label: "Celular", value: "+549 (2281) 314958", href: "tel:+5492281314958", icon: <FontAwesomeIcon icon={faPhone} /> },
  { label: "Instagram", value: "Matias Videla", href: "https://www.instagram.com/mati_videla", icon: <InstagramIcon />, external: true },
];

export default function Contact() {

  return (
    <div className="w-full max-w-xl px-4 sm:px-0">
      <div className="sm:rounded-2xl sm:border sm:border-gray-700 py-4 sm:p-10 text-center">
        <h2 className="text-2xl font-semibold mb-2">Contacto</h2>
        <p className="mb-6 text-gray-300">Si te interesa contactarme, aquí están mis datos</p>
        <ul className="flex flex-col gap-3 text-left">
          {contacts.map(({ label, value, href, icon, external }) => (
            <li key={label}>
              <a
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="flex items-center gap-4 rounded-xl border border-gray-700 px-4 py-3 hover:border-bgYellow active:bg-white/5 transition-colors"
              >
                <span className="flex items-center justify-center w-10 h-10 shrink-0 rounded-full bg-bgYellow text-black">
                  {icon}
                </span>
                <span className="min-w-0">
                  <span className="block text-xs uppercase tracking-wider text-gray-400">{label}</span>
                  <span className="block font-semibold truncate">{value}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <p className="text-sm text-gray-400 mt-6">Azul / Buenos Aires / Argentina</p>
      </div>
    </div>
  );
};
