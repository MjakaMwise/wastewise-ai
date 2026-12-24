import { ExternalLink } from "lucide-react";
import { site } from "@/config/site";

/** Google's map of the company's place, with a link for directions. It needs no key. */
export function AddressMap() {
  const place = encodeURIComponent(site.mapPlace);

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <iframe
        title={`Map of ${site.mapPlace}`}
        src={`https://www.google.com/maps?q=${place}&output=embed`}
        loading="lazy"
        className="block aspect-video w-full border-0 bg-muted/50"
      />
      <a
        href={`https://www.google.com/maps/search/?api=1&query=${place}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-between gap-4 border-t border-border px-4 py-3 text-sm font-medium text-primary hover:underline"
      >
        Open {site.mapPlace} in Google Maps
        <ExternalLink className="h-4 w-4 shrink-0" />
      </a>
    </div>
  );
}
