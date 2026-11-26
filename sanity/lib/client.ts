import { createClient } from "next-sanity";

export const sanityClient = createClient({
  projectId: "hel8ytiv",
  dataset: "production",
  apiVersion: "2026-11-26",
  useCdn: true,
});