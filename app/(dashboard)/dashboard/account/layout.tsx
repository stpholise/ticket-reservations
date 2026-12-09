"use client";
import DashboardHeader from "@/components/layout/DashboardHeader";

const AccountLayout = ({ children }: LayoutProps<"/">) => {
  return (
    <div  className="flex flex-col gap-10">
      <DashboardHeader />
      {children}
    </div>
  );
};

export default AccountLayout;
