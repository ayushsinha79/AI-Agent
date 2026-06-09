import { z } from "zod";

export const WebsiteSchema = z.object({
  html: z.string(),
  css: z.string(),
  js: z.string(),
});

export type Website = z.infer<typeof WebsiteSchema>;