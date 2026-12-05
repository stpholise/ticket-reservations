import { Field, ErrorMessage } from "formik";
interface FormikSelectProps {
  name: string;
  label: string;
  placeholder?: string;
  option?: [string, string][];
  required?: boolean;
}

const FormikSelect = ({
  name,
  label,
  placeholder,
  option,
  required = false,
}: FormikSelectProps) => {
  return (
    <div className="flex flex-col gap-2  ">
      <label htmlFor={name} className="text-gray-600 text-sm">
        {required && <span className="text-red-500">*</span>} {label}
      </label> 
      <Field
        as="select"
        id={name}
        name={name}
        placeholder={placeholder}
        className="outline-none border border-gray-300 rounded-md   p-2  w-full"
      >
        <option className="text-gray-300" value="">
          Select an option
        </option>
        {option?.map(([value, label]) => (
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

export default FormikSelect;
