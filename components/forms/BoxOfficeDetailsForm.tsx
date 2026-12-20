"use client";
import { Formik, Form } from "formik";
import FormInput, {
    DateAndTimeSelector,
    FormikMultiSelect,
    FormikSelect,
    SocialLinks,
} from "@/components/cell/FormInput";
import { Locations, eventFormat } from "@/data";
import PryButton from "../buttons/PryButton";
import { FaFacebookF, FaXTwitter, FaInstagram, FaImage, FaLink } from "react-icons/fa6";
import LineupFields from "./LineupFields";
import Image from "next/image";

import { BoxOfficeValues } from "@/types";
import FormikTiptap from "../richTextEditor/FormikTipTap";
import { useRouter } from "next/navigation";
import { useState, useRef, useEffect, ChangeEvent } from 'react'
import toast from "react-hot-toast";

const MAX_FILE_SIZE = 2 * 1024 * 1024;
const BoxOfficeDetailsForm = ({ setCurrentStep }: { setCurrentStep: (val: number) => void }) => {




    const [file, setFile] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const handleTriggerUpload = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];

        if (!selectedFile) return;
        if (selectedFile.size > MAX_FILE_SIZE) {
            toast.error("File size must not exceed 2MB");
            e.target.value = "";  
            return;
          }

      
        setFile(selectedFile);
        const url = URL.createObjectURL(selectedFile);
        setPreviewUrl(url);
    };

    useEffect(() => {
        return () => {
            if (previewUrl) {
                URL.revokeObjectURL(previewUrl);
            }
        };
    }, [previewUrl]);


    const initialBoxOfficeValues: BoxOfficeValues = {
        boxOfficeTitle: "",
        boxOfficeDescription: "",
        boxOfficeCustomUrl: "",
        boxOfficeImage: null,
        boxOfficeSocialDetails: {
            facebook: "",
            xTwitter: "",
            websiteUrl: "",
            instagram: "",
        },
    };
    const router = useRouter();
    return (
        <div className="flex flex-col gap-4 py-4 text-gray-500 w-full ">
            <div className="">
                <h1 className="text-2xl font-black text-black">Hi User,</h1>
                <p className="">Let&#39;s start with the basics.</p>
            </div>
            <Formik
                initialValues={initialBoxOfficeValues}
                onSubmit={(values) => {
                    console.log(values);
                    setCurrentStep(1)
                }}
            >
                {({ isValidating, resetForm, dirty, isValid }) => (
                    <Form>
                        <div className="flex flex-col gap-5 ">
                            <h3 className="text-lg font-semibold text-black mt-6 md:mt-8">
                                {" "}
                                Details
                            </h3>
                            <div>
                                <FormInput
                                    type="text"
                                    name="eventName"
                                    label="Event name"
                                    placeholder="Enter your event name"
                                />
                            </div>
                            <div className="flex flex-col gap-3">
                                <label
                                    htmlFor="eventDescription"
                                    className="block text-sm font-medium text-gray-600"
                                >
                                    <span className="text-red-500">*</span>  Describe your box office
                                </label>
                                <FormikTiptap name="eventDescription" />
                            </div>

                            <h3 className="text-lg font-semibold text-black mt-6 md:mt-8">
                                {" "}
                                Box office Image
                            </h3>
                            <div
                                onClick={handleTriggerUpload}
                                className="p-4 cursor-pointer relative rounded-lg min-h-40 w-full bg-gray-200 shadow-sm text-gray-600 flex items-center justify-center"

                            >
                                <input
                                    type="file"
                                    accept="image/*"
                                    ref={fileInputRef}
                                    onChange={handleFileChange}
                                    className="hidden"
                                />



                                {previewUrl ? (
                                    <div className="">
                                        <Image
                                            src={previewUrl}
                                            alt="Preview"
                                            className="max-w-xs w-50 h-80 object-cover rounded-md "
                                            width={250}
                                            height={350}
                                            unoptimized
                                        />
                                    </div>
                                ) : (
                                    <FaImage className="size-20 text-primary" />
                                )}
                            </div>


                            <h3 className="text-lg font-semibold text-black mt-6 md:mt-8">
                                {" "}
                                Social Details
                            </h3>
                            <SocialLinks
                                name={"facebook"}
                                Icon={FaLink}
                                placeholder="Your Website URL"
                            />
                            <SocialLinks
                                name={"facebook"}
                                Icon={FaFacebookF}
                                placeholder="Your Facebook URL"
                            />
                            <SocialLinks
                                name={"xTwitter"}
                                Icon={FaXTwitter}
                                placeholder="Your Facebook URL"
                            />
                            <SocialLinks
                                name={"instagram"}
                                Icon={FaInstagram}
                                placeholder="Your Instagram handle"
                                type="text"
                            />

                            <div className="flex items-center justify-center gap-4">
                                <PryButton
                                    onClick={() => {
                                        resetForm();
                                        router.push("/dashboard/events/all")
                                    }}
                                    text="Cancel"
                                    className={"bg-primary/20 text-primary w-54   mx-0 "}
                                />
                                <PryButton disabled={!isValid || dirty || isValidating} type={"submit"} text="Continue" className="w-54  mx-0" />
                            </div>
                        </div>
                    </Form>
                )}
            </Formik>
        </div>
    )
}

export default BoxOfficeDetailsForm