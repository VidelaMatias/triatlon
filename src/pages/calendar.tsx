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

export default function Calendar() {
  const events: Event[] = [
    { title: "La Rustica,Sierras Bayas, Arg", start: "2025-07-27", icon: <><RunIcon /><MountainIcon /></> },
    { title: "Tandil Ultra Trail. Tandil, Arg", start: "2025-08-17", icon: <><RunIcon /><MountainIcon /></> },
    { title: "21k Santiago de Chile, Chile.", start: "2025-08-31", icon: <RunIcon /> },
      { title: "Maratón Buenos Aires, Arg", start: "2025-09-21", icon: <RunIcon /> },
    { title: "Heroes Raid Tandil. Tandil, Arg.", start: "2025-10-20", icon: <><RunIcon /><MountainIcon /></> },
    { title: "La Etapa 33k - Villa La Angostura", start: "2025-11-30", icon: <><RunIcon /><MountainIcon /></>  },
    { title: "Ironman 70.3 Pucon, Chile", start: "2026-01-11", icon: <><SwimIcon/><RunIcon /><BikeIcon /> </> },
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
