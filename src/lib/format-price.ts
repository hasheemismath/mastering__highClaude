const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  trailingZeroDisplay: "stripIfInteger",
});

/** 8800 becomes "$88" and 8850 becomes "$88.50". */
export function formatPrice(cents: number) {
  return usd.format(cents / 100);
}
