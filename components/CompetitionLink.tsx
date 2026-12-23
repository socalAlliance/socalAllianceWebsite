"use client";
import { useEffect, useState } from "react";
import saved from "@/data/calendar-links.json";
import { OutLink } from "./OutLink";
type Links = Record<string, string>;
let pending: Promise<Links> | undefined;
let expires = 0;
function lookup() {
  if (!pending || Date.now() > expires) {
    expires = Date.now() + 300000;
    const base =
      process.env.NODE_ENV === "development" ? "http://localhost:3001" : "";
    pending = fetch(base + "/api/calendar-links", {
      signal: AbortSignal.timeout(12000),
    })
      .then(async (r) => {
        if (!r.ok) throw Error();
        const data = await r.json();
        if (!data || typeof data !== "object") throw Error();
        return data;
      })
      .catch(() => saved);
  }
  return pending;
}
export function CompetitionLink({
  date,
  title,
  children,
}: {
  date: string;
  title: string;
  children: string;
}) {
  const [links, setLinks] = useState<Links>(saved);
  useEffect(() => {
    let active = true;
    lookup().then((result) => {
      if (active) setLinks(result);
    });
    return () => {
      active = false;
    };
  }, []);
  const href = links[date + "|" + title];
  if (typeof href !== "string" || !href.startsWith("https://events.vex.com/"))
    return <>{children}</>;
  return (
    <OutLink
      href={href}
      style={{
        display: "block",
        textDecoration: "underline",
        textUnderlineOffset: "0.15em",
      }}
    >
      {children}
      {" ↗"}
    </OutLink>
  );
}
