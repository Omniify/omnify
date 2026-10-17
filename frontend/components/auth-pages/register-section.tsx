"use client";

import { Card } from "@/components/ui/card";
import { Eye, EyeOff, Lock, Mail, User } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { RegisterSchema } from "@/lib/form-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { BACKENDAPI } from "@/types/url";
import AppSnackbar from "@/components/ui/appbars";
import type { AlertColor } from "@mui/material/Alert";

export const RegisterPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [open, setOpen] = useState(false);
  const [severity, setSeverity] = useState<AlertColor>("success");
  const router = useRouter();

  const form = useForm<z.output<typeof RegisterSchema>>({
    resolver: zodResolver(RegisterSchema),
    defaultValues: {
      fullname: "",
      email: "",
      password: "",
    },
  });

  const togglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  const onSubmit = async (data: z.output<typeof RegisterSchema>) => {
    setLoading(true);

    try {
      const response = await fetch(" http://localhost:8000/api/v1/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      if (response.ok && result.success) {
        setMessage(result.message);
        setOpen(true);

        form.reset();
        router.push("/login");
        return;
      }
      setMessage(result.message || "Login failed. Please try again.");
      setOpen(true);
    } catch (error) {
      console.error("Register  error:", error);
      setSeverity("error");
      setMessage("Unable to Connect to server ");
      setOpen(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Card className="mx-auto w-full rounded bg-transparent p-0 sm:rounded-[14px]">
        <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
          {/* Left Side */}
          <div className="relative hidden flex-col overflow-hidden px-6 py-6 sm:flex">
            {/* Logo */}
            <div className="flex items-center gap-1 tracking-tight">
              <div className="flex h-5.5 w-5.5 shrink-0 items-center justify-center overflow-hidden rounded-[7px] border border-primary bg-primary">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="text-background"
                >
                  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                  <path d="M12 2c5.523 0 10 4.477 10 10s-4.477 10-10 10s-10-4.477-10-10s4.477-10 10-10m0 5a3 3 0 0 0-3 3v4a3 3 0 0 0 6 0v-4a3 3 0 0 0-3-3m0 2a1 1 0 0 1 1 1v4a1 1 0 0 1-2 0v-4a1 1 0 0 1 1-1" />
                </svg>
              </div>

              <h1 className="text-[16px] font-semibold tracking-[-0.03em] text-neutral-900">
                Omnify
              </h1>
            </div>

            {/* Text */}
            <div className="pt-10">
              <h1 className="mt-1.5 flex flex-col font-sans text-4xl font-semibold leading-none tracking-tighter text-neutral-900">
                Connect everything
                <span className="text-3xl font-semibold text-primary">
                  Lose nothing
                </span>
              </h1>

              <p className="mt-4 max-w-sm font-sans text-sm text-neutral-600">
                One workspace for your application, conversation, calendar and
                workflows.
              </p>
            </div>

            {/* Image */}
            <div className="relative mt-6 min-h-70 flex-1 overflow-hidden">
              <Image
                src="/images/tools.png"
                alt="Omnify tools"
                fill
                priority
                sizes="(max-width: 1024px) 60vw, 800px"
                className="object-contain object-center"
              />
            </div>

            <div>
              <p className="font-sans text-[10px] font-medium text-neutral-600">
                @2026 Omnify
              </p>
            </div>
          </div>

          {/* Right Side */}
          <div className="bg-white px-2 py-6 sm:px-8">
            {/* Logo */}
            <div className="flex items-center gap-1 py-6 text-left tracking-tight">
              <div className="flex h-5.5 w-5.5 shrink-0 items-center justify-center overflow-hidden rounded-[7px] border border-primary bg-primary">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="text-background"
                >
                  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                  <path d="M12 2c5.523 0 10 4.477 10 10s-4.477 10-10 10s-10-4.477-10-10s4.477-10 10-10m0 5a3 3 0 0 0-3 3v4a3 3 0 0 0 6 0v-4a3 3 0 0 0-3-3m0 2a1 1 0 0 1 1 1v4a1 1 0 0 1-2 0v-4a1 1 0 0 1 1-1" />
                </svg>
              </div>

              <h1 className="font-sans text-[20px] font-semibold tracking-[-0.03em] text-neutral-900">
                Omnify
              </h1>
            </div>

            {/* Heading */}
            <div>
              <h1 className="font-sans text-left text-xl font-semibold tracking-tight text-neutral-900 sm:text-3xl">
                Create your account
              </h1>

              <p className="font-sans text-left text-[12px] leading-normal tracking-tight text-neutral-600 sm:text-sm">
                Start bringing everything together.
              </p>
            </div>

            {/* Form */}
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="flex flex-col gap-4 py-6"
            >
              {/* Full Name / Username */}
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="username"
                  className="px-0.5 font-sans text-sm font-medium text-neutral-600"
                >
                  Full Name
                </label>

                <div className="relative w-full">
                  <User
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  />

                  <input
                    id="username"
                    type="text"
                    placeholder="Full Name"
                    {...form.register("fullname")}
                    className="h-10 w-full rounded-[6px] border border-neutral-200 bg-neutral-50 pl-10 pr-3 font-sans text-sm text-neutral-600 outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                {form.formState.errors.fullname && (
                  <p className="text-xs text-red-500 font-sans">
                    {form.formState.errors.fullname.message}
                  </p>
                )}
              </div>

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
               autoComplete="email"
               {...form.register("email", {
               onChange: (event) => {
               const normalizedEmail = event.target.value.toLowerCase();

               form.setValue("email", normalizedEmail, {
               shouldValidate: true,
               shouldDirty: true,
               });
               },
              })}
               className="h-10 w-full rounded-[6px] border border-neutral-200 bg-neutral-50 pl-10 pr-3 font-sans text-sm text-neutral-600 outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
              </div>

               {form.formState.errors.email && (
               <p className="text-xs text-red-500 font-sans">
               {form.formState.errors.email.message}
              </p>
               )}
               
              </div>

              {/* Password */}
              <div className="mt-1 flex flex-col gap-1">
                <label
                  htmlFor="password"
                  className="px-0.5 font-sans text-sm font-medium text-neutral-600"
                >
                  Password
                </label>

                <div className="relative w-full">
                  <Lock
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  />

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    {...form.register("password")}
                    className="h-10 w-full rounded-[6px] border border-neutral-200 bg-neutral-50 pl-10 pr-10 font-sans text-sm text-neutral-600 outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />

                  <button
                    type="button"
                    onClick={togglePassword}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
                  </button>
                </div>

                {form.formState.errors.password && (
                  <p className="text-xs text-red-500">
                    {form.formState.errors.password.message}
                  </p>
                )}
              </div>

              {/* Create Account */}
              <div className="mt-2 flex flex-col gap-2.5">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full cursor-pointer rounded-[6px] bg-primary py-2 text-center font-sans font-medium text-secondary transition-all duration-300 ease-in-out hover:bg-primary/80 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? "Creating account..." : "Create account"}
                </button>
              </div>

              {/* Divider */}
              <div className="my-2 flex items-center gap-3">
                <div className="h-px flex-1 bg-neutral-500" />

                <span className="text-xs font-medium text-muted-foreground">
                  OR
                </span>

                <div className="h-px flex-1 bg-neutral-500" />
              </div>

              {/* Google */}
              <button
                type="button"
                className="flex w-full items-center justify-center gap-1 rounded-[6px] border-[1.5px] border-neutral-200 bg-neutral-50 py-1.5 text-center font-sans font-medium text-neutral-600 transition-all duration-300 ease-in-out"
              >
                <GoogleIcon />
                Continue with Google
              </button>

              {/* Login */}
              <div className="flex w-full items-center justify-center gap-2">
                <p className="font-sans text-sm tracking-tighter text-neutral-500">
                  Already have an account?{" "}
                  <Link
                    href="/login"
                    className="font-sans font-medium text-primary hover:underline"
                  >
                    Sign in
                  </Link>
                </p>
              </div>
            </form>
          </div>
        </div>
      </Card>
      <AppSnackbar
        open={open}
        severity={severity}
        message={message}
        onClose={() => setOpen(false)}
      />
    </>
  );
};

