import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/nunito-sans";
import { createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Layout } from "#blocks";
import "#theme/global.css";

export const Route = createRootRoute({
  ssr: true,
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "description", content: "Cleaning for Queers" },
      { title: "Cleaning for Queers" },
    ],
    links: [
      { rel: "icon", sizes: "32x32", href: "/favicon.ico" },
      { rel: "icon", type: "image/svg+xml", sizes: "any", href: "/favicon.svg" },
    ],
  }),
  shellComponent: RootDocument,
});

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="overflow-hidden bg-cream">
      <head>
        <HeadContent />
      </head>
      <body
        className="flex h-dvh flex-col overflow-y-scroll font-sans text-stone-900 antialiased"
        data-scroll-restoration-id="page"
      >
        <Layout>{children}</Layout>
        <Scripts />
      </body>
    </html>
  );
}
