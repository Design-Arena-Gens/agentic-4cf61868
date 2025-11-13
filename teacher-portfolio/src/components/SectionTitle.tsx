type SectionTitleProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export function SectionTitle({ eyebrow, title, description }: SectionTitleProps) {
  return (
    <div className="max-w-2xl">
      <span className="badge mb-4">{eyebrow}</span>
      <h2 className="text-3xl font-display font-semibold text-ink md:text-4xl">{title}</h2>
      {description ? <p className="mt-4 text-lg text-ink/70">{description}</p> : null}
    </div>
  );
}
