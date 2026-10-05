type Record = {
    place: string;
    time: string;
    year: number;
    elevation?: string;
};

type RecordCategory = {
    title: string;
    data: Record[];
};

const recordsData: RecordCategory[] = [
    {
        title: "Ironman",
        data: [
            { place: "Emilia Romagna, Italia", time: "9:08:13", year: 2023 },
        ],
    },
    {
        title: "Half Ironman 70.3",
        data: [
            { place: "Pucón, Chile", time: "4:36:37", year: 2026 },
            { place: "Punta del Este, Uruguay", time: "4:27:02", year: 2025 },
            { place: "San Juan, Argentina", time: "4:23:02", year: 2024 },
            { place: "Lahti, Finlandia", time: "4:40:02", year: 2023 },
            { place: "Pucón, Chile", time: "4:37:37", year: 2023 },
            { place: "Cozumel, Mexico", time: "4:34:03", year: 2022 },
            { place: "Mar del Plata, Argentina", time: "4:40:03", year: 2021 },
        ],
    },

    {
        title: "Maratón",
        data: [
            { place: "Buenos Aires, Arg.", time: "2:35:34", year: 2026 },
            { place: "Boston, USA", time: "2:36:59", year: 2026 },
            { place: "Irving, Texas, USA", time: "2:36:00", year: 2025 },
            { place: "Chicago, USA", time: "2:41:20", year: 2024 },
            { place: "Lima, Peru", time: "2:41:38", year: 2024 },
            { place: "Paris, Francia", time: "2:47:53", year: 2023 },
            { place: "Rosario, Arg.", time: "2:51:16", year: 2022 },
            { place: "Buenos Aires, Arg.", time: "3:02:53", year: 2021 },
            { place: "Mar del Plata, Arg.", time: "3:44:59", year: 2019 },
        ],
    },

    {
        title: "Medio Maratón",
        data: [
            {
                place: "Santiago de Chile, Chile.",
                time: "1:13:15 (+140dn)",
                year: 2025,
            },
            { place: "Azul, Arg.", time: "1:14:50 (+200dn)", year: 2024 },
            { place: "Tandil, Arg.", time: "1:14:20", year: 2023 },
            { place: "Buenos Aires, Arg.", time: "1:16:25", year: 2022 },
        ],
    },
];

// "1:13:15 (+140dn)" -> seconds, ignoring any trailing note.
const toSeconds = (time: string) => {
    const [h, m, s] = time.split(" ")[0].split(":").map(Number);
    return h * 3600 + m * 60 + s;
};

export default function Records() {
    return (
        <div className='p-5 lg:p-20'>
            <h1 className='text-3xl lg:text-5xl mb-2 text-center lg:text-start'>
                Mejores tiempos
            </h1>
            <p className='text-gray-400 text-center lg:text-start mb-8 text-sm'>
                Marcas personales por categoría · Mejor tiempo primero
            </p>

            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
                {recordsData.map(({ title, data }) => (
                    <div
                        key={title}
                        className='rounded-xl border border-gray-700 overflow-hidden'>
                        <div className='bg-bgsecondary px-5 py-3 border-b border-gray-700'>
                            <h2 className='text-sm font-bold text-bgYellow uppercase tracking-wider'>
                                {title}
                            </h2>
                        </div>
                        <div className='divide-y divide-gray-800'>
                            {[...data].sort((a, b) => toSeconds(a.time) - toSeconds(b.time)).map(({ place, time, elevation, year }, i) => (
                                <div
                                    key={`${place}-${year}`}
                                    className='flex items-center justify-between px-5 py-4'>
                                    <div className='flex-1 min-w-0 pr-3'>
                                        {i === 0 && (
                                            <span className='text-[10px] font-bold uppercase tracking-wider text-bgYellow bg-[rgb(255_238_4/0.12)] px-2 py-0.5 rounded-full mr-2'>
                                                PR
                                            </span>
                                        )}
                                        <p className='font-medium text-sm leading-snug mt-1'>
                                            {place}
                                        </p>
                                        <p className='text-xs text-gray-400 mt-0.5'>
                                            {year}
                                            {elevation
                                                ? ` · ${elevation} desnivel`
                                                : ""}
                                        </p>
                                    </div>
                                    <p className='text-2xl font-black text-bgYellow tabular-nums whitespace-nowrap'>
                                        {time}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
