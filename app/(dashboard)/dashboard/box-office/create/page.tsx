"use client"

import { FaChevronLeft } from "react-icons/fa";
import { useState } from "react";
// import EventDetailsForm from "@/components/forms/EventDetailsForm";
import clsx from "clsx";
import { FaCheck } from "react-icons/fa";
import { useRouter } from "next/navigation";
import BoxOfficeDetailsForm from "@/components/forms/BoxOfficeDetailsForm";



const page = () => {

    const router = useRouter();
    const [currentStep, setCurrentStep] = useState(0);

    const formSteps = [
        {
            title: "Details",
            content: <BoxOfficeDetailsForm setCurrentStep={setCurrentStep} />,
        },
        {
            title: "Design settings ",
            content: <div>Appearance Form</div>,
        },
        {
            title: "Events",
            content: <div>Tickets Form</div>,
        },
    ];


    return (
        <div>

            <button
                type="button"
                onClick={() => router.push("/dashboard/box-office")}
                className={clsx(
                    "text-black cursor-pointer h-11 flex gap-1 items-center  my-8   text-base font-medium py-2  rounded-md transition-colors duration-200",
                )}
            >
                <FaChevronLeft className=" size-3 mr-2" />
                Back
            </button>

            <div className="">
                <div className="flex md:gap-2 mb-6">
                    {formSteps.map((step, index) => {
                        const isActive = currentStep === index;
                        return (
                            <div
                                key={step.title}
                                className={clsx(
                                    "flex md:flex-row justify-between md:justify-start  md:items-center flex-col   gap-3",
                                    formSteps.length === index + 1 ? "w-fit flex-1 md:flex-none md:w-fit" : "flex-1", 
                                )}
                            >
                                <div className=" flex items-center w-full md:w-fit  ">
                                    {index + 1 >= 2 && <div className="border-t w-full border-gray-300 md:hidden " />}
                                    <div
                                        className={clsx(
                                            " size-3 min-w-3 rounded-full flex  items-center justify-center",
                                            isActive ? "bg-primary" : "bg-white border border-gray-200",
                                        )}
                                    >
                                        <FaCheck
                                            className={clsx(
                                                " size-1.5 text-white",
                                                !isActive && "hidden",
                                            )}
                                        />
                                    </div>
                                    {(formSteps.length - 1) !== index && <div className="border-t w-full border-gray-300 md:hidden " />}
                                </div>
                                <h2
                                    className={clsx(
                                        " text-sm md:text-base font-semibold md:font-black whitespace-nowrap",
                                        isActive ? "text-primary" : "text-gray-500",
                                        formSteps.length - 1 === index && "text-right " 
                                    )}
                                >
                                    {step.title}
                                </h2>
                                <div
                                    className={clsx(
                                        "border-b border-gray-300 hidden md:flex ",
                                        formSteps.length === index + 1 ? "hidden w-0" : "flex-1",
                                    )}
                                />
                            </div>
                        );
                    })}

                </div>
                
                <div className="flex ">
                    {formSteps.map((step, index) => (
                        <div
                            key={index}
                            className={clsx("mb-8 w-full ", {
                                hidden: index !== currentStep,
                            })}
                        >
                            <div className={clsx("", { hidden: index !== currentStep })}>
                                {step.content}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </div>
    )
}

export default page