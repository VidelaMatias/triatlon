import Image from "next/image";
import img1 from "@/images/foto24.jpg";
import img2 from "@/images/trail.jpg";
import img4 from "@/images/maraton1.jpg";
import img5 from "@/images/maraton2.jpg";
import img6 from "@/images/maraton3.jpg";
import img7 from "@/images/img3.jpg";
import Contact from "@/components/Contact/contact";
import Link from "next/link";
import ArrowScrollToTop from "@/components/arrowScrollToTop/arrowScrollToTop";
import { useEffect, useState } from "react";
import AnimatedContainer from "@/components/animatedContainer";
import SwimIcon from "@/components/swimIcon";
import BikeIcon from "@/components/bikeIcon";
import RunIcon from "@/components/runIcon";
import UtmbIndex from "@/components/Utmb/utmbIndex";

const stats = [
    { value: "9:08", label: "Full Ironman" },
    { value: "2:35:34", label: "Maratón Bs As" },
    { value: "2×", label: "World Marathon Major" },
    { value: "7×", label: "Half Ironman 70.3" },
    { value: "9", label: "Maratones" },
];

const disciplines = [
    "Triatleta",
    "Maratón",
    "Trail Running",
    "MTB & Ruta",
    "Natación",
];

export default function Home() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        let ticking = false;
        const handleScroll = () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    setIsVisible(window.scrollY > window.innerHeight / 2);
                    ticking = false;
                });
                ticking = true;
            }
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return (
        <div>
            {/* Hero Section */}
            {/* bg-fixed only on desktop: on phones it sizes the image to the viewport (or is ignored on iOS) */}
            <div className='relative flex items-center justify-center bg-scroll lg:bg-fixed bg-initialParallax bg-cover bg-[position:70%_center] lg:bg-center h-[65svh] min-h-[24rem] max-h-[40rem] lg:h-[40rem] bg-no-repeat'>
                <div className='absolute inset-0 bg-gradient-to-b from-black/70 via-black/35 to-black/80' />

                <div className='relative z-10 text-center px-4 flex flex-col items-center gap-3 lg:gap-4'>
                    <p className='text-bgYellow uppercase tracking-[0.2em] lg:tracking-[0.45em] text-xs lg:text-sm font-bold'>
                        Triatleta · Maratonista · Trail Runner
                    </p>
                    <h1
                        className='text-6xl lg:text-8xl font-black uppercase text-white leading-none'
                        style={{ letterSpacing: "-0.02em" }}>
                        MATIAS
                        <br />
                        VIDELA
                    </h1>
                    <p className='hidden lg:block text-lg text-gray-300 font-light max-w-2xl'>
                        Ironman Emilia Romagna&nbsp;&nbsp;·&nbsp;&nbsp;7× Half
                        Ironman 70.3&nbsp;&nbsp;·&nbsp;&nbsp;Maratón Boston 2:36
                    </p>
                    <Link
                        href='/bio'
                        aria-label='Mi Historia'
                        className='mt-2 inline-flex items-center bg-bgYellow text-black font-bold px-8 py-3 rounded-lg hover:bg-white active:scale-95 transition uppercase tracking-widest text-sm'>
                        Mi Historia
                    </Link>
                </div>
            </div>

            {/* Stats Strip: flex-wrap + grow so an odd last item fills its row instead of leaving an empty cell */}
            <div className='flex flex-wrap bg-bgYellow text-black'>
                {stats.map(({ value, label }) => (
                    <div
                        key={label}
                        className='basis-1/2 md:basis-1/3 lg:basis-1/5 grow flex flex-col items-center justify-center text-center px-2 py-4 lg:py-5 shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.15)]'>
                        <span className='text-3xl lg:text-4xl font-black tracking-tight tabular-nums'>
                            {value}
                        </span>
                        <span className='text-xs uppercase tracking-wider font-bold mt-1 text-black/60'>
                            {label}
                        </span>
                    </div>
                ))}
            </div>

            {/* UTMB Index Section */}
            <AnimatedContainer>
                <UtmbIndex />
            </AnimatedContainer>

            {/* Biography Section */}
            <AnimatedContainer>
                <section
                    id='biography-section'
                    className='w-full flex flex-col lg:flex-row p-5 gap-3 bg-bgprimary lg:h-[530px] h-auto'>
                    <div className='flex flex-col w-full lg:w-1/2 gap-6 p-4 lg:gap-8 lg:p-8'>
                        <h2 className='text-4xl font-semibold text-center text-white'>
                            Biografía
                        </h2>
                        <div className='flex flex-wrap justify-center gap-2'>
                            {disciplines.map((tag) => (
                                <span
                                    key={tag}
                                    className='px-4 py-1.5 border border-bgYellow text-bgYellow rounded-full text-sm font-semibold'>
                                    {tag}
                                </span>
                            ))}
                        </div>
                        <Link
                            href={"/bio"}
                            aria-label={"Leer Biografía"}
                            className='buttonPrimary'>
                            Leer Biografía
                        </Link>
                    </div>
                    {/* Two-column collage on mobile instead of three stacked full-width photos */}
                    <div className='w-full lg:w-1/2 grid grid-cols-2 gap-2 lg:flex lg:flex-row lg:justify-around lg:items-center'>
                        <div className='flex flex-col gap-2 justify-between lg:justify-evenly items-center'>
                            <AnimatedContainer>
                                <Image
                                    src={img7}
                                    width={250}
                                    sizes='(min-width: 1024px) 250px, 50vw'
                                    alt='Ciclismo de ruta'
                                    className='rounded-md w-full lg:w-[250px]'
                                />
                            </AnimatedContainer>
                            <AnimatedContainer>
                                <Image
                                    src={img2}
                                    width={250}
                                    sizes='(min-width: 1024px) 250px, 50vw'
                                    alt='Trail running en Tandil'
                                    className='rounded-md w-full lg:w-[250px]'
                                />
                            </AnimatedContainer>
                        </div>
                        <AnimatedContainer className='h-full lg:h-auto'>
                            <Image
                                src={img1}
                                width={300}
                                sizes='(min-width: 1024px) 300px, 50vw'
                                alt='Llegada Ironman'
                                className='rounded-md w-full h-full object-cover lg:w-[300px] lg:h-auto'
                            />
                        </AnimatedContainer>
                    </div>
                </section>
            </AnimatedContainer>

            {/* Swim Parallax */}
            <section className='relative flex items-center justify-center bg-scroll lg:bg-fixed bg-parallaxSwim bg-cover bg-center h-60 md:h-96'>
                <div className='absolute inset-0 bg-black/45' />
                <div className='relative z-10 flex flex-col items-center gap-3'>
                    <div className='scale-150 opacity-80 mb-1'>
                        <SwimIcon />
                    </div>
                    <h2 className='text-5xl text-bgYellow uppercase font-black tracking-widest'>
                        SWIM
                    </h2>
                </div>
            </section>

            {/* Results & Records Section */}
            <AnimatedContainer>
                <section
                    id='results-section'
                    className='w-full grid grid-cols-1 md:grid-cols-3 gap-4 p-5 bg-bgprimary h-auto items-center'>
                    <div className='flex flex-col w-full gap-4 p-4 lg:gap-6 lg:p-8'>
                        <h2 className='text-4xl font-semibold text-center text-white'>
                            Tiempos
                        </h2>
                        <p className='text-base lg:text-lg px-2 lg:p-4 text-center text-gray-300'>
                            Todos mis mejores tiempos en las distintas
                            distancias.
                        </p>
                        <Link
                            href={"/records"}
                            aria-label={"Ir a Tiempos"}
                            className='buttonPrimary'>
                            Ver Tiempos
                        </Link>
                    </div>
                    <AnimatedContainer>
                        <Image
                            src={img6}
                            width={300}
                            sizes='(min-width: 768px) 300px, 100vw'
                            alt='Llegada maratón'
                            className='rounded-md m-auto w-full aspect-[4/3] object-cover md:w-auto md:aspect-auto'
                        />
                    </AnimatedContainer>
                    <div className='flex flex-col w-full gap-4 p-4 lg:gap-6 lg:p-8'>
                        <h2 className='text-4xl font-semibold text-center text-white'>
                            Resultados
                        </h2>
                        <p className='text-base lg:text-lg px-2 lg:p-4 text-center text-gray-300'>
                            Resultados en triatlón, ciclismo y running a nivel
                            regional e internacional.
                        </p>
                        <Link
                            href={"/results"}
                            aria-label={"Ir a Resultados"}
                            className='buttonPrimary'>
                            Ver Resultados
                        </Link>
                    </div>
                </section>
            </AnimatedContainer>

            {/* Bike Parallax */}
            <section className='relative flex items-center justify-center bg-scroll lg:bg-fixed bg-parallaxBike bg-cover bg-center h-60 md:h-96'>
                <div className='absolute inset-0 bg-black/45' />
                <div className='relative z-10 flex flex-col items-center gap-3'>
                    <div className='scale-150 opacity-80 mb-1'>
                        <BikeIcon />
                    </div>
                    <h2 className='text-5xl text-bgYellow uppercase font-black tracking-widest'>
                        BIKE
                    </h2>
                </div>
            </section>

            {/* Calendar Section */}
            <AnimatedContainer>
                <section
                    id='calendar-section'
                    className='w-full grid grid-cols-2 lg:flex lg:flex-row items-center p-5 gap-3 bg-bgprimary lg:h-[530px] h-auto'>
                    <AnimatedContainer>
                        <Image
                            src={img5}
                            width={300}
                            sizes='(min-width: 1024px) 300px, 50vw'
                            alt='Competencia Ironman'
                            className='rounded-md w-full lg:w-[300px]'
                        />
                    </AnimatedContainer>
                    {/* On mobile: text first, then both photos side by side */}
                    <div className='col-span-2 order-first lg:order-none flex flex-col w-full gap-4 p-4 lg:gap-6 lg:p-8'>
                        <h2 className='text-4xl font-semibold text-center text-white'>
                            Calendario
                        </h2>
                        <p className='text-base lg:text-lg px-2 lg:p-4 text-center text-gray-300'>
                            Próximas competencias de la temporada.
                        </p>
                        <Link
                            href={"/calendar"}
                            aria-label={"Ver Calendario"}
                            className='buttonPrimary'>
                            Ver Calendario
                        </Link>
                    </div>
                    <AnimatedContainer>
                        <Image
                            src={img4}
                            width={300}
                            sizes='(min-width: 1024px) 300px, 50vw'
                            alt='Llegada maratón'
                            className='rounded-md w-full lg:w-[300px]'
                        />
                    </AnimatedContainer>
                </section>
            </AnimatedContainer>

            {/* Run Parallax */}
            <AnimatedContainer>
                <section className='relative flex items-center justify-center bg-scroll lg:bg-fixed bg-parallaxRun bg-cover bg-center h-60 md:h-96'>
                    <div className='absolute inset-0 bg-black/45' />
                    <div className='relative z-10 flex flex-col items-center gap-3'>
                        <div className='scale-150 opacity-80 mb-1'>
                            <RunIcon />
                        </div>
                        <h2 className='text-5xl text-bgYellow uppercase font-black tracking-widest'>
                            RUN
                        </h2>
                    </div>
                </section>
            </AnimatedContainer>

            {/* Contact */}
            <AnimatedContainer>
                <div className='w-full mb-4 flex xl:flex-row flex-col gap-10 items-center xl:items-start justify-around mt-8'>
                    <Contact />
                </div>
            </AnimatedContainer>

            {isVisible && <ArrowScrollToTop />}
        </div>
    );
}
