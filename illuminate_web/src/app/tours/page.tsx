"use client";

import { Interact, DropdownPreset } from "@marthvon/gibbing-headless-ui/presets.client";
import Dropdown from "@marthvon/gibbing-headless-ui/dropdown";
import DualSlider from "@marthvon/gibbing-headless-ui/dual_slider";
import Slider from "@marthvon/gibbing-headless-ui/slider";
import Textbox from "@marthvon/gibbing-headless-ui/textbox.a";
import Digitbox from "@marthvon/gibbing-headless-ui/digitbox";
import Toggle from "@marthvon/gibbing-headless-ui/toggle";

export default function ToursPage() {
  return (<div className='w-96 p-5 h-full bg-white'>
    <DualSlider max={5} step={1} labelPos="i" />
    <Slider max={5} labelPos="i" />
    <Dropdown
      preset={DropdownPreset.BOTTOM}
      interact={Interact.CLICK} clickOut={true}
      menu={[<span>asdfasdfas</span>,<span>asdf</span>,<span>asdf</span>]}
    >Title</Dropdown><br/><br/><br/>
    <Digitbox digits={5} />
    <Toggle />
    <Textbox label="asdff" />
  </div>);
}