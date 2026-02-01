"use client";

import { useState } from "react";
import { InputField, FormIcons, Button } from "@/components";
import { LoginRequest } from "../types";
import { useAuth } from "@/contexts/AuthContext";
import toast from "react-hot-toast";

interface LoginFormProps {
  onSubmit?: (data: LoginRequest) => Promise<void>;
  redirectTo?: string;
}

export function LoginForm({ onSubmit, redirectTo }: LoginFormProps) {
  const { login, isLoggingIn, error } = useAuth();
  const [values, setValues] = useState<LoginRequest>({
    userId: "",
    password: "",
  });
  const [formErrors, setFormErrors] = useState<string[]>([]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    // Clear errors when user types
    if (formErrors.length > 0) {
      setFormErrors([]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Basic validation
    const errors: string[] = [];
    if (!values.userId?.trim()) {
      errors.push("User ID is required");
    }
    if (!values.password?.trim()) {
      errors.push("Password is required");
    }

    if (errors.length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors([]);

    if (onSubmit) {
      await onSubmit(values);
    } else {
      const success = await login(values);
      if (!success && error) {
        toast.error(error);
      }
    }
  };

  return (
    <div className="col-span-12 lg:col-span-5 space-y-4 md:space-y-6">
      <div className="space-y-2 md:space-y-3">
        <h2 className="text-heading1 font-bricolage text-[#0A0A0A]">
          Login to your account
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3 md:space-y-4">
        <InputField
          type="text"
          placeholder="User Id"
          name="userId"
          value={values.userId}
          onChange={handleChange}
          icon={<FormIcons.Email />}
          disabled={isLoggingIn}
        />

        <InputField
          type="password"
          placeholder="Password"
          name="password"
          value={values.password}
          onChange={handleChange}
          icon={<FormIcons.Password />}
          showPasswordToggle={true}
          disabled={isLoggingIn}
        />

        {(formErrors.length > 0 || error) && (
          <div className="text-sm text-red-600">
            {formErrors.map((err, index) => (
              <div key={index}>{err}</div>
            ))}
            {error && !formErrors.includes(error) && <div>{error}</div>}
          </div>
        )}

        {/* <div className="text-right">
          <button
            type="button"
            className="font-sf-pro text-sm font-semibold text-[#38b566] hover:underline cursor-pointer"
          >
            Forgot Password?
          </button>
        </div> */}

        <Button
          type="submit"
          variant="primary"
          className="w-full rounded-full"
          size="md"
          disabled={isLoggingIn || !values.userId || !values.password}
          loading={isLoggingIn}
        >
          {isLoggingIn ? "Signing in..." : "Login"}
        </Button>
      </form>
    </div>
  );
}
