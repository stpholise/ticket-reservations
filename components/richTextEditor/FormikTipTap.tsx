import { useField } from "formik";
import Tiptap from "./Tiptap";
import { Suspense } from "react";

interface FormikTiptapProps {
  name: string;
}

const FormikTiptap = ({ name }: FormikTiptapProps) => {
  const [field, meta, helpers] = useField<string>(name);

  return (
    <div>
      <Suspense>
        <Tiptap value={field.value} onChange={helpers.setValue} />
      </Suspense>

      {meta.touched && meta.error && (
        <p className="text-sm text-red-500 mt-1">{meta.error}</p>
      )}
    </div>
  );
};

export default FormikTiptap;
