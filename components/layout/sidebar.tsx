"use client";
import Logo from "@/components/cell/Logo";
import { sidebarNav } from "@/data";
import Link from "next/link";
import clsx from "clsx";
import { usePathname } from "next/navigation";

import { TbLogout2 } from "react-icons/tb";

const Sidebar = () => {
  const pathname = usePathname();

  console.log(pathname);
  return (
    <div className=" flex flex-row sticky top-1  h-fit  ">
      <div className="border-r border-r-gray-100 py-12 max-w-2xs min-w-46 w-full pl-8 flex flex-col gap-6 sticky top-0 bottom-0 left-0">
        <Logo />
        <div className="py-6 flex flex-col gap-6">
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
                className={clsx(
                  "flex items-center h-10 gap-4 text-black hover:text-primary/70  cursor-pointer",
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
            <button className="text-red-500  flex items-center gap-4 font-medium">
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
