'use client'
import NoValueFound from "@/components/cell/NoValueFound";
import { HiCube } from "react-icons/hi2";
import { SearchInput } from "@/components/cell/FormInput";
import { RiSearch2Line } from "react-icons/ri";

const page = () => {
  return (
    <div>
      <div className="mb-10">
         <div className="border border-gray-200 rounded-md max-w-sm flex p-2 gap-2 text-gray-500 h-11">
              <RiSearch2Line  className={'size-7 text-gray-500'} />
              <input  className="h-full text-lg w-full outline-0 " placeholder="Search" />
            </div>
      </div>
      <NoValueFound
        Icon={HiCube}
        heading="You dont't have any orders yet"
        text={"Your orders will show up here when customers begin to buy."}
      />
    </div>
  );
};

export default page;
