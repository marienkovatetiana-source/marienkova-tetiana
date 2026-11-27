"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import type { FormEvent, MouseEvent } from "react";
import { Button } from "@/components/Button";
import { FormField } from "@/components/FormField";
import { submitContact } from "./contactActions";
import {
  honeypotName,
  initialContactState,
  messageLimit,
  type ContactFieldName,
  type ContactState,
} from "./contactState";

// Shown publicly in the failure message.
const contactEmail = "marienkovatetiana@gmail.com";

const fieldOrder: ContactFieldName[] = ["name", "email", "message"];
const fieldId = (name: ContactFieldName) => `contact-${name}`;

// The request may not reach the server at all (no network, server down).
// Without this the whole page is replaced by an error and the text is lost.
async function send(
  previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  try {
    return await submitContact(previous, formData);
  } catch {
    const read = (name: ContactFieldName) => String(formData.get(name) ?? "");
    return {
      status: "failed",
      values: {
        name: read("name"),
        email: read("email"),
        message: read("message"),
      },
      errors: {},
    };
  }
}

export function ContactForm() {
  const [state, formAction, pending] = useActionState(send, initialContactState);
  // Controlled fields: React 19 resets uncontrolled ones after every action.
  const [values, setValues] = useState(state.values);
  const summaryRef = useRef<HTMLDivElement>(null);
  const failureRef = useRef<HTMLParagraphElement>(null);
  const sendingRef = useRef(false);

  useEffect(() => {
    sendingRef.current = false;
    if (state.status === "error") summaryRef.current?.focus();
    if (state.status === "failed") failureRef.current?.focus();
  }, [state]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    // A repeated submit while the first one is running does nothing.
    if (pending || sendingRef.current) {
      event.preventDefault();
      return;
    }
    sendingRef.current = true;
  }

  function goToField(event: MouseEvent, name: ContactFieldName) {
    event.preventDefault();
    const field = document.getElementById(fieldId(name));
    field?.focus({ preventScroll: true });
    field?.scrollIntoView({ block: "center" });
  }

  const fieldProps = (name: ContactFieldName) => ({
    id: fieldId(name),
    name,
    value: values[name],
    onChange: (event: { target: { value: string } }) => {
      const { value } = event.target;
      setValues((current) => ({ ...current, [name]: value }));
    },
    error: Boolean(state.errors[name]),
    errorText: state.errors[name],
  });

  return (
    <div>
      {/* Always on the page, so screen readers announce the text put into it. */}
      <div role="status">
        {state.status === "success" ? (
          <p className="rounded-card border border-line bg-surface p-6 font-text text-body text-ink">
            Message sent. I&apos;ll reply to your email within 24 hours.
          </p>
        ) : null}
      </div>

      {state.status === "success" ? null : (
        <div className="flex flex-col gap-6">
          {state.status === "error" ? (
            <div
              ref={summaryRef}
              tabIndex={-1}
              aria-labelledby="contact-summary-title"
              role="group"
              className="flex flex-col gap-3 rounded-card border border-danger p-6"
            >
              <h3
                id="contact-summary-title"
                className="font-display text-heading text-ink"
              >
                Check the form
              </h3>
              <ul className="flex flex-col gap-2">
                {fieldOrder.map((name) =>
                  state.errors[name] ? (
                    <li key={name}>
                      <a
                        href={`#${fieldId(name)}`}
                        onClick={(event) => goToField(event, name)}
                        className="font-text text-body text-danger underline"
                      >
                        {state.errors[name]}
                      </a>
                    </li>
                  ) : null,
                )}
              </ul>
            </div>
          ) : null}

          {state.status === "failed" ? (
            <p
              ref={failureRef}
              tabIndex={-1}
              className="rounded-card border border-danger p-6 font-text text-body text-danger"
            >
              Your message didn&apos;t go through because of a technical error.
              Try again, or write to me at{" "}
              <a href={`mailto:${contactEmail}`} className="underline">
                {contactEmail}
              </a>
              .
            </p>
          ) : null}

          <form
            action={formAction}
            onSubmit={onSubmit}
            noValidate
            className="flex flex-col gap-4"
          >
            <FormField
              label="Name"
              autoComplete="name"
              {...fieldProps("name")}
            />
            <FormField
              label="Email"
              type="email"
              autoComplete="email"
              {...fieldProps("email")}
            />
            <FormField
              label="Message"
              multiline
              hint={`${values.message.length} / ${messageLimit}`}
              {...fieldProps("message")}
            />
            {/* Honeypot: invisible to people and screen readers. */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="contact-extra">Leave this field empty</label>
              <input
                id="contact-extra"
                type="text"
                name={honeypotName}
                tabIndex={-1}
                autoComplete="off"
              />
            </div>
            <div className="flex flex-col gap-2 md:items-start">
              <Button
                type="submit"
                size="lg"
                disabled={pending}
                className="w-full md:w-auto"
              >
                {pending ? "Sending message…" : "Send message to Tetiana"}
              </Button>
              <p className="font-text text-caption text-ink-muted">
                I&apos;ll reply within 24 hours.
              </p>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
