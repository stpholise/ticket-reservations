"use client";

import { usePathname } from "next/navigation";
import DashboardHeader from "@/components/layout/DashboardHeader";

const EventsLayoutContent = ({ children }: LayoutProps<"/">) => {
  const pathname = usePathname();
  const isCreatePage = pathname === "/dashboard/events/create";
  return (
    <div className="flex flex-col gap-12">
      {!isCreatePage && <DashboardHeader />}
      <div className="">

      {children}
      </div>
    </div>
  );
};

export default EventsLayoutContent;
