"use client";

import { FieldArray, useFormikContext, Field } from "formik";
import FormInput, { FormikSelect } from "@/components/cell/FormInput";
import PryButton from "../buttons/PryButton";
import { EventFormValues } from "@/types";
import { HiMiniSquaresPlus } from "react-icons/hi2";
import { FaTrash, FaLink, FaImage } from "react-icons/fa6";
// import { FaImage } from "react-icons/fa";

import { useState, useRef, useEffect } from "react";
import { AiOutlineLink } from "react-icons/ai";
import Image from "next/image";

const lineupRoles = [
  { value: "headliner", label: "Headliner" },
  { value: "featured", label: "Featured" },
  { value: "performer", label: "Performer" },
];

const createLineupMember = () => ({
  name: "",
  description: "",
  role: "",
  image: null,
  socialLinks: [],
});

const LineupFields = () => {
  const { values, setFieldValue } = useFormikContext<EventFormValues>();

  const [arrayLength, setArrayLength] = useState<number>(0);

  const [previewUrls, setPreviewUrls] = useState<Record<number, string>>({});

  const fileInputRefs = useRef<Record<number, HTMLInputElement | null>>({});
  const createdBlobUrlsRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    const urlsToRevoke = createdBlobUrlsRef.current;
    return () => {
      urlsToRevoke.forEach((url) => URL.revokeObjectURL(url));
      urlsToRevoke.clear();
    };
  }, []);

  const handleImageChange = (index: number, file: File | null) => {
    const previousUrl = previewUrls[index];
    if (previousUrl?.startsWith("blob:")) {
      URL.revokeObjectURL(previousUrl);
      createdBlobUrlsRef.current.delete(previousUrl);
    }

    if (file) {
      const nextUrl = URL.createObjectURL(file);
      createdBlobUrlsRef.current.add(nextUrl);
      setPreviewUrls((prev) => ({ ...prev, [index]: nextUrl }));
    } else {
      setPreviewUrls((prev) => {
        const next = { ...prev };
        delete next[index];
        return next;
      });
    }

    setFieldValue(`lineup.${index}.image`, file);
  };

  //  useEffect(() => {
  //     const nextUrls: Record<number, string> = {};
  //     const createdUrls: string[] = [];

  //     values.lineup.forEach((member, idx) => {
  //       const img = member.image as unknown;
  //       if (img instanceof File) {
  //         const url = URL.createObjectURL(img);
  //         nextUrls[idx] = url;
  //         createdUrls.push(url);
  //       } else if (typeof img === "string" && img.trim() !== "") {
  //         nextUrls[idx] = img;
  //       }
  //     });

  //     setPreviewUrls(nextUrls);

  //     return () => {
  //       createdUrls.forEach((url) => URL.revokeObjectURL(url));
  //     };
  //   }, [values.lineup]);

  return (
    <FieldArray name="lineup">
      {({ push, remove }) => (
        <div className="flex flex-col gap-5 w-[calc(100%-46px)]">
          {values.lineup.map((member, index) => {
            const existingImageUrl =
              typeof (member.image as unknown) === "string"
                ? (member.image as unknown as string)
                : null;
            const previewSrc = previewUrls[index] ?? existingImageUrl;
            return (
              <div
                key={index}
                className="border relative border-gray-300 rounded-md p-4 lg:p-5 flex flex-col gap-4"
              >
                <button
                  type="button"
                  onClick={() => {
                    const url = previewUrls[index];
                    if (url?.startsWith("blob:")) {
                      URL.revokeObjectURL(url);
                    }
                    setPreviewUrls((prev) => {
                      const next = { ...prev };
                      delete next[index];
                      return next;
                    });
                    remove(index);
                  }}
                  className="text-red-500 flex items-center justify-center bg-primary/20 gap-2 absolute top-0 border border-gray-300 rounded-r-md left-full  p-4 "
                >
                  <FaTrash />
                </button>
                <div className="flex justify-between items-center relative "></div>

                <div className="md:grid grid-cols-[1fr_4fr] gap-4 lg:gap-8">
                  <div className="flex flex-col">
                    <label className="block text-sm font-medium mb-2">
                      Profile image
                    </label>

                    {previewSrc ? (
                      <div className="mb-3 flex flex-col gap-2">
                        {previewSrc ? (
                          <Image
                            src={previewSrc}
                            alt={
                              member.name
                                ? `${member.name} preview`
                                : `Lineup member ${index + 1} preview`
                            }
                            width={200}
                            height={290}
                            className="h-32 w-32 rounded-md border border-gray-300 object-cover"
                          />
                        ) : (
                          <div className="bg-gray-100 rounded-xl w-full h-32">
                            <FaImage className="size-12" />
                            <p className="text-700">
                              <span className="text-red-500">*</span> Click to
                              upload
                            </p>
                          </div>
                        )}
                        <button
                          type="button"
                          onClick={() => handleImageChange(index, null)}
                          className="text-left text-xs text-red-600 hover:underline"
                        >
                          Remove image
                        </button>
                      </div>
                    ) : (
                      <div
                        role="button"
                        tabIndex={0}
                        onClick={() => fileInputRefs.current[index]?.click()}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            fileInputRefs.current[index]?.click();
                          }
                        }}
                        className="bg-gray-50 rounded-xl w-full h-44 flex flex-col items-center gap-2 justify-center"
                      >
                        <FaImage className="size-12 text-black" />
                        <p className="text-700 text-xl">
                          <span className="text-red-500">*</span> Click to
                          upload
                        </p>
                      </div>
                    )}

                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      onChange={(event) => {
                        const file = event.currentTarget.files?.[0] ?? null;
                        handleImageChange(index, file);
                        event.currentTarget.value = "";
                      }}
                      ref={(el) => {
                        fileInputRefs.current[index] = el;
                      }}
                      className="hidden"
                    />
                    <p className="text-xs text-gray-500 mt-4">
                      Maximum upload size: 2MB.
                    </p>
                  </div>
                  <div className="flex flex-col  gap-4">
                    <FormInput
                      type="text"
                      name={`lineup.${index}.name`}
                      label="Name"
                      placeholder="Enter name"
                      required
                    />

                    <FormInput
                      type="text"
                      name={`lineup.${index}.description`}
                      label="Description"
                      placeholder="e.g. Award-winning speaker"
                      required
                    />

                    <FormikSelect
                      name={`lineup.${index}.role`}
                      label="Role"
                      placeholder="Select lineup role"
                      option={lineupRoles}
                      required
                    />

                    <div className=" flex flex-col gap-3">
                      {[...Array(arrayLength)].slice(0, 2).map((_, i) => (
                        <div key={i} className="flex flex-col gap-2 ">
                          <label className="text-gray-600 text-sm">
                            Social link {i + 1}
                          </label>
                          <div className="w-full flex items-center border border-gray-300 rounded-md h-12 text-gray-700">
                            <div className="border-r border-gray-300 flex items-center justify-center h-full w-14">
                              <AiOutlineLink className="text-gray-500" />
                            </div>
                            <Field
                              type={"url"}
                              name={`lineup.${index}.socialLinks`}
                              placeholder="https://..."
                              className={"p-2 outline-none w-full"}
                            />
                            <button
                              type="button"
                              onClick={() => {
                                remove(i);
                              }}
                              className="text-red-500 flex items-center gap-2 px-6 bg-primary/20 h-full border-left border-gray-200 top-0 right-0"
                            >
                              <FaTrash />
                            </button>
                          </div>
                        </div>
                      ))}

                      {arrayLength < 2 && (
                        <button
                          type="button"
                          onClick={() => setArrayLength((prev) => prev + 1)}
                          className="text-black cursor-pointer flex items-center justify-start  gap-3"
                        >
                          <span className="rounded-full flex items-center justify-center  size-5 bg-black">
                            <FaLink className="size-3 text-white" />
                          </span>
                          add social link
                        </button>
                      )}
                    </div>
                    <PryButton
                      type="button"
                      text={"Save"}
                      className="bg-primary/20 text-primary w-40 ml-auto mr-0"
                    />
                  </div>
                </div>
              </div>
            );
          })}

          <button
            type="button"
            onClick={() => push(createLineupMember())}
            className="w-full flex items-center cursor-pointer justify-center border-dashed border border-gray-300 gap-3 py-3 px-4 text-primary"
          >
            <HiMiniSquaresPlus className="size-6" />
            Add lineup member
          </button>
        </div>
      )}
    </FieldArray>
  );
};

export default LineupFields;
