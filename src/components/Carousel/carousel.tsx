import { Divz } from "divz";
import style from './carousel.module.scss'

import img1 from '@/images/foto20.jpg'
import img2 from '@/images/foto8.jpg'
import img3 from '@/images/foto7.jpg'
import img4 from '@/images/foto12.jpg'
import img5 from '@/images/portada.jpg'
import Image from "next/image";
import { useId } from "react";
const Carousel = () => {
    
    const images = [
        { src: img1, alt: "img1", id:useId() }, { src: img2, alt: "img2", id:useId()  }, { src: img3, alt: "img3" , id:useId() }, { src: img4, alt: "img4", id:useId()  }, { src: img5, alt: "img5", id:useId()  }
    ]
    return (
        <Divz className={style.divz}>
            {
                images && images.map((img: any) => (
                    <Image key={img.id} src={img.src} alt={img.alt} priority={false} className='block m-auto'></Image>
                ))
            }

        </Divz>
    )
}
export default Carousel;