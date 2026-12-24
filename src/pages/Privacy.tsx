import { TextPage, TextSection } from "@/components/TextPage";
import { site } from "@/config/site";
import { formEndpoint } from "@/lib/enquiry";

const Privacy = () => (
  <TextPage
    title="Privacy"
    intro="What happens to your details when you visit this website or ask us for a quote."
    changed="24 December 2026"
  >
    <TextSection title="Who we are">
      <p>
        This is the website of {site.name}, {site.address}. If you have a question about your
        details, call <a href={site.phoneLink}>{site.phone}</a> or write to{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </TextSection>

    <TextSection title="When you ask for a quote">
      {formEndpoint() ? (
        <p>
          When you press send, the form on our Contact page passes what you typed to a form service.
          That is a separate company that delivers the message to us.
        </p>
      ) : site.whatsapp ? (
        <p>
          The form on our Contact page keeps nothing. It puts what you typed into a message and opens
          WhatsApp with it. We only receive it when you press send there. WhatsApp handles your
          message under{" "}
          <a href="https://www.whatsapp.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">
            its own privacy policy
          </a>
          .
        </p>
      ) : (
        <p>
          The form on our Contact page keeps nothing. It puts what you typed into a message and opens
          your email app with it. We only receive it when you press send there.
        </p>
      )}
      <p>
        We use the details you send us to answer you, to prepare your quote and to do the work you
        ask for.
      </p>
    </TextSection>

    <TextSection title="When you look around">
      <p>This website sets no cookies of its own and does not count or follow its visitors.</p>
      <p>
        The map on our Contact page comes from Google. To deliver it, Google sees the internet address
        of your device, and it may use its own cookies.{" "}
        <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
          Google's privacy policy
        </a>{" "}
        explains what happens there.
      </p>
    </TextSection>

    <TextSection title="Your choice">
      <p>
        You can always call us instead of using the form. You can also ask us which of your details
        we have, and ask us to correct or delete them.
      </p>
    </TextSection>
  </TextPage>
);

export default Privacy;
