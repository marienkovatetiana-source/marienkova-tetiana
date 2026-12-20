import { Tag } from "./Tag";

export interface ServiceCellProps {
  /** A small label on top, shown in capitals. */
  label: string;
  /** Name of the service. */
  title: string;
  /** One line of description. */
  description: string;
  /** Tags under the description, for example tools. Not clickable. */
  tags?: string[];
}

/**
 * A cell of the services grid: label, title, description and optional tags. Not clickable. The lines
 * between cells and the frame come from the grid of the section.
 */
export function ServiceCell({
  label,
  title,
  description,
  tags,
}: ServiceCellProps) {
  return (
    <div className="flex h-full flex-col gap-3 bg-canvas p-6">
      <p className="font-display text-label uppercase text-ink-muted">
        {label}
      </p>
      <h3 className="font-display text-heading text-ink">{title}</h3>
      <p className="font-text text-body text-ink-muted">{description}</p>
      {tags ? (
        // `mt-auto`: tags of neighbouring cells start from the bottom edge.
        <ul className="mt-auto flex flex-wrap gap-2 pt-3">
          {tags.map((tag) => (
            <li key={tag} className="flex">
              <Tag>{tag}</Tag>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
