"use client";
import { OmnifyLogo } from "@/components/ui/omnify-logo";
import { Mail } from "lucide-react";
import { Card } from "../ui/card";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { BACKENDAPI } from "@/types/url";
import { useForm } from "react-hook-form";
import { EmailScheam } from "@/lib/form-schema";

export const ForgotPassword = () => {
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const form = useForm<z.output<typeof EmailScheam>>({
    resolver: zodResolver(EmailScheam),
    defaultValues: {
      email: "",
    },
  });
  // Handle Email
  const onSubmit = async (data: z.output<typeof EmailScheam>) => {
    try {
      const res = await fetch(`${BACKENDAPI}/api/v1/forget-password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await res.json();
      console.log("Result", result);
      if (!res.ok) {
      }
      router.push("/verify-otp");
    } catch (error) {
      console.error("Login error:", error);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-8 sm:px-6 lg:px-8">
      <Card className="w-full max-w-md overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-sm">
        {/* Content */}
        <div className="p-6 sm:p-8">
          {/* Logo */}
          <div className="mb-8 text-[22px]"><OmnifyLogo /></div>

          {/* Header */}
          <div className="mb-8 text-center">
            <h1 className="font-sans text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
              Forgot Password?
            </h1>

            <p className="mx-auto mt-3 max-w-sm font-sans text-sm leading-6 text-neutral-500 sm:text-[15px]">
              Enter the email or number associated with your account and we will
              send you a verification code to reset your password.
            </p>
          </div>

          {/* Form */}
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex flex-col gap-4 py-6"
          >
            {/* Email */}
            <div className="flex flex-col gap-1">
              <label
                htmlFor="email"
                className="px-0.5 font-sans text-sm font-medium text-neutral-600"
              >
                Email address
              </label>

              <div className="relative w-full">
                <Mail
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                />

                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  {...form.register("email")}
                  className="h-10 w-full rounded-[6px] border border-neutral-200 bg-neutral-50 pl-10 pr-3 font-sans text-sm text-neutral-600 outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>

              {form.formState.errors.email && (
                <p className="text-xs text-red-500 font-sans">
                  {form.formState.errors.email.message}
                </p>
              )}
            </div>

            {/* Forgot Password + Submit */}
            <div className="mt-2 flex flex-col gap-2.5">
              <button
                type="submit"
                disabled={loading}
                className="w-full cursor-pointer rounded-[6px] bg-primary py-2 text-center font-sans font-medium text-secondary transition-all duration-300 ease-in-out hover:bg-primary/80 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Signing in..." : "Sign in"}
              </button>
            </div>
          </form>

          {/* Back to Login */}
          <div className="mt-6 text-center">
            <p className="font-sans text-sm text-neutral-500">
              Remember your password?{" "}
              <a
                href="/login"
                className="font-medium text-primary transition-colors hover:underline"
              >
                Sign in
              </a>
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};
