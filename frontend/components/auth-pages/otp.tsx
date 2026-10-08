"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Card } from "../ui/card";

const Otp = () => {
  const [otp, setOtp] = useState<string[]>([
    "",
    "",
    "",
    "",
    "",
    "",
  ]);

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Focus first input when page loads
  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  // Handle OTP input
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number
  ) => {
    const value = e.target.value;

    // Only allow numbers
    if (!/^\d*$/.test(value)) return;

    // Take only the last digit
    const digit = value.slice(-1);

    const newOtp = [...otp];
    newOtp[index] = digit;

    setOtp(newOtp);

    // Move to next input
    if (digit && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // Handle backspace
  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number
  ) => {
    if (e.key === "Backspace") {
      if (otp[index]) {
        const newOtp = [...otp];
        newOtp[index] = "";
        setOtp(newOtp);
      } else if (index > 0) {
        inputRefs.current[index - 1]?.focus();

        const newOtp = [...otp];
        newOtp[index - 1] = "";
        setOtp(newOtp);
      }
    }

    // Move with arrow keys
    if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }

    if (e.key === "ArrowRight" && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // Handle paste
  const handlePaste = (
    e: React.ClipboardEvent<HTMLInputElement>
  ) => {
    e.preventDefault();

    const pastedData = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);

    if (!pastedData) return;

    const newOtp = Array(6).fill("");

    pastedData.split("").forEach((digit, index) => {
      newOtp[index] = digit;
    });

    setOtp(newOtp);

    // Focus next empty box or last box
    const nextIndex = Math.min(pastedData.length, 5);

    inputRefs.current[nextIndex]?.focus();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const otpValue = otp.join("");

    if (otpValue.length !== 6) {
      return;
    }

    console.log("OTP:", otpValue);

    // Add your API verification here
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
              Verify Your Email
            </h2>

            <p className="mx-auto mt-3 max-w-sm font-sans text-sm leading-6 text-neutral-500 sm:text-[15px]">
              We have sent a verification code to your email
              address. Please enter the 6-digit code below to
              continue.
            </p>

            <p className="mt-2 text-sm font-medium text-neutral-900">
              you@example.com
            </p>
          </div>

          {/* OTP Form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-6"
          >

            {/* OTP Inputs */}
            <div className="flex justify-center gap-2 sm:gap-3">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={(element) => {
                    inputRefs.current[index] = element;
                  }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(e, index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  onPaste={handlePaste}
                  className="h-12 w-11 rounded-[6px] border border-neutral-200 bg-neutral-50 text-center font-sans text-lg font-semibold text-neutral-900 outline-none transition-all duration-200 focus:border-primary focus:bg-white focus:ring-2 focus:ring-primary/20 sm:h-14 sm:w-12"
                  aria-label={`OTP digit ${index + 1}`}
                />
              ))}
            </div>

            {/* Resend */}
            <div className="text-center">
              <p className="text-sm text-neutral-500">
                Didn't receive the code?
              </p>

              <button
                type="button"
                className="mt-1 cursor-pointer text-sm font-medium text-primary hover:underline"
              >
                Resend code
              </button>
            </div>

            {/* Verify Button */}
            <button
              type="submit"
              disabled={otp.join("").length !== 6}
              className="h-11 w-full cursor-pointer rounded-[6px] bg-primary px-4 font-sans text-sm font-medium text-secondary transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-md active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
            >
              Verify & Continue
            </button>
          </form>

          {/* Back */}
          <div className="mt-6 flex justify-center">
            <a
              href="/login"
              className="flex items-center gap-1.5 text-sm font-medium text-neutral-500 transition-colors hover:text-neutral-900"
            >
              <ArrowLeft size={16} />
              Back
            </a>
          </div>

        </div>
      </Card>
    </div>
  );
};

export default Otp;

