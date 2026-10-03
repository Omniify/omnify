import Image from "next/image";
import Link from "next/link";

export const HeroSection = () => {
  return (
    <div className=" w-full px-2  max-w-6xl mx-auto py-18">
      <div className="flex sm:flex-row flex-col py-8 sm:py-12 justify-center items-center ">
        <div className="text-left flex flex-col gap-2 w-full  p-1">
          <div className=" flex gap-4 flex-col  p-0">
            <h1 className=" text-[20px]  flex flex-col  gap-0 tracking-tight  leading-none  sm:text-[32px] lg:text-5xl   font-sans font-semibold  text-neutral-950 ">
              <span className="dark:text-whit font-bold text-neutral-900">
                Connect Everything.
              </span>
              <span className="text-primary font-bold">Lose Nothing.</span>
            </h1>
            <p className=" text-neutral-700  max-w-lg font-sans  tracking-tighter w-full  leading-normal  text-[12px] sm:text-[14px] ">
              Bring all your apps, tools, and workflows together in one seamless
              workspace, without the hassle of switching between them.
            </p>
          </div>
          <Link
             href="/register"
             className="group relative mt-2 inline-flex w-fit items-center gap-2 overflow-hidden rounded-full border border-primary/70 bg-primary px-4 py-2 font-sans text-[12px] font-medium text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(0,0,0,0.15)] sm:text-[14px]"
          >
          {/* Hover background */}
             <span className="absolute inset-0 origin-left scale-x-0 bg-black/15 transition-transform duration-300 ease-out group-hover:scale-x-100" />

          {/* Button text */}
             <span className="relative z-10">Bring It Together</span>

          {/* Arrow */}
             <span className="relative z-10 flex size-5 items-center justify-center rounded-full bg-white/15 transition-all duration-300 group-hover:bg-white group-hover:text-primary">
             <i className="ri-arrow-right-line text-xs transition-transform duration-300 group-hover:translate-x-0.5" />
             </span>

          {/* Shine effect */}
             <span className="absolute -left-10 top-0 h-full w-8 rotate-12 bg-white/30 blur-sm transition-all duration-700 group-hover:left-[120%]" />
          </Link>
        </div>

          {/*Right side */}
          <div className="w-full p-1 text-left tracking-tighter leading-normal font-sans">
          <div className="relative mx-auto mt-6 w-full max-w-3xl aspect-video overflow-hidden">
            <Image
              src="/images/main-image.png"
              alt="Omnify dashboard"
              fill
              priority
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 800px"
              className="object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
