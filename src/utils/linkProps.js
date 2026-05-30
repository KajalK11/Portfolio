/** Returns target/rel props for external http(s) links. */
export function getExternalLinkProps(href) {
  if (!href || typeof href !== "string") return {};

  const isExternal =
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("//");

  if (isExternal) {
    return {
      target: "_blank",
      rel: "noopener noreferrer",
    };
  }

  return {};
}

export function ensureHttpsUrl(url) {
  if (!url) return "";
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  return `https://${url.replace(/^\/+/, "")}`;
}
