"use client";

export let isMobileDevice = false;
export function scanDeviceType() {
   isMobileDevice = /Android|iPad|iPhone|iPod|Mobile/.test(navigator.userAgent);
}