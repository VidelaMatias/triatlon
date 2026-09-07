import logo from "@/images/index_bg.jpg";
import img20 from "@/images/20K.jpg";
import img50 from "@/images/50K.avif";
import Image from "next/image";

const UTMB_NAVY = "#0A1449";
const UTMB_CYAN = "#29C5F6";

const categories = [
    {
        distance: "20K",
        score: "740",
        label: "Short Trail",
        badgeBg: "#FFED00",
        badgeText: UTMB_NAVY,
        cardBg: "#FFFDEB",
        cardBorder: "#FFED00",
        logo: img20,
    },
    {
        distance: "50K",
        score: "693",
        label: "Ultra Trail",
        badgeBg: "#FE5000",
        badgeText: "#FFFFFF",
        cardBg: "#FFF3EC",
        cardBorder: "#FE5000",
        logo: img50,
    },
];

function UtmbMark({ color, className }: { color: string; className?: string }) {
    return (
        <svg
            viewBox='0 0 100 80'
            role='img'
            aria-label='UTMB'
            className={className}
            fill={color}>
            <path d='M0 80 26 0l24 42L74 0l26 80H74L61.5 41 50 61 38.5 41 26 80z' />
        </svg>
    );
}

export default function UtmbIndex() {
    return (
        <section
            id='utmb-section'
            className='w-full px-5 py-14 lg:py-20'
            style={{ backgroundColor: UTMB_NAVY }}>
            <div className='max-w-6xl mx-auto flex flex-col gap-8'>
                {/* Tag */}
                <div className='flex flex-wrap items-baseline justify-between gap-3'>
                    <div
                        className='inline-block px-5 py-2 pr-10 [clip-path:polygon(0_0,100%_0,88%_100%,0_100%)]'
                        style={{ backgroundColor: UTMB_CYAN }}>
                        <h2
                            className='text-xl lg:text-2xl uppercase tracking-wide'
                            style={{ color: UTMB_NAVY }}>
                            MI <span className='font-black'>UTMB INDEX</span>
                        </h2>
                    </div>
                    <p className='text-sm text-white/50'>
                        Ranking mundial{" "}
                        <span className='font-bold text-white/80 tabular-nums'>
                            7.493
                        </span>{" "}
                        / 1.603.701 · Top 1%
                    </p>
                </div>

                {/* Cards */}
                <div className='grid grid-cols-1 lg:grid-cols-2 gap-5'>
                    {/* Índice general */}
                    <div className='relative overflow-hidden rounded-2xl border border-white/15 py-10 px-6 flex flex-col items-center justify-center'>
                        <div className='absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(41,197,246,0.35),transparent_70%)]' />
                        <div className='relative z-10 flex flex-col items-center gap-3'>
                            <div className='flex items-stretch text-sm font-black uppercase'>
                                <Image
                                    src={logo}
                                    width={100}
                                    height={100}
                                    alt='Index UTMB Logo'
                                />
                            </div>
                            <span
                                className='text-7xl lg:text-8xl font-black text-white leading-none tabular-nums'
                                style={{
                                    textShadow: `0 0 30px ${UTMB_CYAN}80`,
                                }}>
                                737
                            </span>
                            <span className='text-xs uppercase tracking-widest text-white/50'>
                                Índice general
                            </span>
                        </div>
                    </div>

                    {/* Por distancia */}
                    <div className='grid grid-cols-2 gap-5'>
                        {categories.map((c) => (
                            <div
                                key={c.distance}
                                className='rounded-2xl border-2 py-8 px-4 flex flex-col items-center justify-center gap-3'
                                style={{
                                    backgroundColor: c.cardBg,
                                    borderColor: c.cardBorder,
                                }}>
                                <div className='flex items-center gap-1.5'>
                                    <Image
                                        src={c.logo}
                                        width={100}
                                        height={100}
                                        alt={c.distance}
                                    />
                                </div>
                                <span
                                    className='text-5xl lg:text-6xl font-black leading-none tabular-nums'
                                    style={{ color: UTMB_NAVY }}>
                                    {c.score}
                                </span>
                                <span
                                    className='text-xs uppercase tracking-widest font-bold opacity-50'
                                    style={{ color: UTMB_NAVY }}>
                                    {c.label}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
