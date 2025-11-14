import { useState } from "react";
import { Alert, Datepicker, Label, Radio, TextInput } from "flowbite-react";
import { Controller, useForm } from "react-hook-form";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import ValidationError from "../../../components/shared/ValidationError/ValidationError";
import AppButton from "../../../components/shared/AppButton/AppButton";
import { HiInformationCircle } from "react-icons/hi";

const schema = z
  .object({
    email: z.email({ message: "Invalid email address" }),
    name: z
      .string({ message: "Name must be a string" })
      .min(2, { message: "Name must be at least 2 characters long" }),
    password: z
      .string({ message: "Password must be a string" })
      .min(8, { message: "Password must be at least 8 characters long" })
      .regex(/^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/, {
        message:
          "Password must contain at least one uppercase letter, one lowercase letter, one number and one special character !",
      }),
    rePassword: z
      .string({ message: "Password must be a string" })
      .min(8, { message: "Repassword must be at least 8 characters long" })
      .regex(/^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/, {
        message:
          "Password must contain at least one uppercase letter, one lowercase letter, one number and one special character !",
      }),
    dateOfBirth: z
      .string({ message: "Data must be a string" })
      .regex(/^\d{2}-\d{2}-\d{4}$/, {
        message: "Date must match this 11-08-2025",
      }),
    gender: z.literal(["male", "female"], {
      message: "Please select a gender",
    }),
  })
  .refine((data) => data.password === data.rePassword, {
    message: "Passwords not matched",
    path: ["rePassword"],
  });

export default function Register() {
  const navigate = useNavigate();
  const [apiError, setApiError] = useState(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
    control,
  } = useForm({
    defaultValues: {
      email: "",
      name: "",
      password: "",
      rePassword: "",
      dateOfBirth: "",
      gender: "",
    },
    resolver: zodResolver(schema),

    mode: "onChange",
  });

  async function onSubmit(data) {

    try {
      const { data: response, statusText } = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/users/signup`,
        data
      );
      if (response.message === "success") {
        navigate("/login");
        setApiError(null);
      } else {
        throw new Error("Something went wrong Register falied", statusText);
      }
    } catch (error) {
      setApiError(error.response.data.error);
    }
  }

  return (
    <section className="py-12">
      <div className="container">
        <div className="max-w-lg mx-auto p-8 shadow-lg dark:bg-gray-800">
          <h1 className="text-center">Register</h1>
          {apiError && (
            <Alert className="my-4" color="failure" icon={HiInformationCircle}>
              {apiError}
            </Alert>
          )}
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-4"
          >
            {/************************************* Email *************************************/}
            <div>
              <div className="mb-2 block">
                <Label htmlFor="email">Your email</Label>
              </div>
              <TextInput
                id="email"
                type="text"
                placeholder="Esraa@gmail.com"
                {...register("email")}
              />
              <ValidationError error={errors.email?.message} />
            </div>

            {/************************************* Name *************************************/}
            <div>
              <div className="mb-2 block">
                <Label htmlFor="name">Your name</Label>
              </div>
              <TextInput
                id="name"
                type="text"
                placeholder="Esraa Osama"
                {...register("name")}
              />
              {errors.name && <ValidationError error={errors.name.message} />}
            </div>

            {/************************************* Password *************************************/}
            <div>
              <div className="mb-2 block">
                <Label htmlFor="password">Your password</Label>
              </div>
              <TextInput
                id="password"
                type="password"
                placeholder="**********"
                {...register("password")}
              />
              <ValidationError error={errors.password?.message} />
            </div>

            {/************************************* Confirm Password *************************************/}
            <div>
              <div className="mb-2 block">
                <Label htmlFor="rePassword">Confirm password</Label>
              </div>
              <TextInput
                id="rePassword"
                type="password"
                placeholder="**********"
                {...register("rePassword")}
              />
              {errors.rePassword && (
                <ValidationError error={errors.rePassword.message} />
              )}
            </div>

            {/************************************* Date Of Birth *************************************/}
            <div>
              <div className="mb-2 block">
                <Label htmlFor="dateOfBirth">Date Of Birth</Label>
              </div>

              <Controller
                render={({ field }) => (
                  <Datepicker
                    {...field}
                    value={field.value ? new Date(field.value) : new Date()}
                    onChange={(date) => {
                      if (date) {
                        const formattedDate = new Date(date)
                          .toLocaleDateString("en-US", {
                            day: "2-digit",
                            month: "2-digit",
                            year: "numeric",
                          })
                          .replaceAll("/", "-");
                        return field.onChange(formattedDate);
                      }
                    }}
                  />
                )}
                name="dateOfBirth"
                control={control}
              />
              <ValidationError error={errors.dateOfBirth?.message} />
            </div>

            {/************************************* Gender *************************************/}
            <div>
              <div className="mb-2 block">
                <Label htmlFor="gender">Gender</Label>
              </div>
              <div className="flex max-w-md flex-col gap-4">
                <div className="flex items-center gap-2">
                  <Radio id="female" value="female" {...register("gender")} />
                  <Label htmlFor="female">Female</Label>
                </div>
                <div className="flex items-center gap-2">
                  <Radio id="male" value="male" {...register("gender")} />
                  <Label htmlFor="male">Male</Label>
                </div>
              </div>
              {errors.gender && (
                <ValidationError error={errors.gender.message} />
              )}
            </div>

            <AppButton
              type="submit"
              disabled={!isValid}
              isLoading={isSubmitting}
            >
              Register
            </AppButton>
          </form>
        </div>
      </div>
    </section>
  );
}
