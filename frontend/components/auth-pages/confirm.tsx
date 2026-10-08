"use client";

import { useState } from "react";
import { Eye, EyeOff, LockKeyhole, ArrowLeft } from "lucide-react";
import { Card } from "../ui/card";

const NewPassword = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const passwordsMatch =
    password.length > 0 &&
    confirmPassword.length > 0 &&
    password === confirmPassword;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      return;
    }

    console.log("Password reset successfully");

    // Add your API call here
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-8 sm:px-6 lg:px-8">
      <Card className="w-full max-w-md overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-sm">
        <div className="p-6 sm:p-8">

          {/* Logo */}
          <div className="mb-8 flex items-center gap-2">
            <div className="flex h-6 w-6 shrink-0 items-center justify-center overflow-hidden rounded-[7px] border border-primary bg-primary">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="text-background"
              >
                <path
                  stroke="none"
                  d="M0 0h24v24H0z"
                  fill="none"
                />

                <path d="M12 2c5.523 0 10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2m0 5a3 3 0 0 0-3 3v4a3 3 0 0 0 6 0v-4a3 3 0 0 0-3-3m0 2a1 1 0 0 1 1 1v4a1 1 0 0 1-2 0v-4a1 1 0 0 1 1-1" />
              </svg>
            </div>

            <h1 className="text-lg font-semibold tracking-[-0.03em] text-neutral-900">
              Omnify
            </h1>
          </div>

          {/* Header */}
          <div className="mb-8 text-center">
            <h2 className="font-sans text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
              Create New Password
            </h2>

            <p className="mx-auto mt-3 max-w-sm font-sans text-sm leading-6 text-neutral-500 sm:text-[15px]">
              Create a strong new password for your account. Make sure
              your new password is different from your previous password.
            </p>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            {/* New Password */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="password"
                className="px-0.5 font-sans text-sm font-medium text-neutral-700"
              >
                New password
              </label>

              <div className="relative">
                <LockKeyhole
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400"
                />

                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter new password"
                  autoComplete="new-password"
                  className="h-11 w-full rounded-[6px] border border-neutral-200 bg-neutral-50 pl-10 pr-11 font-sans text-sm text-neutral-900 outline-none transition-all duration-200 placeholder:text-neutral-400 focus:border-primary focus:bg-white focus:ring-2 focus:ring-primary/20"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-neutral-400 transition-colors hover:text-neutral-700"
                  aria-label={
                    showPassword
                      ? "Hide password"
                      : "Show password"
                  }
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="confirmPassword"
                className="px-0.5 font-sans text-sm font-medium text-neutral-700"
              >
                Confirm password
              </label>

              <div className="relative">
                <LockKeyhole
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400"
                />

                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={
                    showConfirmPassword
                      ? "text"
                      : "password"
                  }
                  value={confirmPassword}
                  onChange={(e) =>
                    setConfirmPassword(e.target.value)
                  }
                  placeholder="Confirm new password"
                  autoComplete="new-password"
                  className={`h-11 w-full rounded-[6px] border bg-neutral-50 pl-10 pr-11 font-sans text-sm text-neutral-900 outline-none transition-all duration-200 placeholder:text-neutral-400 focus:bg-white focus:ring-2 ${
                    confirmPassword.length > 0 &&
                    !passwordsMatch
                      ? "border-red-400 focus:border-red-400 focus:ring-red-400/20"
                      : passwordsMatch
                        ? "border-green-500 focus:border-green-500 focus:ring-green-500/20"
                        : "border-neutral-200 focus:border-primary focus:ring-primary/20"
                  }`}
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(
                      !showConfirmPassword
                    )
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-neutral-400 transition-colors hover:text-neutral-700"
                  aria-label={
                    showConfirmPassword
                      ? "Hide password"
                      : "Show password"
                  }
                >
                  {showConfirmPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>

              {/* Password mismatch message */}
              {confirmPassword.length > 0 &&
                !passwordsMatch && (
                  <p className="text-xs text-red-500">
                    Passwords do not match.
                  </p>
                )}

              {/* Password match message */}
              {passwordsMatch && (
                <p className="text-xs text-green-600">
                  Passwords match.
                </p>
              )}
            </div>

            {/* Password Requirements */}
            <div className="rounded-lg bg-neutral-50 p-3">
              <p className="mb-2 text-xs font-medium text-neutral-700">
                Password should contain:
              </p>

              <ul className="space-y-1 text-xs text-neutral-500">
                <li>• At least 8 characters</li>
                <li>• At least one uppercase letter</li>
                <li>• At least one number</li>
                <li>• At least one special character</li>
              </ul>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={
                !password ||
                !confirmPassword ||
                password !== confirmPassword
              }
              className="h-11 w-full cursor-pointer rounded-[6px] bg-primary px-4 font-sans text-sm font-medium text-secondary transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-md active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
            >
              Reset Password
            </button>
          </form>

          {/* Back */}
          <div className="mt-6 flex justify-center">
            <a
              href="/login"
              className="flex items-center gap-1.5 text-sm font-medium text-neutral-500 transition-colors hover:text-neutral-900"
            >
              <ArrowLeft size={16} />
              Back to Login
            </a>
          </div>

        </div>
      </Card>
    </div>
  );
};

export default NewPassword;