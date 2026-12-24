import { CheckCircle, Clock, Award, HeartHandshake } from "lucide-react";
import { claims } from "@/content/claims";

const { stats, testimonial, wwfPartnership } = claims;

const steps = [
  { title: "Tell us what you need", text: "Your kind of business, your place and your waste." },
  { title: "Get a free consultation", text: "We look at your needs and prepare a customized quote." },
  { title: "Agree on a schedule", text: "Pickups and services at times that fit your business." },
];

const features = [
  {
    icon: CheckCircle,
    title: "Regulatory Compliance",
    description: "We ensure all waste management practices meet Kenya's environmental regulations and standards.",
  },
  {
    icon: Clock,
    title: "Reliable Scheduling",
    description: "Consistent, on-time service with flexible scheduling to match your business operations.",
  },
  {
    icon: Award,
    title: "Industry Expertise",
    description: stats.years.confirmed
      ? `${stats.years.value} years of experience serving diverse sectors including hospitality, healthcare, and retail.`
      : "Solutions for diverse sectors including hospitality, healthcare, and retail.",
  },
  {
    icon: HeartHandshake,
    title: "Community Focused",
    description: wwfPartnership.confirmed
      ? "Partnering with WWF Kenya and local communities for lasting environmental impact."
      : "Working with local communities for lasting environmental impact.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="bg-muted/30 py-20">
      <div className="container px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
              Why Businesses Trust Dessmi Ltd
            </h2>
            <p className="mb-8 text-muted-foreground">
              We go beyond waste collection to deliver comprehensive environmental solutions 
              that protect your business, community, and the planet.
            </p>
            
            <div className="grid gap-6 sm:grid-cols-2">
              {features.map((feature) => (
                <div key={feature.title} className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <feature.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="rounded-2xl bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 p-4 sm:aspect-square sm:p-8">
              <div className="flex h-full flex-col justify-center rounded-xl border border-border bg-card p-6 sm:p-8">
                {testimonial.confirmed ? (
                  <>
                    <blockquote className="text-lg italic text-foreground">"{testimonial.text}"</blockquote>
                    <div className="mt-6">
                      <div className="font-semibold text-foreground">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.detail}</div>
                    </div>
                  </>
                ) : (
                  <>
                    <h3 className="mb-6 text-xl font-bold text-foreground">How It Works</h3>
                    <ol className="space-y-6">
                      {steps.map((step, index) => (
                        <li key={step.title} className="flex gap-4">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                            {index + 1}
                          </span>
                          <div>
                            <div className="font-semibold text-foreground">{step.title}</div>
                            <p className="text-sm text-muted-foreground">{step.text}</p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
