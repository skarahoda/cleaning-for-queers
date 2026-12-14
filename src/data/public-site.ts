export const publicSiteOrigin = "https://cleaningforqueers.ca";
export const publicPagePaths = ["/", "/about", "/services", "/quote"] as const;

export function canonicalLink(path: (typeof publicPagePaths)[number]) {
  return { rel: "canonical", href: new URL(path, publicSiteOrigin).href };
}
