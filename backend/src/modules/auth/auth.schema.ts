import z from "zod";

export const registerUserSchema = z.object({
    email: z.email("Please provide the valid email address"),
    password: z.string().min(8, "Password must contain at least 8 characters"),
    confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
    
})