import * as Yup from "yup";

const socialLinkSchema = Yup.object({
  platform: Yup.string().required("Select a platform"),

  url: Yup.string()
    .required("Social link is required")
    .url("Enter a valid URL"),
});

const lineupSchema = Yup.object({
  name: Yup.string().trim().required("Name is required"),

  description: Yup.string()
    .trim()
    .required("Description is required"),

  role: Yup.string().required("Select a lineup role"),

  image: Yup.mixed<File>()
    .nullable()
    .required("Please upload an image")
    .test(
      "fileSize",
      "Image must not exceed 2MB",
      (file) => !file || file.size <= 2 * 1024 * 1024
    )
    .test(
      "fileType",
      "Only JPG, PNG and WEBP images are allowed",
      (file) =>
        !file ||
        ["image/jpeg", "image/png", "image/webp"].includes(file.type)
    ),

  socialLinks: Yup.array()
    .of(socialLinkSchema)
    .length(2, "Exactly two social links are required"),
});

export const eventSchema = Yup.object({
  eventName: Yup.string()
    .trim()
    .required("Event name is required")
    .max(100, "Event name cannot exceed 100 characters"),

  eventDescription: Yup.string()
    .required("Event description is required")
    .test(
      "not-empty",
      "Event description is required",
      (value) => {
        const text = value?.replace(/<[^>]*>/g, "").trim();
        return Boolean(text);
      }
    ),

  eventCountry: Yup.string().required("Select a country"),

  eventLocation: Yup.string()
    .trim()
    .required("Event location is required"),

  eventFormat: Yup.string().required("Select an event format"),

  eventCategories: Yup.array()
    .of(Yup.string().required())
    .min(1, "Select at least one category")
    .max(2, "You can select only two categories"),

  eventSchedule: Yup.string().required("Select an event schedule"),

  eventTimeZone: Yup.string().required("Select a time zone"),

  startDate: Yup.string().required("Start date is required"),

  startTime: Yup.string()
    .required("Start time is required")
    .matches(
      /^(0?[1-9]|1[0-2]):[0-5]\d$/,
      "Enter a valid time"
    ),

  startPeriod: Yup.string()
    .oneOf(["am", "pm"], "Select AM or PM")
    .required("Select AM or PM"),

  endDate: Yup.string()
    .required("End date is required")
    .test(
      "end-date",
      "End date cannot be before start date",
      function (value) {
        const { startDate } = this.parent;

        return !value || !startDate || value >= startDate;
      }
    ),

  endTime: Yup.string()
    .required("End time is required")
    .matches(
      /^(0?[1-9]|1[0-2]):[0-5]\d$/,
      "Enter a valid time"
    ),

  endPeriod: Yup.string()
    .oneOf(["am", "pm"], "Select AM or PM")
    .required("Select AM or PM"),

  lineupTitle: Yup.string().required("Select a lineup title"),

  lineup: Yup.array().of(lineupSchema),

  socialDetails: Yup.object({
    facebook: Yup.string().url("Enter a valid Facebook URL").nullable().defined(),
    xTwitter: Yup.string().url("Enter a valid X URL").nullable().defined(),
    instagram: Yup.string().url("Enter a valid Instagram URL").nullable().defined(),
  }),
});