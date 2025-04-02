import { format } from "@formkit/tempo";
import RunIcon from "@/components/runIcon";
import BikeIcon from "@/components/bikeIcon";
import SwimIcon from "@/components/swimIcon";
import MountainIcon from "@/components/mountainIcon";

type Event = {
  title: string;
  start: string;
  icon: JSX.Element;
};

export default function Calendario() {
  const events: Event[] = [
    { title: "Traileros Trail. Tandil, Arg.", start: "2025-04-13", icon: <><RunIcon /><MountainIcon /></> },
    { title: "21K Travesia de los Cerros, Villa la Angostura, Arg.", start: "2025-04-19", icon: <><RunIcon /><MountainIcon /></> },
    { title: "Champa Ultra Trail 42k, Cordoba, Arg.", start: "2025-05-04", icon: <><RunIcon /><MountainIcon /></> },
    { title: "Ultra trail Turmalina 66k. Cordoba.", start: "2025-06-07", icon: <><RunIcon /><MountainIcon /></> },
    { title: "Heroes Raid Tandil. Tandil, Arg.", start: "2025-10-20", icon: <><RunIcon /><MountainIcon /></> },
    { title: "Gran Fondo 7 Lagos - Villa La Angostura", start: "2025-11-24", icon: <BikeIcon /> },
    { title: "La Etapa 33k - Villa La Angostura", start: "2025-11-30", icon: <RunIcon /> },
  ];

  return (
    <div className="p-5 lg:p-20">
      <h1 className="text-3xl lg:text-5xl mb-4 text-center lg:text-start">Próximas carreras</h1>
      <ul>
        {events.map(({ title, start, icon }, index) => (
          <li key={index} className="my-2 flex gap-2">
            {title} {icon} - <span className="text-textHover">{format(start, "long")}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
