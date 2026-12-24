import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, CalendarCheck, Leaf, MapPin, Recycle, Shield, Users } from "lucide-react";
import { claims } from "@/content/claims";

const { years, clients, recycled } = claims.stats;

/** Three cards: first the numbers that the company confirmed, then what is certain anyway. */
const highlights = [
  ...(years.confirmed ? [{ icon: Shield, title: years.value, text: "Years of Experience", isNumber: true }] : []),
  ...(clients.confirmed ? [{ icon: Users, title: clients.value, text: "Satisfied Clients", isNumber: true }] : []),
  ...(recycled.confirmed ? [{ icon: Leaf, title: recycled.value, text: "Tons Recycled Yearly", isNumber: true }] : []),
  { icon: CalendarCheck, title: "Scheduled Pickups", text: "Daily, weekly or custom", isNumber: false },
  { icon: Recycle, title: "Recycling", text: "Plastics, paper, metal and organic waste", isNumber: false },
  { icon: MapPin, title: "Based in Bamburi", text: "Serving businesses across Kenya", isNumber: false },
].slice(0, 3);

const tints = ["bg-primary/10 text-primary", "bg-secondary/10 text-secondary", "bg-accent/10 text-accent"];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <div className="container px-4 py-20 md:px-6 md:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            <Leaf className="h-4 w-4" />
            Leading Environmental Solutions in Mombasa
          </div>
          
          <h1 className="mb-6 text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
            Professional Waste Management for a{" "}
            <span className="text-primary">Cleaner Tomorrow</span>
          </h1>
          
          <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground md:text-xl">
            Dessmi Ltd delivers comprehensive waste management, fumigation, and environmental cleaning services.{" "}
            {claims.manyClients.confirmed
              ? "Trusted by businesses across Kenya for sustainable, reliable solutions."
              : "Sustainable, reliable solutions for businesses across Kenya."}
          </p>
          
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" asChild>
              <Link to="/contact">
                Get Free Quote
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/services">Explore Services</Link>
            </Button>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {highlights.map((item, index) => (
            <div key={item.title} className="flex items-center gap-4 rounded-lg border border-border bg-card p-6">
              <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg ${tints[index]}`}>
                <item.icon className="h-6 w-6" />
              </div>
              <div>
                <div className={`font-bold text-foreground ${item.isNumber ? "text-2xl" : "text-lg"}`}>
                  {item.title}
                </div>
                <div className="text-sm text-muted-foreground">{item.text}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
