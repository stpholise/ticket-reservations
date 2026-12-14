"use client";

import { LuTicketPercent } from "react-icons/lu";
import NoValueFound from "@/components/cell/NoValueFound";
import DashboardHeader from "@/components/layouts/DashboardHeader";
import DiscountModal from "@/components/modals/DiscountModal";
import { useState } from "react";

const Page = () => {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const handleDiscountModal = () => {
    setIsModalOpen((i) => !i);
  };

  return (
    <div className="flex flex-col gap-12">
      <DashboardHeader />
      <NoValueFound
        Icon={LuTicketPercent}
        text='Click on the "Create discout" button bellow to create your first discount'
        heading="You have no discout!"
        btnFn={handleDiscountModal}
        btnText="Creat discount"
      />

      {isModalOpen && (
        <div>
          <DiscountModal
            isModalOpen={isModalOpen}
            setIsModalOpen={setIsModalOpen}
            title={"Create discount"}
          />
        </div>
      )}
    </div>
  );
};

export default Page;
