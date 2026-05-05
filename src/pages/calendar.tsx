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
    { title: "KV Merlo, San Luis", start: "2026-06-05", icon: <><RunIcon /> <MountainIcon /></> },
    { title: "21k KSeries Tandil", start: "2026-06-14", icon: <><RunIcon /><MountainIcon /> </> },
    { title: "La Rustica, Olavarria", start: "2026-07-19", icon: <><RunIcon /><MountainIcon /> </> },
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
