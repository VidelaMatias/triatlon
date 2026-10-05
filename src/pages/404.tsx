import Link from "next/link";

export default function Error () {
    return (
        <div className='flex flex-col items-center justify-center text-center gap-4 px-5 py-24'>
            <p className='text-6xl font-black text-bgYellow'>404</p>
            <h1 className='text-2xl font-semibold'>Página no encontrada</h1>
            <Link href='/' className='buttonPrimary'>Volver al inicio</Link>
        </div>
    )
}
