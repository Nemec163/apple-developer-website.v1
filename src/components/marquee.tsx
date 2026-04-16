import { Fragment } from "react";

type Props = {
  items: string[];
  label?: string;
};

export function Marquee({ items, label }: Props) {
  const groups = [0, 1, 2];

  return (
    <div className="marquee" role="region" aria-label={label ?? "Technologies"}>
      <div className="marquee-track" aria-hidden="true">
        {groups.map((group) => (
          <Fragment key={group}>
            {items.map((item, index) => (
              <span className="marquee-item" key={`${group}-${index}`}>
                <span className="marquee-dot" aria-hidden="true" />
                {item}
              </span>
            ))}
          </Fragment>
        ))}
      </div>
      <span className="visually-hidden">
        {label ?? "Technologies"}: {items.join(", ")}
      </span>
    </div>
  );
}
