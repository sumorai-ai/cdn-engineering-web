"use client";

import { useState, type FormEvent } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

const PROJECT_TYPES = [
  { value: "production-builder", label: "Production Builder" },
  { value: "custom-residential", label: "Custom Residential" },
  { value: "renovation", label: "Renovation" },
  { value: "other", label: "Other" },
];

type FormState = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [state, setState] = useState<FormState>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot check
    if (data.get("website")) return;

    // Client-side validation
    const newErrors: Record<string, string> = {};
    if (!data.get("fullName")) newErrors.fullName = "Name is required";
    if (!data.get("email")) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.get("email") as string))
      newErrors.email = "Enter a valid email";
    if (!data.get("phone")) newErrors.phone = "Phone is required";
    if (!data.get("projectType"))
      newErrors.projectType = "Select a project type";

    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setState("submitting");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: data.get("fullName"),
          email: data.get("email"),
          phone: data.get("phone"),
          projectType: data.get("projectType"),
          projectDescription: data.get("projectDescription") || "",
        }),
      });

      if (!res.ok) throw new Error("Submission failed");
      setState("success");
    } catch {
      setState("error");
    }
  }

  if (state === "success") {
    return (
      <div className="bg-white rounded-xl p-6 shadow-sm flex flex-col items-center justify-center min-h-[300px] text-center">
        <CheckCircle2 className="w-12 h-12 text-success mb-4" />
        <h3 className="text-h3 font-bold text-navy mb-2">Thank You!</h3>
        <p className="text-base text-gray-600">
          We&apos;ll respond within one business day with a custom proposal.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white rounded-xl p-5 md:p-6 shadow-sm"
    >
      {/* Honeypot */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="absolute opacity-0 h-0 w-0 pointer-events-none"
        aria-hidden="true"
      />

      <div className="flex flex-col gap-4">
        <Input
          name="fullName"
          label="Full Name"
          placeholder="John Smith"
          required
          error={errors.fullName}
        />
        <Input
          name="email"
          type="email"
          label="Email"
          placeholder="john@example.com"
          required
          error={errors.email}
        />
        <Input
          name="phone"
          type="tel"
          label="Phone"
          placeholder="(561) 555-0123"
          required
          error={errors.phone}
        />
        <Select
          name="projectType"
          label="Project Type"
          placeholder="Select project type"
          required
          options={PROJECT_TYPES}
          defaultValue=""
          error={errors.projectType}
        />
        <Textarea
          name="projectDescription"
          label="Tell us about your project"
          placeholder="Brief description of your project (optional)"
          rows={4}
        />

        {state === "error" && (
          <div
            role="alert"
            className="flex items-center gap-2 p-3 rounded-radius-sm bg-error/10 text-error text-small"
          >
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            Something went wrong. Please try again or call us directly.
          </div>
        )}

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full mt-2"
          disabled={state === "submitting"}
        >
          {state === "submitting" ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            "Get Your Proposal \u2192"
          )}
        </Button>
      </div>

      <div aria-live="polite" className="sr-only">
        {state === "submitting" && "Submitting your information..."}
        {state === "error" && "There was an error submitting the form."}
      </div>
    </form>
  );
}
