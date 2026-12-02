"use client";

import { useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { quoteForm, site } from "@/data/site";
import { whatsappUrl, cn } from "@/lib/utils";
import RevealText from "@/components/ui/RevealText";
import FadeUp from "@/components/ui/FadeUp";
import Button from "@/components/ui/Button";

type Values = {
  name: string;
  phone: string;
  email: string;
  city: string;
  projectType: string;
  budget: string;
  message: string;
  website: string; // honeypot
};
type Errors = Partial<Record<keyof Values, string>>;

const empty: Values = {
  name: "",
  phone: "",
  email: "",
  city: "",
  projectType: "",
  budget: "",
  message: "",
  website: "",
};

const ease = [0.22, 1, 0.36, 1] as const;

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name.";
  if (v.phone.replace(/\D/g, "").length < 10) e.phone = "Enter a valid 10-digit phone number.";
  if (!/^\S+@\S+\.\S+$/.test(v.email.trim())) e.email = "Enter a valid email address.";
  if (v.city.trim().length < 2) e.city = "Please enter your city.";
  if (!v.projectType) e.projectType = "Select a project type.";
  if (!v.budget) e.budget = "Select a budget range.";
  return e;
}

/** Free quote section: big CTA heading, floating-label form with validation, animated success state. */
export default function QuoteForm() {
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Values, boolean>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const set =
    (key: keyof Values) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const next = { ...values, [key]: e.target.value };
      setValues(next);
      if (touched[key]) setErrors(validate(next));
    };

  const blur = (key: keyof Values) => () => {
    setTouched((t) => ({ ...t, [key]: true }));
    setErrors(validate(values));
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    setTouched({ name: true, phone: true, email: true, city: true, projectType: true, budget: true });
    if (Object.keys(errs).length) {
      // Move focus to the first invalid field for keyboard / screen-reader users.
      const first = Object.keys(errs)[0];
      document.getElementById(`q-${first}`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      setValues(empty);
      setTouched({});
    } catch {
      setStatus("error");
    }
  };

  const showErr = (k: keyof Values) => (touched[k] ? errors[k] : undefined);

  return (
    <section id="quote" className="border-t border-line py-24 md:py-36">
      <div className="container-x grid grid-cols-1 gap-14 md:grid-cols-12 md:gap-x-8">
        {/* Heading */}
        <div className="md:col-span-5">
          <p className="eyebrow mb-4">Get a free quote</p>
          <h2 className="display text-display-xl">
            <RevealText
              lines={[{ text: quoteForm.heading }, { text: quoteForm.headingAccent, accent: true }]}
            />
          </h2>
          <FadeUp delay={0.1}>
            <p className="mt-8 max-w-[380px] text-brown/80">{quoteForm.text}</p>
            <div className="mt-8">
              <Button
                href={whatsappUrl(site.whatsapp, site.whatsappMessage)}
                variant="outline"
                external
              >
                Chat on WhatsApp
              </Button>
            </div>
          </FadeUp>
        </div>

        {/* Form / success */}
        <div className="md:col-span-7">
          <AnimatePresence mode="wait">
            {status === "success" ? (
              <motion.div
                key="success"
                role="status"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, ease }}
                className="flex min-h-[420px] flex-col items-start justify-center border border-line bg-brown p-8 text-cream md:p-14"
              >
                <svg width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                  <motion.circle
                    cx="32"
                    cy="32"
                    r="30"
                    stroke="#F0EAE4"
                    strokeWidth="1.5"
                    // initial={{ pathLength: 0 }}
                    // animate={{ pathLength: 1 }}
                    transition={{ duration: 0.9, ease }}
                  />
                  <motion.path
                    d="M19 33l9 9 17-19"
                    stroke="#6DB33F"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    // initial={{ pathLength: 0 }}
                    // animate={{ pathLength: 1 }}
                    transition={{ duration: 0.7, ease, delay: 0.7 }}
                  />
                </svg>
                <h3 className="display mt-8 text-display-md">Thank you</h3>
                <p className="mt-4 max-w-[420px] text-cream/80">
                  We have received your request. A REKHA designer will contact you within one working day.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="link-draw mt-10 text-[0.75rem] uppercase tracking-[0.18em]"
                >
                  Send another request
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                noValidate
                onSubmit={onSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease }}
                className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2"
                aria-label="Free quote request"
              >
                <Field id="q-name" label="Full name" error={showErr("name")}>
                  <input
                    id="q-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={set("name")}
                    onBlur={blur("name")}
                    placeholder=" "
                    aria-invalid={!!showErr("name")}
                    aria-describedby={showErr("name") ? "q-name-err" : undefined}
                    className={inputCls}
                  />
                </Field>

                <Field id="q-phone" label="Phone number" error={showErr("phone")}>
                  <input
                    id="q-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={values.phone}
                    onChange={set("phone")}
                    onBlur={blur("phone")}
                    placeholder=" "
                    aria-invalid={!!showErr("phone")}
                    aria-describedby={showErr("phone") ? "q-phone-err" : undefined}
                    className={inputCls}
                  />
                </Field>

                <Field id="q-email" label="Email" error={showErr("email")}>
                  <input
                    id="q-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={set("email")}
                    onBlur={blur("email")}
                    placeholder=" "
                    aria-invalid={!!showErr("email")}
                    aria-describedby={showErr("email") ? "q-email-err" : undefined}
                    className={inputCls}
                  />
                </Field>

                <Field id="q-city" label="City" error={showErr("city")}>
                  <input
                    id="q-city"
                    name="city"
                    type="text"
                    autoComplete="address-level2"
                    value={values.city}
                    onChange={set("city")}
                    onBlur={blur("city")}
                    placeholder=" "
                    aria-invalid={!!showErr("city")}
                    aria-describedby={showErr("city") ? "q-city-err" : undefined}
                    className={inputCls}
                  />
                </Field>

                <Field id="q-projectType" label="Project type" error={showErr("projectType")} select>
                  <select
                    id="q-projectType"
                    name="projectType"
                    value={values.projectType}
                    onChange={set("projectType")}
                    onBlur={blur("projectType")}
                    aria-invalid={!!showErr("projectType")}
                    aria-describedby={showErr("projectType") ? "q-projectType-err" : undefined}
                    className={cn(inputCls, "appearance-none", !values.projectType && "text-brown/50")}
                  >
                    <option value="">Select</option>
                    {quoteForm.projectTypes.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field id="q-budget" label="Budget range" error={showErr("budget")} select>
                  <select
                    id="q-budget"
                    name="budget"
                    value={values.budget}
                    onChange={set("budget")}
                    onBlur={blur("budget")}
                    aria-invalid={!!showErr("budget")}
                    aria-describedby={showErr("budget") ? "q-budget-err" : undefined}
                    className={cn(inputCls, "appearance-none", !values.budget && "text-brown/50")}
                  >
                    <option value="">Select</option>
                    {quoteForm.budgets.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </Field>

                <div className="sm:col-span-2">
                  <Field id="q-message" label="Tell us about your project (optional)">
                    <textarea
                      id="q-message"
                      name="message"
                      rows={4}
                      value={values.message}
                      onChange={set("message")}
                      placeholder=" "
                      className={cn(inputCls, "resize-none pt-7")}
                    />
                  </Field>
                </div>

                {/* Honeypot: hidden from people and assistive tech, bots fill it. */}
                <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
                  <label htmlFor="q-website">Website</label>
                  <input
                    id="q-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.website}
                    onChange={set("website")}
                  />
                </div>

                <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm text-tan" role={status === "error" ? "alert" : undefined}>
                    {status === "error"
                      ? "Something went wrong. Please try again or message us on WhatsApp."
                      : "We reply within one working day."}
                  </p>
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="group relative inline-flex min-h-[52px] items-center justify-center overflow-hidden rounded-full bg-brown px-9 text-[0.78rem] font-medium uppercase tracking-[0.16em] text-cream transition-colors duration-500 hover:text-ink disabled:opacity-60"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 translate-y-[101%] bg-gradient-to-r from-teal to-leaf transition-transform duration-500 ease-luxe group-hover:translate-y-0"
                    />
                    <span className="relative z-10">
                      {status === "sending" ? "Sending…" : "Get a Free Quote"}
                    </span>
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

/* ---------- Field with floating label ---------- */

const inputCls =
  "peer block w-full border-0 border-b border-brown/30 bg-transparent px-0 pb-2 pt-6 text-base text-brown placeholder-transparent outline-none transition-colors duration-300 focus:border-brown aria-[invalid=true]:border-red-700";

function Field({
  id,
  label,
  error,
  select,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  /** Selects always show their label floated (they always display a value). */
  select?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="relative">
      {children}
      {select && (
        <span aria-hidden="true" className="pointer-events-none absolute bottom-3 right-1 text-tan">
          ↓
        </span>
      )}
      <label
        htmlFor={id}
        className={cn(
          "pointer-events-none absolute left-0 origin-left text-brown/60 transition-all duration-300 ease-luxe",
          select
            ? "top-0 text-[0.7rem] uppercase tracking-[0.14em]"
            : "top-0 text-[0.7rem] uppercase tracking-[0.14em] peer-placeholder-shown:top-5 peer-placeholder-shown:text-base peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-0 peer-focus:text-[0.7rem] peer-focus:uppercase peer-focus:tracking-[0.14em] peer-focus:text-teal"
        )}
      >
        {label}
      </label>
      {error && (
        <p id={`${id}-err`} className="mt-1 text-xs text-red-700" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
