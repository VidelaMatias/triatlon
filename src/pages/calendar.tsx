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
    { title: "Heroes - Tandil", start: "2025-10-05", icon: <><RunIcon /><MountainIcon /></> },
    { title: "42k Kseries - Villa La Angostura", start: "2025-11-08", icon: <><RunIcon /><MountainIcon /></> },
    { title: "Tandilia - Tandil", start: "2025-11-15", icon: <><RunIcon /><MountainIcon /></> },

    { title: "La Etapa 33k - Villa La Angostura", start: "2025-11-30", icon: <><RunIcon /><MountainIcon /></> },
    { title: "Ironman 70.3 Pucon, Chile", start: "2026-01-11", icon: <><SwimIcon /><RunIcon /><BikeIcon /> </> },
    { title: "Everesting Challenge - Merlo San Luis", start: "2026-01-24", icon: <><RunIcon /><MountainIcon /> </> },
    { title: "Run VAC Altas cumbres, Cordoba", start: "2026-03-28", icon: <><RunIcon /><BikeIcon /> </> },
    { title: "Boston Marathon, Boston, USA", start: "2026-04-22", icon: <><RunIcon /><BikeIcon /> </> },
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
