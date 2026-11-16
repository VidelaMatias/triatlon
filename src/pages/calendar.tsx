import { format } from "@formkit/tempo";
import RunIcon from "@/components/runIcon";
import MountainIcon from "@/components/mountainIcon";

type EventIconType = "run" | "trail";

type Event = {
    title: string;
    start: string;
    iconType: EventIconType;
};

const EventIcon = ({ type }: { type: EventIconType }) => {
    if (type === "trail")
        return (
            <>
                <RunIcon />
                <MountainIcon />
            </>
        );
    return <RunIcon />;
};

const MONTH_ABBR = [
    "Ene",
    "Feb",
    "Mar",
    "Abr",
    "May",
    "Jun",
    "Jul",
    "Ago",
    "Sep",
    "Oct",
    "Nov",
    "Dic",
];

const events: Event[] = [
    { title: "55K UTMB, Bariloche", start: "2026-11-20", iconType: "trail" },
    {
        title: "RUN VAC, Altas Cumbres Cordoba",
        start: "2027-03-27",
        iconType: "trail",
    },

    { title: "Nacional KV, Merlo", start: "2027-06-04", iconType: "trail" },
    {
        title: "37K SHORT / Nacional, Merlo",
        start: "2027-06-05",
        iconType: "trail",
    },
    {
        title: "RUN VAC, Altas Cumbres Cordoba",
        start: "2027-03-27",
        iconType: "trail",
    },
    {
        title: "Ironman San Juan",
        start: "2027-10-30",
        iconType: "run",
    },
    {
        title: "k42 Villa la Angostura",
        start: "2027-11-06",
        iconType: "trail",
    },
];

export default function Calendar() {
    return (
        <div className='p-5 lg:p-20'>
            <h1 className='text-3xl lg:text-5xl mb-2 text-center lg:text-start'>
                Próximas carreras
            </h1>
            <p className='text-gray-400 text-center lg:text-start mb-8 text-sm'>
                Temporada 2026
            </p>

            <ul className='flex flex-col gap-3 max-w-2xl'>
                {events.map(({ title, start, iconType }, index) => {
                    const [, month, day] = start.split("-").map(Number);
                    return (
                        <li
                            key={index}
                            className='flex items-center gap-4 rounded-xl border border-gray-700 p-4 hover:border-gray-500 transition-colors'>
                            <div className='flex flex-col items-center justify-center bg-bgYellow text-black rounded-lg px-3 py-2 min-w-[3.5rem] text-center flex-shrink-0'>
                                <span className='text-[11px] font-black uppercase leading-none'>
                                    {MONTH_ABBR[month - 1]}
                                </span>
                                <span className='text-2xl font-black leading-tight tabular-nums'>
                                    {day}
                                </span>
                            </div>
                            <div className='flex-1 min-w-0'>
                                <p className='font-semibold leading-snug'>
                                    {title}
                                </p>
                                {/* Explicit locale: the default "device" locale renders English on the server */}
                                <p className='text-sm text-gray-400 mt-0.5'>
                                    {format(start, "long", "es")}
                                </p>
                            </div>
                            <div className='flex gap-1 flex-shrink-0 opacity-70'>
                                <EventIcon type={iconType} />
                            </div>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}
