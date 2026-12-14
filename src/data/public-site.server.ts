import { definePlugin } from "nitro";
import { publicPagePaths } from "./public-site";

// oxlint-disable-next-line import/no-default-export -- Nitro loads runtime plugins by default export.
export default definePlugin((nitro) => {
  const fetch = nitro.fetch;

  // Normalize aliases before Nitro can serve a prerendered index.html directly.
  nitro.fetch = (request) => {
    if (request.method === "GET" || request.method === "HEAD") {
      const { pathname, search } = new URL(request.url);
      const normalized =
        pathname
          .toLowerCase()
          .replace(/\/index\.html$/, "/")
          .replace(/\/+$/, "") || "/";
      const canonical = publicPagePaths.find((path) => path === normalized);

      if (canonical && canonical !== pathname) {
        return new Response(null, { status: 308, headers: { Location: canonical + search } });
      }
    }

    return fetch(request);
  };
});
