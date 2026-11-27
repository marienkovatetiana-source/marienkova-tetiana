"use server";

import { Resend } from "resend";
import {
  honeypotName,
  initialContactState,
  messageLimit,
  type ContactState,
} from "./contactState";

// Resend's test sender delivers only to the address of the Resend account.
const sender = "Портфоліо <onboarding@resend.dev>";
const recipient = "marienkovatetiana@gmail.com";

async function sendLetter(name: string, email: string, message: string) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) throw new Error("RESEND_API_KEY is not set");

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from: sender,
    to: recipient,
    replyTo: email,
    subject: `Заявка з сайту від ${name.replace(/\s+/g, " ")}`,
    text: `Ім'я: ${name}\nПошта: ${email}\n\nПовідомлення:\n${message}`,
  });
  if (error) throw new Error(`${error.name}: ${error.message}`);
}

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

  // A missing key, an exception and an error from Resend are handled alike.
  try {
    await sendLetter(name, email, message);
  } catch (error) {
    // Only the message: the key must never reach the logs.
    console.error(
      "Contact form: sending failed.",
      error instanceof Error ? error.message : "Unknown error",
    );
    return { status: "failed", values, errors: {} };
  }

  return success;
}
