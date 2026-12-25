import axios from "axios";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Label, TextField, Input, Button, FieldError } from "@heroui/react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";

interface RegisterForm {
  name: string;
  username: string;
  email: string;
  dateOfBirth: string;
  gender: string;
  password: string;
  rePassword: string;
}
const registerSchema = z
  .object({
    name: z.string().trim().min(3, "Name must be at least 3 characters"),
    email: z.email("enter a valid email"),
    username: z
      .string()
      .trim()
      .toLowerCase()
      .regex(/^[a-z0-9_]{3,30}$/, "Enter a valid username"),
    password: z
      .string()
      .min(8, "At least 8 characters")
      .regex(/[A-Z]/, "Uppercase letter required")
      .regex(/[a-z]/, "Lowercase letter required")
      .regex(/[0-9]/, "Number required")
      .regex(/[#?!@$%^&*-]/, "Special character required"),
    rePassword: z.string().min(1, "Confirm your password"),
    dateOfBirth: z.string().min(1, "Data of Birth is Required"),
    gender: z.string().min(1, "Gender is required"),
  })
  .refine((data) => data.password === data.rePassword, {
    message: "Password do not match",
    path: ["rePassword"],
  });
export default function Register() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterForm>({ resolver: zodResolver(registerSchema) });
  async function onSubmit(data: RegisterForm) {
    try {
      const responce = await axios.post(
        "https://route-posts.routemisr.com/users/signup",
        data,
      );
      if (responce.data.success) {
        navigate("/login");
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        alert(error.response?.data?.message || "Registration failed");
      } else {
        alert("Somthing went wrong");
      }
    }
  }
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg ">
        <h1 className="text-3xl font-bold text-center text-blue-600">
          Creat Account
        </h1>
        <p className="text-center text-gray-500 mt-2">Join Connectly Today</p>
        <form
          noValidate
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-4 mt-6"
        >
          <TextField type="text" isInvalid={!!errors.name}>
            <Label>Full Name</Label>
            <Input placeholder="Enter Your Full name" {...register("name")} />
            <FieldError>{errors.name?.message}</FieldError>
          </TextField>
          <TextField type="text" isInvalid={!!errors.username}>
            <Label>Username</Label>

            <Input
              placeholder="Enter your username"
              {...register("username")}
            />

            <FieldError>{errors.username?.message}</FieldError>
          </TextField>
          <TextField type="email" isInvalid={!!errors.email}>
            <Label>Email</Label>
            <Input placeholder="Enter Your email " {...register("email")} />
            <FieldError>{errors.email?.message}</FieldError>
          </TextField>
          <div className="flex flex-col gap-2">
            <label htmlFor="dateOfBirth">Date of Birth</label>

            <input
              id="dateOfBirth"
              type="date"
              className="w-full rounded-xl border border-gray-300 p-3"
              {...register("dateOfBirth")}
            />

            <p className="text-sm text-red-500">
              {errors.dateOfBirth?.message}
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="gender">Gender</label>

            <select
              id="gender"
              className="w-full rounded-xl border border-gray-300 p-3"
              {...register("gender")}
            >
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>

            <p className="text-sm text-red-500">{errors.gender?.message}</p>
          </div>
          <TextField type="password" isInvalid={!!errors.password}>
            <Label>Enter Your password</Label>
            <Input
              placeholder="Enter Your password"
              autoComplete="new-password"
              {...register("password")}
            />
            <FieldError>{errors.password?.message}</FieldError>
          </TextField>
          <TextField type="password" isInvalid={!!errors.rePassword}>
            <Label>Repassword</Label>
            <Input
              placeholder="Confirm Your password"
              autoComplete="new-password"
              {...register("rePassword")}
            />
            <FieldError>{errors.rePassword?.message}</FieldError>
          </TextField>
          <Button
            type="submit"
            isDisabled={isSubmitting}
            className="w-full mt-4"
          >
            {isSubmitting ? "Creating..." : "Create Account"}
          </Button>
        </form>
        <p className="text-center mt-4 text-gray-500">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 font-semibold">
            Login
          </Link>
        </p>
      </div>
    </main>
  );
}
