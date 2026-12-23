import type { Profile } from "@/data/portfolio";

/** Next.js doesn't add the base path to plain links, so files in /public need it here. */
export const resumeUrl = ({ resume }: Profile) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/${resume}`;
