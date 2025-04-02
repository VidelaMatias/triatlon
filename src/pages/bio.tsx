import Link from "next/link";
import dynamic from "next/dynamic";

const BiographyComponent = dynamic(
  () => import("../components/Biography/biography"),
  { ssr: false }
);

const Biography = () => (
  <div>
    <BiographyComponent />
    
    <div className="text-center mb-5">
      <p className="text-base m-4">
        ¡Podés encontrar todos mis resultados aquí!
      </p>
      <Link href="/results" aria-label="results" className="buttonPrimary w-fit">
        Ir a Resultados
      </Link>
    </div>
  </div>
);

export default Biography;
