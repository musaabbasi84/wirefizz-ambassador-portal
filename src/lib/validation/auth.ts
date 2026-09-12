import { z } from "zod";
export const loginSchema=z.object({ email:z.string().email(), password:z.string().min(8) });
export const registerSchema=z.object({ name:z.string().min(2).max(100), email:z.string().email(), phone:z.string().min(7).max(30), password:z.string().min(8).regex(/[A-Z]/).regex(/[0-9]/), confirmPassword:z.string() }).refine(d=>d.password===d.confirmPassword,{path:['confirmPassword'],message:'Passwords do not match'});
export const emailSchema=z.object({email:z.string().email()});
export const resetSchema=z.object({token:z.string().min(20),password:z.string().min(8).regex(/[A-Z]/).regex(/[0-9]/),confirmPassword:z.string()}).refine(d=>d.password===d.confirmPassword,{path:['confirmPassword'],message:'Passwords do not match'});
