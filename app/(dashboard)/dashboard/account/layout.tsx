"use client";
import DashboardHeader from "@/components/layout/DashboardHeader";

const AccountLayout = ({ children }: LayoutProps<"/">) => {
  return (
    <div>
      <DashboardHeader />
      {children}
    </div>
  );
};

export default AccountLayout;
