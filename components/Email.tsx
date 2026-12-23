import { site } from "@/lib/site";

/**
 * The email address as a link. The comments tell Cloudflare not to scramble it: that rewrites the page's HTML
 * after it is built, and React then reports an error, as it did on the old site.
 */
export function Email() {
  const link = `<!--email_off--><a href="mailto:${site.email}">${site.email}</a><!--/email_off-->`;
  return <span dangerouslySetInnerHTML={{ __html: link }} />;
}
