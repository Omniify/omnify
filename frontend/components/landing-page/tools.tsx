import { MessageCircle } from "lucide-react";
import Image from "next/image";
import React from "react";

export const Tools = () => {
  return (
    <div className="w-full py-12  px-2">
      <div className="max-w-7xl mx-auto w-full ">
        <div className="grid grid-cols-1  sm:grid-cols-2 gap-2">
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
          <div>
            <p className="uppercase text-primary text-xm font-bold">
              Everythings connected
            </p>
            <h1 className="pt-7 font-bold text-5xl">
              <span>More than just apps.</span>
              <br></br>
              <span className=" text-primary">It&apos;s your workflow.</span>
            </h1>
            <p className="text-sm pt-12 w-90">
              Omnity keeps your Messages, e-mails, Files, Calendar and Tools in
              perfect synchronized - so you can focus on what really matters.
            </p>
            <div className="pt-10">
              <MessageCircle></MessageCircle>
              <h2 className="pt-5">Messages & Chats</h2>
              <h2 className="pt-5">Calender & Meetings</h2>
              <h2 className="pt-5">Emails & Files</h2>
              <h2 className="pt-5">Apps & Integration</h2>
            </div>
            <button className="pt-15 text-primary font-bold text-sm">
              Learn more -
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
