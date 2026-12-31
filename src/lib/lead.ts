import { z } from "zod";
import {
  normalizeEmail,
  toApiDialCode,
  toLeadPhone,
  validateEmail,
  validateNationalNumber,
} from "@/lib/phone";
import { isDisposableEmail } from "@/lib/lead-flow";

export const leadFormSchema = z
  .object({
    projectType: z.string().optional().or(z.literal("")),
    budget: z.string().optional().or(z.literal("")),
    timeline: z.string().optional().or(z.literal("")),
    projectDetails: z
      .record(z.string(), z.union([z.string(), z.array(z.string())]))
      .optional(),
    name: z
      .string()
      .trim()
      .min(2, "Please enter your full name")
      .max(80, "Name is too long"),
    email: z.string().trim().min(1, "Enter your email"),
    company: z.string().trim().max(120).optional().or(z.literal("")),
    /** ISO country for UI + libphonenumber (e.g. "IN") */
    countryCode: z.string().min(1, "Select a country"),
    phoneNational: z.string().min(1, "Enter a phone number"),
    serviceInterest: z.string().min(1, "Select a service"),
    heardFrom: z.string().trim().max(120).optional().or(z.literal("")),
    message: z
      .string()
      .trim()
      .min(10, "Tell us a bit more about your project (min 10 characters)")
      .max(4000, "Message is too long"),
    companyWebsite: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    const emailErr = validateEmail(data.email);
    if (emailErr) {
      ctx.addIssue({
        code: "custom",
        path: ["email"],
        message: emailErr,
      });
    } else if (isDisposableEmail(data.email)) {
      ctx.addIssue({
        code: "custom",
        path: ["email"],
        message: "Please use a real work or personal email (no disposable domains)",
      });
    }

    const phoneErr = validateNationalNumber(
      data.countryCode,
      data.phoneNational,
    );
    if (phoneErr) {
      ctx.addIssue({
        code: "custom",
        path: ["phoneNational"],
        message: phoneErr,
      });
    }
  });

export type LeadFormValues = z.infer<typeof leadFormSchema>;

export { toLeadPhone };

export function buildLeadPayload(
  values: LeadFormValues,
  page: string,
  attribution?: Record<string, string | undefined>,
): {
  name: string;
  email: string;
  company: string;
  phone: string;
  countryCode: string;
  serviceInterest: string;
  heardFrom: string;
  message: string;
  page: string;
  source: "vedasynk_website";
  companyWebsite: string;
  projectType: string;
  budget: string;
  timeline: string;
  projectDetails: Record<string, string | string[]>;
  attribution?: Record<string, string | undefined>;
} {
  return {
    name: values.name.trim(),
    email: normalizeEmail(values.email),
    company: (values.company ?? "").trim(),
    phone: toLeadPhone(values.phoneNational),
    countryCode: toApiDialCode(values.countryCode),
    serviceInterest: values.serviceInterest,
    heardFrom: (values.heardFrom ?? "").trim(),
    message: values.message.trim(),
    page,
    source: "vedasynk_website",
    companyWebsite: "",
    projectType: (values.projectType ?? "").trim(),
    budget: (values.budget ?? "").trim(),
    timeline: (values.timeline ?? "").trim(),
    projectDetails: values.projectDetails ?? {},
    ...(attribution ? { attribution } : {}),
  };
}

export const LEAD_SOURCE = "vedasynk_website" as const;
