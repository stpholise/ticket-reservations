import { FaPlus } from "react-icons/fa6";
import PryButton from "../buttons/PryButton";
import { IconType } from "react-icons";

const NoValueFound = ({
  Icon,
  text,
  heading,
  btnFn,
  btnText,
}: {
  Icon: IconType;
  text?: string;
  heading?: string;
  btnFn?: (val?: boolean | string) => void;
  btnText?: string;
}) => {
  return ( 
      <div className="w-full rounded-3xl bg-gray-100 flex flex-col  items-center justify-center gap-4 py-16 px-12 min-h-100 h-full">
        <Icon className="text-primary size-22" />
        <h4 className="text-black font-semibold text-2xl text-center">
          {heading ? heading : "Create your first event"}
        </h4>
        <p className="text-gray-500 text-center max-w-md">
          {text
            ? text
            : "  You're a few steps away from your first ticket sale. Let's make this happen."}
        </p>
        {btnText && (
          <PryButton
            onClick={btnFn}
            Icon={FaPlus}
            text={btnText}
            type="button"
            className="w-fit font-medium md:px-15 mt-4 "
          />
        )}
      </div>
   );
};

export default NoValueFound;
