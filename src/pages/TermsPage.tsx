import { Link } from "react-router-dom";

import { LegalShell } from "@/components/LegalShell";

const EFFECTIVE_DATE = "October 18, 2026";
const CONTACT_EMAIL = "kiishidart@gmail.com";

export function TermsPage() {
  return (
    <LegalShell
      kicker="iTE Cloud"
      title="Terms & Conditions"
      updated={EFFECTIVE_DATE}
    >
      <p>
        These Terms &amp; Conditions (&ldquo;Terms&rdquo;) govern your access to
        and use of the iTE terminal coding agent, the iTE Cloud API, the iTE
        Cloud website, and the iTE mobile remote app (together, the
        &ldquo;Service&rdquo;). By creating an account or using the Service, you
        agree to these Terms. If you do not agree, do not use the Service.
      </p>

      <h2>1. The Service</h2>
      <p>
        iTE is a terminal-native AI coding agent. iTE Cloud provides account
        services, billing, and managed (&ldquo;bundled&rdquo;) model inference.
        Features, models, and limits may change over time.
      </p>

      <h2>2. Accounts</h2>
      <ul>
        <li>
          You must provide accurate information and keep your credentials
          secure. You are responsible for activity under your account.
        </li>
        <li>
          You must be old enough to form a binding contract in your
          jurisdiction, and at least the minimum age required to use the
          Service.
        </li>
        <li>
          You are responsible for anything you run with the agent on your own
          systems and for complying with the terms of any third-party models or
          providers you configure.
        </li>
      </ul>

      <h2>3. Subscriptions, trials, and billing</h2>
      <ul>
        <li>
          Some features require an active iTE Pro subscription or pass. Payments
          are processed by our payment provider, Bachs.
        </li>
        <li>
          The monthly iTE Pro subscription is billed at the price shown at
          checkout (USD) after any free trial, and renews automatically until
          cancelled. A one-time 30-day pass is available using local payment
          methods and does not renew.
        </li>
        <li>
          You can cancel your subscription at any time from your account
          billing settings. Cancellation stops future renewals; access continues
          until the end of the paid period.
        </li>
        <li>
          Except where required by law, payments are non-refundable. Prices may
          change with notice.
        </li>
      </ul>

      <h2>4. Fair use and quotas</h2>
      <p>
        Bundled model access is subject to fair-use quotas and rate limits that
        exist to keep the Service available to everyone. We may adjust limits,
        throttle, or suspend bundled access that we reasonably consider abusive
        or automated beyond normal use.
      </p>

      <h2>5. Acceptable use</h2>
      <p>You agree not to:</p>
      <ul>
        <li>Use the Service to break the law or infringe others&rsquo; rights.</li>
        <li>
          Attempt to bypass quotas, authentication, or other technical limits,
          or gain unauthorized access to the Service or other users&rsquo;
          accounts.
        </li>
        <li>
          Introduce malware, or use the Service to attack, disrupt, or harm any
          system or network.
        </li>
        <li>
          Resell or sublicense the Service, or use it to build a competing
          service, without our written permission.
        </li>
      </ul>

      <h2>6. Third-party models and content</h2>
      <p>
        The Service can connect to third-party model providers and tools. Your
        use of those services is governed by their terms, and their outputs may
        be inaccurate or incomplete. You are responsible for reviewing AI output
        before relying on it. You must not use the Service to generate content
        that is unlawful or that violates a third party&rsquo;s rights.
      </p>

      <h2>7. Your content</h2>
      <p>
        You retain ownership of the code, prompts, and other content you submit.
        You grant us the limited rights needed to operate the Service, including
        processing your requests and sending relevant content to the model
        providers you use. See our <Link to="/privacy">Privacy Policy</Link> for
        how we handle data.
      </p>

      <h2>8. Our intellectual property</h2>
      <p>
        The Service, including its software, design, and branding, is owned by
        us or our licensors and is protected by intellectual-property laws.
        These Terms do not grant you any right to our trademarks or branding.
      </p>

      <h2>9. Disclaimers</h2>
      <p>
        The Service is provided &ldquo;as is&rdquo; and &ldquo;as
        available&rdquo; without warranties of any kind, express or implied,
        including merchantability, fitness for a particular purpose, and
        non-infringement. We do not warrant that the Service will be
        uninterrupted, error-free, or that AI output will be accurate.
      </p>

      <h2>10. Limitation of liability</h2>
      <p>
        To the maximum extent permitted by law, we are not liable for indirect,
        incidental, special, consequential, or punitive damages, or for lost
        profits, data, or goodwill. Our total liability for any claim relating
        to the Service will not exceed the amount you paid us in the 12 months
        before the claim.
      </p>

      <h2>11. Indemnification</h2>
      <p>
        You agree to indemnify and hold us harmless from claims arising out of
        your use of the Service, your content, or your breach of these Terms.
      </p>

      <h2>12. Suspension and termination</h2>
      <p>
        We may suspend or terminate your access if you violate these Terms or if
        we are required to by law. You may stop using the Service and delete
        your account at any time.
      </p>

      <h2>13. Changes to these Terms</h2>
      <p>
        We may update these Terms from time to time. When we make material
        changes, we will update the date above and, where appropriate, provide
        additional notice. Continued use of the Service after changes take
        effect means you accept the updated Terms.
      </p>

      <h2>14. Governing law</h2>
      <p>
        These Terms are governed by the laws of the Federal Republic of Nigeria,
        without regard to conflict-of-law rules, and the courts of that
        jurisdiction have exclusive jurisdiction over any dispute, unless
        mandatory local law provides otherwise.
      </p>

      <h2>15. Contact</h2>
      <p>
        Questions about these Terms? Email{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or visit our{" "}
        <Link to="/support">support page</Link>.
      </p>
    </LegalShell>
  );
}
