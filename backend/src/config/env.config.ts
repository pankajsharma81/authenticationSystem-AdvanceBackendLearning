import "dotenv/config"
import {z} from "zod";

const envSchema = z.object({
    PORT: z.coerce.number().int().positive().default(5000),
    NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
    DATABASE_URL: z.string().min(1, "DATABASE_URL is required"),
    FRONTEND_URL: z.url().default("http://localhost:5173"),
    SALT_ROUNDS: z.coerce.number().int().positive(),

    REDIS_URL: z.string().min(1, "REDIS_URL is required"),

});

const parsedEnv = envSchema.safeParse(process.env);

if(!parsedEnv.success){
    console.error("Invalid environment variables:", z.treeifyError(parsedEnv.error));
    process.exit(1)
}

export const env = parsedEnv.data;

