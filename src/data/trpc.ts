import { createTRPCClient, httpLink } from "@trpc/client";
import type { AppRouter } from "./trpc.server";

export const trpc = createTRPCClient<AppRouter>({
  links: [httpLink({ url: "/api/trpc" })],
});
