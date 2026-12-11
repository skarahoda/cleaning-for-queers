import { createFileRoute } from "@tanstack/react-router";
import { SignInPage } from "#features";

export const Route = createFileRoute("/sign-in")({
  headers: () => ({ "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex" }),
  head: () => ({
    meta: [{ title: "Sign in | Cleaning for Queers" }, { name: "robots", content: "noindex" }],
  }),
  component: SignInPage,
});
