import { Check } from "lucide-react";
import Image from "next/image";
import React from "react";

const features = [
  "Unified inbox",
  "Smart notifications",
  "Quick access to your apps",
];

export const Control = () => {
  return (
    <div className="w-full py-12  px-2">
      <div className="max-w-7xl mx-auto w-full ">
        <div className="grid grid-cols-1 sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-6 place-items-center">
          {/* Left side */}
          <div className="p-2 w-full">
            <h1 className="text-sm text-primary font-sans font-medium uppercase">
              One Workspace
            </h1>

            <div className="mt-6 flex flex-col gap-2.5">
              <h2 className="text-[21px] max-w-[28rem] sm:text-4xl font-semibold font-sans text-left">
                Your entire digital world,{" "}
                <span className="text-primary">in one place</span>
              </h2>
              <p className="text-left text-[14px] text-neutral-600 font-sans max-w-xs">
                See your messages, meetings, emails and connected applications
                without constantly switching tabs.
              </p>
            </div>

            <div className="py-8 mt-4 flex flex-col gap-3 justify-start items-start">
              {features.map((feature) => (
                <div key={feature} className="flex gap-2.5 items-center">
                  <span className="w-4.5 h-4.5 bg-primary/80 border border-primary/60 text-white rounded-full flex items-center justify-center">
                    <Check size={14} />
                  </span>
                  <p className="text-[12.5px] font-medium font-sans text-neutral-800">
                    {feature}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right side */}
          <div className="w-full p-0">
            <div className="relative mt-6 w-full aspect-[16/10] sm:aspect-video sm:scale-110 sm:origin-left">
              <Image
                src="/images/dashbord.png"
                alt="Omnify dashboard"
                fill
                priority
                sizes="(max-width: 640px) 100vw, 60vw"
                className="object-contain object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
