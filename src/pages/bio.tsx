import Header from '@/components/header/header'
import Image from 'next/image'
import img3 from './../images/img3.jpg'
import img4 from './../images/run2.jpg'
import run1 from './../images/run1.jpg'

export default function Biography() {
  return (
    <>
      <Header />
      <div className="p-20">
        <h1 className="text-2xl">Biografía</h1>
        <p className="text-sm text-slate-500">
          Soy de Azul, Buenos Aires, Argentina. Actualmente viviendo en Tandil, Buenos Aires.
        </p>
        <p className="text-sm text-slate-500">
          Tengo 28 años, nacido en Argentina. Desde chico me gustó hacer deporte, tanto que he practicado tenis, padel, futbol, basquet, hockey, natación, entre otros.
        </p>
        <p className="text-sm text-slate-500">
          Siempre me gustó ver competiciones de triatlón y deseaba algun día poder participar de uno.
          Desde afuera se veía cosa seria, compleja, mucha dedicación, mucho equipamiento, horas de entrenamientoy y físicamente imposible.
        </p>
        <Image src={img4} alt="image22" height={300} className='block m-auto'></Image>
        <p className="text-sm text-slate-500">
          En 2018, comencé a entrenar running con un grupo de entrenamiento en Tandil. De a poco, me incorporé a las salidas en bicicleta, tanto que a los meses terminé corriendo un duatlón olímpico en mountain bike en Rauch.
          Desde esa competencia, todo cambió. Fue un antes y un después. Sabía que era por ahí. Retomé clases de natación, intensifiqué los entrenamientos de running, ciclismo y gimnasio para poder hacer mi primer triatlón short en la temporada de verano 2018/2019.
        </p>
        <p className="text-sm text-slate-500">
          Luego de participar en varios triatlones distancia sprint o short, participé en duatlones dentro de la zona de la provincia de Buenos Aires.
        </p>
        <p className="text-sm text-slate-500">
          En el medio del 2019, me propuse correr mi primer maratón. No me gusta quedarme en la zona de confort, siempre intento desafiar los límites de mi cuerpo, ver hasta que soy capaz.
          Por lo que comencé a entrenar para la maratón de Mar del Plata. En diciembre de ese año, la corrí, llegué, la disfruté y estaba muy contento de haber poder logrado semejante experiencia.
          El resultado era lo de menos, algo que veía muy lejano incluso de locos, se había hecho realidad.
        </p>
        <Image src={img3} alt="image32" height={300} className='block m-auto'></Image>
        <p>
          Con el paso del tiempo, seguí intensificando entrenamientos, subiendo niveles en running, ciclismo y natación, lo que me permitió participar en triatlones de distancia olímpica, algunos medios maratones y carreras de running de calle.
        </p>
        <p>
          Corría el año 2021, donde probé el triatlón de larga distancia. En Octubre, participé de la maratón de Buenos Aires. Ya con la experiencia previa, fuí a mejorar mi tiempo lo cual logré y sirvió para seguir motivandome.
          Meses después, tocaba el half en Mar del Plata. Día duro, viento, mar picado pero no hacia frío. Una parte de running que se sufrió mucho pero al final, hubo recompensa y los resultados empezaban a llegar.
          Luego de esa carrera, supe que me gustaba más competir y entrenar para larga distancia que para distancia sprint.
        </p>
        <Image src={run1} alt="image2" height={300} className='block m-auto'></Image>
      </div>
    </>

  )
}
