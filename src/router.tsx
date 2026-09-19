import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
    defaultViewTransition: {
      // Per-navigation transition types:
      // - into PIN: slides up
      // - into the transfer page: slides right (50ms)
      // - back home from transfer: slides left (50ms)
      // - PIN -> success: smooth slide (100ms)
      // - back home from success: slides left (50ms)
      types: ({ fromLocation, toLocation }) => {
        const to = toLocation?.pathname;
        const from = fromLocation?.pathname;
        if (to === "/pin") return ["vt-up"];
        if (to === "/success-simulator") return ["vt-success"];
        if (to === "/" || to === "/home") {
          if (from === "/success-simulator") return ["vt-back"];
          if (from === "/transfersimulator") return ["vt-left"];
          if (from === "/") return []; // splash -> home: no slide
          return [];
        }
        if (to === "/transfersimulator" && (from === "/" || from === "/home")) {
          return ["vt-right"];
        }
        return [];
      },
    },
  });

  return router;
};
