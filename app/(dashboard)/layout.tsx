import Sidebar from "@/components/layouts/Sidebar";
const DashboardLayout = ({ children }: LayoutProps<"/">) => {
 
  return (
    <div className="lg:grid lg:grid-cols-[1fr_5fr] flex flex-col gap-6 lg:pr-12">
      <Sidebar />
      <div className="px-4">{children}</div>
    </div>
  );
};

export default DashboardLayout;
