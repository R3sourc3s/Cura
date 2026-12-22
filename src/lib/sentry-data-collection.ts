import type { ExhaustiveDataCollection } from "@sentry/nextjs";

/**
 * What Sentry may collect, shared by the server and browser setups.
 *
 * Requests, AI prompts, database queries and local variables here can hold
 * resident names, health details and staff identities, so nothing beyond
 * the error itself and its stack trace is sent.
 *
 * Sentry 11 collects all of these by default. `ExhaustiveDataCollection`
 * makes the build fail when a Sentry update adds a new category, so each
 * one gets a deliberate decision before it is ever collected.
 */
export const sentryDataCollection = {
  userInfo: false,
  cookies: false,
  httpHeaders: { request: false, response: false },
  httpBodies: [],
  urlQueryParams: false,
  graphQL: { document: false, variables: false },
  genAI: { inputs: false, outputs: false },
  mcp: { inputs: false, outputs: false },
  databaseQueryData: false,
  queues: false,
  stackFrameVariables: false,
  // Lines of our own source code around each frame, not user data.
  frameContextLines: 5,
} satisfies ExhaustiveDataCollection;
