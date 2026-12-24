import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AddressMap } from "@/components/AddressMap";
import { EnquirySend } from "@/components/EnquirySend";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { site } from "@/config/site";
import { claims } from "@/content/claims";
import { services } from "@/content/services";
import { useEnquiry } from "@/hooks/use-enquiry";
import { usePageMeta } from "@/hooks/use-page-meta";

const emptyForm = { firstName: "", lastName: "", email: "", phone: "", company: "", service: "", message: "" };

const Contact = () => {
  usePageMeta(
    "Contact Us",
    "Ask Dessmi Ltd for a free consultation and a quote for waste collection, fumigation, cleaning or recycling in Mombasa.",
  );

  // Links on the Services page bring the service along: /contact?service=recycling
  const [params] = useSearchParams();
  const [form, setForm] = useState({
    ...emptyForm,
    service: services.find((service) => service.id === params.get("service"))?.name ?? "",
  });
  const change = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [event.target.id]: event.target.value });

  const name = `${form.firstName.trim()} ${form.lastName.trim()}`;
  const enquiry = useEnquiry({
    subject: `Quote request from ${name}`,
    opening: `Hello ${site.name}, I would like a quote.`,
    fields: [
      { name: "name", label: "Name", value: name },
      { name: "email", label: "Email", value: form.email },
      { name: "phone", label: "Phone", value: form.phone },
      { name: "company", label: "Company", value: form.company },
      { name: "service", label: "Service", value: form.service },
      { name: "message", label: "Message", value: form.message },
    ],
    onSent: () => setForm(emptyForm),
  });

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-16 md:py-24">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="mb-4 text-4xl font-bold text-foreground md:text-5xl">
                Contact Us
              </h1>
              <p className="text-lg text-muted-foreground">
                Ready to improve your waste management? Get in touch for a free consultation 
                and customized quote for your business.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Content */}
        <section className="py-16">
          <div className="container px-4 md:px-6">
            <div className="grid gap-12 lg:grid-cols-2">
              {/* Contact Form */}
              <Card>
                <CardHeader>
                  <CardTitle>Request a Quote</CardTitle>
                  <CardDescription>
                    Tell us what you need, and our team will get back to you
                    {claims.answerTime.confirmed && ` ${claims.answerTime.usual}`}.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={enquiry.submit} className="space-y-6">
                    <fieldset disabled={enquiry.status === "sending"} className="min-w-0 space-y-6">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="firstName">First Name</Label>
                          <Input
                            id="firstName"
                            placeholder="John"
                            value={form.firstName}
                            onChange={change}
                            autoComplete="given-name"
                            maxLength={60}
                            pattern=".*\S.*"
                            title="Please enter your name."
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="lastName">Last Name</Label>
                          <Input
                            id="lastName"
                            placeholder="Doe"
                            value={form.lastName}
                            onChange={change}
                            autoComplete="family-name"
                            maxLength={60}
                            pattern=".*\S.*"
                            title="Please enter your name."
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="john@company.com"
                          value={form.email}
                          onChange={change}
                          autoComplete="email"
                          maxLength={200}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="0700 000 000"
                          value={form.phone}
                          onChange={change}
                          autoComplete="tel"
                          maxLength={30}
                          pattern="(?:\D*\d){7}.*"
                          title="Please enter a phone number with at least 7 digits."
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="company">Company Name</Label>
                        <Input
                          id="company"
                          placeholder="Your Company Ltd"
                          value={form.company}
                          onChange={change}
                          autoComplete="organization"
                          maxLength={100}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="service">Service Interested In</Label>
                        <Select value={form.service} onValueChange={(service) => setForm({ ...form, service })}>
                          <SelectTrigger id="service">
                            <SelectValue placeholder="Select a service" />
                          </SelectTrigger>
                          <SelectContent>
                            {services.map((service) => (
                              <SelectItem key={service.id} value={service.name}>
                                {service.name}
                              </SelectItem>
                            ))}
                            <SelectItem value="Multiple Services">Multiple Services</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message">Message</Label>
                        <Textarea 
                          id="message" 
                          placeholder="Tell us about your waste management needs..."
                          rows={4}
                          value={form.message}
                          onChange={(event) => {
                            const blank = !event.target.value.trim();
                            event.target.setCustomValidity(blank ? "Please write your message." : "");
                            change(event);
                          }}
                          maxLength={3000}
                          required
                        />
                      </div>
                    </fieldset>

                    <EnquirySend enquiry={enquiry} />
                  </form>
                </CardContent>
              </Card>

              {/* Contact Info */}
              <div className="space-y-8">
                <div>
                  <h2 className="mb-6 text-2xl font-bold text-foreground">Get in Touch</h2>
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                        <Phone className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">Phone</h3>
                        <a href={site.phoneLink} className="text-muted-foreground hover:text-primary">
                          {site.phone}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-secondary/10">
                        <Mail className="h-6 w-6 text-secondary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">Email</h3>
                        <a href={`mailto:${site.email}`} className="text-muted-foreground hover:text-primary">
                          {site.email}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-accent/10">
                        <MapPin className="h-6 w-6 text-accent" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">Location</h3>
                        <p className="text-muted-foreground">
                          {site.address}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                        <Clock className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">Business Hours</h3>
                        <p className="text-muted-foreground">
                          {site.hours.map((line) => <span key={line} className="block">{line}</span>)}
                          {claims.emergency.confirmed && "24/7 Emergency Services Available"}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <AddressMap />

                {/* Quick Response */}
                <div className="rounded-xl border border-border bg-primary/5 p-6">
                  <h3 className="mb-2 font-semibold text-foreground">Is it urgent?</h3>
                  <p className="text-sm text-muted-foreground">
                    {claims.answerTime.confirmed &&
                      `We aim to respond to all inquiries ${claims.answerTime.officeHours} during business hours. `}
                    Call us directly on{" "}
                    <a href={site.phoneLink} className="font-medium text-primary underline">
                      {site.phone}
                    </a>
                    .
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
