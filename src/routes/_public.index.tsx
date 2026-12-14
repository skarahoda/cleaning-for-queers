import { createFileRoute } from "@tanstack/react-router";
import { canonicalLink } from "#data";
import { HomePage } from "#features";

export const Route = createFileRoute("/_public/")({
  head: () => ({
    links: [canonicalLink("/")],
    meta: [
      { title: "Queer-Owned Home Cleaning in Toronto | Cleaning for Queers" },
      {
        name: "description",
        content: "Judgement-free home cleaning for queer and trans folks in Toronto.",
      },
    ],
  }),
  component: HomePage,
});
