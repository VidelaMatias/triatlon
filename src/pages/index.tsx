import Image from 'next/image'
import img1 from '@/images/foto24.jpg'
import img2 from '@/images/trail.jpg'
import img4 from '@/images/maraton1.jpg'
import img5 from '@/images/maraton2.jpg'
import img6 from '@/images/maraton3.jpg'
import img7 from '@/images/img3.jpg'
import Contact from '@/components/Contact/contact'
import Link from 'next/link'
import ArrowScrollToTop from '@/components/arrowScrollToTop/arrowScrollToTop'
import { useEffect, useState } from 'react'
import AnimatedContainer from '@/components/animatedContainer'

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    window.addEventListener('scroll', toggleVisibility);
    return () => {
      window.removeEventListener('scroll', toggleVisibility);
    };
  }, []);

  const toggleVisibility = () => {
    if (window.scrollY > window.innerHeight / 2) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  return (

    <div>
      <div className='flex items-center justify-center bg-fixed bg-initialParallax bg-contain lg:bg-cover h-48 lg:h-[40rem] bg-no-repeat'></div>

      <AnimatedContainer>
        <section id="biography-section" className='w-full flex flex-col lg:flex-row p-5 gap-3 bg-bgprimary lg:h-[530px] h-auto'>
          <div className='flex flex-col w-full lg:w-1/2 gap-10 p-8 '>
            <h1 className='text-4xl font-semibold text-center text-white'>Biografía</h1>
            <div className='text-xl p-4 text-center'>
              <ul>
                <li>Triatleta</li>
                <li>Maratón</li>
                <li>Trail Running</li>
                <li>MTB & Ruta</li>
                <li>Natación</li>
              </ul>
            </div>
            <Link href={'/bio'} aria-label={'Leer Biografía'} className='buttonPrimary'>Leer Biografía</Link>
          </div>
          <div className='w-full lg:w-1/2 flex gap-2 flex-col lg:flex-row justify-around items-center'>
            <div className='flex flex-col gap-2 justify-evenly items-center'>
              <AnimatedContainer> <Image src={img7} width={250} alt="Bike" className='rounded-md' /> </AnimatedContainer>
              <AnimatedContainer> <Image src={img2} width={250} alt="Tandil Adventure Image" className='rounded-md' /> </AnimatedContainer>
            </div>
            <AnimatedContainer><Image src={img1} width={300} alt="Ironman Finsher image" className='rounded-md' /> </AnimatedContainer>
          </div>
        </section>
      </AnimatedContainer>

      <section className=' flex items-center justify-center bg-initial md:bg-fixed bg-parallaxSwim bg-cover h-96'>
        <h1 className='text-5xl text-textHover uppercase'>SWIM</h1>
      </section>

      <AnimatedContainer>
        <section id="results-section" className='w-full grid grid-cols-1 md:grid-cols-3 gap-4 p-5 bg-bgprimary h-auto items-center'>
          <div className='flex flex-col w-full gap-10 p-8'>
            <h1 className='text-4xl font-semibold text-center text-white'>Tiempos</h1>
            <h2 className='text-xl p-4 text-center'>¡Todos mis mejores tiempos en las distintas distancias!</h2>
            <Link href={'/records'} aria-label={'Ir a Tiempos'} className='buttonPrimary'>Ir a Tiempos</Link>
          </div>
          <AnimatedContainer><Image src={img6} width={300} alt="Ironman Llegada image" className='rounded-md m-auto' /> </AnimatedContainer>
          <div className='flex flex-col w-full gap-10 p-8 '>
            <h1 className='text-4xl font-semibold text-center text-white'>Resultados</h1>
            <h2 className='text-xl p-4 text-center'>Mira mis resultados obtenidos en competiciones de triatlón, ciclismo y running a nivel regional e internacional.</h2>
            <Link href={'/results'} aria-label={'Ir a Resultados'} className='buttonPrimary'>Ir a Resultados</Link>
          </div>
        </section>
      </AnimatedContainer>

      <section className=' flex items-center justify-center bg-initial md:bg-fixed bg-parallaxBike bg-cover h-96'>
        <h1 className='text-5xl text-textHover uppercase'>Bike</h1>
      </section>

      <AnimatedContainer>
        <section id="calendar-section" className='w-full flex flex-col lg:flex-row items-center p-5 gap-3 bg-bgprimary lg:h-[530px] h-auto'>
          <AnimatedContainer><Image src={img5} width={300} alt="Ironman Image" className='rounded-md' /> </AnimatedContainer>
          <div className='flex flex-col w-full gap-10 p-8 '>
            <h1 className='text-4xl font-semibold text-center text-white'>Calendario</h1>
            <h2 className='text-xl p-4 text-center'>Visita mi calendario de competencias</h2>
            <Link href={'/calendar'} aria-label={'Ver Calendario'} className='buttonPrimary'>Ver Calendario</Link>
          </div>
          <AnimatedContainer><Image src={img4} width={300} alt="Ironman Llegada image" className='rounded-md' /> </AnimatedContainer>
        </section>
      </AnimatedContainer>
      <AnimatedContainer>

        <section className='flex items-center justify-center bg-initial md:bg-fixed bg-parallaxRun bg-cover h-96'>
          <h1 className='text-5xl text-textHover uppercase'>Run</h1>
        </section>
      </AnimatedContainer>
      <AnimatedContainer>
        <div className="w-full mb-4 flex xl:flex-row flex-col gap-10 items-center xl:items-start justify-around mt-8">
          <Contact />
        </div>
      </AnimatedContainer>

      {isVisible && (
        <ArrowScrollToTop />
      )}

    </div>

  )
}
