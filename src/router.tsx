import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export function getRouter() {
  return createRouter({
    routeTree,
    scrollRestoration: true,
    scrollToTopSelectors: ["body", '[data-scroll-restoration-id="quote-requests"]'],
  });
}

declare module "@tanstack/react-router" {
  // oxlint-disable-next-line typescript/consistent-type-definitions -- Router augments this interface.
  interface Register {
    router: ReturnType<typeof getRouter>;
  }
}
