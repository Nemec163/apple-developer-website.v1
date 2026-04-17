export type ValueItem = {
  index: string;
  title: string;
  copy: string;
};

type ValueGridProps = {
  items: ValueItem[];
};

export function ValueGrid({ items }: ValueGridProps) {
  return (
    <div className="value-grid">
      {items.map((item) => (
        <article className="value-card" key={item.index}>
          <span className="value-card-index">{item.index}</span>
          <div className="value-card-copy">
            <h3>{item.title}</h3>
            <p>{item.copy}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
