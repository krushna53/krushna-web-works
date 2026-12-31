"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import {
  CONTACT_PROJECT_TYPES,
  CONTACT_BUDGET_RANGES,
  CONTACT_TIMELINES,
} from "@/data/site";

const inputClasses =
  "w-full rounded-xl border border-primary-100 bg-white px-4 py-2.5 text-sm text-ink-900 placeholder:text-ink-300 focus:border-primary-400 focus:outline-none";

export default function ContactForm() {
  const [projectType, setProjectType] = useState<string | null>(
    CONTACT_PROJECT_TYPES[0]
  );
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-primary-50 bg-white px-8 py-16 text-center">
        <h3 className="text-xl font-bold text-ink-900">Thanks — message sent.</h3>
        <p className="max-w-sm text-sm text-ink-500">
          We&apos;ve received your enquiry and will get back to you within one
          working day.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
      }}
      className="flex flex-col gap-5 rounded-2xl border border-primary-50 bg-white p-7 sm:p-8"
    >
      <div>
        <p className="text-xs font-bold tracking-[0.1em] text-primary-600 uppercase">
          Send Us A Message
        </p>
        <h2 className="mt-1 text-2xl font-extrabold text-ink-900">
          Tell us about your project
        </h2>
        <p className="mt-1 text-sm text-ink-500">
          Fill in the form and our team will get back to you shortly.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5 text-sm font-semibold text-ink-900">
          Full name *
          <input required type="text" placeholder="Your name" className={inputClasses} />
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-semibold text-ink-900">
          Email address *
          <input
            required
            type="email"
            placeholder="you@company.com"
            className={inputClasses}
          />
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-semibold text-ink-900">
          Company / Organisation
          <input type="text" placeholder="Company name" className={inputClasses} />
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-semibold text-ink-900">
          Phone (optional)
          <input type="tel" placeholder="Your phone number" className={inputClasses} />
        </label>
      </div>

      <div className="flex flex-col gap-2.5">
        <span className="text-sm font-semibold text-ink-900">What can we help with?</span>
        <div className="flex flex-wrap gap-2">
          {CONTACT_PROJECT_TYPES.map((type) => {
            const isActive = projectType === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() => setProjectType(type)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? "bg-primary-600 text-white"
                    : "border border-primary-100 text-ink-500 hover:border-primary-300"
                }`}
              >
                {type}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5 text-sm font-semibold text-ink-900">
          Estimated budget
          <select className={inputClasses} defaultValue="">
            <option value="" disabled>
              Select a range
            </option>
            {CONTACT_BUDGET_RANGES.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-semibold text-ink-900">
          Timeline
          <select className={inputClasses} defaultValue="">
            <option value="" disabled>
              Select a timeline
            </option>
            {CONTACT_TIMELINES.map((timeline) => (
              <option key={timeline} value={timeline}>
                {timeline}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="flex flex-col gap-1.5 text-sm font-semibold text-ink-900">
        Project details *
        <textarea
          required
          rows={4}
          placeholder="Tell us about your goals, current website and anything else we should know..."
          className={`${inputClasses} resize-none`}
        />
      </label>

      <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
        <p className="max-w-xs text-xs text-ink-400">
          By submitting this form you agree to be contacted about your
          enquiry. We never share your details.
        </p>
        <Button type="submit" size="lg">
          Send Message
        </Button>
      </div>
    </form>
  );
}
