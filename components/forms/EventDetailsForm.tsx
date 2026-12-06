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
import { FaFacebookF, FaXTwitter, FaInstagram } from "react-icons/fa6";
import LineupFields from "./LineupFields";

import { EventFormValues } from "@/types";
import FormikTiptap from "../richTextEditor/FormikTipTap";
import { useRouter } from "next/navigation";

export const initialEventValues: EventFormValues = {
  eventName: "",
  eventDescription: "",

  eventCountry: "",
  eventLocation: "",

  eventFormat: "",
  eventCategories: [],

  eventSchedule: "",
  eventTimeZone: "",

  startDate: "",
  startTime: "",
  startPeriod: "",

  endDate: "",
  endTime: "",
  endPeriod: "",

  lineupTitle: "",
  lineup: [],

  socialDetails: {
    facebook: "",
    xTwitter: "",
    instagram: "",
  },
};

const EventDetailsForm = ({setCurrentStep} : {setCurrentStep: (val:number) => void}) => {
  const router = useRouter();

  return (
    <div className="flex flex-col gap-4 py-4 text-gray-500 w-full ">
      <div className="">
        <h1 className="text-2xl font-black text-black">Hi User,</h1>
        <p className="">Let&#39;s start with the basics.</p>
      </div>
      <Formik
        initialValues={initialEventValues}
        onSubmit={(values) => {
          console.log(values);
          setCurrentStep(1)
        }}
      >
        {({ isValidating,  resetForm, dirty, isValid }) => (
          <Form>
            <div className="flex flex-col gap-5 ">
              <h3 className="text-lg font-semibold text-black mt-6 md:mt-8">
                {" "}
                Event details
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
                  <span className="text-red-500">*</span> Event Description
                </label>
                <FormikTiptap name="eventDescription" />
              </div>
              <h3 className="text-lg font-semibold text-black mt-6 md:mt-8">
                {" "}
                Event location
              </h3>
              <div className="">
                <FormikSelect
                  name="eventCountry"
                  label="Country"
                  placeholder="Select your event location"
                  option={Locations}
                  required={true}
                />
              </div>

              <FormInput
                type="text"
                name="eventLocation"
                label="Location of event"
                required={true}
                placeholder="Enter your event location"
              />
              <h3 className="text-lg font-semibold text-black mt-6 md:mt-8">
                {" "}
                Event format
              </h3>
              <FormikSelect
                name="eventFormat"
                label="What does your event feel like?"
                placeholder="Select "
                option={eventFormat}
                required={true}
              />

              <h3 className="text-lg font-semibold text-black mt-6 md:mt-8">
                {" "}
                Event Categories
              </h3>
              <FormikMultiSelect
                name="eventFormat"
                label="What's the event about? Pick up to 2 categories that describe it best."
                placeholder="Select "
                option={eventFormat}
                required={true}
              />

              <h3 className="text-lg font-semibold text-black mt-6 md:mt-8">
                {" "}
                Event schedule
              </h3>
              <FormikSelect
                name="eventFormat"
                label="What does your event feel like?"
                placeholder="Select "
                option={eventFormat}
                required={true}
              />
              <FormikSelect
                name="eventTimeZone"
                label="Choose a time zone"
                placeholder="Select "
                option={eventFormat}
                required={true}
              />

              <DateAndTimeSelector
                dateName="startDate"
                timeName="startTime"
                periodName="startPeriod"
                label="Start date"
                placeholder="AM/PM"
                required
              />

              <DateAndTimeSelector
                dateName="endDate"
                timeName="endTime"
                periodName="endPeriod"
                label="End date"
                placeholder="AM/PM"
                required
              />

              <h3 className="text-lg font-semibold text-black mt-6 md:mt-8">
                {" "}
                Event Lineup
              </h3>
              <p> Showcase speakers, headliners, artists of your event.</p>

              <LineupFields />

              <h3 className="text-lg font-semibold text-black mt-6 md:mt-8">
                {" "}
                Social Details
              </h3>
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
                <PryButton    disabled={!isValid || dirty || isValidating} type={"submit"} text="Continue" className="w-54  mx-0" />
              </div>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default EventDetailsForm;
