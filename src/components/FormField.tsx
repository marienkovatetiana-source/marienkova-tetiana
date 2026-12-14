"use client";

import { useId } from "react";
import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";

interface FormFieldBaseProps {
  /**
   * Підпис поля. Завжди стоїть над полем.
   */
  label: string;
  /**
   * `id` поля, щоб на нього можна було послатися (наприклад, зі зведення
   * помилок). Без нього `id` створюється автоматично.
   */
  id?: string;
  /**
   * Підказка під полем. У стані помилки її замінює текст помилки.
   */
  hint?: string;
  /**
   * Стан помилки: межа поля стає `danger`, під полем з'являється
   * іконка й текст помилки.
   * @default false
   */
  error?: boolean;
  /**
   * Текст помилки під полем. Показується тільки коли `error` увімкнено.
   */
  errorText?: string;
}

type SingleLineProps = FormFieldBaseProps &
  Omit<InputHTMLAttributes<HTMLInputElement>, "id" | "size"> & {
    /**
     * Багаторядкове поле (`textarea`) замість однорядкового.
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
 * Текстове поле з підписом, однорядкове або багаторядкове. Підпис над полем,
 * під ним підказка або текст помилки. Кути `rounded-control`
 * (багаторядкове: `rounded-card`), межа `ink-muted`. Кольори, текст і
 * відступи беруться з токенів `@theme`.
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
