import axios from "axios";
import { Alert, Label, TextInput } from "flowbite-react";
import { useContext, useState } from "react";
import * as z from "zod";

import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import ValidationError from "../../../components/shared/ValidationError/ValidationError";
import AppButton from "../../../components/shared/AppButton/AppButton";
import { HiInformationCircle } from "react-icons/hi";
import { AuthContext } from "../../../context/AuthContext";

const defaultValues = {
  email: "",
  password: "",
};

const schema = z.object({
  email: z.email({ message: "Invalid email address" }),
  password: z
    .string({ message: "Password must be a string" })
    .min(8, { message: "Password must be at least 8 characters long" })
    .regex(/^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/, {
      message:
        "Password must contain at least one uppercase letter, one lowercase letter, one number and one special character !",
    }),
});

export default function Login() {
  const navigate = useNavigate();
  const [apiError, setApiError] = useState(null);
  const { setToken } = useContext(AuthContext);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
  } = useForm({
    defaultValues: defaultValues,
    resolver: zodResolver(schema),
    mode: "onChange",
  });

  async function onSubmit(data) {
    try {
      const { data: response, statusText } = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/users/signin`,
        data
      );
      if (response.message === "success") {
        localStorage.setItem("token", response.token);
        setToken(response.token);
        navigate("/");
        setApiError(null);
      } else {
        throw new Error("Something went wrong Login failed", statusText);
      }
    } catch (error) {
      setApiError(error.response.data.error);
    }
  }
  return (
    <section className="py-12">
      <div className="container">
        <div className="max-w-lg mx-auto p-8 shadow-lg dark:bg-gray-800">
          <h1 className="text-center">Login</h1>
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
                type="email"
                placeholder="esraa@gmail.com"
                {...register("email")}
              />
              <ValidationError error={errors.email?.message} />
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
              {errors.password && (
                <ValidationError error={errors.password.message} />
              )}
            </div>
            <AppButton
              type="submit"
              isLoading={isSubmitting}
              disabled={!isValid}
            >
              Login
            </AppButton>
          </form>
        </div>
      </div>
    </section>
  );
}
