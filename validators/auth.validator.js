import z from "zod";
export const signUpValidator = z.object({
  firstname: z.string().min(4),
  lastname: z.string().optional(),
  email: z.email(),
  password: z.string().min(6),
});

export const urlValidator = z.object({
  url: z.url(),
  code: z.string().optional(),
});

export default signUpValidator;
