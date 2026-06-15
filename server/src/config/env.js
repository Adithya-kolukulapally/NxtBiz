import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().default(5000),
  CLIENT_ORIGIN: z.string().url().default('http://localhost:5173'),
  MONGODB_URI: z.string().min(1, 'MONGODB_URI is required'),
  REDIS_URL: z.string().optional().default(''),
  JWT_ACCESS_SECRET: z.string().min(16, 'JWT_ACCESS_SECRET must be at least 16 characters'),
  JWT_REFRESH_SECRET: z.string().min(16, 'JWT_REFRESH_SECRET must be at least 16 characters'),
  ACCESS_TOKEN_EXPIRES_IN: z.string().default('15m'),
  REFRESH_TOKEN_EXPIRES_IN: z.string().default('7d'),
  PDF_BASE_URL: z.string().url().default('http://localhost:5000/pdfs'),
  EMAIL_FROM: z.string().email().default('operations@nxtbiz.local')
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error('NxtBiz server environment validation failed');
  console.error(parsed.error.flatten().fieldErrors);
  process.exit(1);
}

if (parsed.data.NODE_ENV === 'production') {
  const weakSecrets = [
    parsed.data.JWT_ACCESS_SECRET,
    parsed.data.JWT_REFRESH_SECRET
  ].some((secret) => secret.includes('replace-with') || secret.length < 32);

  if (weakSecrets) {
    console.error('NxtBiz production requires strong JWT secrets.');
    process.exit(1);
  }
}

export const env = parsed.data;
