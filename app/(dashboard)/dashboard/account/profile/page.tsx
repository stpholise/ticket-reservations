"use client"
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import FormInput from '@/components/cell/FormInput';
import PryButton from '@/components/buttons/PryButton';

const page = () => {

  const validationSchema = Yup.object().shape({
    fname: Yup.string().required('First name is required'),
    lname: Yup.string().required('Last name is required'),
    mname: Yup.string().required('Middle name is required'),
    email: Yup.string().email('Invalid email address').required('Email is required'),
    phone: Yup.string().required('Mobile number is required'),
  })
  const initialValues = {
    fname: '',
    lname: '',
    mname: '',
    email: '',
    phone: '',

  }
  return (
    <div>

      <div className="">
        <Formik
          initialValues={initialValues}
          onSubmit={() => console.log("submit")}
        >
          <Form className="flex flex-col gap-10">
            <h2 className="text-xl font-semibold text-black">Personal details</h2>
            <div className="md:grid-cols-2 grid gap-8">
              <FormInput
                required

                name="fname"
                label="First name"
                placeholder="First name"

              />
              <FormInput
                required
                name="lname"
                label="Last name"
                placeholder="Last name"
              />
              <FormInput
                name="mname"
                label="Middle name"
                placeholder="Middle name"
              />
              <FormInput
                required

                name="email"
                label="Primary email address"
                placeholder="Email"
              />
              <FormInput
                required

                name="phone"
                label="Mobile number"
                placeholder="Mobile number"
              />
            </div>
            <div className="flex justify-end">
              <PryButton type="submit" className="w-full max-w-xs" text="Save" />
            </div>
          </Form>
        </Formik>
      </div>

    </div>
  )
}

export default page