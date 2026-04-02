"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { services } from "@/lib/site";

type FormValues = {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
};

type Errors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
  name: "",
  email: "",
  phone: "",
  service: "",
  message: ""
};

const assurancePoints = [
  "Confidential discussion",
  "Response within 1 business day",
  "Focused advisory screening"
];

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  function validate(data: FormValues): Errors {
    const nextErrors: Errors = {};

    if (data.name.trim().length < 3) {
      nextErrors.name = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!/^(?:\+91)?\d{10}$/.test(data.phone.trim())) {
      nextErrors.phone = "Please enter a valid 10-digit phone number.";
    }
    if (!data.service) {
      nextErrors.service = "Please select a service.";
    }
    if (data.message.trim().length < 10) {
      nextErrors.message = "Message should be at least 10 characters.";
    }

    return nextErrors;
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
      setValues(initialValues);
    } else {
      setSubmitted(false);
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="panel relative overflow-hidden p-6 sm:p-8"
    >
      <div className="absolute -right-16 -top-16 h-36 w-36 rounded-full bg-brand-accent/20 blur-3xl" />
      <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-brand-accent/50 to-transparent" />
      <h3 className="font-display text-2xl font-semibold text-brand-text">
        Book a Consultation
      </h3>
      <p className="mt-2 text-sm text-brand-muted">
        Confidential advisory support for investors, developers, and serious buyers.
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {assurancePoints.map((point) => (
          <span
            key={point}
            className="inline-flex rounded-full border border-brand-line bg-brand-bg/80 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-brand-muted"
          >
            {point}
          </span>
        ))}
      </div>

      <div className="mt-6 grid gap-4">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-brand-muted">
            Full Name
          </label>
          <input
            type="text"
            value={values.name}
            onChange={(e) => setValues((prev) => ({ ...prev, name: e.target.value }))}
            className="w-full rounded-xl border border-brand-line bg-brand-canvas px-4 py-3 text-sm text-brand-text outline-none transition duration-300 ease-premium focus:border-brand-accent"
            placeholder="Your full name"
          />
          {errors.name ? (
            <p className="mt-1 text-xs text-red-400">{errors.name}</p>
          ) : null}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-brand-muted">
              Email Address
            </label>
            <input
              type="email"
              value={values.email}
              onChange={(e) =>
                setValues((prev) => ({ ...prev, email: e.target.value }))
              }
              className="w-full rounded-xl border border-brand-line bg-brand-canvas px-4 py-3 text-sm text-brand-text outline-none transition duration-300 ease-premium focus:border-brand-accent"
              placeholder="name@email.com"
            />
            {errors.email ? (
              <p className="mt-1 text-xs text-red-400">{errors.email}</p>
            ) : null}
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-brand-muted">
              Phone Number
            </label>
            <input
              type="tel"
              inputMode="numeric"
              value={values.phone}
              onChange={(e) =>
                setValues((prev) => ({
                  ...prev,
                  phone: e.target.value.replace(/[^\d+]/g, "").replace(/(?!^)\+/g, "")
                }))
              }
              className="w-full rounded-xl border border-brand-line bg-brand-canvas px-4 py-3 text-sm text-brand-text outline-none transition duration-300 ease-premium focus:border-brand-accent"
              placeholder="+91 9876543210"
            />
            {errors.phone ? (
              <p className="mt-1 text-xs text-red-400">{errors.phone}</p>
            ) : null}
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-brand-muted">
            Service Interest
          </label>
          <select
            value={values.service}
            onChange={(e) => setValues((prev) => ({ ...prev, service: e.target.value }))}
            className="w-full rounded-xl border border-brand-line bg-brand-canvas px-4 py-3 text-sm text-brand-text outline-none transition duration-300 ease-premium focus:border-brand-accent"
          >
            <option value="">Select a service</option>
            {services.map((service) => (
              <option key={service.title} value={service.title}>
                {service.title}
              </option>
            ))}
          </select>
          {errors.service ? (
            <p className="mt-1 text-xs text-red-400">{errors.service}</p>
          ) : null}
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-brand-muted">
            Message
          </label>
          <textarea
            rows={4}
            value={values.message}
            onChange={(e) =>
              setValues((prev) => ({ ...prev, message: e.target.value }))
            }
            className="w-full rounded-xl border border-brand-line bg-brand-canvas px-4 py-3 text-sm text-brand-text outline-none transition duration-300 ease-premium focus:border-brand-accent"
            placeholder="Tell us your requirement, target market, budget range, or current challenge..."
          />
          {errors.message ? (
            <p className="mt-1 text-xs text-red-400">{errors.message}</p>
          ) : null}
        </div>
      </div>

      <Button type="submit" fullWidth className="mt-6">
        Submit Enquiry
      </Button>

      {submitted ? (
        <p className="mt-3 text-sm font-medium text-brand-accent">
          Thank you. Your enquiry has been received successfully and the team will review it shortly.
        </p>
      ) : null}
    </form>
  );
}
