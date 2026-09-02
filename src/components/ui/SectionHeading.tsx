interface SectionHeadingProps {
  num: string;
  label: string;
  title: string;
  onInk?: boolean;
}

export function SectionHeading({ num, label, title, onInk }: SectionHeadingProps) {
  return (
    <header
      className={`section-head ${onInk ? "section-head--on-ink" : ""}`}
      data-reveal
    >
      <p className="mono section-head__label">
        <span className="section-head__num">{num}</span>
        <span>{label}</span>
      </p>
      <h2
        className="section-head__title"
        dangerouslySetInnerHTML={{ __html: title }}
      />
    </header>
  );
}
