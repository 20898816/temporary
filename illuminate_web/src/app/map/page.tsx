"use client";

import CardA from "@marthvon/gibbing-headless-ui/card.a";
import Card from "@marthvon/gibbing-headless-ui/card.b";
import GridView from "@marthvon/gibbing-headless-ui/grid_view";
import Image from "next/image";
import Panel from "@marthvon/gibbing-headless-ui/panel";
import { CardPreset, PanelPreset } from "@marthvon/gibbing-headless-ui/presets.client";
import dynamic from "next/dynamic";

const MazeMap = dynamic(() => import("@/components/mazemap"), { ssr: false });

export default function NavigatePage() {
  return (<Panel ratio={[0,'<=',0,'<=',0.25,'<','x','<',0.62,'<=',1,'<=',1]} preset={PanelPreset.LEFT} className="w-full h-full" modalClass="bg-white h-full z-10" 
    modal={<GridView className={('l'=='l'&&"left-scrollbar") as string} innerClass="p-5"  childrens={{
          3: (<CardA image={
            <Image src={'/demo/kermit-4.jpg'} width={208} height={143} alt={'kermit'} className="w-full" />
          }><div className="w-full h-full bg-slate-500">
            test
          </div></CardA>),
          13: (<Card preset={CardPreset.TO_TOP} image={
            <Image src={'/demo/kermit-4.jpg'} width={208} height={143} alt={'kermit'} className="w-full" />
          } from_color="from-black"><div className="flex flex-col justify-end h-full text-white p-2">
            mental health  
          </div></Card>),
          0: (<Card preset={CardPreset.TO_TOP} image={
            <Image src={'/demo/kermit-1.jpg'} width={295} height={171} alt={'kermit'} className="w-full" />
          } from_color="from-black"><div className="flex flex-col justify-end h-full text-white p-2">
            mental health  
          </div></Card>),
          1: (<Card preset={CardPreset.TO_TOP} image={
            <Image src={'/demo/kermit-2.jpg'} width={198} height={254} alt={'kermit'} className="w-full" />
          } from_color="from-black"><div className="flex flex-col justify-end h-full text-white p-2">
            mental health  
          </div></Card>),
          2: (<Card preset={CardPreset.TO_TOP} image={
            <Image src={'/demo/kermit-3.jpg'} width={241} height={209} alt={'kermit'} className="w-full" />
          } from_color="from-black"><div className="flex flex-col justify-end h-full text-white p-2">
            mental health  
          </div></Card>),
          4: (<Card preset={CardPreset.TO_TOP} image={
            <Image src={'/demo/kermit-5.jpg'} width={274} height={184} alt={'kermit'} className="w-full" />
          } from_color="from-black"><div className="flex flex-col justify-end h-full text-white p-2">
            mental health  
          </div></Card>),
          5: (<Card preset={CardPreset.TO_TOP} image={
            <Image src={'/demo/kermit-6.jpg'} width={214} height={235} alt={'kermit'} className="w-full" />
          } from_color="from-black"><div className="flex flex-col justify-end h-full text-white p-2">
            mental health  
          </div></Card>),
          6: (<Card preset={CardPreset.TO_TOP} image={
            <Image src={'/demo/kermit-7.jpg'} width={290} height={174} alt={'kermit'} className="w-full" />
          } from_color="from-black"><div className="flex flex-col justify-end h-full text-white p-2">
            mental health  
          </div></Card>),
          7: (<Card preset={CardPreset.TO_TOP} image={
            <Image src={'/demo/kermit-8.jpg'} width={247} height={204} alt={'kermit'} className="w-full" />
          } from_color="from-black"><div className="flex flex-col justify-end h-full text-white p-2">
            mental health  
          </div></Card>),
        }}></GridView>
    }>
      <MazeMap campuses={296} center={{ lng: 115.895, lat: -32.006 }} />
  </Panel>);
}