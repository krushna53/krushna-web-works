export default function NumberedSteps({
  steps,
}: {
  steps: { title: string; description: string }[];
}) {
  return (
    <div className="grid grid-cols-1 gap-x-[66px] gap-y-10 pt-11 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map(({ title, description }, index) => (
        <div key={title}>
          <span className="flex size-11 items-center justify-center rounded-full bg-primary-500 text-base leading-[19px] font-extrabold text-white">
            {index + 1}
          </span>
          <h3 className="pt-[18px] text-[17px] leading-[21px] font-bold text-ink-900">
            {title}
          </h3>
          <p className="pt-1.5 text-[15px] leading-6 text-ink-500">{description}</p>
        </div>
      ))}
    </div>
  );
}
