import { createFileRoute } from "@tanstack/react-router";
import AboutPage from "../features/AboutPage";

export const Route = createFileRoute("/about")({
  head: () => ({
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
