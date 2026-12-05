"use client";
import { usePathname } from "next/navigation";
import { sidebarNav, Years } from "@/data";
import Link from "next/link";
import clsx from "clsx";
import { RiEqualizer2Line } from "react-icons/ri";
import { useState } from "react";
import SecModal from "../modals/SecModal";

const eventTypes = [
  { label: "Virtual", value: "virtual" },
  { label: "Physical", value: "physical" },
];

const DashboardHeader = () => {
  const pathname = usePathname();
  const currentPage = sidebarNav.find(
    (item) =>
      pathname === item.url ||
      (item.url !== "/dashboard" && pathname.startsWith(`${item.url}/`)),
  );

  const [showModal, setShowModal] = useState<boolean>(false);
  const [value, setValue] = useState<string[]>([]);
  const [selectedSub, setSelectedSub] = useState<string>("");

  return (
    <div>
      <div className="h-fit border-b w-full  p-6 pb-3 flex flex-col gap-5">
        <div className=" flex items-center justify-between w-full">
          <h3 className=" text-2xl text-black font-semibold">
            {currentPage?.title}
          </h3>

          {currentPage?.action && (
            <Link
              href={currentPage?.action.url}
              className="text-white h-11 flex items-center px-12 bg-primary hover:bg-primary/90 text-base font-semibold py-2  rounded-md transition-colors duration-200"
            >
              {currentPage?.action.title}
            </Link>
          )}
        </div>

        {currentPage?.children && (
          <div className=" flex pt-4 justify-between ">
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

            <button
              className="cursor-pointer text-black flex items-center gap-1"
              onClick={() => setShowModal(true)}
            >
              {" "}
              <RiEqualizer2Line className="text-black size-5" /> Filter{" "}
            </button>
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
