/** Turns what a visitor typed into a message and brings it to the company. */

export interface EnquiryField {
  /** Name of the value for a form service, for example "email". */
  name: string;
  /** What people read in the message, for example "Email". */
  label: string;
  value: string;
}

const filledIn = (fields: EnquiryField[]) =>
  fields.map((field) => ({ ...field, value: field.value.trim() })).filter((field) => field.value);

/** The message as plain text. Fields that were left empty are left out. */
export const buildMessage = (opening: string, fields: EnquiryField[]) =>
  [opening, "", ...filledIn(fields).map(({ label, value }) => `${label}: ${value}`)].join("\n");

export const whatsappLink = (number: string, message: string) =>
  `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

export const emailLink = (address: string, subject: string, message: string) =>
  `mailto:${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    message.replace(/\n/g, "\r\n"),
  )}`;

/** Address of the optional form service, see .env.example. Empty when there is none. */
export const formEndpoint = () => (import.meta.env.VITE_FORM_ENDPOINT ?? "").trim();

const LONGEST_WAIT = 15_000;

/**
 * Sends the fields to a form service such as Formspree or Web3Forms.
 * True only when the service confirms that it has the message. Anything else is false:
 * an error, a refusal, an answer that is not JSON, or no answer in time.
 */
export const postEnquiry = async (endpoint: string, subject: string, fields: EnquiryField[]) => {
  const waiting = new AbortController();
  const timer = setTimeout(() => waiting.abort(), LONGEST_WAIT);
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        subject,
        ...Object.fromEntries(filledIn(fields).map(({ name, value }) => [name, value])),
      }),
      signal: waiting.signal,
    });
    if (!response.ok) return false;
    const answer = await response.json();
    // Some services answer "200 OK" and say in the text that they refused the message.
    const refused = answer.error || answer.errors?.length;
    return !refused && String(answer.success) !== "false" && String(answer.ok) !== "false";
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
};
