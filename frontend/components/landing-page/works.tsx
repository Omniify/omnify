const steps = [
  {
    number: "01",
    title: "Connect",
    description: "Link your favorite apps and services.",
  },
  {
    number: "02",
    title: "Organize",
    description: "Bring your tools, messages and workflows together.",
  },
  {
    number: "03",
    title: "Control",
    description: "Manage your connected workspace from one place.",
  },
  {
    number: "04",
    title: "Automate",
    description: "Set up smart workflows that run on their own.",
  },
];

const Arrow = () => (
  <div
    id="how-it-works"
    className="flex shrink-0 items-center justify-center text-emerald-500 rotate-90 lg:rotate-0"
  >
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  </div>
);

export const Works = () => {
  return (
    <div className="w-full bg-white py-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto w-full">
        <div className="text-center">
          <h1 className="text-xl sm:text-4xl font-bold font-sans text-neutral-800">
            How Omnify works
          </h1>
          <p className="text-center text-neutral-500 font-sans text-sm">
            Get started in just four simple steps
          </p>
        </div>

        <div className="mt-10  grid  grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-stretch gap-4 lg:flex-row lg:gap-4">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className="flex flex-col gap-4 lg:flex-row lg:flex-1 lg:gap-4"
            >
              <div className="flex-1 rounded-2xl bg-white/80 border border-neutral-200 p-6 shadow-sm ring-1 ring-neutral-100">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-sm font-semibold text-emerald-700">
                  {step.number}
                </div>
                <h2 className="mt-4 text-base font-semibold text-neutral-900 font-sans">
                  {step.title}
                </h2>
                <p className="mt-1 text-sm text-neutral-500 font-sans">
                  {step.description}
                </p>
              </div>

              {index < steps.length - 1 && <Arrow />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
