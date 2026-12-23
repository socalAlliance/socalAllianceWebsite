// The newsletter: posts from the team's Discord, served by socalalliance.org.
// data/announcements.json is the saved copy (npm run sync), shown until the live posts arrive.
import saved from "@/data/announcements.json";

export type Media = { url: string; type: string; name?: string };
export type Post = {
  id: string;
  content: string;
  timestamp: string;
  media: Media[];
};

const API =
  process.env.NEXT_PUBLIC_ANNOUNCEMENTS_API_BASE ??
  (process.env.NODE_ENV === "development"
    ? "http://localhost:3001"
    : "https://socalalliance.org");

const text = (value: unknown) => (typeof value === "string" ? value : "");

/** Keeps what is usable, so one odd post can't break the page. */
function clean(posts: unknown): Post[] {
  if (!Array.isArray(posts)) return [];
  return posts
    .filter((post) => post && typeof post === "object")
    .map(({ id, content, timestamp, media }, i) => ({
      id: text(id) || String(i),
      content: text(content),
      timestamp: text(timestamp),
      media: (Array.isArray(media) ? media : [])
        .filter((item) => item && typeof item.url === "string")
        .map(({ url, type, name }) => ({
          url,
          type: text(type),
          name: text(name),
        })),
    }));
}

export const savedPosts = clean(saved.posts);
export const savedAt: string = saved.savedAt;

export async function loadPosts(signal: AbortSignal, before = "") {
  const response = await fetch(
    `${API}/api/announcements${before ? "?before=" + encodeURIComponent(before) : ""}`,
    {
      cache: "no-store",
      signal,
    },
  );
  if (!response.ok)
    throw new Error(`Announcements returned ${response.status}`);
  const posts = await response.json();
  if (!Array.isArray(posts))
    throw new Error("Announcements came back in a new format");
  return {
    posts: clean(posts),
    next: response.headers.get("X-Next-Before") || "",
  };
}

export const mediaUrl = (url: string) =>
  url.startsWith("/downloads/")
    ? API + url
    : /^https?:\/\//i.test(url)
      ? url
      : null;

/** The text of a post without Discord leftovers: role tags, and links that are shown as pictures instead. */
export const postText = (content: string) =>
  content
    .replace(/https?:\/\/\S+\.(png|jpe?g|gif|webp|mp4|webm|mov)(\?\S*)?/gi, "")
    .replace(/https?:\/\/(www\.)?(tenor|giphy|klipy)\.com\S*/gi, "")
    .replace(/(^|\s)@(role|everyone|here)\b/gi, "$1")
    .replace(/<[@#][!&]?\d+>/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

export const postDate = (timestamp: string) => {
  const date = new Date(timestamp.replace(/\.\d+/, ""));
  return Number.isNaN(date.getTime()) ? null : date;
};
