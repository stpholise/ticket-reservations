"use client";
import { LuTicketPercent } from "react-icons/lu";
import NoValueFound from "@/components/cell/NoValueFound";
import DashboardHeader from "@/components/layout/DashboardHeader";

// import { useState } from "react";

const Page = () => {
  // const [openModal, setOpenModal] = useState<boolean>(false);
  return (
    <div className="flex flex-col gap-12">
      <DashboardHeader />
      <NoValueFound
        // btnFn={() => setOpenModal((i) => !i)}
        Icon={LuTicketPercent}
        heading="You have no discout!"
        text='Click on the "Create discout" button bellow to create your first discount'
        btnText="Creat discount"
      />
    </div>
  );
};

export default Page;
