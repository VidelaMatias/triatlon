import Header from '@/components/header/header'
import Image from 'next/image'
import foto from './../images/run45.jpg'
import portada1 from './../images/portada1.png'
import Link from 'next/link'
import img1 from './../images/123.jpg';
import img2 from './../images/paris.jpg';
import portada from './../images/ironman-llegada.jpg'
import Footer from '@/components/footer/footer'
import img22 from './../images/portada.jpg'
import Contact from '@/components/Contact/contact'
import './globals.scss'

export default function Home() {

  return (
    <>
      <Header />
      <div>
        <div className="w-full mb-4">
          <Image src={portada1} alt="portada" height={300} className="w-full" />
        </div>

        <div className='flex flex-col lg:flex-row columns-2 items-center gap-10 justify-center'>
          <Image src={foto} alt='img1' width={350} priority={false} />
          <div className='max-w-xs'>
            <h1 className="text-2xl mb-6">Biografía</h1>
            <p className="text-md mb-6 text-gray-500">
              Oriundo de Azul, Bs. As, Argentina. Triatleta amateur, maratonista, ciclista, runner.
              El deporte siempre fue mi hobby.
              Enfocado en disfrutar el proceso de crecimiento y sumar experiencias en el triatlón y maratón.
            </p>
            <Link href="/bio" aria-label="biography" className='layout-background rounded-lg p-3 text-white'>Ir a biografía completa</Link>
          </div>
        </div>

        <div className="w-full mb-4 flex xl:flex-row flex-col gap-10 items-center xl:items-start justify-around mt-8">
          <div className="rounded-md border-2 p-4">
            <h1 className="text-2xl mb-6 text-center">Resultados</h1>
            <div className='mb-4 flex lg:flex-row flex-col gap-10 items-center justify-around '>
              <Image src={img1} alt='img1' width={350} priority={false} />
              <div className="max-w-sm">
                <p className="mb-10 text-md text-gray-500">Mira mis resultados más recientes en competiciones de triatlón y running a nivel regional e internacional.</p>
                <Link href="/results" aria-label="results" className='layout-background rounded-lg p-3 block text-center xl:inline text-white'>Ir a Resultados</Link>
              </div>
            </div>
          </div>

          <div className="rounded-md border-2 p-4">
            <h1 className="text-2xl mb-6 text-center">Calendario</h1>
            <div className=' mb-4 flex lg:flex-row flex-col gap-10 items-center justify-around'>
              <Image src={img2} alt='img1' width={350} priority={false} />
              <div className="max-w-sm" >
                <p className="mb-10 text-md text-gray-500">Podés encontrar el calendario con mis competencias futuras</p>
                <Link href="/calendar" aria-label="calendar" className='layout-background rounded-lg p-3 block text-center xl:inline text-white'>Ver calendario de carreras</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full mb-4 flex xl:flex-row flex-col gap-10 items-center xl:items-start justify-around mt-8">
        <Contact />
        <Image src={img22} alt='img12' width={500} priority={false} />

      </div>

      <Footer />
    </>

  )
}
