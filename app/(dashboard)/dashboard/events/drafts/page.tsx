"use client";
import { FaCalendarPlus } from "react-icons/fa6";
import NoValueFound from "@/components/cell/NoValueFound";
import { useRouter } from "next/navigation";
 
const Page = () => {
  const router = useRouter();
  return (
    <div>
      <NoValueFound
        Icon={FaCalendarPlus}
        btnFn={() => router.push("/dashboard/events/creat")}
        btnText="Create event"
      />
    </div>
  );
};

export default Page;
