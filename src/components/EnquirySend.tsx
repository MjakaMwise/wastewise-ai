import { useEffect, useRef, useState } from "react";
import { AlertCircle, CheckCircle, Copy, Mail, MessageCircle, Phone, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { site } from "@/config/site";
import type { Enquiry } from "@/hooks/use-enquiry";

const channels = {
  whatsapp: {
    icon: MessageCircle,
    button: "Send with WhatsApp",
    hint: "WhatsApp opens with your message. Press send there.",
  },
  email: {
    icon: Mail,
    button: "Send by Email",
    hint: "Your email app opens with your message. Press send there.",
  },
  service: { icon: Send, button: "Send Message", hint: "" },
};

/** The last part of the contact form: the button, and below it what really happened. */
export function EnquirySend({ enquiry }: { enquiry: Enquiry }) {
  const { channel, status, trap, setTrap } = enquiry;
  const { icon: Icon, button, hint } = channels[channel];
  const sending = status === "sending";
  const outcome = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status !== "ready" && status !== "sending") {
      outcome.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }, [status]);

  return (
    <div className="space-y-4">
      {channel === "service" && (
        // People do not see this field. A robot fills it in, and its message is then not sent.
        <div className="sr-only" aria-hidden="true">
          <label>
            Leave this empty
            <input
              name="second_contact"
              tabIndex={-1}
              autoComplete="off"
              value={trap}
              onChange={(event) => setTrap(event.target.value)}
            />
          </label>
        </div>
      )}

      <Button
        type="submit"
        className="w-full aria-disabled:opacity-60"
        aria-disabled={sending}
      >
        {sending ? "Sending..." : button}
        <Icon className="ml-2 h-4 w-4" />
      </Button>
      {hint && <p className="text-sm text-muted-foreground text-center">{hint}</p>}

      <div role="status" ref={outcome}>
        {status === "opened" && (
          <Outcome icon={channels[channel].icon} title="Now press send there">
            <p>
              {channel === "whatsapp" ? "WhatsApp" : "Your email app"} has your message ready. We only
              get it after you press send. Your text also stays here in case nothing opened.
            </p>
            <OtherWays enquiry={enquiry} />
          </Outcome>
        )}
        {status === "sent" && (
          <Outcome icon={CheckCircle} title="Thank you, your message has been sent">
            <p>
              Is it urgent? Call us on{" "}
              <a href={site.phoneLink} className="font-medium text-foreground underline">
                {site.phone}
              </a>
              .
            </p>
          </Outcome>
        )}
        {status === "failed" && (
          <Outcome icon={AlertCircle} title="Your message may not have reached us">
            <p>
              We got no confirmation. Your text is still in the form. Please send it to us in another
              way, or call.
            </p>
            <OtherWays enquiry={enquiry} />
          </Outcome>
        )}
      </div>
    </div>
  );
}

interface OutcomeProps {
  icon: typeof Send;
  title: string;
  children: React.ReactNode;
}

const Outcome = ({ icon: Icon, title, children }: OutcomeProps) => (
  <div className="flex items-start gap-3 rounded-lg border border-border bg-muted/50 p-4">
    <Icon className="w-6 h-6 text-secondary flex-shrink-0 mt-0.5" />
    <div className="min-w-0 flex-1 text-sm text-muted-foreground">
      <h3 className="text-base font-semibold text-foreground mb-1">{title}</h3>
      {children}
    </div>
  </div>
);

const OtherWays = ({ enquiry: { channel, links, message } }: { enquiry: Enquiry }) => {
  const [copied, setCopied] = useState<"" | "yes" | "no">("");
  useEffect(() => setCopied(""), [message]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied("yes");
    } catch {
      setCopied("no");
    }
  };

  return (
    <>
      <div className="flex flex-wrap gap-2 mt-4">
        {links.whatsapp && (
          <Button asChild variant="outline" size="sm">
            <a href={links.whatsapp} target="_blank" rel="noopener noreferrer">
              <MessageCircle />
              {channel === "whatsapp" ? "Open WhatsApp again" : "Send with WhatsApp"}
            </a>
          </Button>
        )}
        <Button asChild variant="outline" size="sm">
          <a href={links.email}>
            <Mail />
            {channel === "email" ? "Open the email again" : "Send by email"}
          </a>
        </Button>
        <Button type="button" variant="outline" size="sm" onClick={copy}>
          <Copy />
          {copied === "yes" ? "Copied" : "Copy the message"}
        </Button>
        <Button asChild variant="outline" size="sm">
          <a href={site.phoneLink}>
            <Phone />
            Call {site.phone}
          </a>
        </Button>
      </div>
      {copied === "no" && (
        <label className="block mt-4">
          Your browser does not allow this button to copy. Mark the text and copy it yourself:
          <Textarea
            readOnly
            rows={6}
            className="mt-2"
            value={message}
            onFocus={(event) => event.target.select()}
          />
        </label>
      )}
    </>
  );
};
