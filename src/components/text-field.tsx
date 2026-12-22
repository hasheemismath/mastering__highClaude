import type { ComponentProps } from "react";

type TextFieldProps = Omit<ComponentProps<"input">, "id" | "name"> & {
  label: string;
  name: string;
  /** Shown under the field until there's an error. */
  hint?: string;
  errors?: string[];
};

export function TextField({ label, name, hint, errors, ...input }: TextFieldProps) {
  const id = `field-${name}`;
  const error = errors?.[0];
  const noteId = `${id}-note`;
  const note = error ?? hint;

  return (
    <div>
      <label htmlFor={id} className="type-small font-semibold">
        {label}
      </label>
      <input
        id={id}
        name={name}
        aria-invalid={error ? true : undefined}
        aria-describedby={note ? noteId : undefined}
        className="type-body mt-1.5 block min-h-12 w-full rounded-xl border border-line bg-canvas px-4 py-2.5 aria-invalid:border-accent"
        {...input}
      />
      {note && (
        <p
          id={noteId}
          className={`type-small mt-1.5 ${error ? "font-semibold text-accent" : "text-muted"}`}
        >
          {note}
        </p>
      )}
    </div>
  );
}
