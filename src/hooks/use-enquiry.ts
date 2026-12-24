import { useRef, useState, type FormEvent } from "react";
import { site } from "@/config/site";
import {
  buildMessage,
  emailLink,
  formEndpoint,
  postEnquiry,
  whatsappLink,
  type EnquiryField,
} from "@/lib/enquiry";

/**
 * - ready: nothing happened yet
 * - opened: WhatsApp or the email app was opened, the visitor still has to press send there
 * - sending, sent, failed: only with a form service
 */
export type EnquiryStatus = "ready" | "opened" | "sending" | "sent" | "failed";

interface EnquiryOptions {
  subject: string;
  /** First line of the message. */
  opening: string;
  fields: EnquiryField[];
  /** Called when a form service confirmed the message, so that the form can be emptied. */
  onSent: () => void;
}

export const useEnquiry = ({ subject, opening, fields, onSent }: EnquiryOptions) => {
  const [status, setStatus] = useState<EnquiryStatus>("ready");
  const [trap, setTrap] = useState("");
  const busy = useRef(false);

  const endpoint = formEndpoint();
  const message = buildMessage(opening, fields);
  const whatsapp = site.whatsapp ? whatsappLink(site.whatsapp, message) : "";
  const email = emailLink(site.email, subject, message);
  const channel = endpoint ? "service" : whatsapp ? "whatsapp" : "email";

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (busy.current) return; // a second click while the first one is still being handled
    busy.current = true;

    if (channel === "service") {
      setStatus("sending");
      const confirmed = !trap && (await postEnquiry(endpoint, subject, fields));
      setStatus(confirmed ? "sent" : "failed");
      if (confirmed) onSent();
      busy.current = false;
      return;
    }

    if (channel === "whatsapp") window.open(whatsapp, "_blank", "noopener");
    else window.open(email, "_self");
    setStatus("opened");
    window.setTimeout(() => {
      busy.current = false;
    }, 1000);
  };

  return { channel, status, message, links: { whatsapp, email }, trap, setTrap, submit };
};

export type Enquiry = ReturnType<typeof useEnquiry>;
