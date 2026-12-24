import { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { usePageMeta } from "@/hooks/use-page-meta";

interface TextPageProps {
  title: string;
  intro: string;
  /** Date of the last change of the text. */
  changed: string;
  children: ReactNode;
}

/** A page that is mostly text, such as the privacy page. */
export function TextPage({ title, intro, changed, children }: TextPageProps) {
  usePageMeta(title, intro);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-16 md:py-24">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="mb-4 text-4xl font-bold text-foreground md:text-5xl">{title}</h1>
              <p className="text-lg text-muted-foreground">{intro}</p>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-3xl space-y-6">
              {children}
              <p className="text-center text-sm text-muted-foreground">Last changed on {changed}</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export function TextSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-xl border border-border bg-card p-6 md:p-8">
      <h2 className="mb-3 text-xl font-bold text-foreground">{title}</h2>
      <div className="space-y-3 text-muted-foreground [&_a]:font-medium [&_a]:text-primary [&_a]:underline">
        {children}
      </div>
    </div>
  );
}
