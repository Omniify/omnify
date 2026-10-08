import { Mail } from "lucide-react";
import { Card } from "../ui/card";

const Reset = () => {
  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-8 sm:px-6 lg:px-8">
      <Card className="w-full max-w-md overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-sm">
        
        {/* Content */}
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
              Forgot Password?
            </h2>

            <p className="mx-auto mt-3 max-w-sm font-sans text-sm leading-6 text-neutral-500 sm:text-[15px]">
              Enter the email or number associated with your account and we
              will send you a verification code to reset your password.
            </p>
          </div>

          {/* Form */}
          <form className="space-y-5">

            {/* Email */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="email"
                className="px-0.5 font-sans text-sm font-medium text-neutral-700"
              >
                Email address
              </label>

              <div className="relative w-full">
                <Mail
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400"
                />

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  className="h-11 w-full rounded-[6px] border border-neutral-200 bg-neutral-50 pl-10 pr-3 font-sans text-sm text-neutral-900 outline-none transition-all duration-200 placeholder:text-neutral-400 focus:border-primary focus:bg-white focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="h-11 w-full cursor-pointer rounded-[6px] bg-primary px-4 font-sans text-sm font-medium text-secondary transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-md active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
            >
              Continue
            </button>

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

export default Reset;