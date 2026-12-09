"use client";
import { useState } from "react";
import clsx from "clsx";
import { IoCloseOutline } from "react-icons/io5";
import { Formik, Form, Field } from "formik";
// import * as Yup from "yup";
import FormInput, { DateAndTimeSelector, RadioList } from "../cell/FormInput";
import PryButton from "../buttons/PryButton";
import { BiChevronDown, BiChevronUp } from "react-icons/bi";
import { GoDotFill } from "react-icons/go";

interface DiscountModalProps {
  isModalOpen: boolean;
  setIsModalOpen: (val: boolean) => void;
  values?: string[];
  setValues?: (val: boolean) => void;
  title: string;
  fields?: {
    name: string;
    type?: string;
    value: string;
    label: string;
  };
}

interface DiscountValuesType {
  discountCode: string;
  discountType: "percentage" | "fixed";
  discountValue: string;
  discountStartDate: string;
  discountStartTime: string;
  discountEndDate: string;
  discountEndTime: string;
  discountUsageLimit: "unlimited" | "limited" | "one-use";
  dicountMinimum?: [];
}

const initialValues: DiscountValuesType = {
  discountCode: "",
  discountType: "percentage",
  discountValue: "",
  discountStartDate: "",
  discountStartTime: "",
  discountEndDate: "",
  discountEndTime: "",
  discountUsageLimit: "unlimited",
  dicountMinimum: [],
};

const DiscountModal = ({
  isModalOpen,
  setIsModalOpen,

  title,
}: DiscountModalProps) => {
  const [isMoreSettings, setIsMoreSettings] = useState<boolean>(false);

  const handleSubmit = (values: DiscountValuesType) => {
    console.log(values);
  };

  return (
    <div
      onClick={() => setIsModalOpen(false)}
      className="fixed inset-0 h-screen z-50 flex items-center justify-center bg-black/50 p-4 transition-opacity"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={clsx(
          "  flex flex-col  w-full duration-300 max-w-lg rounded-2xl bg-white  shadow-xl z-60 max-h-[90%]",
          isModalOpen ? " animate-slide-down" : "animate-slide-out",
        )}
      >
        <div className="mb-6 flex border-b border-gray-300 p-6 h-20 items-center justify-between text-black ">
          <h2 className="text-xl font-bold ">{title}</h2>

          <button
            type="button"
            onClick={() => setIsModalOpen(false)}
            className="cursor-pointer"
          >
            <IoCloseOutline className="size-6" />
          </button>
        </div>
        <Formik initialValues={initialValues} onSubmit={handleSubmit}>
          {({ values, setFieldValue }) => {
            return (
              <Form className="flex flex-1 min-h-0 flex-col text-gray-500">
                <div className="   h-full overflow-y-auto scrollbar-thin flex flex-col gap-4 p-6">
                  <FormInput
                    type="text"
                    name="eventName"
                    label="Event name"
                    placeholder="Enter your event name"
                    required
                  />
                  <h3 className="text-lg font-semibold text-black mt-6 md:mt-8">
                    {" "}
                    Discount code type
                  </h3>

                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setFieldValue("discountType", "percentage")
                      }
                      className={clsx(
                        "rounded-lg border px-4 py-2",
                        values.discountType === "percentage"
                          ? "border-primary bg-primary/10"
                          : "border-gray-300",
                      )}
                    >
                      Percentage (%)
                    </button>

                    <button
                      type="button"
                      onClick={() => setFieldValue("discountType", "fixed")}
                      className={clsx(
                        "rounded-lg border px-4 py-2",
                        values.discountType === "fixed"
                          ? "border-primary bg-primary/10"
                          : "border-gray-300",
                      )}
                    >
                      Fixed amount
                    </button>
                  </div>

                  {values.discountType === "percentage" ? (
                    <FormInput
                      type="text"
                      name="eventName"
                      label="Event name"
                      placeholder="Enter your event name"
                    />
                  ) : (
                    <div className="flex">
                      <button type="button"></button>
                      <Field />
                    </div>
                  )}
                  <h3 className="text-lg font-semibold text-black mt-6 md:mt-8">
                    {" "}
                    Discount code type
                  </h3>

                  <DateAndTimeSelector
                    dateName="discountStartDate"
                    timeName="discountStartTime"
                    periodName="discountStartPeriod"
                    label="Start Date"
                    placeholder="Start Date"
                    required
                  />

                  <DateAndTimeSelector
                    dateName="discountEndDate"
                    timeName="discountEndTime"
                    periodName="discountEndPeriod"
                    label="End Date"
                    placeholder="End Date"
                    required
                  />

                  <button
                    onClick={() => setIsMoreSettings((i) => !i)}
                    type="button"
                    className="font-smeibold text-lg text-red-500 flex cursor-pointer py-3 "
                  >
                    {" "}
                    {isMoreSettings ? (
                      <BiChevronDown className="size-6" />
                    ) : (
                      <BiChevronUp className="size-6" />
                    )}{" "}
                    More Settings
                  </button>

                  {isMoreSettings && (
                    <div
                      className={clsx(
                        "flex flex-col gap-4 ",
                        isMoreSettings
                          ? " animate-slide-up"
                          : "animate-slide-out",
                      )}
                    >
                      <RadioList
                        Icon={GoDotFill}
                        name="discountUsageLimit"
                        value={values.discountUsageLimit}
                        option={[
                          { value: "unlimited", label: "Unlimited" },
                          {
                            value: "limited",
                            label: "Limited amount of uses",
                          },
                          {
                            value: "one-use",
                            label: "One use only",
                          },
                        ]}
                      />
                    </div>
                  )}
                </div>
                <div className="flex mt-auto p-6 gap-4 border-t border-gray-200">
                  <PryButton
                    text={"Cancel"}
                    className="my-0 text-primary bg-primary/20"
                  />
                  <PryButton text={"Save"} className="my-0" />
                </div>
              </Form>
            );
          }}
        </Formik>
      </div>
    </div>
  );
};

export default DiscountModal;
