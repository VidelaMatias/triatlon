import Image from 'next/image'
import img1 from '@/images/foto1.jpg'
import img2 from '@/images/foto10.jpeg'
import img3 from '@/images/foto12.jpg'
import img4 from '@/images/foto23.jpg'
import Link from 'next/link'

const BiographyComponent = () => {
  return (
      <div className="p-5 lg:p-20 biography">
        <h1 className="text-3xl lg:text-5xl mb-4 text-center lg:text-start">Biografía</h1>
        <p>
          Soy de Azul, Buenos Aires, Argentina. Actualmente viviendo en Tandil, Buenos Aires.
        </p>
        <p>
          Tengo 30 años. Desde chico me gustó hacer deporte como hobby. He practicado tenis, padel, futbol, basquet, hockey, running, natación, entre otros.
        </p>
        <Image src={img1} alt="image22" height={300} priority={false} className='block m-auto my-4'></Image>
        <p>
          En 2018, comencé a entrenar running con un grupo de entrenamiento `&quot;`Estás para más`&quot;` en Tandil. De a poco, me incorporé a las salidas en bicicleta, tanto que a los meses terminé corriendo un duatlón olímpico en mountain bike en Rauch.
          Desde esa competencia, todo cambió. Fue un antes y un después. Sabía que ese era el camino que quería para los próximos años. Retomé clases de natación, intensifiqué los entrenamientos de running, ciclismo y gimnasio para poder hacer mi primer triatlón short en la temporada de verano 2018/2019.
        </p>
        <p>
          Luego de participar en varios triatlones distancia sprint o short, participé en duatlones dentro de la zona de la provincia de Buenos Aires y otras carreras de running.
        </p>
        <p>
          En el medio del 2019, me propuse correr mi primer maratón. No me gusta quedarme en la zona de confort, siempre intento desafiar los límites de mi cuerpo, ver hasta que soy capaz.
          En diciembre del 2019, completé mi primer maratón en Mar del Plata.
        </p>
        <Image src={img3} alt="image32" height={300} priority={false} className='block m-auto'></Image>
        <p>
          Con el paso del tiempo, seguí intensificando entrenamientos, mejorando cada disciplina lo que me permitió participar en triatlones de distancia olímpica y algunos 21k de calle.
        </p>
        <p>
          En el 2021, probé el triatlón de larga distancia. En Octubre, participé en el Maratón de Buenos Aires. Ya con la experiencia previa, fuí a mejorar mi tiempo lo cual logré y sirvió para seguir motivandome.
          Meses después, participé en el half en Mar del Plata.
        </p>
        <Image src={img2} alt="image2" height={300} priority={false} className='block m-auto'></Image>
        <p>
          He participado en el Half Ironman de Cozumel, Mexico y en Half Ironman en Pucon, Chile. Además, he corrido siete maratones. Buenos Aires, Rosario, Mar del plata, Paris, Lima, Chicago y Texas.
          Actualmente me enfoco en mejorar cada disciplina, especializandome en carreras de larga distancia como Half Ironman y Maratón, proponiendome nuevos desafios.
        </p>
        <p>
          En Enero de 2023 logré la clasificación al mundial de Half Ironman en Pucón, Chile; lo que me permitió competir en Lahti, Finlandia con los mejores triatletas del mundo.
        </p>
        <p>
          Mi más reciente logro y más importante a nivel deportivo fue participar en un full Ironman en Italia, Emilia Romagna donde logré 9hs 8 minutos.
        </p>
        <p>
          Actuamente incursionando en el mundo del trail running en carreras de corta y larga distancia.
        </p>
        <Image src={img4} alt="image224" height={300} priority={false} className='block m-auto'></Image>
      </div>
  )
}
export default BiographyComponent;
