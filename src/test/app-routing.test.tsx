import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it.each([
    "/",
    "/markets",
    "/markets/brazil",
    "/markets/ontario",
    "/igaming-consultant",
    "/fractional-cmo-coo",
    "/advisory/pam-decoupling",
    "/unit-economics",
    "/igaming-platform",
    "/sto-framework",
    "/decision-ai",
    "/crm-lifecycle",
    "/methodology",
    "/intelligence-map",
    "/authority",
    "/about",
    "/brand",
    "/research",
    "/services",
    "/work",
    "/contact",
    "/admin",
    "/admin/login",
  ])("matches a page for %s instead of falling back to not found", (path) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes(path);

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });
});
