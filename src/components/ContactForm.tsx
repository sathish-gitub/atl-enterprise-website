"use client";

import { FormEvent, useMemo, useState } from "react";

type FormValues = {
  name: string;
  email: string;
  phone: string;
  freightType: string;
  departureCity: string;
  deliveryCity: string;
  incoterms: string;
  weight: string;
  height: string;
  width: string;
  length: string;
  serviceOption: "incoterms" | "express-delivery" | "insurance" | "packaging";
};

const initialValues: FormValues = {
  name: "",
  email: "",
  phone: "",
  freightType: "",
  departureCity: "",
  deliveryCity: "",
  incoterms: "",
  weight: "",
  height: "",
  width: "",
  length: "",
  serviceOption: "incoterms",
};

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<Partial<FormValues>>({});
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const isValidEmail = useMemo(
    () =>
      /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\\.,;:\s@\"]+\.)+[^<>()[\]\\.,;:\s@\"]{2,})$/i,
    [],
  );

  function validate(next: FormValues) {
    const nextErrors: Partial<FormValues> = {};

    if (!next.name.trim()) {
      nextErrors.name = "Please enter your name.";
    }

    if (!next.email.trim() || !isValidEmail.test(next.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!next.phone.trim()) {
      nextErrors.phone = "Please enter your phone number.";
    }

    if (!next.freightType.trim()) {
      nextErrors.freightType = "Please enter freight type.";
    }

    if (!next.departureCity.trim()) {
      nextErrors.departureCity = "Please enter city of departure.";
    }

    if (!next.deliveryCity.trim()) {
      nextErrors.deliveryCity = "Please enter delivery city.";
    }

    if (!next.incoterms.trim()) {
      nextErrors.incoterms = "Please enter incoterms.";
    }

    if (!next.weight.trim()) {
      nextErrors.weight = "Please enter weight.";
    }

    if (!next.height.trim()) {
      nextErrors.height = "Please enter height.";
    }

    if (!next.width.trim()) {
      nextErrors.width = "Please enter width.";
    }

    if (!next.length.trim()) {
      nextErrors.length = "Please enter length.";
    }

    return nextErrors;
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(false);
    setSubmitError(null);

    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok) {
        setSubmitError(data.error ?? "Something went wrong. Please try again.");
      } else {
        setSubmitted(true);
        setValues(initialValues);
      }
    } catch {
      setSubmitError("Network error. Please check your connection and try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-7" noValidate>
      <div>
        <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--atl-navy)]">
          Personal Data
        </h3>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <div>
            <label htmlFor="name" className="mb-1 block text-sm font-medium text-slate-700">
              Name
            </label>
            <input
              id="name"
              name="name"
              value={values.name}
              onChange={(event) =>
                setValues((prev) => ({ ...prev, name: event.target.value }))
              }
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition duration-300 focus:border-[var(--atl-orange)] focus:ring-2 focus:ring-[var(--atl-orange)]/20"
            />
            {errors.name ? <p className="mt-1 text-sm text-red-600">{errors.name}</p> : null}
          </div>

          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-medium text-slate-700">
              Email
            </label>
            <input
              id="email"
              name="email"
              value={values.email}
              onChange={(event) =>
                setValues((prev) => ({ ...prev, email: event.target.value }))
              }
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition duration-300 focus:border-[var(--atl-orange)] focus:ring-2 focus:ring-[var(--atl-orange)]/20"
            />
            {errors.email ? <p className="mt-1 text-sm text-red-600">{errors.email}</p> : null}
          </div>

          <div>
            <label htmlFor="phone" className="mb-1 block text-sm font-medium text-slate-700">
              Phone
            </label>
            <input
              id="phone"
              name="phone"
              value={values.phone}
              onChange={(event) =>
                setValues((prev) => ({ ...prev, phone: event.target.value }))
              }
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition duration-300 focus:border-[var(--atl-orange)] focus:ring-2 focus:ring-[var(--atl-orange)]/20"
            />
            {errors.phone ? <p className="mt-1 text-sm text-red-600">{errors.phone}</p> : null}
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--atl-navy)]">
          Shipment Data
        </h3>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <div>
            <label htmlFor="freightType" className="mb-1 block text-sm font-medium text-slate-700">
              Freight Type
            </label>
            <input
              id="freightType"
              name="freightType"
              value={values.freightType}
              onChange={(event) =>
                setValues((prev) => ({ ...prev, freightType: event.target.value }))
              }
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition duration-300 focus:border-[var(--atl-orange)] focus:ring-2 focus:ring-[var(--atl-orange)]/20"
            />
            {errors.freightType ? (
              <p className="mt-1 text-sm text-red-600">{errors.freightType}</p>
            ) : null}
          </div>

          <div>
            <label htmlFor="departureCity" className="mb-1 block text-sm font-medium text-slate-700">
              City of Departure
            </label>
            <input
              id="departureCity"
              name="departureCity"
              value={values.departureCity}
              onChange={(event) =>
                setValues((prev) => ({ ...prev, departureCity: event.target.value }))
              }
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition duration-300 focus:border-[var(--atl-orange)] focus:ring-2 focus:ring-[var(--atl-orange)]/20"
            />
            {errors.departureCity ? (
              <p className="mt-1 text-sm text-red-600">{errors.departureCity}</p>
            ) : null}
          </div>

          <div>
            <label htmlFor="deliveryCity" className="mb-1 block text-sm font-medium text-slate-700">
              Delivery City
            </label>
            <input
              id="deliveryCity"
              name="deliveryCity"
              value={values.deliveryCity}
              onChange={(event) =>
                setValues((prev) => ({ ...prev, deliveryCity: event.target.value }))
              }
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition duration-300 focus:border-[var(--atl-orange)] focus:ring-2 focus:ring-[var(--atl-orange)]/20"
            />
            {errors.deliveryCity ? (
              <p className="mt-1 text-sm text-red-600">{errors.deliveryCity}</p>
            ) : null}
          </div>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          <div>
            <label htmlFor="incoterms" className="mb-1 block text-sm font-medium text-slate-700">
              Incoterms
            </label>
            <input
              id="incoterms"
              name="incoterms"
              value={values.incoterms}
              onChange={(event) =>
                setValues((prev) => ({ ...prev, incoterms: event.target.value }))
              }
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition duration-300 focus:border-[var(--atl-orange)] focus:ring-2 focus:ring-[var(--atl-orange)]/20"
            />
            {errors.incoterms ? (
              <p className="mt-1 text-sm text-red-600">{errors.incoterms}</p>
            ) : null}
          </div>

          <div>
            <label htmlFor="weight" className="mb-1 block text-sm font-medium text-slate-700">
              Weight
            </label>
            <input
              id="weight"
              name="weight"
              value={values.weight}
              onChange={(event) =>
                setValues((prev) => ({ ...prev, weight: event.target.value }))
              }
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition duration-300 focus:border-[var(--atl-orange)] focus:ring-2 focus:ring-[var(--atl-orange)]/20"
            />
            {errors.weight ? <p className="mt-1 text-sm text-red-600">{errors.weight}</p> : null}
          </div>

          <div>
            <label htmlFor="height" className="mb-1 block text-sm font-medium text-slate-700">
              Height
            </label>
            <input
              id="height"
              name="height"
              value={values.height}
              onChange={(event) =>
                setValues((prev) => ({ ...prev, height: event.target.value }))
              }
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition duration-300 focus:border-[var(--atl-orange)] focus:ring-2 focus:ring-[var(--atl-orange)]/20"
            />
            {errors.height ? <p className="mt-1 text-sm text-red-600">{errors.height}</p> : null}
          </div>

          <div>
            <label htmlFor="width" className="mb-1 block text-sm font-medium text-slate-700">
              Width
            </label>
            <input
              id="width"
              name="width"
              value={values.width}
              onChange={(event) =>
                setValues((prev) => ({ ...prev, width: event.target.value }))
              }
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition duration-300 focus:border-[var(--atl-orange)] focus:ring-2 focus:ring-[var(--atl-orange)]/20"
            />
            {errors.width ? <p className="mt-1 text-sm text-red-600">{errors.width}</p> : null}
          </div>

          <div>
            <label htmlFor="length" className="mb-1 block text-sm font-medium text-slate-700">
              Length
            </label>
            <input
              id="length"
              name="length"
              value={values.length}
              onChange={(event) =>
                setValues((prev) => ({ ...prev, length: event.target.value }))
              }
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition duration-300 focus:border-[var(--atl-orange)] focus:ring-2 focus:ring-[var(--atl-orange)]/20"
            />
            {errors.length ? <p className="mt-1 text-sm text-red-600">{errors.length}</p> : null}
          </div>
        </div>
      </div>

      <fieldset>
        <legend className="text-sm font-semibold text-[var(--atl-navy)]">Service Options</legend>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-3">
          {[
            { label: "Incoterms", value: "incoterms" },
            { label: "Express Delivery", value: "express-delivery" },
            { label: "Insurance", value: "insurance" },
            { label: "Packaging", value: "packaging" },
          ].map((option) => (
            <label key={option.value} className="inline-flex items-center gap-2 text-sm text-slate-700">
              <input
                type="radio"
                name="serviceOption"
                value={option.value}
                checked={values.serviceOption === option.value}
                onChange={(event) =>
                  setValues((prev) => ({
                    ...prev,
                    serviceOption: event.target.value as FormValues["serviceOption"],
                  }))
                }
                className="h-4 w-4 border-slate-300 text-[var(--atl-orange)] focus:ring-[var(--atl-orange)]"
              />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <button
        type="submit"
        disabled={sending}
        className="inline-flex w-full items-center justify-center rounded-xl bg-[var(--atl-navy)] px-7 py-3.5 font-semibold text-white transition duration-300 hover:bg-[#132948] disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {sending ? "Sending…" : "Request a Quote"}
      </button>

      {submitted ? (
        <p className="text-sm font-medium text-green-700">
          Thank you. Your enquiry has been sent successfully.
        </p>
      ) : null}

      {submitError ? (
        <p className="text-sm font-medium text-red-600">{submitError}</p>
      ) : null}
    </form>
  );
}
