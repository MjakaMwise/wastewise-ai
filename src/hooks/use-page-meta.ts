import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { site } from "@/config/site";
import { cleanSiteUrl } from "@/lib/site-url";

/** Gives the page its own title and description, and its web address once VITE_SITE_URL is set. */
export const usePageMeta = (title: string, description: string) => {
  const { pathname } = useLocation();

  useEffect(() => {
    const fullTitle = title.includes(site.name) ? title : `${title} | ${site.name}`;
    document.title = fullTitle;
    const set = (selector: string, text: string) =>
      document.head.querySelector(selector)?.setAttribute("content", text);
    set('meta[name="description"]', description);
    set('meta[property="og:title"]', fullTitle);
    set('meta[property="og:description"]', description);

    const url = cleanSiteUrl(import.meta.env.VITE_SITE_URL);
    if (!url) return;
    const canonical = document.createElement("link");
    canonical.rel = "canonical";
    canonical.href = url + pathname;
    document.head.append(canonical);
    return () => canonical.remove();
  }, [title, description, pathname]);
};
