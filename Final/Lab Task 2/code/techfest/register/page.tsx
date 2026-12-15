"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { events } from "../data";

type FormData = {
  name: string;
  studentId: string;
  email: string;
  eventId: string;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

const emptyForm: FormData = { name: "", studentId: "", email: "", eventId: "" };

// Full class names only
const inputOk =
  "w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 outline-none focus:ring-2 focus:ring-blue-500";
const inputError =
  "w-full rounded-lg border border-red-500 px-4 py-2 text-slate-900 outline-none focus:ring-2 focus:ring-blue-500";

// Register (Client Component)
// useSearchParams needs a Suspense boundary, so the form lives in its own function.
export default function RegisterPage() {
  return (
    <Suspense fallback={<p className="text-center text-slate-500">Loading form...</p>}>
      <RegisterForm />
    </Suspense>
  );
}

function RegisterForm() {
  // "Book" on an event card opens /techfest/register?event=<id> and preselects that event
  const preselected = useSearchParams().get("event") ?? "";
  const [form, setForm] = useState<FormData>({ ...emptyForm, eventId: preselected });
  const [errors, setErrors] = useState<FormErrors>({});
  const [successEvent, setSuccessEvent] = useState<string | null>(null);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: undefined });
  }

  function validate(): FormErrors {
    const errs: FormErrors = {};
    if (form.name.trim() === "") errs.name = "Full name is required.";
    if (form.studentId.trim() === "") errs.studentId = "Student ID is required.";
    if (form.email.trim() === "") errs.email = "Email is required.";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = "Enter a valid email address.";
    if (form.eventId === "") errs.eventId = "Please choose an event.";
    return errs;
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      setSuccessEvent(null);
      return;
    }
    const chosen = events.find((ev) => ev.id === Number(form.eventId));
    setSuccessEvent(chosen ? chosen.title : "");
    setForm(emptyForm);
  }

  return (
    <div className="mx-auto max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-lg md:p-8">
      <h1 className="text-2xl font-bold text-slate-900">Register for an Event</h1>
      <p className="mt-1 text-sm text-slate-600">Fill in your details to book your seat.</p>

      {successEvent !== null && (
        <div className="mt-5 rounded-xl border border-green-200 bg-green-50 p-4 text-green-800">
          <p className="font-semibold">🎉 Registration successful!</p>
          <p className="mt-1 text-sm">
            You are registered for <span className="font-bold">{successEvent}</span>. See you there!
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <div>
          <label htmlFor="name" className="mb-1 block text-sm font-medium text-slate-700">
            Full name
          </label>
          <input
            id="name"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="e.g. Jarif Hasan"
            className={errors.name ? inputError : inputOk}
          />
          {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="studentId" className="mb-1 block text-sm font-medium text-slate-700">
            Student ID
          </label>
          <input
            id="studentId"
            name="studentId"
            value={form.studentId}
            onChange={handleChange}
            placeholder="e.g. 24-59384-3"
            className={errors.studentId ? inputError : inputOk}
          />
          {errors.studentId && <p className="mt-1 text-sm text-red-600">{errors.studentId}</p>}
        </div>

        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium text-slate-700">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@student.aiub.edu"
            className={errors.email ? inputError : inputOk}
          />
          {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="eventId" className="mb-1 block text-sm font-medium text-slate-700">
            Event
          </label>
          <select
            id="eventId"
            name="eventId"
            value={form.eventId}
            onChange={handleChange}
            className={errors.eventId ? inputError : inputOk}
          >
            <option value="">Select an event</option>
            {events.map((ev) => (
              <option key={ev.id} value={ev.id} disabled={ev.booked >= ev.seats}>
                {ev.title} ({ev.date}){ev.booked >= ev.seats ? " - Sold out" : ""}
              </option>
            ))}
          </select>
          {errors.eventId && <p className="mt-1 text-sm text-red-600">{errors.eventId}</p>}
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition-colors hover:bg-blue-700"
        >
          Register
        </button>
      </form>
    </div>
  );
}
