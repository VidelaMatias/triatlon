import Image from "next/image";
import RaceResults from "@/components/Results/RaceResults";
import foto3 from "@/images/foto3.jpg";
import foto16 from "@/images/foto16.jpg";
import foto19 from "@/images/foto19.jpg";

const images = [
  { src: foto3, alt: "Imagen 1" },
  { src: foto16, alt: "Imagen 2" },
  { src: foto19, alt: "Imagen 3" },
];

export default function Results() {
  return (
    <div>
      <RaceResults />
      <div className="flex flex-col lg:flex-row items-center gap-5 justify-around">
        {images.map(({ src, alt }, index) => (
          <Image key={index} src={src} alt={alt} width={300} height={200} />
        ))}
      </div>
    </div>
  );
}
