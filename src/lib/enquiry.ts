import { z } from "zod";

export const enquirySchema = z.object({
  name: z.string().trim().min(1).max(120),
  company: z.string().trim().min(1).max(160),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().min(5).max(40),
  country: z.string().trim().min(1).max(100),
  product: z.string().trim().max(200).optional(),
  quantity: z.string().trim().max(120).optional(),
  dimensions: z.string().trim().max(300).optional(),
  finish: z.string().trim().max(160).optional(),
  targetMarket: z.string().trim().max(160).optional(),
  message: z.string().trim().min(1).max(5000),
  website: z.string().max(200).optional(),
});
