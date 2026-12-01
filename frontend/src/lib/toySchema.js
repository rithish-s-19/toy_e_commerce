import { z } from "zod";

const toySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Toy name must be at least 2 characters.")
    .max(60, "Toy name must be 60 characters or fewer."),
  emoji: z
    .string()
    .trim()
    .min(1, "Enter an emoji for this toy.")
    .max(8, "Emoji must be 8 characters or fewer.")
});

export default toySchema;