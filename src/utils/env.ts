import { createEnv } from '@t3-oss/env-nextjs';
import { z } from 'zod';

export const env = createEnv({
  server: {
    JWT_SECRET: z.string().min(1),
    AUTHORIZED_USER: z.string().min(1)
  },
  emptyStringAsUndefined: true,
  experimental__runtimeEnv: {
    JWT_SECRET: process.env.JWT_SECRET,
    AUTHORIZED_USER: process.env.AUTHORIZED_USER
  }
});
