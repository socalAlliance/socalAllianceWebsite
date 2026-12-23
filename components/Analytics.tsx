"use client";

import { useEffect } from "react";
import { site } from "@/lib/site";

/** Google Analytics, on the real domain only, so previews never count as visits. */
export function Analytics() {
  useEffect(() => {
    if (
      !/(^|\.)socalalliance\.org$/.test(location.hostname) ||
      document.getElementById("ga")
    )
      return;
    const w = window as unknown as {
      dataLayer: unknown[];
      gtag: (...args: unknown[]) => void;
    };
    w.dataLayer = w.dataLayer || [];
    // gtag.js reads the arguments object itself, so this can't be an arrow function
    w.gtag = function () {
      // eslint-disable-next-line prefer-rest-params -- gtag requires an Arguments object.
      w.dataLayer.push(arguments);
    };
    w.gtag("js", new Date());
    w.gtag("config", site.analyticsId);
    const script = document.createElement("script");
    script.id = "ga";
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${site.analyticsId}`;
    document.head.append(script);
  }, []);
  return null;
}
