"use client";

import { useEffect, useState } from "react";
import {
  getApiBase,
  mediaUrl,
  stripMediaUrls,
  type Announcement,
  type Media,
} from "@/lib/announcements";

const LinkedText = ({ content }: { content: string }) => (
  <>
    {stripMediaUrls(content)
      .split(/(https?:\/\/[^\s]+)/g)
      .map((part, index) =>
        /^https?:\/\//i.test(part) ? (
          <a key={index} href={part} target="_blank" rel="noopener">
            {part}
          </a>
        ) : (
          part
        ),
      )}
  </>
);

const Attachment = ({ media, apiBase }: { media: Media; apiBase: string }) => {
  const url = mediaUrl(media.url, apiBase);
  if (!url) return null;
  switch (media.type) {
    case "file":
      return (
        <a className="discord-file" href={url} target="_blank" rel="noopener">
          📄 {media.name || media.url.split("/").pop() || "Download file"}
        </a>
      );
    case "video": {
      const gif =
        /\.(mp4|webm)/i.test(url) &&
        /(tenor|giphy|discord)/i.test(url) &&
        !media.url.startsWith("/downloads/");
      return gif ? (
        <video
          className="discord-gif-video"
          src={url}
          autoPlay
          loop
          muted
          playsInline
        />
      ) : (
        <video
          className="discord-video"
          src={url}
          controls
          playsInline
          preload="metadata"
        />
      );
    }
    default:
      return (
        <img
          className={media.type === "gif" ? "discord-gif" : "discord-img"}
          src={url}
          loading="lazy"
          alt=""
        />
      );
  }
};

const Announcements = () => {
  const [state, setState] = useState<{
    status: "loading" | "ready" | "error";
    items: Announcement[];
    apiBase: string;
  }>({ status: "loading", items: [], apiBase: "" });
  useEffect(() => {
    const controller = new AbortController();
    const apiBase = getApiBase();
    fetch(`${apiBase}/api/announcements`, {
      cache: "no-store",
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok)
          throw new Error(`Announcements API returned ${response.status}`);
        return response.json();
      })
      .then((items) => {
        if (!controller.signal.aborted)
          setState({
            status: "ready",
            items: Array.isArray(items) ? items : [],
            apiBase,
          });
      })
      .catch((error) => {
        if (!controller.signal.aborted) {
          console.error("Announcements load failed:", error);
          setState({ status: "error", items: [], apiBase });
        }
      });
    return () => controller.abort();
  }, []);

  return (
    <aside className="discord-panel" aria-label="Newsletter updates">
      <h3>Newsletter</h3>
      <div
        id="discord-announcements"
        className="discord-announcements"
        aria-live="polite"
      >
        {state.status === "loading" && "Loading…"}
        {state.status === "error" && "Could not load announcements."}
        {state.status === "ready" &&
          (state.items.length === 0
            ? "No announcements yet."
            : state.items.map((message, index) => {
                const media = Array.isArray(message.media) ? message.media : [];
                const text = stripMediaUrls(message.content || "");
                const date = new Date(
                  String(message.timestamp || "").replace(/\.\d+/, ""),
                );
                return (
                  <div key={message.id || index} className="discord-post">
                    {text && (
                      <p className="discord-text">
                        <LinkedText content={text} />
                      </p>
                    )}
                    {media.length > 0 && (
                      <div className="discord-images">
                        {media.map((attachment, i) => (
                          <Attachment
                            key={`${attachment.url}-${i}`}
                            media={attachment}
                            apiBase={state.apiBase}
                          />
                        ))}
                      </div>
                    )}
                    <small className="discord-time">
                      {Number.isNaN(date.getTime())
                        ? ""
                        : date.toLocaleString()}
                    </small>
                  </div>
                );
              }))}
      </div>
    </aside>
  );
};
export default Announcements;
