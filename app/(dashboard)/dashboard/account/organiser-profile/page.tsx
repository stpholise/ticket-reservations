"use client";
import { useState, useEffect, ChangeEvent, useRef } from "react";
import Image from "next/image";
import { BiSolidUser } from "react-icons/bi";
import FormInput, {
  SocialLinks,
  FormikAreaInput,
} from "@/components/cell/FormInput";
import { Formik, Form } from "formik";
import {
  FaFacebook,
  FaLink,
  FaInstagram,
  FaAt,
  FaTiktok,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import PryButton from "@/components/buttons/PryButton";

const initialValues = {
  username: "",
  displayName: "",
  contactEmail: "",
  about: "",
};

const Page = () => {
  const [isImageHovered, setIsImageHovered] = useState<boolean>(false);
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const handleTriggerUpload = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];

    if (!selectedFile) return;

    if (selectedFile) {
      setFile(selectedFile);

      const url = URL.createObjectURL(selectedFile);
      setPreviewUrl(url);
    }
  };

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);
  return (
    <div>

      <div>
        <div className="">
          <Formik
            initialValues={initialValues}
            onSubmit={() => console.log("submit")}
          >
            <Form className="flex flex-col gap-10">
              <h2 className="text-xl font-semibold text-black">Organiser Profile</h2>
              <div className="md:grid-cols-[1fr_6fr] grid gap-10">
                <div
                  className="p-4  relative rounded-full size-40 bg-gray-200 shadow-sm text-gray-600 flex items-center justify-center"
                  onMouseEnter={() => setIsImageHovered(true)}
                  onMouseLeave={() => setIsImageHovered(false)}
                >
                  <input
                    type="file"
                    accept="image/*"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  {isImageHovered && (
                    <div
                      role="button"
                      onClick={handleTriggerUpload}
                      className="absolute inset-0  z-10 w-full p-4 flex items-center justify-center bg-black/50  rounded-full "
                    >
                      <p className="border-gray-100 cursor-pointer rounded-md p-2 border-2 w-full text-white font-medium">
                        Change Image
                      </p>
                    </div>
                  )}

                  {previewUrl ? (
                    <div className="">
                      <Image
                        src={previewUrl}
                        alt="Preview"
                        className="max-w-xs w-40 h-40 object-cover rounded-full "
                        width={150}
                        height={150}
                        unoptimized
                      />
                    </div>
                  ) : (
                    <BiSolidUser className="size-12" />
                  )}
                </div>
                <div className="flex flex-col gap-6">
                  <SocialLinks
                    Icon={FaAt}
                    placeholder="Your username"
                    name="username"
                    type="text"
                  />
                  <FormInput
                    required
                    name="display_name"
                    label="Display name"
                    placeholder="Display name"
                  />

                  <FormInput
                    name="email_address"
                    label="Contact email address"
                    placeholder="Contact email address"
                  />
                  <FormikAreaInput
                    required
                    name="about"
                    label="About"
                    placeholder="Tell your audience about yourself"
                  />
                </div>
              </div>
              <div className="flex justify-end flex-col gap-6">
                <h2 className="text-xl font-semibold text-black">Social Details</h2>

                <SocialLinks
                  Icon={FaLink}
                  placeholder="Your website URL"
                  name="website"
                  type="url"
                />
                <div className=" md:grid-cols-2 grid gap-6">
                  <SocialLinks
                    Icon={FaInstagram}
                    placeholder="Your Instagram Handle"
                    name="instagram"
                    type="url"
                  />
                  <SocialLinks
                    Icon={FaXTwitter}
                    placeholder="Your Instagram Handle"
                    name="instagram"
                    type="url"
                  />
                  <SocialLinks
                    Icon={FaFacebook}
                    placeholder="Facebook"
                    name="facebook"
                    type="url"
                  />
                  <SocialLinks
                    Icon={FaTiktok}
                    placeholder="Facebook"
                    name="facebook"
                    type="url"
                  />
                </div>
                <PryButton type="submit"
                  className="w-full max-w-xs" text="Save" />

              </div>
            </Form>
          </Formik>
        </div>
      </div>
    </div>
  );
};

export default Page;
