"use client";
import DashboardHeader from "@/components/layouts/DashboardHeader";

const AddOnsLayout = ({ children }: LayoutProps<"/">) => {
  return (
    <div className="flex flex-col gap-12">
      <DashboardHeader />
      {children}
    </div>
  );
};

export default AddOnsLayout;
