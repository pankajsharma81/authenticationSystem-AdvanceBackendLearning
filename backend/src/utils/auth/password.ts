import bcrypt from "bcrypt";
import { env } from "../../config/env.config.js";

export const hashPassword = async(password: string): Promise<string> => {
    return await bcrypt.hash(password, env.SALT_ROUNDS)
}

export const comparePassword = async(password: string, hashPassword: string): Promise<boolean> => {
    return await bcrypt.compare(password, hashPassword)
}