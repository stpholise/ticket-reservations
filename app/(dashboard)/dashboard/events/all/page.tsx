"use client";
import { FaCalendarPlus } from "react-icons/fa6";
import NoValueFound from "@/components/cell/NoValueFound";
import { useRouter } from "next/navigation";


const Page = () => {
  const router = useRouter();
  // const fetchEvents = async () => {};
  return (
    <div className="">
      <NoValueFound
        Icon={FaCalendarPlus}
        btnFn={() => {
          router.push("/dashboard/events/create");
        }}
        btnText="Create event"
      />
    </div>
  );
};

export default Page;
