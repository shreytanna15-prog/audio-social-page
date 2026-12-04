import type { Metadata } from "next";
import { LegalDoc } from "@/components/legal-doc";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
  return (
    <LegalDoc title="Privacy Policy">
      <section className="space-y-3">
        <h2>Overview</h2>
        <p>
          VibeOGram is an audio recording and social listening product. This
          policy describes the categories of information we collect when you use
          the mobile app, website, or related services, and how we use that
          information.
        </p>
      </section>

      <section className="space-y-3">
        <h2>Information we collect</h2>
        <ul>
          <li>
            Account data such as email, username, password hash, and profile
            fields (bio, avatar, cover).
          </li>
          <li>
            Track and studio metadata, including titles, layers, publish status,
            genres, keywords, captions, and storage keys for mixes, stems, and
            covers.
          </li>
          <li>
            Social activity such as follows, likes, playlist and album
            membership, comments, chat messages, notifications, and contest
            participation.
          </li>
          <li>
            Usage signals such as play events used for play counts and
            recommendations.
          </li>
          <li>
            Technical data needed to operate the service (device or session
            identifiers, IP address for security and rate limiting, and
            diagnostics).
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2>How we use information</h2>
        <ul>
          <li>Provide studio sync, publish, playback, and social features.</li>
          <li>Secure accounts, prevent abuse, and improve reliability.</li>
          <li>
            Send transactional messages such as password reset and product
            notices you request.
          </li>
          <li>
            Respond to contact form submissions sent through this website.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2>Storage and processors</h2>
        <p>
          Application data is stored in our databases and object storage
          providers (for example cloud storage for audio and images). Email
          delivery for password reset and contact messages may use a third-party
          email provider. We do not sell personal information.
        </p>
      </section>

      <section className="space-y-3">
        <h2>Retention</h2>
        <p>
          We keep account and content data while your account is active and as
          needed to operate the product. You may request deletion of your
          account or specific content subject to legal and operational
          requirements. Hard-deleted comments and similar items are removed from
          active systems according to product rules.
        </p>
      </section>

      <section className="space-y-3">
        <h2>Your choices</h2>
        <p>
          You can update profile information in the app, control what you
          publish, and contact us to request access or deletion where
          applicable. Do not submit sensitive personal data through the public
          contact form unless necessary.
        </p>
      </section>

      <section className="space-y-3">
        <h2>Contact</h2>
        <p>
          For privacy requests related to VibeOGram, use the contact form on the
          home page or email the address we publish for privacy inquiries once
          configured.
        </p>
      </section>
    </LegalDoc>
  );
}
