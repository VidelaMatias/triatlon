import Image from "next/image";
import img1 from "@/images/foto1.jpg";
import img2 from "@/images/foto10.jpeg";
import img3 from "@/images/foto12.jpg";
import img4 from "@/images/foto23.jpg";

const highlights = [
    { label: "Ironman", value: "Emilia Romagna 9:08" },
    { label: "Maratón", value: "Boston 2:36" },
    { label: "Half Ironman", value: "7 finishes" },
    { label: "Trail", value: "50k · 45k" },
];

const BiographyComponent = () => {
    return (
        <div className='p-5 lg:p-20 max-w-5xl mx-auto biography leading-relaxed [&>p]:mb-4'>
            <h1 className='text-3xl lg:text-5xl mb-2 text-center lg:text-start'>
                Biografía
            </h1>
            <p className='text-gray-400 text-center lg:text-start mb-8 text-sm uppercase tracking-widest'>
                Azul · Buenos Aires · Argentina
            </p>

            {/* Highlights strip */}
            <div className='grid grid-cols-2 lg:grid-cols-4 gap-3 mb-10'>
                {highlights.map(({ label, value }) => (
                    <div
                        key={label}
                        className='rounded-lg border border-gray-700 px-4 py-3'>
                        <p className='text-xs text-bgYellow uppercase tracking-wider font-bold mb-1'>
                            {label}
                        </p>
                        <p className='font-semibold text-sm'>{value}</p>
                    </div>
                ))}
            </div>

            <p>
                Soy de Azul, Buenos Aires, Argentina y vivo en Tandil hace 13
                años.
            </p>
            <p>
                Tengo 32 años. Desde chico me gustó hacer deporte como hobby. He
                practicado tenis, padel, futbol, basquet, hockey, running,
                natación, entre otros.
            </p>
            <Image
                src={img1}
                alt='Inicio en el running'
                height={300}
                priority={false}
                className='block m-auto my-6 rounded-lg'
            />
            <p>
                En 2018, comencé a entrenar running con un grupo de
                entrenamiento &ldquo;Estás para más&rdquo; en Tandil. De a poco,
                me incorporé a las salidas en bicicleta, tanto que a los meses
                terminé corriendo un duatlón olímpico en mountain bike en Rauch.
                Desde esa competencia, todo cambió. Fue un antes y un después.
                Sabía que ese era el camino que quería para los próximos años.
                Retomé clases de natación, intensifiqué los entrenamientos de
                running, ciclismo y gimnasio para poder hacer mi primer triatlón
                short en la temporada de verano 2018/2019.
            </p>
            <p>
                Luego de participar en varios triatlones distancia sprint o
                short, participé en duatlones dentro de la zona de la provincia
                de Buenos Aires y otras carreras de running.
            </p>
            <p>
                En el medio del 2019, me propuse correr mi primer maratón. No me
                gusta quedarme en la zona de confort, siempre intento desafiar
                los límites de mi cuerpo, ver hasta que soy capaz. En diciembre
                del 2019, completé mi primer maratón en Mar del Plata.
            </p>
            <Image
                src={img3}
                alt='Primera maratón Mar del Plata'
                height={300}
                priority={false}
                className='block m-auto my-6 rounded-lg'
            />
            <p>
                Con el paso del tiempo, seguí intensificando entrenamientos,
                mejorando cada disciplina lo que me permitió participar en
                triatlones de distancia olímpica y algunos 21k de calle.
            </p>
            <p>
                En el 2021, probé el triatlón de larga distancia. En Octubre,
                participé en el Maratón de Buenos Aires. Ya con la experiencia
                previa, fuí a mejorar mi tiempo lo cual logré y sirvió para
                seguir motivandome. Meses después, participé en el half en Mar
                del Plata.
            </p>
            <Image
                src={img2}
                alt='Half Ironman Mar del Plata'
                height={300}
                priority={false}
                className='block m-auto my-6 rounded-lg'
            />
            <p>
                He participado en el Half Ironman de Cozumel, Mexico y en Half
                Ironman en Pucon, Chile. Además, he corrido nueve maratones.
                Buenos Aires, Rosario, Mar del plata, Paris, Lima, Chicago,
                Boston y Texas. Actualmente me enfoco en mejorar cada
                disciplina, especializandome en carreras de larga distancia como
                Half Ironman y Maratón, proponiendome nuevos desafios.
            </p>
            <p>
                En Enero de 2023 logré la clasificación al mundial de Half
                Ironman en Pucón, Chile; lo que me permitió competir en Lahti,
                Finlandia con los mejores triatletas del mundo.
            </p>

            {/* Achievement highlight */}
            <div className='my-8 border-l-4 border-bgYellow pl-6 py-2'>
                <p className='text-xl font-bold text-bgYellow'>9hs 8 minutos</p>
                <p className='text-gray-300 mt-1'>
                    Full Ironman — Emilia Romagna, Italia. El logro deportivo
                    más importante de mi carrera.
                </p>
            </div>

            <p>
                Actuamente incursionando en el mundo del trail running en
                carreras de corta y larga distancia.
            </p>
            <Image
                src={img4}
                alt='Trail running en Tandil'
                height={300}
                priority={false}
                className='block m-auto my-6 rounded-lg'
            />
        </div>
    );
};
export default BiographyComponent;
