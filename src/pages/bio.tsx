import Link from 'next/link'
import { Suspense } from 'react'
import dynamic from 'next/dynamic'

const BiographyComponent = dynamic(() => import('../components/Biography/biography'), {
  suspense: true,
});

const Biography = () => {
  return (
    <Suspense fallback={<div>Cargando...</div>}>
      <BiographyComponent />
      
      <div className='text-center mb-5'>
        <p className="text-base m-4">¡Podés encontrar todos mis resultados aquí!</p>
        <Link href="/results" aria-label="results" className='buttonPrimary w-fit'>Ir a Resultados</Link>
      </div>
    </Suspense>
  )
}
export default Biography;
