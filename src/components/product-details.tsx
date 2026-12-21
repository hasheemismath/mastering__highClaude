type ProductDetailsProps = { items: { term: string; detail: string }[] };

export function ProductDetails({ items }: ProductDetailsProps) {
  return (
    <dl className="type-small border-b border-line">
      {items.map(({ term, detail }) => (
        <div key={term} className="flex gap-4 border-t border-line py-3">
          <dt className="w-18 shrink-0 text-muted">{term}</dt>
          <dd>{detail}</dd>
        </div>
      ))}
    </dl>
  );
}