function GoogleIcon({
  size = 14,
  ...props
}: {
  size?: number;
} & React.SVGProps<SVGSVGElement>) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...props}>
      <path
        fill="#4285F4"
        d="M23.766 12.276c0-.818-.074-1.606-.212-2.364H12.24v4.474h6.482a5.54 5.54 0 0 1-2.402 3.632v3.017h3.887c2.276-2.098 3.56-5.187 3.56-8.76z"
      />

      <path
        fill="#34A853"
        d="M12.24 24c3.24 0 5.956-1.075 7.943-2.905l-3.887-3.017c-1.077.722-2.454 1.147-4.056 1.147-3.12 0-5.76-2.107-6.702-4.938H1.517v3.113C3.492 21.303 7.562 24 12.24 24z"
      />

      <path
        fill="#FBBC05"
        d="M5.538 14.287a7.216 7.216 0 0 1-.377-2.287c0-.793.136-1.564.377-2.287V6.6H1.517A11.99 11.99 0 0 0 .24 12c0 1.936.464 3.767 1.277 5.4l4.021-3.113z"
      />

      <path
        fill="#EA4335"
        d="M12.24 4.773c1.762 0 3.344.606 4.588 1.796l3.442-3.442C18.19 1.19 15.475 0 12.24 0 7.562 0 3.492 2.697 1.517 6.6l4.021 3.113c.942-2.831 3.582-4.94 6.702-4.94z"
      />
    </svg>
  );
}

export default RegisterPage;
