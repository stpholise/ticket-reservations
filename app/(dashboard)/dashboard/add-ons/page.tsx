"use client";
import NoValueFound from "@/components/cell/NoValueFound";
import { HiShoppingBag } from "react-icons/hi2";

const page = () => {
  return (
    <div > 
      
      <NoValueFound
        Icon={HiShoppingBag}
        heading="You have no add-ons"
        text='Click on the "Create new add-on" button below to create your first add-on'
        btnText="Create new add-on"
      />
    </div>
  );
};

export default page;
