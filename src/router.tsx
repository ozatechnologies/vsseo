import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  return createRouter({
    routeTree,
    context: { queryClient: undefined },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
  });
};

export interface RouterContext {
  queryClient?: never;
}
