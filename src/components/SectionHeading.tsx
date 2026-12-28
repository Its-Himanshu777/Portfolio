interface SectionHeadingProps {
  title: string;
}

export function SectionHeading({ title }: SectionHeadingProps) {
  return (
    <div className="my-5 flex justify-center lg:py-8">
      <div className="flex items-center">
        <span className="h-[2px] w-16 bg-[#1a1443] sm:w-24" />
        <span className="w-fit rounded-md bg-[#1a1443] p-2 px-5 text-xl font-medium text-white">
          {title}
        </span>
        <span className="h-[2px] w-16 bg-[#1a1443] sm:w-24" />
      </div>
    </div>
  );
}
