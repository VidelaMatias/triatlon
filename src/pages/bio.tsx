import Header from '@/components/header/header'
import Image from 'next/image'
import img3 from './../images/img3.jpg'
import img4 from './../images/run2.jpg'
import run1 from './../images/run1.jpg'
import swim1 from './../images/swim1.jpg'
import Footer from '@/components/footer/footer'
import '../app/globals.scss'
import Link from 'next/link'

const Biography = () => {
  return (
    <>
      <Header />
      <div className="p-5 lg:p-20 biography text-black">
        <h1 className="text-3xl lg:text-5xl mb-4 text-center lg:text-start">Biografía</h1>
        <p>
          Soy de Azul, Buenos Aires, Argentina. Actualmente viviendo en Tandil, Buenos Aires.
        </p>
        <p>
          Tengo 28 años. Desde chico me gustó hacer deporte como hobby. He practicado tenis, padel, futbol, basquet, hockey, running, natación, entre otros.
        </p>
        <p>
          Siempre me gustó ver competiciones de triatlón y deseaba algun día poder participar de uno.
          Desde afuera se veía cosa seria, compleja, algo de mucha dedicación, que requería mucho equipamiento, horas de entrenamientoy y físicamente imposible. Lo cual todo es más que verdad, incluso más.
        </p>
        <Image src={img4} alt="image22" height={300} priority={false} className='block m-auto'></Image>
        <p>
          En 2018, comencé a entrenar running con un grupo de entrenamiento en Tandil. De a poco, me incorporé a las salidas en bicicleta, tanto que a los meses terminé corriendo un duatlón olímpico en mountain bike en Rauch.
          Desde esa competencia, todo cambió. Fue un antes y un después. Sabía que ese era el camino que quería para los próximos años. Retomé clases de natación, intensifiqué los entrenamientos de running, ciclismo y gimnasio para poder hacer mi primer triatlón short en la temporada de verano 2018/2019.
        </p>
        <p>
          Luego de participar en varios triatlones distancia sprint o short, participé en duatlones dentro de la zona de la provincia de Buenos Aires y otras carreras de running.
        </p>
        <p>
          En el medio del 2019, me propuse correr mi primer maratón. No me gusta quedarme en la zona de confort, siempre intento desafiar los límites de mi cuerpo, ver hasta que soy capaz.
          Por lo que comencé a entrenar para la maratón de Mar del Plata. En diciembre de ese año, la corrí, llegué, la disfruté y estaba muy contento de haber poder logrado semejante experiencia.
          El resultado era lo de menos, algo que veía muy lejano incluso de locos, se había hecho realidad.
        </p>
        <Image src={img3} alt="image32" height={300} priority={false} className='block m-auto'></Image>
        <p>
          Con el paso del tiempo, seguí intensificando entrenamientos, mejorando cada disciplina lo que me permitió participar en triatlones de distancia olímpica, algunos medios maratones y carreras de running de calle.
        </p>
        <p>
          Corría el año 2021, donde probé el triatlón de larga distancia. En Octubre, participé de la maratón de Buenos Aires. Ya con la experiencia previa, fuí a mejorar mi tiempo lo cual logré y sirvió para seguir motivandome.
          Meses después, tocaba el half en Mar del Plata. Día duro, viento, mar picado pero no hacia frío. Una parte de running que se sufrió mucho pero al final, hubo recompensa y los resultados empezaban a llegar.
          Luego de esa carrera, supe que me gustaba más competir y entrenar en larga distancia que para distancia sprint.
        </p>
        <Image src={run1} alt="image2" height={300} priority={false} className='block m-auto'></Image>
        <p>
          Contando con algunas experiencias de competiciones, me motivé y comencé a participar de carreras en la zona tanto de running, duatlones y triatlones. Sin importar el resultado final, solo con poder competir sanamente y seguir sumando experiencias es suficiente para mi.
        </p>
        <p>
          He participado en el Half Ironman de Cozumel, Mexico y en Half Ironman en Pucon, Chile. Además, he corrido cuatro maratones. Buenos Aires, Rosario, Mar del plata y Paris.
          Actualmente me enfoco en mejorar cada disciplina, especializandome en carreras de larga distancia como Half Ironman y Maratón, proponiendome nuevos desafios.
        </p>
        <p>
          En Enero de 2023 logré la clasificación al mundial de Half Ironman en Pucón, Chile; lo que me permitió competir en Lahti, Finlandia con los mejores triatletas del mundo. 
        </p>
        <p>
          Mi más reciente logro y más importante a nivel deportivo fue participar en un full Ironman en Italia, Emilia Romagna donde logré 9hs 8 minutos.
        </p>
        <p>Mis próximos objetivos son participar de carreras de trail running para probar cosas distintas y preparar el 2024 para competir en triatlones y Maraton de Chicago en Octubre 2024</p>
        <Image src={swim1} alt="image224" height={300} priority={false} className='block m-auto'></Image>
      </div>
      <div>
         <p className="text-black text-base m-2">¡Podés encontrar algunos de mis resultados aquí!</p>
        <Link href="/results" aria-label="results" className='layout-background rounded-lg p-3 block text-center xl:inline text-white ml-2'>Ir a Resultados</Link>

        </div>
     
      <Footer />
    </>

  )
}
export default Biography;
