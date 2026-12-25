import { Button, FieldError, Input, Label, TextField } from "@heroui/react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { api, setAuthToken } from "../api";
interface LoginForm {
  email: string;
  password: string;
}
const loginSchema = z.object({
  email: z.email("Enter a valid email"),
  password: z.string().min(1, "Password is required"),
});
export default function Login() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({ resolver: zodResolver(loginSchema) });
  async function onSubmit(data: LoginForm) {
    try {
      const response = await api.post("/users/signin", {
        login: data.email.trim(),
        password: data.password,
      });

      const token = response.data.data?.token;

      if (response.data.success && token) {
        setAuthToken(token);
        navigate("/home");
      } else {
        alert("Login failed");
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error.response) {
          alert("Login failed: " + error.response.status);
        } else {
          alert("Connection error: " + error.message);
        }
      } else {
        alert("Unexpected error");
      }
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
        <h1 className="text-3xl font-bold text-center text-blue-600">
          Welcome Back
        </h1>
        <p className="text-center text-gray-500 mt-2">Login to Connectly</p>
        <form
          noValidate
          method="post"
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-4 mt-6"
        >
          <TextField type="email" isInvalid={!!errors.email}>
            <Label>Email</Label>
            <Input placeholder="Enter Your email" autoComplete="username" {...register("email")} />
            <FieldError>{errors.email?.message}</FieldError>
          </TextField>
          <TextField type="password" isInvalid={!!errors.password}>
            <Label>Password</Label>

            <Input
              placeholder="Enter your password" autoComplete="current-password"
              {...register("password")}
            />

            <FieldError>{errors.password?.message}</FieldError>
          </TextField>
          <Button
            type="submit"
            isDisabled={isSubmitting}
            className="w-full mt-4"
          >
            {isSubmitting ? "Logging in..." : "Login"}
          </Button>
        </form>
        <p className="text-center mt-4 text-gray-500">
          Don't have an account?{" "}
          <Link to="/register" className="text-blue-600 font-semibold">
            Sign Up
          </Link>
        </p>
      </div>
    </main>
  );
}
