"use client"
import { Field, ErrorMessage, useField } from "formik";
import Select, { MultiValue, StylesConfig } from "react-select";
import { IconType } from "react-icons";
import { RiSearch2Line } from "react-icons/ri";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa6";
import { useState } from "react";

import clsx from "clsx";
import type { ComponentType, SVGProps } from "react";

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

interface FormInputProps {
  name: string;
  label: string;
  placeholder?: string;
  type?: string;
  required?: boolean;
}

interface DateAndTimeSelectorProps {
  dateName: string;
  timeName: string;
  periodName: string;
  label: string;
  placeholder?: string;
  required?: boolean;
  minDate?: string;
}

interface Option {
  label: string;
  value: string;
}
interface FormikSelectProps {
  name: string;
  label: string;
  placeholder?: string;
  option?: Option[];
  required?: boolean;
}

const periodOptions: Option[] = [
  { label: "AM", value: "am" },
  { label: "PM", value: "pm" },
];

const periodStyles: StylesConfig<Option, false> = {
  control: (base) => ({
    ...base,
    minHeight: "44px",
    height: "44px",
    borderRadius: "6px",
    borderColor: "#d1d5db",
    boxShadow: "none",
    "&:hover": {
      borderColor: "#9ca3af",
    },
  }),
};

const FormInput = ({
  name,
  label,
  placeholder,
  type = "text",
  required = false,
}: FormInputProps) => {
  return (
    <div className="flex flex-col gap-2 text-gray-700 ">
      <label htmlFor={name} className="text-gray-600 text-sm">
        {required && <span className="text-red-500">*</span>} {label}
      </label>

      <Field
        type={type}
        id={name}
        name={name}
        placeholder={placeholder}
        className="outline-none border border-gray-300 h-12 rounded-md p-2 w-full"
      />

      <ErrorMessage
        name={name}
        component="p"
        className="text-sm text-red-500"
      />
    </div>
  );
};

export const FormikAreaInput = ({
  name,
  label,
  placeholder,
  required = false,
}: FormInputProps) => {
  return (
    <div className="flex flex-col gap-2 text-gray-700">
      <label htmlFor={name} className="text-gray-600 text-sm">
        {required && <span className="text-red-500">*</span>} {label}
      </label>

      <Field
        as="textarea"
        id={name}
        name={name}
        placeholder={placeholder}
        className="outline-none border border-gray-300 rounded-md p-2 w-full h-40"
      />

      <ErrorMessage
        name={name}
        component="p"
        className="text-sm text-red-500"
      />
    </div>
  );
};

export const FormikSelect = ({
  name,
  label,
  placeholder,
  option,
  required = false,
}: FormikSelectProps) => {
  return (
    <div className="flex flex-col gap-2 ">
      <label htmlFor={name} className="text-gray-600 text-sm">
        {required && <span className="text-red-500">*</span>} {label}
      </label>

      <Field
        as="select"
        id={name}
        name={name}
        placeholder={placeholder}
        className="outline-none border border-gray-300 h-11 rounded-md p-2  w-full"
      >
        <option value="">
          {placeholder ? placeholder : "Select an option"}
        </option>
        {option?.map(({ value, label }) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </Field>
      <ErrorMessage
        name={name}
        component="p"
        className="text-sm text-red-500"
      />
    </div>
  );
};

export const FormikMultiSelect = ({
  name,
  label,
  placeholder,
  option = [],
  required = false,
}: FormikSelectProps) => {
  const [field, meta, helpers] = useField<string[]>(name);

  // Convert Formik's string[] into react-select's Option[]
  const selectedValues = option.filter((item) =>
    field.value?.includes(item.value),
  );

  const handleChange = (selectedOptions: MultiValue<Option>) => {
    const values = selectedOptions.map((item) => item.value);
    helpers.setValue(values);
  };

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name} className="text-gray-600 text-sm">
        {required && <span className="text-red-500">*</span>} {label}
      </label>

      <Select<Option, true>
        inputId={name}
        instanceId={`${name}-select`}
        isMulti
        name={name}
        options={option}
        value={selectedValues}
        placeholder={placeholder || "Select options"}
        onChange={handleChange}
        onBlur={() => helpers.setTouched(true)}
        className="w-full"
        classNamePrefix="react-select"
      />

      {meta.touched && meta.error && (
        <p className="text-sm text-red-500">{meta.error}</p>
      )}
    </div>
  );
};

