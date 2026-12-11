/** Ask Wikimedia or Unsplash for a given width instead of the 1280px original. */
export function sized(url: string, width: 500 | 960 | 1280 | 1920) {
  return url.replace("/1280px-", `/${width}px-`).replace("w=1200", `w=${width}`);
}

/** Two sizes, so phones do not download the desktop photo. */
export function srcSet(url: string) {
  return `${sized(url, 500)} 500w, ${sized(url, 960)} 960w`;
}
