"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import FullLogo from '@/components/svg/logo_full.svg';
import CurtinLogo from '@/components/svg/logo_curtin.svg';
import MenuIcon from '@/components/svg/icon_menu.svg';
import { type MutableRefObject, useEffect, useRef } from "react";

export default function MainNavbar() {
  const pathname = usePathname();
  const menubarButton : MutableRefObject<HTMLInputElement|null> = useRef(null);
  useEffect(() => {
    if(menubarButton.current && menubarButton.current.checked)
      menubarButton.current.checked = false;
  }, [ pathname ]);
  return (<>
    <input ref={menubarButton} id="--tw-aside-menubar" type="checkbox" className="input-modal peer hidden" />
    <aside className="flex sm:hidden top-nav yield-horizontal-nav-r items-center justify-end border-b-2 border-black p-2">
      <label htmlFor="--tw-aside-menubar" className="cursor-pointer rounded-md border-2 border-transparent active:border-curtin-gold hover:border-curtin-gold transition-all p-1"><MenuIcon height={32} width={32} /></label>
    </aside>
    <label htmlFor="--tw-aside-menubar" className="modal-background hidden peer-checked:inline bg-black/50"></label>
    <nav className="sm:top-nav right-nav lead-vertical-nav max-w-0 sm:max-w-screen flex sm:border-b-2 border-black z-10 peer-checked:max-sm:[&>div]:-translate-x-full">
      <div className="bg-white flex sm:flex-wrap max-sm:flex-col items-end sm:w-full max-sm:border-l-4 max-sm:border-curtin-gold max-w-[96rem] mx-auto min-w-[min(calc(var(--spacing)_*_80),80vw)] overflow-y-auto overflow-visible z-10 transition-all">
        <section className="flex sm:grow items-center text-nowrap gap-3 p-4 max-sm:w-full max-sm:justify-center max-sm:pb-3">
          <Link href='/' className="cursor-pointer"><FullLogo title="Illuminate eGallery" className="h-16 2xs:h-22 sm:h-10" /></Link>
          <span className="text-sm max-sm:hidden italic font-proxima-bold">In Collaboration With</span>
          <a href="https://www.curtin.edu.au/" className="cursor-pointer max-sm:hidden"><CurtinLogo height={32} /></a>
        </section>
        <nav className="flex max-sm:flex-col max-sm:pt-5 pb-2 px-1 sm:px-3 gap-x-4 gap-y-3 mx-auto max-sm:w-full max-sm:h-full max-sm:inset-shadow-sm inset-shadow-black/50 max-sm:bg-neutral-100">
          {
            ([
              ["Browse", "/browse"],
              ["Navigate", "/map"],
              ["Tour", "/tours"],
              ["Acknowledgements", "/acknowledgements"],
            ] as [string, string, number?][]).map(([name, link, rootDirAt]) =>
               (<Link key={name} className={
                  `group mb-1 max-sm:pt-1 max-sm:inset-shadow-sm max-sm:px-4 ${pathname.startsWith(rootDirAt? (link as string).split('/').slice(0, rootDirAt).join('/') : link) && 
                  "font-proxima-bold pointer-events-none text-curtin-gold text-lg -translate-y-1 [&>div]:hidden"}`
                } href={link}>
                  <span className="mx-1 xs:mx-2 transition-all group-hover:ml-3 group-hover:mr-1 group-hover:italic">{ name }</span>
                  <div className="bg-curtin-gold rounded-sm mt-1 h-[0.15rem] w-0 transition-all duration-500 group-hover:w-full"></div>
               </Link>)
            )
          }
        </nav>
      </div>
    </nav>
  </>);
}