'use client'
import NoValueFound from "@/components/cell/NoValueFound"
import { useRouter } from "next/navigation"
import { FaCalendarPlus } from "react-icons/fa6"

const page = () => {
    const router = useRouter()
  return (
    <div>
        <NoValueFound
        Icon={FaCalendarPlus}
        heading="You have no published box office!"
        text="Click on the “Add new box office” button below to create your first box office."
        btnFn={() => {
          router.push("/dashboard/events/create");
        }}
        btnText="Add new box office "
      />
    </div>
  )
}

export default page