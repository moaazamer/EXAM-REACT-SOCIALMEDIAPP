import { Button } from "@heroui/react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { api, setAuthToken } from "../api";

interface PasswordForm {
  password: string;
  newPassword: string;
  confirmPassword: string;
}

export default function ChangePassword() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    getValues,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<PasswordForm>();

  async function onSubmit(data: PasswordForm) {
    try {
      const response = await api.patch("/users/change-password", {
        password: data.password,
        newPassword: data.newPassword,
      });

      if (response.data.success) {
        const token = response.data.data?.token;

        reset();

        if (token) {
          setAuthToken(token);
          alert("Password changed successfully");
        } else {
          delete api.defaults.headers.common.Authorization;
          alert("Password changed. Please login again.");
          navigate("/login");
        }
      } else {
        alert("Password change failed");
      }
    } catch {
      alert("Unable to change password. Check your login and password.");
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm p-6 mt-6">
      <h2 className="text-xl font-bold mb-5 text-gray-800">Change Password</h2>

      <form
        method="post"
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-4"
      >
        <input
          type="password"
          autoComplete="current-password"
          placeholder="Current Password"
          className="w-full border border-gray-300 rounded-xl p-3"
          {...register("password", {
            required: "Current password is required",
          })}
        />

        <p className="text-red-500 text-sm">{errors.password?.message}</p>

        <input
          type="password"
          autoComplete="new-password"
          placeholder="New Password"
          className="w-full border border-gray-300 rounded-xl p-3"
          {...register("newPassword", {
            required: "New password is required",
            pattern: {
              value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[#?!@$%^&*-]).{8,}$/,
              message:
                "Use 8+ characters, uppercase, lowercase, number and symbol",
            },
            validate: (value) =>
              value !== getValues("password") ||
              "New password must be different",
          })}
        />

        <p className="text-red-500 text-sm">{errors.newPassword?.message}</p>

        <input
          type="password"
          autoComplete="new-password"
          placeholder="Confirm New Password"
          className="w-full border border-gray-300 rounded-xl p-3"
          {...register("confirmPassword", {
            required: "Confirm your password",
            validate: (value) =>
              value === getValues("newPassword") || "Passwords do not match",
          })}
        />

        <p className="text-red-500 text-sm">
          {errors.confirmPassword?.message}
        </p>

        <Button type="submit" isDisabled={isSubmitting} className="w-full">
          {isSubmitting ? "Updating..." : "Change Password"}
        </Button>
      </form>
    </div>
  );
}
