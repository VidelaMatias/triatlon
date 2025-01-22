import { format } from "@formkit/tempo";
import RunIcon from "@/components/runIcon";
import BikeIcon from "@/components/bikeIcon";
import SwimIcon from "@/components/swimIcon";
import MountainIcon from "@/components/mountainIcon";
export default function Calendario() {

  const events: any = [
    { title: 'Run Altas Cumbres 42k, Cordoba, Arg.', start: '2025-02-22', icon: <><RunIcon /><MountainIcon /></> },
    { title: 'Ironman 70.3. Punta del Este, Uruguay.', start: '2025-03-09', icon: <><SwimIcon /><BikeIcon /><RunIcon /></> },
    { title: 'Irving Marathon, Dallas, USA.', start: '2025-03-30', icon: <RunIcon /> },
    { title: 'Traileros Trail. Tandil, Arg.', start: '2025-04-13', icon: <><RunIcon /><MountainIcon /></> },
    { title: 'Champa Ultra Trail 42k, Cordoba, Arg.', start: '2025-05-06', icon: <><RunIcon /><MountainIcon /></> },
    { title: 'Ultra trail Turmalina 66k. Cordoba.', start: '2025-06-07', icon: <><RunIcon /><MountainIcon /></> },
    { title: 'New Balance 30k. Buenos Aires, Arg.', start: '2025-07-07', icon: <RunIcon /> },
    { title: 'Maraton Buenos Aires, Arg.', start: '2025-09-22', icon: <RunIcon /> },
    { title: 'Heroes Raid Tandil. Tandil, Arg.', start: '2025-10-20', icon: <><RunIcon /><MountainIcon /></> },
    { title: 'Maraton Nueva York, USA', start: '2025-11-04', icon: <RunIcon /> },
  ];

  return (
    <div className="p-5 lg:p-20">
      <h1 className="text-3xl lg:text-5xl mb-4 text-center lg:text-start">Próximas carreras</h1>
      <div>
        <ul>
          {
            events.map((item: any, index: number) => {
              return (
                <li key={index} className="my-2 flex gap-2">{item.title} {item.icon} - <span className="text-textHover">{format(item.start, 'long')}</span></li>
              )
            })
          }
        </ul>
      </div>
    </div>
  )
}
