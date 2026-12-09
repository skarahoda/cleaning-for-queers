import { createFileRoute } from "@tanstack/react-router";
import { createCsrfMiddleware } from "@tanstack/react-start";
import { handleTrpcRequest } from "../../../data/trpc.server";

export const Route = createFileRoute("/api/trpc/$")({
  server: {
    middleware: [createCsrfMiddleware()],
    handlers: { POST: handleTrpcRequest },
  },
});
