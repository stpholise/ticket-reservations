import Sidebar from "@/components/layout/Sidebar";
// import DashboardHeader from "@/components/layout/DashboardHeader";
const layout = ({ children }: LayoutProps<"/">) => {
  return (
    <div className="md:grid grid-cols-[1fr_5fr] gap-6 lg:pr-12">
      <Sidebar />
      <div >
        {/* <DashboardHeader /> */}
        {children}
      </div>
    </div>
  );
};

export default layout;
