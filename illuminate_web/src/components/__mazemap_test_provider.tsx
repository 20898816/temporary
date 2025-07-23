"use client";

import { useEffect } from "react";
import type { ReactNode } from "react";
import { useMapAPI } from "@marthvon/mazehub/mazemap_api";

export default function TestProvider({ children } : { children?: ReactNode }) {
  const { mapRef }= useMapAPI();
  useEffect(() => {
    console.log(mapRef.current?.getMazeMap()); // sometimes undefined
    
    // inactive marker unless, leave floor level, then go back to floor level???
    //mapRef.current?.addMarker(1, { lng: 115.89565, lat: -32.00575 }, { 
    //  color: "MazeBlue", shape: "marker", size: 30,
    //  innerCircle: { color: '#FEFEFE', scale: 0.5 }, // ex. color: '#FEFEFE', scale: 0.5,
    //});

    //marker doesn't appear, leave floor level, then go back to floor level, then it works???
    //const el = Object.assign(document.createElement("div"), {
    //  style: "width: 3rem; height: 3rem; background-color: #000000;"
    //});
    //mapRef.current?.addZlevelMarker(1, { lng: 115.895, lat: -32.006 }, el)

    //mapRef.current?.displayBlueDot({ lng: 115.895, lat: -32.006 }, 1, 25);
    //mapRef.current?.displayBlueDot({ lng: 115.895, lat: -32.006 }, 1, 25, {
    //  bearing: {
    //    value: 50,
    //    accuracy: 50
    //  }
    //});

    //mapRef.current?.displayRoute({ 
    //  start: { lngLat: { lng: 115.895, lat: -32.006 }, zLevel: 1 },
    //  dest: { lngLat: { lng: 115.895, lat: -32.016 }, zLevel: 1 },
    //});
    //mapRef.current?.highlightPoi({
    //  lngLat: { lng: 115.89565, lat: -32.00575 }, zLevel: 1
    //});
  }, []);
  // useEffect(() => { setTimeout(() => {
  //   if(mapRef.current) {
  //     console.log("attaching zoom events")
  //     console.log(mapRef.current.getMazeMap());
  //     mapRef.current.getMazeMap().on('zoom', (e:any) => {
  //       console.log(mapRef.current!.getMazeMap().getZoom());
  //     });
  //     mapRef.current.getMazeMap().on('zoomend', (e:any) => {
  //       console.log(mapRef.current!.getMazeMap().getZoom());
  //     });
  //   } else
  //     console.log("mapRef.current is undefined");
  // }, 5000)}, []);
  return (<>{ children }</>);
}