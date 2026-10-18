import { Link } from "react-router-dom";

import { LegalShell } from "@/components/LegalShell";

const CONTACT_EMAIL = "kiishidart@gmail.com";

export function SupportPage() {
  return (
    <LegalShell kicker="iTE Cloud" title="Support">
      <p>
        Need help with iTE? Start with the documentation, or reach out and we
        will get back to you.
      </p>

      <h2>Contact us</h2>
      <p>
        Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> for account,
        billing, and technical support. To help us respond quickly, include your
        account email, a short description of the issue, and any relevant
        details such as error messages or the device and platform you are using.
        We aim to respond within a few business days.
      </p>

      <h2>Self-service help</h2>
      <ul>
        <li>
          <Link to="/docs">Documentation</Link> — install, configure providers,
          use commands, skills, subagents, and MCP servers.
        </li>
        <li>
          <Link to="/docs#install">Install &amp; upgrade</Link> — install and
          update the agent.
        </li>
        <li>
          <Link to="/docs#configure">Configure providers</Link> — set up your
          own API keys or use bundled models.
        </li>
        <li>
          <Link to="/pricing">Pricing</Link> — plans, trials, and what is
          included.
        </li>
        <li>
          <Link to="/account/billing">Billing</Link> — manage your subscription
          (sign in required).
        </li>
        <li>
          <Link to="/account/settings">Account settings</Link> — profile,
          sessions, and account deletion (sign in required).
        </li>
      </ul>

      <h2>Frequently asked questions</h2>

      <h3>How do I sign in from the terminal?</h3>
      <p>
        Run <code>/login</code> inside the agent and complete the device
        authorization flow in your browser. Your terminal session is then linked
        to your iTE account.
      </p>

      <h3>Do I need iTE Pro?</h3>
      <p>
        Bundled cloud models require an iTE Pro subscription or pass. You can
        always use your own provider API keys, or a local model such as Ollama,
        without a Pro plan.
      </p>

      <h3>How do I cancel my subscription?</h3>
      <p>
        Open the <Link to="/account/billing">billing page</Link> and cancel from
        there. Cancellation stops future renewals, and your access continues
        until the end of the current paid period.
      </p>

      <h3>How do I delete my account and data?</h3>
      <p>
        You can delete your account from the{" "}
        <Link to="/account/settings">settings page</Link>, or email us. Deleting
        your account removes your account and associated session, usage, and
        billing records, except where retention is legally required. See our{" "}
        <Link to="/privacy">Privacy Policy</Link> for details.
      </p>

      <h3>Why was my request rate-limited?</h3>
      <p>
        Bundled models are subject to fair-use quotas and rate limits to keep
        the service available to everyone. Limits reset on a rolling basis. If
        you believe the limit is wrong for your usage, contact us.
      </p>

      <h2>Report a security issue</h2>
      <p>
        If you believe you have found a security vulnerability, please email{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> with the details
        so we can investigate. Please do not publicly disclose the issue before
        we have had a chance to respond.
      </p>
    </LegalShell>
  );
}
