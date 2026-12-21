type SectionHeadingProps = { id: string; title: string; line: string };

/** Bold statement followed by a quieter second line. */
export function SectionHeading({ id, title, line }: SectionHeadingProps) {
  return (
    <h2 id={id} className="type-section px-page">
      {title} <span className="text-muted">{line}</span>
    </h2>
  );
}
