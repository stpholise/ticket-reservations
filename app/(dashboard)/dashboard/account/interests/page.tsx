"use client"
import PryButton from "@/components/buttons/PryButton";
import { Formik, Form } from "formik";
import * as Yup from 'yup';
import { FormikSelect } from "@/components/cell/FormInput";
const interests = [
    { value: '1', label: 'Interest 1' },
    { value: '2', label: 'Interest 2' },
    { value: '3', label: 'Interest 3' },
]

const page = () => {
    const initialValues = {
        interests: [],
    }
    const validationSchema = Yup.object().shape({
        interests: Yup.array().of(Yup.string()).required('Interests are required'),
    })
    return (
        <div>
            <div className="">
                <div className="">
                    <Formik
                        initialValues={initialValues}
                        onSubmit={() => console.log("submit")}
                    >
                        <Form className="flex flex-col gap-10 text-gray-700">
                            <h2 className="text-xl font-semibold text-black">Interests</h2>
                            <div className="md:grid-cols-1 grid gap-8">

                                <FormikSelect
                                    name="interest1"
                                    label="Category 1"
                                    placeholder="Choose a category"
                                    option={interests}
                                />
                                <FormikSelect
                                    name="interest2"
                                    label="Category 2"
                                    placeholder="Choose a category"
                                    option={interests}
                                />
                                <FormikSelect
                                    name="interest3"
                                    label="Category 3"
                                    placeholder="Choose a category"
                                    option={interests}
                                />
                            </div>
                        </Form>
                    </Formik>
                    <div className="flex justify-end">
                        <PryButton type="submit" className="w-full max-w-xs" text="Save" />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default page