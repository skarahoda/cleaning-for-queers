import { createFileRoute } from "@tanstack/react-router";
import { canonicalLink } from "#data";
import { AboutPage } from "#features";

export const Route = createFileRoute("/_public/about")({
  head: () => ({
    links: [canonicalLink("/about")],
    meta: [
      { title: "About | Cleaning for Queers" },
      {
        name: "description",
        content: "Meet Simay, the founder and cleaner behind Cleaning for Queers in Toronto.",
      },
    ],
  }),
  component: AboutPage,
});
