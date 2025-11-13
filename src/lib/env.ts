import { z } from "zod";

const envSchema = z.object({
  NEXT_PUBLIC_APP_NAME: z.string().default("AppFE"),
  NEXT_PUBLIC_APP_DESCRIPTION: z.string().default("App FE dengan Next JS"),
  NEXT_PUBLIC_RECAPTCHA_SITE_KEY: z
    .string()
    .default("6LdG6zAqAAAAALgZzbDvWfMoXeyQWJWRiHsQXF5k"),
  NEXT_PUBLIC_SERVER_URL: z.string().url().default("http://localhost:3001"),
  NEXT_PUBLIC_API_URL: z.string().url().default("http://localhost:3000"),
});

export const env = envSchema.parse({
  NEXT_PUBLIC_APP_NAME: process.env.NEXT_PUBLIC_APP_NAME,
  NEXT_PUBLIC_APP_DESCRIPTION: process.env.NEXT_PUBLIC_APP_DESCRIPTION,
  NEXT_PUNEXT_PUBLIC_RECAPTCHA_SITE_KEYLIC_APP_DESCRIPTION:
    process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY,
  NEXT_PUBLIC_SERVER_URL: process.env.NEXT_PUBLIC_SERVER_URL,
  NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
});

export const {
  NEXT_PUBLIC_APP_NAME: APP_NAME,
  NEXT_PUBLIC_APP_DESCRIPTION: APP_DESCRIPTION,
  NEXT_PUBLIC_RECAPTCHA_SITE_KEY: RECAPTCHA_KEY,
  NEXT_PUBLIC_SERVER_URL: SERVER_URL,
  NEXT_PUBLIC_API_URL: API_SERVER_URL,
} = env;
