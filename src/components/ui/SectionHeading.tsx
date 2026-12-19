interface SectionHeadingProps {
  index?: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeading({
  index,
  title,
  description,
  className = '',
}: SectionHeadingProps) {
  return (
    <div className={`max-w-2xl text-left ${className}`}>
      {index && (
        <p className="font-mono text-xs font-medium tracking-wide text-mc-primary tabular-nums">
          {index}
        </p>
      )}
      <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-mc-text sm:text-3xl lg:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-mc-muted sm:text-[17px]">
          {description}
        </p>
      )}
    </div>
  );
}
