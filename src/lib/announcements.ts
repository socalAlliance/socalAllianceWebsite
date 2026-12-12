export type Media = {
  url: string;
  type: "file" | "video" | "gif" | "image";
  name?: string;
  contentType?: string;
};

export type Announcement = {
  id?: string;
  content?: string;
  timestamp?: string;
  media?: Media[];
};

export const stripMediaUrls = (text: string) =>
  text
    .replace(/https?:\/\/\S+\.(png|jpe?g|gif|webp)(\?\S*)?/gi, "")
    .replace(/https?:\/\/\S+\.(mp4|webm|mov)(\?\S*)?/gi, "")
    .replace(/https?:\/\/(www\.)?(tenor\.com|giphy\.com)\S*/gi, "")
    .trim();

export const getApiBase = () => {
  // Production Express is same-origin. Static hosting can use a separate
  // backend, supplied as a build-time public URL (never a Discord token).
  if (process.env.NEXT_PUBLIC_ANNOUNCEMENTS_API_BASE) {
    return process.env.NEXT_PUBLIC_ANNOUNCEMENTS_API_BASE.replace(/\/$/, "");
  }
  if (
    typeof window !== "undefined" &&
    window.location.hostname === "beta.socalalliance.org"
  ) {
    return "https://socalalliance.org";
  }
  return "";
};

export const mediaUrl = (url: string, apiBase: string) => {
  if (url.startsWith("/downloads/")) return `${apiBase}${url}`;
  if (/^https?:\/\//i.test(url)) return url;
  return null;
};
