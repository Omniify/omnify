import { Control } from "@/components/landing-page/control";
import Footer from "@/components/landing-page/footer";
import { HeroSection } from "@/components/landing-page/hero-section";
import { NavBar } from "@/components/landing-page/navabar";
import { Screen } from "@/components/landing-page/screen";
import { Tools } from "@/components/landing-page/tools";
import { Works } from "@/components/landing-page/works";

export default function Home() {
  return (
    <div>
      <NavBar />
      <HeroSection />
      <TrustedSection />
      <Control />
      <Works />
      <Tools />
      <Footer />
    </div>
    // <div className="w-full bg-foreground items-center  min-h-screen flex justify-center">
    //   <div>
    //     <p className=" text-md font-sans text-neutral-800 font-medium">
    //       Omnify were all came togther one place{" "}
    //     </p>
    //   </div>
    // </div>
  );
}

const TrustedSection = () => {
  return (
    <div id="connectors" className=" w-full py-18  bg-white ">
      <div className=" max-w-6xl mx-auto w-full">
        <div className=" text-center">
          <h1 className="text-lg sm:text-xl font-sans font-bold  leading-normal tracking-tighter   ">
            Trusted by your favorite apps
          </h1>
          <p className="text-[16px]  text-neutral-700  max-w-sm text-center w-full mx-auto font-sans  tracking-tighter">
            Connect your tools and work smarter,
            <span className="text-primary font-medium">not harder</span>
          </p>
        </div>
        <div className="w-full py-8 grid  gap-4 sm:gap-2.5 grid-cols-3 sm:grid-cols-6  place-items-center px-4 mt-6">
          {/*Gmail */}
          <div className=" flex flex-col gap-1.5 justify-center items-center">
            <div className="  rounded-[10px] flex justify-center items-center bg-white border-[1.5px] w-10 h-10 p-0.5 border-neutral-200 shadow-xs ">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="1.8em"
                height="1.8em"
                viewBox="0 49.4 512 399.42"
              >
                <g fill="none" fillRule="evenodd">
                  <g fillRule="nonzero">
                    <path
                      fill="#4285f4"
                      d="M34.91 448.818h81.454V251L0 163.727V413.91c0 19.287 15.622 34.91 34.91 34.91z"
                    />
                    <path
                      fill="#34a853"
                      d="M395.636 448.818h81.455c19.287 0 34.909-15.622 34.909-34.909V163.727L395.636 251z"
                    />
                    <path
                      fill="#fbbc04"
                      d="M395.636 99.727V251L512 163.727v-46.545c0-43.142-49.25-67.782-83.782-41.891z"
                    />
                  </g>
                  <path
                    fill="#ea4335"
                    d="M116.364 251V99.727L256 204.455L395.636 99.727V251L256 355.727z"
                  />
                  <path
                    fill="#c5221f"
                    fillRule="nonzero"
                    d="M0 117.182v46.545L116.364 251V99.727L83.782 75.291C49.25 49.4 0 74.04 0 117.18z"
                  />
                </g>
              </svg>
            </div>
            <span className="text-[12px] font-sans font-medium text-neutral-600 text-center">
              Gmail
            </span>
          </div>

          {/* Google calendar*/}
          <div className=" flex flex-col gap-1.5 justify-center items-center">
            <div className=" rounded-[10px] flex justify-center items-center bg-white border-[1.5px] w-10 h-10 p-0.5 border-neutral-200 shadow-xs ">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="1.8em"
                height="1.8em"
                viewBox="0 0 512 512"
              >
                <title>google-calendar</title>
                <g fill="none">
                  <g clipPath="url(#SVGuyku8X7A)">
                    <path
                      fill="#fff"
                      d="M390.736 121.264H121.264v269.472h269.472z"
                    />
                    <path
                      fill="#ea4335"
                      d="M390.736 512L512 390.736l-60.632-10.344l-60.632 10.344l-11.066 55.46z"
                    />
                    <path
                      fill="#188038"
                      d="M0 390.736v80.842C0 493.912 18.088 512 40.42 512h80.844l12.45-60.632l-12.45-60.632l-66.066-10.344z"
                    />
                    <path
                      fill="#1967d2"
                      d="M512 121.264V40.42C512 18.088 493.912 0 471.58 0h-80.844q-11.064 45.108-11.066 66.392q0 21.282 11.066 54.872q40.23 11.52 60.632 11.52T512 121.264"
                    />
                    <path
                      fill="#fbbc04"
                      d="M512 121.264H390.736v269.472H512z"
                    />
                    <path
                      fill="#34a853"
                      d="M390.736 390.736H121.264V512h269.472z"
                    />
                    <path
                      fill="#4285f4"
                      d="M390.736 0H40.422C18.088 0 0 18.088 0 40.42v350.316h121.264V121.264h269.472z"
                    />
                    <path
                      fill="#4285f4"
                      d="M176.54 330.308c-10.072-6.804-17.046-16.74-20.852-29.88l23.378-9.632q3.18 12.126 11.116 18.796c5.254 4.446 11.654 6.636 19.132 6.636q11.467 0 19.704-6.974c5.492-4.648 8.254-10.576 8.254-17.75q0-11.016-8.69-17.988c-5.794-4.648-13.07-6.972-21.76-6.972h-13.508v-23.14h12.126q11.216 0 18.896-6.066c5.12-4.04 7.68-9.566 7.68-16.606c0-6.264-2.29-11.25-6.87-14.988c-4.58-3.74-10.376-5.626-17.416-5.626c-6.872 0-12.328 1.82-16.37 5.49a32.2 32.2 0 0 0-8.826 13.508l-23.14-9.634c3.064-8.69 8.69-16.37 16.942-23.006s18.796-9.97 31.596-9.97c9.466 0 17.988 1.82 25.534 5.49c7.544 3.672 13.472 8.758 17.75 15.226c4.28 6.5 6.4 13.776 6.4 21.86c0 8.252-1.986 15.226-5.96 20.952s-8.86 10.104-14.654 13.17v1.38a44.5 44.5 0 0 1 18.796 14.654c4.884 6.568 7.344 14.416 7.344 23.58c0 9.16-2.326 17.346-6.974 24.52c-4.648 7.176-11.08 12.834-19.234 16.944c-8.184 4.11-17.38 6.2-27.586 6.2c-11.824.032-22.736-3.37-32.808-10.174m143.592-116.01l-25.666 18.56l-12.834-19.468l46.046-33.214h17.65v156.666h-25.196z"
                    />
                  </g>
                  <defs>
                    <clipPath id="SVGuyku8X7A">
                      <path fill="#fff" d="M0 0h512v512H0z" />
                    </clipPath>
                  </defs>
                </g>
              </svg>
            </div>
            <span className="text-[12px] font-sans font-medium text-neutral-600 text-center">
              Google calendar
            </span>
          </div>
          {/*What's app */}
          <div className=" flex flex-col gap-1.5 justify-center items-center">
            <div className=" rounded-[10px] flex justify-center items-center bg-white border-[1.5px] w-10 h-10 p-0.5 border-neutral-200 shadow-xs ">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="1.8em"
                height="1.8em"
                viewBox="0 0 256 258"
              >
                <title>whatsapp-icon</title>
                <defs>
                  <linearGradient
                    id="SVGK3KZq49U"
                    x1="50%"
                    x2="50%"
                    y1="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#1faf38" />
                    <stop offset="100%" stopColor="#60d669" />
                  </linearGradient>
                  <linearGradient
                    id="SVGefMkoEOd"
                    x1="50%"
                    x2="50%"
                    y1="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#f9f9f9" />
                    <stop offset="100%" stopColor="#fff" />
                  </linearGradient>
                </defs>
                <path
                  fill="url(#SVGK3KZq49U)"
                  d="M5.463 127.456c-.006 21.677 5.658 42.843 16.428 61.499L4.433 252.697l65.232-17.104a123 123 0 0 0 58.8 14.97h.054c67.815 0 123.018-55.183 123.047-123.01c.013-32.867-12.775-63.773-36.009-87.025c-23.23-23.25-54.125-36.061-87.043-36.076c-67.823 0-123.022 55.18-123.05 123.004"
                />
                <path
                  fill="url(#SVGefMkoEOd)"
                  d="M1.07 127.416c-.007 22.457 5.86 44.38 17.014 63.704L0 257.147l67.571-17.717c18.618 10.151 39.58 15.503 60.91 15.511h.055c70.248 0 127.434-57.168 127.464-127.423c.012-34.048-13.236-66.065-37.3-90.15C194.633 13.286 162.633.014 128.536 0C58.276 0 1.099 57.16 1.071 127.416m40.24 60.376l-2.523-4.005c-10.606-16.864-16.204-36.352-16.196-56.363C22.614 69.029 70.138 21.52 128.576 21.52c28.3.012 54.896 11.044 74.9 31.06c20.003 20.018 31.01 46.628 31.003 74.93c-.026 58.395-47.551 105.91-105.943 105.91h-.042c-19.013-.01-37.66-5.116-53.922-14.765l-3.87-2.295l-40.098 10.513z"
                />
                <path
                  fill="#fff"
                  d="M96.678 74.148c-2.386-5.303-4.897-5.41-7.166-5.503c-1.858-.08-3.982-.074-6.104-.074c-2.124 0-5.575.799-8.492 3.984c-2.92 3.188-11.148 10.892-11.148 26.561s11.413 30.813 13.004 32.94c1.593 2.123 22.033 35.307 54.405 48.073c26.904 10.609 32.379 8.499 38.218 7.967c5.84-.53 18.844-7.702 21.497-15.139c2.655-7.436 2.655-13.81 1.859-15.142c-.796-1.327-2.92-2.124-6.105-3.716s-18.844-9.298-21.763-10.361c-2.92-1.062-5.043-1.592-7.167 1.597c-2.124 3.184-8.223 10.356-10.082 12.48c-1.857 2.129-3.716 2.394-6.9.801c-3.187-1.598-13.444-4.957-25.613-15.806c-9.468-8.442-15.86-18.867-17.718-22.056c-1.858-3.184-.199-4.91 1.398-6.497c1.431-1.427 3.186-3.719 4.78-5.578c1.588-1.86 2.118-3.187 3.18-5.311c1.063-2.126.531-3.986-.264-5.579c-.798-1.593-6.987-17.343-9.819-23.64"
                />
              </svg>
            </div>
            <span className="text-[12px] font-sans font-medium text-neutral-600 text-center">
              WhatApp
            </span>
          </div>
          {/* Google Driver*/}
          <div className=" flex flex-col gap-1.5 justify-center items-center">
            <div className=" rounded-[10px] flex justify-center items-center bg-white border-[1.5px] w-10 h-10 p-0.5 border-neutral-200 shadow-xs ">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="1.8em"
                height="1.8em"
                viewBox="0 0 87.3 78"
              >
                <title>google-drive</title>
                <path
                  fill="#0066da"
                  d="m6.6 66.85l3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3L27.5 53H0c0 1.55.4 3.1 1.2 4.5z"
                />
                <path
                  fill="#00ac47"
                  d="M43.65 25L29.9 1.2c-1.35.8-2.5 1.9-3.3 3.3l-25.4 44A9.06 9.06 0 0 0 0 53h27.5z"
                />
                <path
                  fill="#ea4335"
                  d="M73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75L86.1 57.5c.8-1.4 1.2-2.95 1.2-4.5H59.798l5.852 11.5z"
                />
                <path
                  fill="#00832d"
                  d="M43.65 25L57.4 1.2C56.05.4 54.5 0 52.9 0H34.4c-1.6 0-3.15.45-4.5 1.2z"
                />
                <path
                  fill="#2684fc"
                  d="M59.8 53H27.5L13.75 76.8c1.35.8 2.9 1.2 4.5 1.2h50.8c1.6 0 3.15-.45 4.5-1.2z"
                />
                <path
                  fill="#ffba00"
                  d="m73.4 26.5l-12.7-22c-.8-1.4-1.95-2.5-3.3-3.3L43.65 25L59.8 53h27.45c0-1.55-.4-3.1-1.2-4.5z"
                />
              </svg>
            </div>
            <span className="text-[12px] font-sans font-medium text-neutral-600 text-center">
              Google Driver
            </span>
          </div>
          {/*Notion */}
          <div className=" flex flex-col gap-1.5 justify-center items-center">
            <div className=" rounded-[10px] flex justify-center items-center bg-white border-[1.5px] w-10 h-10 p-0.5 border-neutral-200 shadow-xs ">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="1.8em"
                height="1.8em"
                viewBox="0 0 24 24"
              >
                <title>notion-fill</title>
                <path
                  fill="currentColor"
                  fillRule="evenodd"
                  d="M17.02 4.215a1 1 0 0 0-.632-.165l-10.143.78l1.137 1.137l10.998-.845zM21 5.99v-.456a2 2 0 0 0-.89-1.664l-1.98-1.32a3 3 0 0 0-1.895-.495l-11.388.876A2 2 0 0 0 3 4.926v10.407a3 3 0 0 0 .6 1.8l2.27 3.028a2 2 0 0 0 1.754.794l11.53-.887A2 2 0 0 0 21 18.074zm-2 1.09L8 7.926V18.92l11-.846zM16 8.5a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1h-.5a1 1 0 0 1-.852-.476L12 12.72V17a1 1 0 1 1-2 0v-7a1 1 0 0 1 1-1h.5a1 1 0 0 1 .852.476L15 13.779V9.5a1 1 0 0 1 1-1"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <span className="text-[12px] font-sans font-medium text-neutral-600 text-center">
              Notion
            </span>
          </div>
          {/* Slack */}
          <div className=" flex flex-col gap-1.5 justify-center items-center">
            <div className=" rounded-[10px] flex justify-center items-center bg-white border-[1.5px] w-10 h-10 p-0.5 border-neutral-200 shadow-xs ">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="1.6em"
                height="1.6em"
                viewBox="0 0 512 512"
              >
                <title>slack</title>
                <path
                  fill="#e01e5a"
                  d="M107.9 323.6c0 29.7-24 53.8-53.8 53.8S.3 353.4.3 323.6c0-29.7 24-53.8 53.8-53.8h53.8zm26.9 0c0-29.7 24-53.8 53.8-53.8s53.8 24 53.8 53.8V458c0 29.7-24 53.8-53.8 53.8s-53.8-24-53.8-53.8z"
                />
                <path
                  fill="#36c5f0"
                  d="M188.6 107.7c-29.7 0-53.8-24-53.8-53.8S158.8.1 188.6.1s53.8 24 53.8 53.8v53.8zm0 27.3c29.7 0 53.8 24 53.8 53.8s-24 53.8-53.8 53.8H53.8C24 242.6 0 218.5 0 188.8S24 135 53.8 135z"
                />
                <path
                  fill="#2eb67d"
                  d="M404.1 188.8c0-29.7 24-53.8 53.8-53.8s53.8 24 53.8 53.8s-24 53.8-53.8 53.8h-53.8zm-26.9 0c0 29.7-24 53.8-53.8 53.8c-29.7 0-53.8-24-53.8-53.8V54c0-29.7 24-53.8 53.8-53.8s53.8 24 53.8 53.8z"
                />
                <path
                  fill="#ecb22e"
                  d="M323.4 404.3c29.7 0 53.8 24 53.8 53.8c0 29.7-24 53.8-53.8 53.8c-29.7 0-53.8-24-53.8-53.8v-53.8zm0-26.9c-29.7 0-53.8-24-53.8-53.8s24-53.8 53.8-53.8h134.8c29.7 0 53.8 24 53.8 53.8c0 29.7-24 53.8-53.8 53.8z"
                />
              </svg>
            </div>
            <span className="text-[12px] font-sans font-medium text-neutral-600 text-center">
              Slack
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
