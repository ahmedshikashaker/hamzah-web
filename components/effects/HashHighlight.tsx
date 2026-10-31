"use client";

import { useEffect } from "react";

/**
 * Highlights the element named by the URL hash. `:target` doesn't update on
 * client-side (pushState) navigations, so this covers links from other pages.
 */
export function HashHighlight() {
  useEffect(() => {
    let timer: number | undefined;

    const flash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const element = id ? document.getElementById(id) : null;
      if (!element) return;
      element.removeAttribute("data-flash");
      // Restart the CSS animation if the same anchor is chosen twice.
      void element.getBoundingClientRect();
      element.setAttribute("data-flash", "");
      window.clearTimeout(timer);
      timer = window.setTimeout(() => element.removeAttribute("data-flash"), 3400);
    };

    flash();
    window.addEventListener("hashchange", flash);
    return () => {
      window.removeEventListener("hashchange", flash);
      window.clearTimeout(timer);
    };
  }, []);

  return null;
}
