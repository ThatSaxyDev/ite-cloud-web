import { Link } from "react-router-dom";

import { LegalShell } from "@/components/LegalShell";

const EFFECTIVE_DATE = "October 18, 2026";
const CONTACT_EMAIL = "kiishidart@gmail.com";

export function PrivacyPage() {
  return (
    <LegalShell kicker="iTE Cloud" title="Privacy Policy" updated={EFFECTIVE_DATE}>
      <p>
        This Privacy Policy explains how iTE (&ldquo;we&rdquo;, &ldquo;us&rdquo;)
        collects, uses, and protects personal data when you use the iTE terminal
        coding agent, the iTE Cloud API, the iTE Cloud website, and the iTE
        mobile remote app (together, the &ldquo;Service&rdquo;).
      </p>

      <h2>Information we collect</h2>
      <h3>Account information</h3>
      <ul>
        <li>
          Your name and email address, provided when you create an account.
        </li>
        <li>
          A password, stored only as a salted hash. We never store your password
          in plain text.
        </li>
      </ul>

      <h3>Authentication and session data</h3>
      <ul>
        <li>
          Session records, including session identifiers, the browser or device
          used, IP address, and timestamps.
        </li>
        <li>
          One-time verification codes used for email sign-in and password
          verification.
        </li>
      </ul>

      <h3>Linked accounts</h3>
      <ul>
        <li>
          If you choose to sign in with GitHub, we receive your GitHub account
          identifier and basic profile information, and we store the OAuth
          access token needed to maintain that connection. You can disconnect
          GitHub at any time.
        </li>
      </ul>

      <h3>Billing information</h3>
      <ul>
        <li>
          Payments for iTE Pro are processed by our payment provider, Bachs.
          Your full card or payment details are provided directly to the
          provider and are not stored by us.
        </li>
        <li>
          We receive and store limited billing data, such as a customer
          identifier, subscription status, plan, entitlement state, and billing
          events, so we can manage your access and support requests.
        </li>
      </ul>

      <h3>Usage and activity data</h3>
      <ul>
        <li>
          Records of model and inference requests, usage counts, fair-use
          quotas, and activity events tied to your account. These records
          distinguish requests made from the browser and from the terminal.
        </li>
      </ul>

      <h3>Device and runtime data</h3>
      <ul>
        <li>
          Terminal sessions, device-authorization requests, and runtime or host
          connection metadata used to pair your CLI or mobile app with your
          account.
        </li>
        <li>
          Technical data such as IP address, user-agent string, and request
          timestamps collected in server logs.
        </li>
      </ul>

      <h3>Data stored on your device</h3>
      <p>
        The agent runs locally. It keeps configuration and session files on your
        machine (for example, under <code>~/.ite</code>). We do not upload your
        local files unless a feature you use needs to send content to an
        inference provider to produce a response.
      </p>

      <h2>How we use information</h2>
      <ul>
        <li>Provide, operate, and secure the Service.</li>
        <li>Authenticate you and maintain your sessions.</li>
        <li>
          Process payments, manage subscriptions, and determine entitlement to
          bundled models.
        </li>
        <li>
          Run bundled inference and enforce fair-use quotas and rate limits.
        </li>
        <li>Respond to support requests and communicate service changes.</li>
        <li>
          Monitor reliability, diagnose problems, and prevent abuse or
          fraudulent use.
        </li>
        <li>Comply with applicable legal obligations.</li>
      </ul>
      <p>
        We do not sell your personal data, and we do not use advertising
        trackers on the Service.
      </p>

      <h2>Third-party services</h2>
      <p>
        We share data with service providers only as needed to run the Service:
      </p>
      <ul>
        <li>
          <strong>Bachs</strong> — payment processing and subscription
          management.
        </li>
        <li>
          <strong>Resend</strong> — delivery of transactional email such as
          sign-in and verification codes.
        </li>
        <li>
          <strong>GitHub</strong> — optional social sign-in and repository
          access you authorize.
        </li>
        <li>
          <strong>Model and inference providers</strong> — when you use bundled
          or configured models, the prompts and relevant code context you submit
          are sent to the selected provider to generate a response.
        </li>
        <li>
          <strong>Hosting and infrastructure providers</strong> — servers and
          databases that run the Service.
        </li>
      </ul>

      <h2>Cookies and local storage</h2>
      <p>
        We use a session cookie to keep you signed in, and limited browser
        storage to remember interface state. We do not use cookies for
        advertising or cross-site tracking.
      </p>

      <h2>Data retention</h2>
      <p>
        We keep account data while your account is active. Usage and activity
        records are retained to operate the Service and enforce fair-use limits.
        Billing records are retained as required for tax, accounting, and legal
        purposes. When you delete your account, we remove your account and
        associated session, usage, and billing records, except where retention
        is legally required.
      </p>

      <h2>Your choices and rights</h2>
      <p>
        Depending on where you live, you may have the right to access, correct,
        or delete your personal data, or to object to certain processing. You
        can delete your account from the account settings, or by contacting us.
        To exercise any right, email{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>

      <h2>Security</h2>
      <p>
        We protect data using industry-standard measures, including encryption
        in transit and hashing of passwords and authentication tokens. Terminal
        access and refresh tokens are stored only as hashes. No method of
        transmission or storage is completely secure, so we cannot guarantee
        absolute security.
      </p>

      <h2>Children</h2>
      <p>
        The Service is not directed to children, and we do not knowingly collect
        personal data from children below the minimum age permitted in their
        jurisdiction. If you believe a child has provided us personal data,
        contact us and we will delete it.
      </p>

      <h2>International transfers</h2>
      <p>
        We and our service providers may process data in countries other than
        your own. Where required, we use appropriate safeguards for these
        transfers.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        We may update this policy from time to time. When we make material
        changes, we will update the date above and, where appropriate, provide
        additional notice.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about this policy? Email{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or visit our{" "}
        <Link to="/support">support page</Link>.
      </p>
    </LegalShell>
  );
}
