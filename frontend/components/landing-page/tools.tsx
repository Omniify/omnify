import { BrainCircuit, Calendar, Check, Mail, MailCheck } from "lucide-react";
import Image from "next/image";
import React, { ReactNode } from "react";

interface PointsData {
  point: string;
  icon: ReactNode;
}
export const Tools = () => {
  const features: PointsData[] = [
    {
      point: "Messages &  Chats",
      icon: <Mail size={15} />,
    },
    {
      point: "Calendar & Meetings",
      icon: <Calendar size={15} />,
    },
    {
      point: "Email & Files",
      icon: <MailCheck size={15} />,
    },
    {
      point: "Apps & Integrations",
      icon: <BrainCircuit size={15} />,
    },
  ];
  return (
    <div id="integrations" className="w-full py-12 mt-4  px-2">
      <div className="max-w-7xl mx-auto w-full ">
        <div className="grid grid-cols-1  sm:grid-cols-2  gap-3">
          <div className="w-full p-1 text-left tracking-tighter leading-normal font-sans">
            <div className="relative mx-auto mt-6 w-full max-w-3xl  rounded-3xl bg-primary/10 h-full aspect-video overflow-hidden">
              <Image
                src="/images/tools.png"
                alt="Omnify dashboard"
                fill
                priority
                className=" object-contain"
              />
            </div>
          </div>
          <div className="p-2 w-full py-4 px-3 ">
            <div className="mt-6 flex flex-col gap-2.5">
              <h1 className="text-[12px] text-primary font-sans font-medium uppercase">
                Everythibg connected
              </h1>
              <h2 className="text-[21px] max-w-[24rem] sm:text-4xl font-semibold font-sans text-left">
                More than just apps.{" "}
                <span className="text-primary">It&apos;s your workflow</span>
              </h2>
              <p className="text-left  tracking-tighter text-[14px] text-neutral-600 font-sans max-w-sm">
                Onmnify keeps your communications, fits, calendar and tools in
                perfects sync so you can focus on what really matters.
              </p>
            </div>

            <div className="py-8  mt-4 flex  flex-col gap-4 justify-center  items-start">
              {features.map((feature, i) => (
                <div key={i} className="flex gap-2.5 items-center">
                  <span className="w-6 h-6 bg-primary/70 border border-primary/10 text-white rounded-full flex items-center justify-center">
                    {feature.icon}
                  </span>
                  <p className="text-[16px]  font-sans text-neutral-700">
                    {feature.point}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
