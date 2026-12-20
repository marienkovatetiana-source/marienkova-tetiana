"use client";

import { useId } from "react";
import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";

interface FormFieldBaseProps {
  /**
   * Field label. Always above the field.
   */
  label: string;
  /**
   * The field `id`, so that something can link to it (for example
   * an error summary). Without it an `id` is created automatically.
   */
  id?: string;
  /**
   * A hint under the field. In the error state the error text replaces it.
   */
  hint?: string;
  /**
   * The error state: the border turns `danger`, an icon and
   * the error text appear under the field.
   * @default false
   */
  error?: boolean;
  /**
   * The error text under the field. Shown only when `error` is on.
   */
  errorText?: string;
}

type SingleLineProps = FormFieldBaseProps &
  Omit<InputHTMLAttributes<HTMLInputElement>, "id" | "size"> & {
    /**
     * A multi-line field (`textarea`) instead of a single line.
     * @default false
     */
    multiline?: false;
  };

type MultiLineProps = FormFieldBaseProps &
  Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "id"> & {
    multiline: true;
  };

export type FormFieldProps = SingleLineProps | MultiLineProps;

/**
 * A text field with a label, single-line or multi-line. The label is above,
 * the hint or error below. Corners `rounded-control`
 * (multi-line: `rounded-card`), `ink-muted` border. Colours, text and
 * spacing come from the `@theme` tokens.
 */
export function FormField(props: FormFieldProps) {
  const {
    label,
    id: idProp,
    hint,
    error = false,
    errorText,
    disabled = false,
    className,
    multiline,
    "aria-describedby": describedBy,
    ...rest
  } = props;
  const autoId = useId();
  const id = idProp ?? autoId;
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const showError = error && Boolean(errorText);
  const showHint = !showError && Boolean(hint);

  const fieldProps = {
    id,
    disabled,
    "aria-invalid": error || undefined,
    "aria-describedby":
      [describedBy, showError ? errorId : showHint ? hintId : undefined]
        .filter(Boolean)
        .join(" ") || undefined,
    className: [
      "w-full border bg-canvas px-4 py-3 font-text text-body text-ink",
      multiline ? "resize-y rounded-card" : "rounded-control",
      "placeholder:text-ink-muted transition-colors duration-200 ease-out outline-ink",
      "focus-visible:outline-2 focus-visible:outline-offset-2",
      error
        ? "border-danger"
        : "border-ink-muted hover:border-ink focus:border-ink active:border-ink",
      "disabled:cursor-not-allowed disabled:border-ink-muted disabled:bg-surface disabled:text-ink-muted disabled:hover:border-ink-muted",
      className,
    ]
      .filter(Boolean)
      .join(" "),
  };

  return (
    <div className="flex w-full flex-col gap-2">
      <label
        htmlFor={id}
        className={
          disabled
            ? "font-display text-label text-ink-muted"
            : "font-display text-label text-ink"
        }
      >
        {label}
      </label>
      {multiline ? (
        <textarea
          rows={6}
          {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)}
          {...fieldProps}
        />
      ) : (
        <input
          type="text"
          {...(rest as InputHTMLAttributes<HTMLInputElement>)}
          {...fieldProps}
        />
      )}
      {showHint ? (
        <p id={hintId} className="font-text text-caption text-ink-muted">
          {hint}
        </p>
      ) : null}
      {showError ? (
        <p
          id={errorId}
          className="flex items-start gap-2 font-text text-caption text-danger"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            fill="none"
            className="mt-px h-4 w-4 flex-none"
          >
            <circle
              cx="8"
              cy="8"
              r="7"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="M8 4.5v4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <circle cx="8" cy="11.25" r="0.9" fill="currentColor" />
          </svg>
          <span>
            <span className="sr-only">Error: </span>
            {errorText}
          </span>
        </p>
      ) : null}
    </div>
  );
}
