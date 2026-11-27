"use client";
import Logo from "@/components/cell/Logo";
import { sidebarNav } from "@/data";
import Link from "next/link";
import clsx from "clsx";
import { usePathname } from "next/navigation";

import { TbLogout2 } from "react-icons/tb";

const Sidebar = () => {
  const pathname = usePathname();
  const currentPage = sidebarNav.find(
    (item) =>
      pathname === item.url ||
      (item.url !== "/dashboard" && pathname.startsWith(`${item.url}/`)),
  );
  console.log(pathname);
  return (
    <div className=" flex flex-row">
      <div className="border-r border-r-gray-100 py-12 max-w-2xs w-full pl-8 flex flex-col gap-6">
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
                  "flex items-center h-10 gap-4 text-gray-500 hover:text-primary  cursor-pointer",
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
      <div className="h-fit border-b w-full  p-6 pb-3 flex flex-col gap-5">
        <h3 className=" text-2xl text-black font-semibold">
          {currentPage?.title}
        </h3>
        {currentPage?.children && (
          <div className=" flex pt-4">
            <div className=" flex gap-4">
              {currentPage?.children?.map((subpage) => {
                const isActive =
                  pathname === subpage.url ||
                  (subpage.url.endsWith("/all") &&
                    pathname === subpage.url.replace("/all", ""));
                return (
                  <Link
                    key={subpage.id}
                    href={subpage.url}
                    className={clsx(
                      "transition-colors duration-200 font-medium  pr-4",
                      isActive ? "text-primary" : "text-black",
                    )}
                  >
                    {subpage.title}
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Sidebar;
