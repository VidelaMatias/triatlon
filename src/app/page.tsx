import Header from '@/components/header/header'
import Image from 'next/image'
import portada1 from './../images/portada1.png'
import './globals.scss'
import Card from '@/components/Card/card'
import img1 from '@/images/foto24.jpg'
import img2 from '@/images/foto17.jpg'
import img3 from '@/images/foto14.jpg'
import Contact from '@/components/Contact/contact'
import Footer from '@/components/footer/footer'

export default function Home() {

  return (
    <>
      <Header />
      <div>
        <div className="w-full mb-4">
          <Image src={portada1} alt="portada" height={300} className="w-full" />
        </div>


        <div className='flex flex-col lg:flex-row columns-3 justify-between p-4 items-center gap-10'>

          <Card
            title={'Biografía'}
            description={'Oriundo de Azul, Bs. As, Argentina. Triatleta amateur, maratonista, ciclista, runner.\n Disfruto del deporte como estilo de vida.'}
            image={img1}
            btnLabel={'Ir a biografía completa'}
            btnLink={'/bio'}>
          </Card>

          <Card
            title={'Resultados'}
            description={'Mira mis resultados obtenidos en competiciones de triatlón y running a nivel regional e internacional.'}
            image={img2}
            btnLabel={'Ir a Resultados'}
            btnLink={'/result'}>
          </Card>

          <Card
            title={'Calendario'}
            description={'Podés encontrar el calendario con mis competencias futuras.'}
            image={img3}
            btnLabel={'Ir a Calendario'}
            btnLink={'/calendar'}>
          </Card>
        </div>

      </div>

      <div className="w-full mb-4 flex xl:flex-row flex-col gap-10 items-center xl:items-start justify-around mt-8">
        <Contact />
      </div>

      <Footer />
    </>

  )
}
