import Sidebar from "@/components/layouts/Sidebar";
const DashboardLayout = ({ children }: LayoutProps<"/">) => {
  console.log(Sidebar);
  return (
    <div className="md:grid md:grid-cols-[1fr_5fr] flex flex-col gap-6 lg:pr-12">
      <Sidebar />
      <div className="px-4">{children}</div>
    </div>
  );
};

export default DashboardLayout;
