"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Button from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import {
  CONTACT_PROJECT_TYPES,
  CONTACT_BUDGET_RANGES,
  CONTACT_TIMELINES,
} from "@/data/site";

const FIELD =
  "w-full rounded-[10px] border border-line bg-[#f5f7fa] dark:bg-surface-muted px-4 text-sm leading-[17px] font-normal text-ink-900 placeholder:text-ink-300 focus:border-primary-500 focus:outline-none dark:bg-ink-900/40";
const INPUT = `${FIELD} h-[52px]`;
const LABEL = "flex flex-col gap-2 text-[13px] leading-4 font-semibold text-ink-900";

function SelectField({
  label,
  placeholder,
  options,
}: {
  label: string;
  placeholder: string;
  options: string[];
}) {
  return (
    <label className={LABEL}>
      {label}
      <span className="relative">
        <select
          className={`${INPUT} appearance-none pr-11 has-[option[value='']:checked]:text-ink-300`}
          defaultValue=""
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((option) => (
            <option key={option} value={option} className="text-[#102a43]">
              {option}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden
          className="pointer-events-none absolute top-[17px] right-4 size-[18px] text-ink-700"
        />
      </span>
    </label>
  );
}

export default function ContactForm() {
  const [projectType, setProjectType] = useState<string | null>(
    CONTACT_PROJECT_TYPES[0]
  );
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-[18px] border border-line bg-white px-8 dark:bg-ink-800 py-16 text-center">
        <h3 className="text-xl font-bold text-ink-900">Thanks — message sent.</h3>
        <p className="max-w-sm text-sm text-ink-500">
          We’ve received your enquiry and will get back to you within one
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
      className="rounded-[18px] border border-line bg-white p-6 sm:p-11 dark:bg-ink-800"
    >
      <Eyebrow>Send us a message</Eyebrow>
      <h2 className="pt-3 text-[24px] leading-[30px] font-extrabold tracking-[-0.5px] text-ink-900 sm:text-[28px] sm:leading-[34px]">
        Tell us about your project
      </h2>
      <p className="pt-2 text-[15px] leading-6 text-ink-500">
        Fill in the form and our team will get back to you shortly.
      </p>

      <div className="grid grid-cols-1 gap-[22px] pt-7 sm:grid-cols-2">
        <label className={LABEL}>
          Full name *
          <input required type="text" placeholder="Your name" className={INPUT} />
        </label>
        <label className={LABEL}>
          Email address *
          <input required type="email" placeholder="you@company.com" className={INPUT} />
        </label>
        <label className={LABEL}>
          Company / Organisation
          <input type="text" placeholder="Company name" className={INPUT} />
        </label>
        <label className={LABEL}>
          Phone (optional)
          <input type="tel" placeholder="Your phone number" className={INPUT} />
        </label>

        <div role="group" aria-labelledby="project-type" className="sm:col-span-2">
          <p id="project-type" className="text-[13px] leading-4 font-semibold text-ink-900">
            What can we help with?
          </p>
          <div className="flex flex-wrap gap-2.5 pt-2">
            {CONTACT_PROJECT_TYPES.map((type) => {
              const isActive = projectType === type;
              return (
                <button
                  key={type}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setProjectType(type)}
                  className={`rounded-full border px-[18px] py-2.5 text-sm leading-[17px] font-semibold transition-colors ${
                    isActive
                      ? "border-primary-600 bg-primary-600 text-white"
                      : "border-line text-ink-500 hover:border-primary-300 hover:text-primary-600"
                  }`}
                >
                  {type}
                </button>
              );
            })}
          </div>
        </div>

        <SelectField
          label="Estimated budget"
          placeholder="Select a range"
          options={CONTACT_BUDGET_RANGES}
        />
        <SelectField label="Timeline" placeholder="Select a timeline" options={CONTACT_TIMELINES} />

        <label className={`${LABEL} sm:col-span-2`}>
          Project details *
          <textarea
            required
            placeholder="Tell us about your goals, current website and anything else we should know…"
            className={`${FIELD} h-[150px] resize-none py-4`}
          />
        </label>
      </div>

      <div className="flex flex-col items-start justify-between gap-4 pt-7 sm:flex-row sm:items-center">
        <p className="text-[13px] leading-[19.5px] text-ink-500 sm:max-w-[360px]">
          By submitting this form you agree to be contacted about your enquiry. We never share
          your details.
        </p>
        <Button type="submit">Send Message</Button>
      </div>
    </form>
  );
}
