"use client";
import DashboardHeader from "@/components/layouts/DashboardHeader";

const boxOfficeLayout = ({ children }: LayoutProps<"/">) => {
  return (
    <div className="flex flex-col gap-10">
      <DashboardHeader />
      {children}
    </div>
  );
};

export default boxOfficeLayout;
