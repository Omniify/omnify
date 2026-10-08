import type { Metadata } from "next";
import Reset from "@/components/auth-pages/reset";
import Otp from "@/components/auth-pages/otp";
import Confirm from "@/components/auth-pages/confirm";

export const metadata: Metadata = {
  title: "Not Found",
  description: "The page you are looking for does not exist.",
};
export default function NotFound() {
  return (
    <div>
      <Reset/>
      <Otp/>
      <Confirm/>
    </div>
  );
}
