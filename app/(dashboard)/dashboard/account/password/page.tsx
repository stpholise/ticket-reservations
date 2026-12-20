'use client'
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { FormikPasswordInput } from '@/components/cell/FormInput';
import PryButton from '@/components/buttons/PryButton';

const page = () => {
    const initialValues = {
        password: '',
        confirmPassword: '',
    }
    const validationSchema = Yup.object().shape({
        password: Yup.string().required('Password is required'),
        confirmPassword: Yup.string().required('Confirm password is required'),
    })
    return (
        <div className="">
            <Formik
                initialValues={initialValues}
                onSubmit={() => console.log("submit")}
            >
                <Form className="flex flex-col gap-10 text-gray-700">
                    <h2 className="text-xl font-semibold text-black">Set Password</h2>
                    <div className="md:grid-cols-2 grid gap-8">
                        <FormikPasswordInput
                            name="old_password"
                            label="Old password"
                            required={true}
                            placeholder="Old password"
                        />
                        <FormikPasswordInput
                            required={true}
                            name="new_password"
                            label="New password"
                            placeholder="New password"
                        />
                        <FormikPasswordInput
                            required={true}
                            name="confirm_password"
                            label="Confirm new password"
                            placeholder="Confirm new password"
                        />
                    </div>
                    <PryButton text='save' className='max-w-xs' />
                </Form>
            </Formik>
        </div>
    )
}

export default page