export const DateAndTimeSelector = ({
  dateName,
  timeName,
  periodName,
  label,
  placeholder,
  required = false,
  minDate,
}: DateAndTimeSelectorProps) => {
  const [periodField, periodMeta, periodHelpers] = useField<string>(periodName);

  const selectedPeriod =
    periodOptions.find((item) => item.value === periodField.value) ?? null;

  return (
    <div className="flex flex-col gap-2 @container w-full ">
      <label className="text-gray-600 text-sm">
        {required && <span className="text-red-500">*</span>} {label}
      </label>

      <div
        className="grid grid-cols-1 @sm:grid-cols-[8fr_3fr_2fr]
     @sm:[grid-template-areas:'date_date_date'_'time_period_period'] gap-4"
      >
        {/* Date */}
        <div className="@sm:[grid-area:date] ">
          <Field
            type="date"
            id={dateName}
            name={dateName}
            min={minDate}
            placeholder={placeholder}
            className="outline-none border h-11 border-gray-300 rounded-md p-2 w-full"
          />
        </div>

        {/* Time */}
        <div className="@sm:[grid-area:time] ">
          <Field
            type="time"
            id={timeName}
            name={timeName}
            className="outline-none border h-11 border-gray-300 rounded-md p-2 w-full"
          />
        </div>

        {/* AM / PM */}
        <div className="@sm:[grid-area:period] ">
          <Select<Option, false>
            inputId={periodName}
            instanceId={`${periodName}-select`}
            options={periodOptions}
            value={selectedPeriod}
            placeholder={"AM/PM"}
            onChange={(selected) =>
              periodHelpers.setValue(selected?.value ?? "")
            }
            onBlur={() => periodHelpers.setTouched(true)}
            styles={periodStyles}
            className="w-full"
            classNamePrefix="react-select"
          />

          {periodMeta.touched && periodMeta.error && (
            <p className="text-sm text-red-500">{periodMeta.error}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default FormInput;

export const SocialLinks = ({
  Icon,
  placeholder,
  name,
  type = "url",
}: {
  Icon: IconType;
  placeholder: string;
  name: string;
  type?: string;
}) => {
  return (
    <div className="w-full flex items-center border border-gray-300 rounded-md h-12 text-gray-700">
      <div className="border-r border-gray-300 flex items-center justify-center h-full w-14">
        <Icon className="text-gray-500" />
      </div>
      <Field
        type={type}
        name={name}
        placeholder={placeholder}
        className={"p-2 outline-none w-full"}
      />
    </div>
  );
};

export const RadioList = ({
  Icon,
  name,
  option,
  value,
}: {
  Icon?: IconComponent;
  name: string;
  option: { value: string; label: string }[];
  value: string;
}) => {
  return (
    <div className="flex flex-col gap-4">
      {option.map((val) => {
        const isSelected = value === val.value;
        const inputId = `${name}-${val.value}`;
        return (
          <label
            key={val.value}
            htmlFor={inputId}
            className="flex gap-4 items-center cursor-pointer"
          >
            {/* custom radio circle */}
            <div
              className={clsx(
                "rounded-full size-6 flex items-center justify-center transition",
                isSelected ? "bg-primary" : "bg-white border border-gray-200",
              )}
            >
              {Icon && isSelected && <Icon className="size-4 text-white" />}
            </div>

            {/* native input, visually hidden but still functional/accessible */}
            <Field
              id={inputId}
              type="radio"
              name={name}
              value={val.value}
              className="sr-only"
            />

            <span>{val.label}</span>
          </label>
        );
      })}
    </div>
  );
};

export const SearchInput = ({ name }: { name: string }) => {
  return (
    <div className="border border-gray-200 rounded-md">
      <RiSearch2Line />
      <Field component={<div></div>} name={name} />
    </div>
  );
};


export const FormikPasswordInput = ({
  name,
  label,
  placeholder,
  required = false,
}: FormInputProps) => {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name} className="text-gray-600 text-sm">
        {required && <span className="text-red-500">*</span>} {label}
      </label>

      <div className="relative border border-gray-300 h-12 rounded-md">
        <Field
          type={showPassword ? "text" : "password"}
          name={name}
          placeholder={placeholder}
          className="outline-none h-full  p-2 w-full"
        />
        <button type="button" className="absolute right-2 top-1/2 -translate-y-1/2" onClick={() => setShowPassword(!showPassword)}>
          {showPassword ? <FaRegEyeSlash /> : <FaRegEye />}
        </button>
      </div>
      <ErrorMessage
        name={name}
        component="p"
        className="text-sm text-red-500"
      />
    </div>
  );
};