"use client";
import DashboardHeader from "@/components/layout/DashboardHeader";
import { Suspense } from "react";

const AddOnsLayout = ({ children }: LayoutProps<"/">) => {
  return (
    <div className="flex flex-col gap-12">
      <DashboardHeader />
      {children}
    </div>
  );
};

export default AddOnsLayout;
