import ImageCarousel from '@marthvon/gibbing-headless-ui/image_carousel';
import Image from 'next/image';

export default function Home() {
  return ( <div className="flex box flex-col h-full w-full gap-16 font-effra-bold">
    <ImageCarousel timeout={5} images={[
      {
        id: 0,
        src:'/demo/kermit-1.jpg',
        width: 295,
        height: 171,
        alt: 'kermit'
      },
      {
        id: 1,
        src:'/demo/kermit-2.jpg',
        width: 198,
        height: 254,
        alt: 'kermit'
      },
      {
        id: 2,
        src:'/demo/kermit-3.jpg',
        width: 241,
        height: 209,
        alt: 'kermit'
      },
      {
        id: 3,
        src:'/demo/kermit-4.jpg',
        width: 208,
        height: 143,
        alt: 'kermit'
      }
    ].map(({id,src,width,height,alt}) => [String(id), <Image src={src} alt={alt} width={width} height={height} 
      className="object-contain m-auto w-full h-auto bg-center bg-no-repeat"></Image>]
    )} cursor_color="text-curtin-gold" className="w-full h-full"
      indicators={{indicated_color: "bg-curtin-gold", dormant_color: "bg-text-yellow"}} />
  </div>);
}
