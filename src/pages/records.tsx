type Record = {
    place: string;
    time: string;
    year: number;
    elevation?: string; // Propiedad opcional
};

type RecordCategory = {
    title: string;
    data: Record[];
};

const recordsData: RecordCategory[] = [
    {
        title: "Ironman",
        data: [{ place: "Emilia Romagna, Italia", time: "9:08:13", year: 2023 }]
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
            { place: "Mar del Plat, Argentina", time: "4:40:03", year: 2021 }
        ]
    },
    {
        title: "50k Trail Running",
        data: [{ place: "Epic Patagonia. Villa la Angostura.", time: "6:16:16", elevation: "2800m", year: 2024 }]
    },
    {
        title: "45k Trail Running",
        data: [{ place: "Tandil, Arg.", time: "3:48:16", elevation: "1500m", year: 2024 },
        { place: "Tandil, Arg.", time: "3:52:00", elevation: "1500m", year: 2025 }
        ]
    },
    {
        title: "Maratón",
        data: [
            { place: "Boston, USA", time: "2:36:59", year: 2026 },
            { place: "Irving, Texas, USA", time: "2:36:00", year: 2025 },
            { place: "Chicago, USA", time: "2:41:20", year: 2024 },
            { place: "Lima, Peru", time: "2:41:38", year: 2024 },
            { place: "Paris, Francia", time: "2:47:53", year: 2023 },
            { place: "Rosario, Arg.", time: "2:51:16", year: 2022 },
            { place: "Buenos Aires, Arg.", time: "3:02:53", year: 2021 },
            { place: "Mar del Plata, Arg.", time: "3:44:59", year: 2019 }
        ]
    },
    {
        title: "30k running",
        data: [{ place: "Buenos Aires, Arg.", time: "1:50:16", year: 2023 }]
    },
    {
        title: "Medio Maratón",
        data: [
            { place: "Santiago de Chile, Chile.", time: "1:13:15 (+140dn)", year: 2025 },
            { place: "Azul, Arg.", time: "1:14:50 (+200dn)", year: 2024 },
            { place: "Tandil, Arg.", time: "1:14:20", year: 2023 },
            { place: "Buenos Aires, Arg.", time: "1:16:25", year: 2022 }
        ]
    }
];

export default function Records() {
    return (
        <div className="p-5 lg:p-20">
            <h1 className="text-3xl lg:text-5xl mb-4 text-center lg:text-start">Mejores tiempos</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-5">
                {recordsData.map(({ title, data }) => (
                    <div key={title}>
                        <h2 className="text-2xl text-textHover m-4">{title}</h2>
                        <table className="table-auto border-collapse border w-full">
                            <thead>
                                <tr className="bg-slate-400">
                                    <th className="p-2 text-left">Lugar</th>
                                    <th className="p-2 text-left">Tiempo</th>
                                    {data.some(d => d.elevation) && <th className="p-2 text-left">Desnivel</th>}
                                    <th className="p-2 text-left">Año</th>
                                </tr>
                            </thead>
                            <tbody>
                                {data.map(({ place, time, elevation, year }) => (
                                    <tr key={`${place}-${year}`} className="border-t">
                                        <td className="p-2">{place}</td>
                                        <td className="p-2">{time}</td>
                                        {elevation && <td className="p-2">{elevation}</td>}
                                        <td className="p-2">{year}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ))}
            </div>
        </div>
    );
}
