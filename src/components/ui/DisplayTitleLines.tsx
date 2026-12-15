import { T } from "@/i18n/locale";

type DisplayTitleLinesProps = {
  as: "h1" | "h2";
  id?: string;
  className?: string;
  title: string;
  lines: readonly string[];
};

export function DisplayTitleLines({ as, id, className, title, lines }: DisplayTitleLinesProps) {
  const Tag = as;

  return (
    <Tag id={id} className={className} aria-label={title}>
      <span className="loc-en">
        {lines.map((line) => (
          <span key={line} className="display-title-line">
            {line}
          </span>
        ))}
      </span>
      <span className="loc-ar">
        <T>{title}</T>
      </span>
    </Tag>
  );
}