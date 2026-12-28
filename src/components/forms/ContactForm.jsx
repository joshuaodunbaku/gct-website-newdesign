import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema } from "@/schemas/forms";
import {
  submitEnquiry,
  isEnquiryConfigured,
  programmeOptions,
  siteInfo,
} from "@/services/formService";

export default function ContactForm() {
  const [searchParams] = useSearchParams();
  const programmeParam = searchParams.get("programme") || "";
  const decodedProgramme = decodeURIComponent(programmeParam);

  const [status, setStatus] = useState("idle"); // idle | submitting | success | error | unconfigured
  const [serverError, setServerError] = useState("");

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

    if (!isEnquiryConfigured()) {
      setStatus("unconfigured");
      return;
    }

    setStatus("submitting");
    try {
      await submitEnquiry(values);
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
        Thank you — your enquiry has been sent. We&apos;ll get back to you soon.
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
        Your information will only be used to respond to your enquiry.
      </p>

      {status === "unconfigured" && (
        <div className="form-success-box" role="status">
          <p className="mb-2">
            <strong>Online submission is not configured yet.</strong> To make
            sure your enquiry reaches us, contact us directly:
          </p>
          <p className="mb-2">
            <a href={`mailto:${siteInfo.email}`}>{siteInfo.email}</a>
            {" · "}
            <a href={`tel:${siteInfo.phone.replace(/\s/g, "")}`}>
              {siteInfo.phone}
            </a>
          </p>
          <p className="mb-0">
            <a
              href={siteInfo.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost"
            >
              Chat on WhatsApp
            </a>
          </p>
        </div>
      )}
    </form>
  );
}
