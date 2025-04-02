import Image from "next/image";
import RaceResults from "@/components/Results/RaceResults";

const images = [
  { src: require("@/images/foto3.jpg"), alt: "Imagen 1" },
  { src: require("@/images/foto16.jpg"), alt: "Imagen 2" },
  { src: require("@/images/foto19.jpg"), alt: "Imagen 3" },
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
