import LegalLayout from "@/components/layout/LegalLayout";
import { siteInfo } from "@/data/site";

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout
      title="Privacy Policy"
      updated="December 2026"
      path="/privacy-policy"
    >
      <h2>1. Introduction</h2>
      <p>
        {siteInfo.name} (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;)
        operates this website to provide information about our ICT and
        technology training programmes. This Privacy Policy explains what
        information we collect, how we use it, and the choices you have.
      </p>

      <h2>2. Information We Collect</h2>
      <p>
        When you submit an enquiry through our contact form, we collect the
        details you provide: your name, email address, phone number,
        programme of interest and message. We do not collect payment
        information through this website.
      </p>

      <h2>3. How We Use Your Information</h2>
      <p>
        We use the information you submit solely to respond to your enquiry,
        provide programme information, and support enrolment. We do not sell
        or rent your personal information to third parties.
      </p>

      <h2>4. Analytics</h2>
      <p>
        This website may use analytics tools to understand how visitors use
        the site. These tools may collect anonymised usage data such as pages
        visited and general location information.
      </p>

      <h2>5. Cookies</h2>
      <p>
        Our site may use cookies for essential functionality and analytics.
        You can control cookies through your browser settings; some features
        may not work as intended if cookies are disabled.
      </p>

      <h2>6. Data Retention</h2>
      <p>
        We retain enquiry information only as long as needed to respond to
        your request and maintain appropriate business records.
      </p>

      <h2>7. Your Rights</h2>
      <p>
        You may request access to, correction of, or deletion of the personal
        information you have provided by contacting us at{" "}
        <a href={`mailto:${siteInfo.email}`}>{siteInfo.email}</a>.
      </p>

      <h2>8. Third-Party Services</h2>
      <p>
        Our website embeds third-party services such as Google Maps and
        analytics providers. These services have their own privacy policies
        which govern how they handle data.
      </p>

      <h2>9. Changes to This Policy</h2>
      <p>
        We may update this Privacy Policy from time to time. Changes will be
        posted on this page with an updated revision date.
      </p>

      <h2>10. Contact</h2>
      <p>
        For privacy-related questions, contact us at{" "}
        <a href={`mailto:${siteInfo.email}`}>{siteInfo.email}</a> or{" "}
        <a href={`tel:${siteInfo.phone.replace(/\s/g, "")}`}>
          {siteInfo.phone}
        </a>
        .
      </p>
    </LegalLayout>
  );
}
