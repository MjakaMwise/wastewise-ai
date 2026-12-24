import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Opens every page at the top, or at the section named after the # in the address.
 * Also with the back button: the browser's own memory of the position is switched off,
 * because it belongs to a page with another length.
 */
export const ScrollManager = () => {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    window.history.scrollRestoration = "manual";
  }, []);

  useEffect(() => {
    const section = hash && document.getElementById(hash.slice(1));
    if (section) section.scrollIntoView({ behavior: "instant" });
    else window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, hash, key]);

  return null;
};
