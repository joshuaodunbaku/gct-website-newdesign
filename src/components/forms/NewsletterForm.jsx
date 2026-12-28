import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { newsletterSchema } from "@/schemas/forms";
import { submitNewsletter, siteInfo } from "@/services/formService";

export default function NewsletterForm() {
  const [submitted, setSubmitted] = useState(false);
  const [unconfigured, setUnconfigured] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(newsletterSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = async (values) => {
    try {
      await submitNewsletter(values);
      setSubmitted(true);
      reset();
    } catch {
      setUnconfigured(true);
    }
  };

  return (
    <div className="footer-newsletter">
      <h3 className="footer-title">Stay updated</h3>
      <p>Get updates about new courses, projects and opportunities.</p>

      <form
        className="newsletter-form"
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        <span className="newsletter-form__at" aria-hidden>
          @
        </span>
        <input
          type="email"
          placeholder="Your email"
          aria-label="Email address"
          {...register("email")}
        />
        <button type="submit" disabled={isSubmitting} aria-label="Sign up">
          <span aria-hidden>→</span>
        </button>
      </form>

      <p className="form-note">{errors.email?.message}</p>
      {submitted && (
        <p className="form-success" role="status">
          Thanks for subscribing!
        </p>
      )}
      {unconfigured && (
        <p className="form-note" role="status">
          Online signup isn&apos;t configured yet — email us at{" "}
          <a href={`mailto:${siteInfo.email}`}>{siteInfo.email}</a>
        </p>
      )}
    </div>
  );
}
