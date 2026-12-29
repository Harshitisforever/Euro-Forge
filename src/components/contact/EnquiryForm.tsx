"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { z } from "zod";
import { newlyDevelopedProducts } from "@/data/newly-developed";
import { products } from "@/data/products";

const enquirySchema = z.object({
  name: z.string().trim().min(1, "Please enter your name."),
  company: z.string().trim().min(1, "Please enter your company name."),
  email: z.string().trim().email("Enter a valid email address."),
  phone: z.string().trim().min(5, "Enter a valid phone number.").max(40, "Phone number is too long."),
  country: z.string().trim().min(1, "Please enter your country."),
  product: z.string().optional(),
  quantity: z.string().trim().optional(),
  dimensions: z.string().trim().optional(),
  finish: z.string().trim().optional(),
  targetMarket: z.string().trim().optional(),
  message: z.string().trim().min(1, "Please tell us about your enquiry."),
  website: z.string().max(200).optional(),
});
type EnquiryFields = z.infer<typeof enquirySchema>;

export function EnquiryForm({ initialProduct = "", initialMessage = "", initialDimensions = "", initialFinish = "" }: { initialProduct?: string; initialMessage?: string; initialDimensions?: string; initialFinish?: string }) {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<EnquiryFields>({
    resolver: zodResolver(enquirySchema),
    defaultValues: { product: initialProduct, message: initialMessage, dimensions: initialDimensions, finish: initialFinish, website: "" },
  });
  const [formState, setFormState] = useState<{ type: "success" | "error"; message: string } | null>(null);

  async function submit(data: EnquiryFields) {
    setFormState(null);
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json() as { message?: string };
      if (!response.ok) {
        setFormState({ type: "error", message: result.message || "Your enquiry could not be submitted. Please contact us by email or phone." });
        return;
      }
      setFormState({ type: "success", message: result.message || "Your enquiry has been sent." });
      reset({ name: "", company: "", email: "", phone: "", country: "", product: "", quantity: "", dimensions: "", finish: "", targetMarket: "", message: "", website: "" });
    } catch (error) {
      console.error("Could not submit the enquiry form.", error);
      setFormState({ type: "error", message: "We could not reach the enquiry service. Please contact us by email or phone." });
    }
  }

  return <form onSubmit={handleSubmit(submit)}>
    <div className="form-grid">
      <label className="form-field">Name *<input autoComplete="name" className="form-control" {...register("name")} aria-describedby={errors.name ? "name-error" : undefined} aria-invalid={errors.name ? true : undefined} />{errors.name && <span className="form-error" id="name-error">{errors.name.message}</span>}</label>
      <label className="form-field">Email *<input autoComplete="email" className="form-control" type="email" {...register("email")} aria-describedby={errors.email ? "email-error" : undefined} aria-invalid={errors.email ? true : undefined} />{errors.email && <span className="form-error" id="email-error">{errors.email.message}</span>}</label>
      <label className="form-field">Company name *<input autoComplete="organization" className="form-control" {...register("company")} aria-describedby={errors.company ? "company-error" : undefined} aria-invalid={errors.company ? true : undefined} />{errors.company && <span className="form-error" id="company-error">{errors.company.message}</span>}</label>
      <label className="form-field">Business phone *<input autoComplete="tel" className="form-control" type="tel" {...register("phone")} aria-describedby={errors.phone ? "phone-error" : undefined} aria-invalid={errors.phone ? true : undefined} />{errors.phone && <span className="form-error" id="phone-error">{errors.phone.message}</span>}</label>
      <label className="form-field">Country *<input autoComplete="country-name" className="form-control" {...register("country")} aria-describedby={errors.country ? "country-error" : undefined} aria-invalid={errors.country ? true : undefined} />{errors.country && <span className="form-error" id="country-error">{errors.country.message}</span>}</label>
      <label className="form-field">Product / family<select className="form-control" {...register("product")}><option value="">Select an EF product (optional)</option>{products.map((item) => <option key={item.reference} value={`EF ${item.reference} — ${item.name}`}>EF {item.reference} — {item.name}</option>)}{newlyDevelopedProducts.map((item) => <option key={item.id} value={item.name}>{item.name}</option>)}</select></label>
      <label className="form-field">Quantity<input className="form-control" {...register("quantity")} /></label>
      <label className="form-field">Dimensions / application<input className="form-control" {...register("dimensions")} /></label>
      <label className="form-field">Finish<input className="form-control" {...register("finish")} /></label>
      <label className="form-field">Target market<input className="form-control" {...register("targetMarket")} /></label>
      <label className="form-field full">Message *<textarea className="form-control" {...register("message")} aria-describedby={errors.message ? "message-error" : undefined} aria-invalid={errors.message ? true : undefined} />{errors.message && <span className="form-error" id="message-error">{errors.message.message}</span>}</label>
      <label aria-hidden="true" className="form-honeypot">Website<input autoComplete="off" tabIndex={-1} {...register("website")} /></label>
    </div>
    <p className="form-note">Fields marked * are required.</p>
    <button className="btn btn-primary" disabled={isSubmitting} type="submit">{isSubmitting ? "Submitting…" : "Submit enquiry"}</button>
    {formState && <p aria-live="polite" className={`notice form-status${formState.type === "success" ? " notice-success" : ""}`} role={formState.type === "error" ? "alert" : "status"}>{formState.message}</p>}
  </form>;
}
