import { z } from "zod";
export const leadSchema=z.object({
  companyName:z.string().min(2).max(160), website:z.string().optional().transform(v=>v||undefined), industry:z.string().min(2), businessType:z.string().min(2), country:z.string().min(2), city:z.string().min(2), companySize:z.string().min(1),
  contactName:z.string().min(2), designation:z.string().optional(), contactEmail:z.string().email(), phone:z.string().min(7), whatsapp:z.string().optional(), preferredContactMethod:z.string().min(1),
  services:z.array(z.string()).min(1), requirement:z.string().min(20).max(5000), currentProblem:z.string().optional(), expectedOutcome:z.string().optional(), estimatedBudget:z.coerce.number().min(0).optional(), expectedTimeline:z.string().optional(), priority:z.enum(['LOW','MEDIUM','HIGH','URGENT']),
  approach:z.string().min(2), relationship:z.string().min(2), outreachMethod:z.string().min(2), additionalNotes:z.string().optional(), confirmed:z.literal(true)
});
