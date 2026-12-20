"use client";
import Logo from "@/components/cell/Logo";
import { sidebarNav } from "@/data";
import Link from "next/link";
import clsx from "clsx";
import { usePathname } from "next/navigation";
import { MdMenu, MdClose } from "react-icons/md";

import { TbLogout2 } from "react-icons/tb";
import { useState } from "react";

const Sidebar = () => {
  const pathname = usePathname();

  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);

  return (
    <div className=" lg:flex flex-row relative lg:sticky top-1   h-fit  z-20 lg:h-screen ">
      <div className="border-r border-r-gray-100 lg:py-12 bg-white lg:max-w-2xs min-w-46 w-full lg:pl-8 flex flex-col gap-6 sticky top-0 bottom-0 left-0">
        <div className="flex flex-row justify-between py-3 lg:py-0 z-20 md:px-4 lg:px-0">
          <Logo />
          <button
            onClick={() => setIsDropdownOpen((prev) => !prev)}
            type="button"
            className="mr-4 lg:hidden"
          >
            {isDropdownOpen ? (
              <MdClose className="size-8 text-black" />
            ) : (
              <MdMenu className="text-black size-8" />
            )}
          </button>
        </div>
        <div
          className={clsx(
            " px-6 lg:px-0 py-6 duration-300 transition-all lg:flex flex-col gap-6 z-30  absolute top-full lg:static   w-full  bg-white  ",
            isDropdownOpen
              ? "animate-slide-down flex h-[calc(100vh-30px)]"
              : "hidden lg:flex",
          )}
        >
          {sidebarNav.map((item, index) => {
            const isActive =
              pathname === item.url ||
              (item.url !== "/dashboard" &&
                pathname.startsWith(`${item.url}/`));
            const Icon = item?.icon;
            return (
              <Link
                href={item.url}
                key={index}
                onClick={() => setIsDropdownOpen(false)}
                className={clsx(
                  "flex items-center h-10 gap-4 text-black hover:text-primary/70 text-base font-medium cursor-pointer",
                  {
                    "border-r-4 border-r-primary text-primary": isActive,
                  },
                )}
              >
                {Icon && <Icon className="w-5 h-5" />}

                <span>{item.title}</span>
              </Link>
            );
          })}
          <div className=" ">
            <button className="text-red-500  text-lg flex items-center gap-4 font-medium">
              {" "}
              <TbLogout2 className="size-5" /> Sign out
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
