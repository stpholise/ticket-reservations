"use client";
import clsx from "clsx";
import { IoCloseOutline, IoCheckmark } from "react-icons/io5";
import PryButton from "../buttons/PryButton";
import { useState } from "react";

const SecModal = ({
  setShowModal,
  modalState,
  value,
  setValue,
  setSubValue,
  subValue,
  title,
  valuesArray,
  arrayTitle,
  subtitle,
  subArray,
}: {
  value: string[];
  subValue?: string;
  modalState: boolean;
  setShowModal: (val: boolean) => void;
  setValue: (val: string[]) => void;
  setSubValue: (val: string) => void;
  title: string;
  valuesArray: readonly { label: string; value: string }[];
  arrayTitle?: string;
  subtitle?: string;
  subArray?: readonly { label: string; value: string }[];
}) => {
  const [selectedValues, setSelectedValues] = useState<string[]>(value);
  const [selectedSubValue, setSelectedSubValue] = useState<string>(
    subValue ?? "",
  );

  const toggleValue = (v: string) => {
    setSelectedValues((prev) =>
      prev.includes(v) ? prev.filter((x) => x !== v) : [...prev, v],
    );
  };

  const handleSubmit = () => {
    setValue(selectedValues);
    if (subArray) setSubValue(selectedSubValue);
    setShowModal(false);
  };

  return (
    <div
      onClick={() => setShowModal(false)}
      className="fixed inset-0 h-screen z-50 flex items-center justify-center bg-black/50 p-4 transition-opacity"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={clsx(
          "absolute top-12 lg:top-16 lg:h-120  flex flex-col gap-4 w-full duration-300 max-w-lg rounded-2xl bg-white  shadow-xl z-60",
          // modalState ? " animate-slide-up" : "animate-slide-out",
        )}
      >
        <div className="mb-6 flex items-center justify-between text-black p-6 border-b border-b-gray-200">
          <h2 className="text-xl font-semibold">
            {title ? title : "Filter by"}
          </h2>

          <button
            onClick={() => setShowModal(false)}
            type="button"
            className="cursor-pointer"
          >
            <IoCloseOutline className="size-6" />
          </button>
        </div>

        <div className="px-6 overflow-y-scroll scrollbar-thin flex flex-col gap-4">
          <div className="space-y-3  mask-ellipse   ">
            {arrayTitle && (
              <p className="mb-2 text-lg text-black font-medium ">
                {arrayTitle && arrayTitle}
              </p>
            )}
            {valuesArray.map((category) => {
              const isSelected = selectedValues.includes(category.value);
              return (
                <button
                  type="button"
                  onClick={() => toggleValue(category.value)}
                  key={category.value}
                  className={clsx(
                    "flex  cursor-pointer items-center justify-start gap-2   py-2 transition hover:bg-gray-50 w-full",
                    isSelected
                      ? "text-black border-b-primary"
                      : "text-gray-600",
                  )}
                >
                  <span
                    className={clsx(
                      " border border-gray-200 rounded-sm w-6 h-6 flex items-center justify-center",
                      isSelected ? "bg-primary" : "bg-white",
                    )}
                  >
                    {isSelected ? (
                      <IoCheckmark className="size-4 text-white" />
                    ) : (
                      ""
                    )}
                  </span>
                  <span className="font-medium">{category.label}</span>
                </button>
              );
            })}
          </div>

          {subArray && subArray.length > 0 && (
            <div className="space-y-3  mask-ellipse  max-h-80 ">
              {subtitle && (
                <p className="mb-2 text-lg text-black font-medium ">
                  {subtitle && subtitle}
                </p>
              )}
              {subArray.map((category) => {
                const isSelected = selectedSubValue === category.value;
                return (
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedSubValue((prev) =>
                        prev === category.value ? "" : category.value,
                      )
                    }
                    key={category.value}
                    className={clsx(
                      "flex  cursor-pointer items-center justify-start gap-2   py-2 transition hover:bg-gray-50 w-full",
                      isSelected
                        ? "text-black border-b-primary"
                        : "text-gray-600",
                    )}
                  >
                    <span
                      className={clsx(
                        " border border-gray-200 rounded-full w-6 h-6 flex items-center justify-center ",
                        isSelected ? "bg-primary" : "bg-white",
                      )}
                    >
                      {isSelected ? (
                        <div className="size-1.5 rounded-full bg-white text-white" />
                      ) : (
                        ""
                      )}
                    </span>
                    <span className="font-medium">{category.label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="mt-auto flex gap-3  px-6 h-fit border-t border-gray-200 pb-0">
          <PryButton
            text="Reset"
            type="button"
            onClick={() => {
              setSelectedValues([]);
              if (subArray && subArray.length > 0) {
                setSelectedSubValue(subArray[0].value);
              }

              setShowModal(false);
            }}
            className={
              "flex-1 rounded-lg  px-4 py-3 font-medium bg-primary/20 text-primary   "
            }
          />

          <PryButton
            onClick={handleSubmit}
            text="Apply"
            type="button"
            className="flex-1 rounded-lg bg-primary px-4 py-3 font-medium text-white  "
          />
        </div>
      </div>
    </div>
  );
};

export default SecModal;
