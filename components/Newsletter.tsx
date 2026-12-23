"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import {
  type Media,
  type Post,
  loadPosts,
  mediaUrl,
  postDate,
  postText,
  savedAt,
  savedPosts,
} from "@/lib/announcements";
import { links } from "@/lib/site";
import { OutLink } from "./OutLink";
import styles from "./Newsletter.module.css";

const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "America/Los_Angeles",
});

// [words](address), or a bare address without the punctuation that follows it
const LINK =
  /\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)|https?:\/\/[^\s<>]*[^\s<>.,;:!?)\]'"*]/gi;

/** What to show for a bare address: the site's name, since the full thing can run to several lines. */
function linkName(address: string) {
  const [, host = address, rest = ""] =
    address.match(/^https?:\/\/(?:www\.|m\.)?([^/?#]+)\/?(.*)$/i) ?? [];
  if (host === "signupgenius.com") return "Sign up on SignUpGenius";
  return rest ? `${host}/…` : host;
}

function Text({ children }: { children: string }) {
  const parts: ReactNode[] = [];
  let end = 0;
  for (const match of children.matchAll(LINK)) {
    const address = match[2] ?? match[0];
    parts.push(
      children.slice(end, match.index),
      <OutLink key={match.index} href={address} title={address}>
        {match[1] ?? linkName(address)}
      </OutLink>,
    );
    end = match.index + match[0].length;
  }
  return [...parts, children.slice(end)];
}

/** GIFs arrive as silent looping videos. They play by themselves unless the visitor asked for less motion. */
function Video({ url, onError }: { url: string; onError: () => void }) {
  const gif = /tenor|giphy|klipy|discordapp/i.test(url);
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    if (gif && !matchMedia("(prefers-reduced-motion: reduce)").matches)
      video.current?.play().catch(() => {});
  }, [gif]);
  return (
    <video
      ref={video}
      src={url}
      controls
      muted={gif}
      loop={gif}
      playsInline
      preload="metadata"
      onError={onError}
    />
  );
}

function Attachment({ media }: { media: Media }) {
  const [failed, setFailed] = useState(false);
  const url = mediaUrl(media.url);
  if (!url || failed || /signupgenius\.com\/images\/theme/.test(url))
    return null; // stock art that comes with every sign-up link
  if (media.type === "file")
    return (
      <OutLink className="link" href={url}>
        {media.name || url.split("/").pop() || "Download file"}
      </OutLink>
    );
  if (/youtube\.com\/embed\//.test(url)) {
    return (
      <iframe
        src={url.replace("youtube.com", "youtube-nocookie.com")}
        title="Video from this post"
        loading="lazy"
        allowFullScreen
        allow="encrypted-media; picture-in-picture"
      />
    );
  }
  if (media.type === "video")
    return <Video url={url} onError={() => setFailed(true)} />;
  return (
    <img src={url} alt="" loading="lazy" onError={() => setFailed(true)} />
  );
}

export function Newsletter() {
  const [posts, setPosts] = useState<Post[]>(savedPosts);
  const [failed, setFailed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [retry, setRetry] = useState(0);
  const [cursor, setCursor] = useState<string | null>("");
  const list = useRef<HTMLDivElement>(null);
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (cursor === null) return;
    const abort = new AbortController();
    let started = false;
    const load = async () => {
      if (started || abort.signal.aborted) return;
      started = true;
      setLoading(true);
      setFailed(false);
      try {
        const page = await loadPosts(abort.signal, cursor);
        if (abort.signal.aborted) return;
        setPosts((old) => {
          const merged = cursor ? [...old, ...page.posts] : page.posts;
          return Array.from(
            new Map(merged.map((post) => [post.id, post])).values(),
          );
        });
        setCursor(page.next && page.next !== cursor ? page.next : null);
      } catch {
        if (!abort.signal.aborted) setFailed(true);
      } finally {
        if (!abort.signal.aborted) setLoading(false);
      }
    };
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) void load();
      },
      { root: list.current, rootMargin: "0px 0px 180px 0px" },
    );
    if (!cursor) void load();
    else if (end.current) observer.observe(end.current);
    return () => {
      abort.abort();
      observer.disconnect();
    };
  }, [cursor, retry]);

  // a post with nothing left to show (only a GIF link, for example) is skipped unless it has a picture
  const visible = posts.filter(
    (post) => postText(post.content) || post.media.length,
  );
  return (
    <section aria-labelledby="newsletter">
      <h2 id="newsletter" data-reveal="rise">
        Newsletter
      </h2>
      <div
        ref={list}
        className={styles.posts}
        role="region"
        aria-label="Scrollable announcements"
        tabIndex={0}
        data-reveal="rise"
      >
        {visible.length === 0 && cursor === null && (
          <p>No announcements yet.</p>
        )}
        {visible.map((post) => {
          const date = postDate(post.timestamp);
          const text = postText(post.content);
          return (
            <article className={styles.post} key={post.id}>
              {date && (
                <time dateTime={date.toISOString()}>
                  {dateFormat.format(date)}
                </time>
              )}
              <div className={styles.body}>
                {text && (
                  <p>
                    <Text>{text}</Text>
                  </p>
                )}
                {post.media.length > 0 && (
                  <div className={styles.media}>
                    {post.media.map((m, k) => (
                      <Attachment key={`${m.url}-${k}`} media={m} />
                    ))}
                  </div>
                )}
              </div>
            </article>
          );
        })}
        <div ref={end} style={{ minHeight: 1 }} role="status">
          {loading && cursor ? "Loading older announcements…" : null}
          {failed && (
            <button
              className="button plain"
              onClick={() => setRetry((r) => r + 1)}
            >
              Retry {cursor ? "older announcements" : "live feed"}
            </button>
          )}
        </div>
      </div>
      <div className={`actions ${styles.actions}`}>
        <OutLink className="button plain" href={links.volunteerNewsletter}>
          Get volunteer emails
        </OutLink>
      </div>
      <p className={styles.status} role="status">
        {failed &&
          !cursor &&
          `Showing posts saved on ${dateFormat.format(new Date(savedAt))}.`}
      </p>
    </section>
  );
}
