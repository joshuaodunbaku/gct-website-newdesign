import LegalLayout from "@/components/layout/LegalLayout";
import { siteInfo } from "@/data/site";

export default function TermsPage() {
  return (
    <LegalLayout
      title="Terms and Conditions"
      updated="December 2026"
      path="/terms"
    >
      <h2>1. Acceptance of Terms</h2>
      <p>
        By accessing and using this website, you agree to be bound by these
        Terms and Conditions. If you do not agree, please do not use the site.
      </p>

      <h2>2. About This Website</h2>
      <p>
        This website is operated by {siteInfo.name}, an ICT and computer
        training institute located in Abeokuta, Ogun State, Nigeria. It
        provides information about our training programmes and a means to
        contact us.
      </p>

      <h2>3. Programme Information</h2>
      <p>
        Programme details — including curricula, fees, durations, schedules,
        entry requirements and certification — are provided for general
        guidance. Some details are marked as &quot;to be confirmed&quot; and
        remain provisional until officially confirmed by the institute.
      </p>

      <h2>4. Fees and Payment</h2>
      <p>
        Programme fees displayed on this website are indicative. Final fees,
        payment schedules and refund policies will be communicated during
        enrolment. No payment is collected through this website.
      </p>

      <h2>5. Enrolment</h2>
      <p>
        Submitting an enquiry through this website does not constitute
        enrolment. Enrolment is confirmed only upon completion of the
        institute&apos;s registration process and payment of applicable fees.
      </p>

      <h2>6. Intellectual Property</h2>
      <p>
        All content on this website — including text, images, logos and
        design — is the property of {siteInfo.name} or its licensors and may
        not be reproduced without permission.
      </p>

      <h2>7. Acceptable Use</h2>
      <p>
        You agree not to misuse this website, including attempting to gain
        unauthorised access, disrupting service, or submitting false or
        misleading information through our forms.
      </p>

      <h2>8. Third-Party Links</h2>
      <p>
        This website may contain links to third-party services (such as
        WhatsApp and Google Maps). We are not responsible for the content or
        practices of external sites.
      </p>

      <h2>9. Limitation of Liability</h2>
      <p>
        While we strive for accuracy, programme details and information on
        this website are provided &quot;as is&quot;. We do not guarantee
        uninterrupted availability and are not liable for decisions made
        based on website content.
      </p>

      <h2>10. Changes to These Terms</h2>
      <p>
        We may update these Terms and Conditions from time to time. Continued
        use of the website after changes constitutes acceptance of the
        revised terms.
      </p>

      <h2>11. Contact</h2>
      <p>
        Questions about these terms can be directed to{" "}
        <a href={`mailto:${siteInfo.email}`}>{siteInfo.email}</a> or{" "}
        <a href={`tel:${siteInfo.phone.replace(/\s/g, "")}`}>
          {siteInfo.phone}
        </a>
        .
      </p>
    </LegalLayout>
  );
}
