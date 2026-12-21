const LOW_STOCK = 5;

/** The wording carries the meaning; the dot colour only supports it. */
export function StockStatus({ stock }: { stock: number }) {
  const { text, dot } =
    stock <= 0
      ? { text: "Out of stock", dot: "bg-muted" }
      : stock <= LOW_STOCK
        ? { text: `Low stock: ${stock} left`, dot: "bg-accent" }
        : { text: "In stock", dot: "bg-positive" };

  return (
    <p className="type-small flex items-center gap-2 font-semibold">
      <span aria-hidden="true" className={`size-2 rounded-full ${dot}`} />
      {text}
    </p>
  );
}
