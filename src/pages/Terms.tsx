import { Link } from "react-router-dom";
import { TextPage, TextSection } from "@/components/TextPage";
import { site } from "@/config/site";

const Terms = () => (
  <TextPage
    title="Terms"
    intro="A few plain rules for this website, your quote and our service."
    changed="24 December 2026"
  >
    <TextSection title="Quotes">
      <p>
        A consultation and a quote are free and do not bind you to anything. The price depends on your
        kind of waste, the amount and how often we come, so this website shows no prices.{" "}
        <Link to="/contact">Ask us for a quote</Link>.
      </p>
    </TextSection>

    <TextSection title="Our service">
      <p>
        Our service starts when you and {site.name} have both agreed on the work, the schedule and the
        price. What we agree with you directly is what counts.
      </p>
    </TextSection>

    <TextSection title="This website">
      <p>
        The texts here describe our services in general. We try to keep them correct and up to date, but
        a mistake can happen. Please ask us about the rules that apply to your own waste.
      </p>
      <p>
        WhatsApp and Google Maps belong to other companies. When you use them, their own terms apply. How
        we handle your details is on our <Link to="/privacy">Privacy</Link> page.
      </p>
    </TextSection>

    <TextSection title="Questions">
      <p>
        Call <a href={site.phoneLink}>{site.phone}</a> or write to{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </TextSection>
  </TextPage>
);

export default Terms;
