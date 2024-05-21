import Image from "next/image";
import Link from "next/link";
import { FC } from "react";

interface Props {
    title: string,
    description: string,
    image: any,
    btnLabel: string,
    btnLink: string
}

const Card: FC<Props> = ({ title, description, image, btnLabel, btnLink }) => {

    return (
        <div className="p-2 max-h-[43rem] flex flex-col items-center justify-around rounded-md border-2 shadow-sm max-w-[450px]">
            <h1 className="text-2xl mb-2">{title}</h1>
            <Image width={350} className="h-[460px]" height={290} src={image} alt={title} priority={false} />
            <p className="text-md my-2 text-center text-gray-500">{description}</p>
            <button name={btnLabel} type="button" className='layout-background rounded-lg p-3 text-white hover:opacity-70'>
                <Link href={btnLink} aria-label={btnLabel}>{btnLabel}</Link>
            </button>
        </div>
    )
}
export default Card;