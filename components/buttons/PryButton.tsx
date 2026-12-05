import clsx from "clsx";
import { twMerge } from "tailwind-merge";
import { IconType } from "react-icons";

const PryButton = ({
  Icon,
  text,
  onClick,
  className,
  disabled,
  type = "button",
}: {
  Icon?: IconType;
  text: string;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
}) => { 

  return (
    <button
    type={type}
    disabled={disabled}
      onClick={onClick}
      className={twMerge(
        clsx(
          " cursor-pointer w-full max-w-120 bg-primary font-medium text-base text-white py-3 px-4 rounded-md mx-auto my-8 flex items-center justify-center gap-4 h-12",
          className,
        ),
      )}
    >
      { Icon && <Icon className="size-4" />}
    {" "}
      {text}
    </button>
  );
};

export default PryButton;
