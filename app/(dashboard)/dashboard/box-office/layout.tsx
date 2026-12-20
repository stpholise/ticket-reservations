"use client";
import DashboardHeader from "@/components/layouts/DashboardHeader";

import { usePathname } from "next/navigation";


const boxOfficeLayout = ({ children }: LayoutProps<"/">) => {
  const pathname = usePathname();
  const isCreatePage = pathname === "/dashboard/box-office/create";
  return (
    <div className="flex flex-col gap-10">
      {!isCreatePage && <DashboardHeader />}
      {children}
    </div>
  );
};

export default boxOfficeLayout;
