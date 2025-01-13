import img1 from '@/images/foto3.jpg'
import img2 from '@/images/foto16.jpg'
import img3 from '@/images/foto19.jpg'
import Image from "next/image";
import data from '@/data/results.json';
import RaceResults from '@/components/Results/RaceResults';

export default function Results() {
  return (
    <div >
      <RaceResults data={data} />
      <div className="flex flex-col lg:flex-row items-center gap-5 justify-around">
        <Image src={img1} alt="img1" width={300}></Image>
        <Image src={img2} alt="img2" width={300}></Image>
        <Image src={img3} alt="img3" width={300}></Image>
      </div>
    </div>
  )
}
