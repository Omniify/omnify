import { ArrowLeft, ArrowRight, MoveRight } from "lucide-react";
import Link from "next/link";
import React from "react";

const Footer = () => {
  return (
    <div className=" py-12 w-full bg-white px-2">
      <div className="max-w-6xl mx-auto grid-cols-1 sm:grid-cols-2 gap-2 w-full ">
        <div className=" flex flex-col gap-2 py-4 ">
          <h3 className="uppercase text-[12px] font-semibold font-sans text-primary text-xm">
            Get started today
          </h3>
          <div className=" py-2 ">
            <h1 className="font-bold max-w-[33rem]  font-sans text-left text-[21px] sm:text-4xl">
              Everything connected.{" "}
              <span className="text-primary">Nothing left behind.</span>
            </h1>
          </div>
          <div className="flex flex-col gap-6 py-2 ">
            <p className=" max-w-sm text-b  font-sans text-[16px] text-left   text-neutral-600  ">
              Join thousands of people who are already using Omnify to work
              smarter, stay organised and get more done.
            </p>
            <div className=" ">
              <Link
                href="/register"
                className="text-white flex  text-sm justify-center items-center gap-2 bg-primary/90  px-2 py-2  text-center w-fit font-sans hover:bg-primary/70  transition-all  duration-300 ease-in-out cursor-pointer "
              >
                <span>Create your free account </span>
                <MoveRight className="size-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
