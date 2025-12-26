import { z } from "zod";

export const loginSchema = z.object({
  username: z.string().min(4, "errors.username_min"),

  password: z.string().min(3, "errors.password_min"),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
