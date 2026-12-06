"use client";
import Logo from "@/components/cell/Logo";
import Image from "next/image";
import { Formik, Form, FormikHelpers } from "formik";
import { SigninValues } from "@/types";
import * as Yup from "yup";
import FormInput from "@/components/cell/FormInput";
import PryButton from "@/components/buttons/PryButton";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import Link from "next/link";

const Page = () => {
  const router = useRouter();
  const initialValue = {
    email: "",
    password: "",
  };

  const validationSchema = Yup.object({
    email: Yup.string()
      .email("Invalid email address")
      .required("Email is required"),
    password: Yup.string().required("Password is required"),
  });

  const handleSubmit = (
    values: SigninValues,
    { setSubmitting }: FormikHelpers<SigninValues>,
  ) => {
    try {
      console.log(values);

      // TODO: Authenticate the user with your API.

      toast.success("Sign in successful!");
      router.push("/");
    } catch {
      toast.error("Unable to sign in. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className=" flex text-gray-500 flex-row grid-cols-2 items-center justify-between ">
      <div className="py-14 p-6 flex flex-col gap-4 h-max w-full max-w-lg mx-auto   ">
        <Logo />
        <div className="">
          <h1 className=" mb-3 text-black text-2xl font-semibold ">
            Welcome back
          </h1>
          <p className="">Sign in to see your dashboard. </p>
        </div>
        <Formik
          onSubmit={handleSubmit}
          initialValues={initialValue}
          validationSchema={validationSchema}
          className=""
        >
          {({ isValid, isSubmitting, dirty }) => {
            return (
              <Form className="flex flex-col gap-4">
                <div className=" flex flex-col gap-4 ">
                  <FormInput
                    name="email"
                    label="Email address"
                    placeholder="Email address"
                    required
                  />
                  <FormInput
                    name="password"
                    label="Password"
                    placeholder="Password"
                    type="password"
                    required
                  />
                </div>
                <div className="w-full">
                  <PryButton
                    text="Sign in"
                    onClick={() => {
                      toast.success("Account created!");
                      router.push("/");
                    }}
                    disabled={!isValid || !dirty || isSubmitting}
                    className={
                      isValid && dirty && !isSubmitting
                        ? "min-w-1/2 bg-primary lg:max-w-1/2  cursor-pointer mb-2 mt-6"
                        : "min-w-1/2 bg-gray-200 text-gray-600 cursor-not-allowed mb-2 mt-6"
                    }
                  />
                  <p className="text-gray-600 font-medium">
                    Forget your password?{" "}
                    <Link href="/" className="text-red-500">
                      Reset it.
                    </Link>
                  </p>
                </div>
                <p className="text-gray-600 my-8">
                  {" "}
                  Not on TicketDays?{" "}
                  <Link href={"/signup"} className="text-red-500 ">
                    {" "}
                    Create an account.
                  </Link>
                </p>
              </Form>
            );
          }}
        </Formik>
      </div>
      <div className=" max-w-2xl w-full ">
        <Image
          src="/bg/bg-3686.avif"
          alt="signup"
          width={500}
          height={500}
          className="max-w-2xl w-full h-screen object-cover center fixed top-0 "
        />
      </div>
    </div>
  );
};

export default Page;
