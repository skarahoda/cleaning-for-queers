import { createFileRoute } from "@tanstack/react-router";
import HomePage from "../features/HomePage";

export const Route = createFileRoute("/")({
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
