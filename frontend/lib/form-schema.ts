import * as z from "zod";

//User Login
export const LoginSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Please enter a valid email address"),
  password: z
    .string()
    .min(6, {
      message: "Password must be at least 6 characters",
    })
    .refine((pw) => /[A-Z]/.test(pw), {
      message: "Password must include at least one uppercase letter",
    })
    .refine((pw) => /[a-z]/.test(pw), {
      message: "Password must include at least one lowercase letter",
    })
    .refine((pw) => /[0-9]/.test(pw), {
      message: "Password must include at least one number",
    })
    .refine((pw) => /[!@#$%^&*]/.test(pw), {
      message: "Password must include at least one special character",
    }),
});
export const EmailScheam = z.object({
  email: z.string().email({
    message: "Please enter a valid email address",
  }),
});

export const validHandle = (value: string) =>
  /^[a-z][a-z0-9_]{2,23}$/.test(value) && !/^user[0-9]+$/.test(value);

// User Register
export const RegisterSchema = z.object({
  fullname: z.string().trim().min(3, "Enter at least 3 characters").max(80),
  handle: z
    .string()
    .trim()
    .toLowerCase()
    .refine(
      (value) => !value || validHandle(value),
      "Use 3–24 letters, numbers or underscores. Start with a letter. IDs like user123 are reserved.",
    ),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Please enter a valid email address"),
  password: z
    .string()
    .min(6, {
      message: "Password must be at least 6 characters",
    })
    .refine((pw) => /[A-Z]/.test(pw), {
      message: "Password must include at least one uppercase letter",
    })
    .refine((pw) => /[a-z]/.test(pw), {
      message: "Password must include at least one lowercase letter",
    })
    .refine((pw) => /[0-9]/.test(pw), {
      message: "Password must include at least one number",
    })
    .refine((pw) => /[!@#$%^&*]/.test(pw), {
      message: "Password must include at least one special character",
    }),
});
