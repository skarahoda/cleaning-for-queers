import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "#features";

export const Route = createFileRoute("/_public/")({
  head: () => ({
    meta: [
      { title: "Cleaning for Queers" },
      {
        name: "description",
        content: "Judgement-free home cleaning for queer and trans folks in Toronto.",
      },
    ],
  }),
  component: HomePage,
});
