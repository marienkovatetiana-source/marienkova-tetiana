export type ContactFieldName = "name" | "email" | "message";

export interface ContactState {
  status: "idle" | "error" | "failed" | "success";
  values: Record<ContactFieldName, string>;
  errors: Partial<Record<ContactFieldName, string>>;
}

export const messageLimit = 1000;

// A neutral name: browsers and password managers must not autofill it.
export const honeypotName = "topic_code";

export const initialContactState: ContactState = {
  status: "idle",
  values: { name: "", email: "", message: "" },
  errors: {},
};
