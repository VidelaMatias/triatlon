
"use client";
import Link from 'next/link';
export default function Contact() {

  return (
    <div className="m-8 xl:m-0 rounded-md border-2 mt-2 min-h-[275px] max-w-5xl block p-10 text-center">
      <h1 className="text-2xl mb-6 text-center">Contacto</h1>
      <h3 className="mb-3 text-lg">Si te interesa contactarme, aquí estan mis datos, gracias!</h3>
      <ul>
        <li className="flex gap-3 mb-2 text-md text-gray-500">Gmail: matividela.exa@gmail.com</li>
        <li className="flex gap-3 mb-2 text-md text-gray-500">Celuar: +549(2281)314958</li>
        <li className="flex gap-3 mb-2 text-md text-gray-500"><span>Instagram: </span><Link href="https://www.instagram.com/mati_videla">Matias Videla</Link></li>
      </ul>
      <span className="float-right text-md text-gray-500">Tandil / Buenos Aires / Argentina</span>

    </div>
  );
};