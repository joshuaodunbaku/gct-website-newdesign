import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema } from "@/schemas/forms";
import {
  submitEnquiry,
  programmeOptions,
} from "@/services/formService";

export default function ContactForm() {
  const [searchParams] = useSearchParams();
  const programmeParam = searchParams.get("programme") || "";
  const decodedProgramme = decodeURIComponent(programmeParam);

  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [serverError, setServerError] = useState("");
  const [sentVia, setSentVia] = useState("endpoint");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      programme: decodedProgramme,
      message: "",
    },
  });

  const onSubmit = async (values) => {
    setServerError("");
    setStatus("submitting");
    try {
      const via = await submitEnquiry(values);
      setSentVia(via);
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
      setServerError(
        "Something went wrong sending your enquiry. Please try again or contact us directly.",
      );
    }
  };

  if (status === "success") {
    return (
      <div className="form-success-box" role="status">
        {sentVia === "mailto" ? (
          <>
            Thank you! Your email app should now open with your enquiry
            addressed to us. If it didn&apos;t open, email us directly.
          </>
        ) : (
          "Thank you! Your enquiry has been sent. We'll get back to you soon."
        )}
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      {decodedProgramme && (
        <p className="form-note mb-3">
          Enquiring about: <strong>{decodedProgramme}</strong>
        </p>
      )}

      <div className="form-row">
        <div className="field">
          <label htmlFor="cf-name">
            Full name <span className="field__req">*</span>
          </label>
          <input
            id="cf-name"
            type="text"
            autoComplete="name"
            placeholder="Enter your full name"
            className="input"
            aria-invalid={!!errors.name}
            {...register("name")}
          />
          {errors.name && <p className="field__error">{errors.name.message}</p>}
        </div>

        <div className="field">
          <label htmlFor="cf-email">
            Email address <span className="field__req">*</span>
          </label>
          <input
            id="cf-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            className="input"
            aria-invalid={!!errors.email}
            {...register("email")}
          />
          {errors.email && (
            <p className="field__error">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div className="form-row">
        <div className="field">
          <label htmlFor="cf-phone">Phone number</label>
          <input
            id="cf-phone"
            type="tel"
            autoComplete="tel"
            placeholder="+234 ..."
            className="input"
            {...register("phone")}
          />
        </div>

        <div className="field">
          <label htmlFor="cf-programme">Programme of interest</label>
          <select id="cf-programme" className="select" {...register("programme")}>
            <option value="">General enquiry</option>
            {programmeOptions.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="field">
        <label htmlFor="cf-message">
          Message <span className="field__req">*</span>
        </label>
        <textarea
          id="cf-message"
          rows={5}
          placeholder="Tell us about your enquiry..."
          className="textarea"
          aria-invalid={!!errors.message}
          {...register("message")}
        />
        {errors.message && (
          <p className="field__error">{errors.message.message}</p>
        )}
      </div>

      {status === "error" && (
        <p className="field__error" role="alert">
          {serverError}
        </p>
      )}

      <button
        type="submit"
        className="form-submit"
        disabled={isSubmitting || status === "submitting"}
      >
        {status === "submitting" || isSubmitting ? "Sending…" : "Send enquiry"}
        <span className="arrow-icon" aria-hidden>
          →
        </span>
      </button>

      <p className="form-privacy">
        Your information will only be used to respond to your enquiry. The
        form opens your email app with the message pre-filled.
      </p>
    </form>
  );
}
