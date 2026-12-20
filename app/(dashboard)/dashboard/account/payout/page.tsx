
import NoValueFound from "@/components/cell/NoValueFound" 
import { RiBankFill } from "react-icons/ri";



const page = () => {
  return (
    <div>
      <h2 className="text-xl font-semibold text-black mb-8">Payout account </h2>
        <NoValueFound Icon={RiBankFill} heading="Get paid when you make sales." text="Add your bank account details to receive payouts from ticket sales."  btnText="Add a payment account"/>
    </div>
  )
}

export default page