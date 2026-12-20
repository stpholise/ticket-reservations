'use client'
import NoValueFound from "@/components/cell/NoValueFound"
import { RiTeamFill } from "react-icons/ri";


const page = () => {
  return (
    <div>
      <NoValueFound Icon={RiTeamFill} heading="Keep the queues moving" text="Give your team the power to check in attendees and sell tickets from their devices." btnText="Add Staff" />
    </div>
  )
}

export default page