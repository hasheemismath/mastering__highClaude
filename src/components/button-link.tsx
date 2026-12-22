import Link from "next/link";
import type { ComponentProps } from "react";

const variants = {
  primary: "border-accent bg-accent text-white hover:border-accent-hover hover:bg-accent-hover",
  secondary: "border-accent text-accent hover:bg-accent hover:text-white",
  onImage: "border-white text-white hover:bg-white hover:text-ink",
};

export function buttonClass(variant: keyof typeof variants) {
  return `type-small lg:type-body inline-flex min-h-11 items-center justify-center rounded-full border px-5 transition-colors duration-100 motion-reduce:transition-none ${variants[variant]}`;
}

type ButtonLinkProps = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: keyof typeof variants;
};

export function ButtonLink({ variant = "primary", ...props }: ButtonLinkProps) {
  return <Link className={buttonClass(variant)} {...props} />;
}
