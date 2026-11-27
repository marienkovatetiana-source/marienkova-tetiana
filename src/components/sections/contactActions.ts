"use server";

import {
  honeypotName,
  initialContactState,
  messageLimit,
  type ContactState,
} from "./contactState";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function submitContact(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const success: ContactState = { ...initialContactState, status: "success" };

  // Honeypot: answer a bot as if it succeeded and do nothing.
  if (formData.get(honeypotName)) return success;

  const read = (key: string) => {
    const value = formData.get(key);
    // Textareas submit CRLF; count a line break as one character.
    return typeof value === "string" ? value.replace(/\r\n/g, "\n") : "";
  };
  const values = {
    name: read("name"),
    email: read("email"),
    message: read("message"),
  };

  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();
  const errors: ContactState["errors"] = {};

  if (!name) errors.name = "Enter your name.";
  if (!email) errors.email = "Enter your email.";
  else if (!emailPattern.test(email)) {
    errors.email = "Email needs an @ and a domain, like name@company.com.";
  }
  if (!message) errors.message = "Enter your message.";
  else if (message.length > messageLimit) {
    errors.message = "Message can be up to 1,000 characters.";
  }

  if (Object.keys(errors).length > 0) {
    return { status: "error", values, errors };
  }

  // TODO: send the message (the destination is not decided yet). When sending
  // is added, also handle the failure state from docs/homepage.md.
  return success;
}
