"use client";
import { usePathname, useRouter } from "next/navigation";
import { sidebarNav, Years } from "@/data";
import Link from "next/link";
import clsx from "clsx";
import { RiEqualizer2Line } from "react-icons/ri";
import { useState } from "react";
import SecModal from "../modals/SecModal";
import Logo from "../cell/Logo";

const eventTypes = [
  { label: "Virtual", value: "virtual" },
  { label: "Physical", value: "physical" },
];

const DashboardHeader = () => {
  const pathname = usePathname();
  const router = useRouter();
  const currentPage = sidebarNav.find(
    (item) =>
      pathname === item.url ||
      (item.url !== "/dashboard" && pathname.startsWith(`${item.url}/`)),
  );

  const [showModal, setShowModal] = useState<boolean>(false);
  const [value, setValue] = useState<string[]>([]);
  const [selectedSub, setSelectedSub] = useState<string>("");
  const [openPagesDropdown, setOpenPagesDropdown] = useState<string | null>(null);


  const handleNavigation = (url: string) => {
    setOpenPagesDropdown(null);
    router.push(url);
  };

  return (
    <div>
      
      <div className="h-fit md:border-b w-full  md:p-6 pb-3 flex flex-col  md:gap-5">
        <div className=" flex items-center justify-between w-full">
          <h3 className=" text-2xl text-black font-semibold">
            {currentPage?.title}
          </h3>

          {currentPage?.action && (
            <Link
              href={currentPage?.action.url}
              className="text-white h-11 flex items-center px-6 md:px-12 bg-primary hover:bg-primary/90 text-base font-semibold py-2  rounded-md transition-colors duration-200"
            >
              {currentPage?.action.title}
            </Link>
          )}
        </div>

        {currentPage?.children && (
          <div className=" flex pt-4 justify-between md:flex-row flex-col gap-4 ">
            <div className=" flex flex-wrap gap-3  md:gap-4 border-b border-gray-200 py-4 md:py-0 md:border-b-0">
              {currentPage?.children?.map((subpage) => {
                const Icon = subpage.btnIcon;
                const isActive =
                  pathname === subpage.url ||
                  (subpage.url.endsWith("/all") &&
                    pathname === subpage.url.replace("/all", ""));

                    const isDropdownOpen =  openPagesDropdown === subpage.id;

                return (
                  <div key={subpage.id} className="relative ">
                    {subpage.role === "button" ? (
                      <div className="flex-1">
                        <button
                          key={subpage.id}
                          type="button"
                          onClick={() => setOpenPagesDropdown((prev) =>     prev === subpage.id ? null : subpage.id)}
                          className={clsx(
                            "transition-colors z-20 cursor-pointer duration-200 font-medium pr-4 flex items-center justify-center gap-1",
                            isActive ? "text-primary" : "text-black",
                          )}
                        >
                          {subpage.title}
                          {Icon && <Icon className="size-6" />}
                        </button>
                      </div>
                    ) : (
                      <Link
                        key={subpage.id}
                        href={subpage.url}
                        onClick={() => setOpenPagesDropdown(null)}
                        className={clsx(
                          "transition-colors flex-1 z-20 cursor-pointer duration-200 md:font-medium pr-4 text-sm  whitespace-nowrap md:text-lg ",
                          isActive ? "text-primary" : "text-black",
                        )}
                      >
                        {subpage.title}
                      </Link>
                    )}

                    {isDropdownOpen && subpage.children && (
                      <>
                        <div onClick={() => setOpenPagesDropdown(null)} className="overlay z-10 fixed inset-0" />
                        <div
                          onClick={(e) => e.stopPropagation()}
                          className={clsx(
                            "absolute top-full mt-4 z-50",
                            "p-6 rounded-lg bg-white text-gray-600",
                            "border border-gray-100 shadow-sm",
                            "flex flex-col gap-4",
                          )}
                        >
                          {subpage.children.map((item, i) => {
                            const activeSubUrl = item.url === pathname;
                            return (
                              <button
                                key={i}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleNavigation(item.url);
                                }}
                                className={clsx(
                                  "whitespace-nowrap hover z-20 ",
                                  activeSubUrl ? "text-primary" : "text-black",
                                )}
                              >
                                {item.title}
                              </button>
                            );
                          })}
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
            {currentPage.filter && (
              <button
                className="cursor-pointer text-black flex items-center gap-1"
                onClick={() => setShowModal(true)}
              >
                {" "}
                <RiEqualizer2Line className="text-black size-5" /> Filter{" "}
              </button>
            )}
          </div>
        )}
      </div>

      {showModal && (
        <SecModal
          setShowModal={setShowModal}
          modalState={showModal}
          value={value}
          setValue={setValue}
          subValue={selectedSub}
          setSubValue={setSelectedSub}
          title={"Filter by"}
          valuesArray={Years}
          arrayTitle={"Year"}
          subtitle={"Event type"}
          subArray={eventTypes}
        />
      )}
    </div>
  );
};

export default DashboardHeader;
