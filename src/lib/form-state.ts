/** What a sign-in or account form action returns to its form. */
export type FormState = {
  /** A message for the whole form. */
  message?: string;
  ok?: boolean;
  /** Messages for single fields, by input name. */
  fieldErrors?: Partial<Record<string, string[]>>;
  /** Typed values to put back after an error. Never passwords. */
  values?: Partial<Record<"name" | "email", string>>;
} | null;
