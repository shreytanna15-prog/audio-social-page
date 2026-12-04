import type { Metadata } from "next";
import { LegalDoc } from "@/components/legal-doc";

export const metadata: Metadata = {
  title: "Terms of Service",
};

export default function TermsPage() {
  return (
    <LegalDoc title="Terms of Service">
      <section className="space-y-3">
        <h2>Agreement</h2>
        <p>
          These Terms govern your use of VibeOGram, including the mobile app,
          this website, and related APIs. By creating an account or using the
          service, you agree to these Terms.
        </p>
      </section>

      <section className="space-y-3">
        <h2>The service</h2>
        <p>
          VibeOGram provides studio tools for recording and editing audio,
          cloud backup of drafts, publishing finished mixes, and social
          features such as profiles, follows, playlists, albums, comments, chat,
          feed clips, contests, and a listen player. Features may change as the
          product evolves.
        </p>
      </section>

      <section className="space-y-3">
        <h2>Accounts</h2>
        <ul>
          <li>You must provide accurate registration information.</li>
          <li>You are responsible for safeguarding your credentials.</li>
          <li>
            You must be old enough to use the service under applicable law in
            your region.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2>Your content</h2>
        <p>
          You retain ownership of audio and other content you create. By
          uploading or publishing, you grant VibeOGram a license to host, process,
          stream, and display that content as needed to operate the product
          (including mixes, covers, lyrics, comments, and chat media). Published
          tracks are visible according to product rules until you unpublish or
          delete them.
        </p>
      </section>

      <section className="space-y-3">
        <h2>Acceptable use</h2>
        <ul>
          <li>
            Do not upload content you do not have rights to, or content that
            infringes others&apos; rights.
          </li>
          <li>
            Do not harass users, spam, attempt unauthorized access, or disrupt
            the service.
          </li>
          <li>
            Do not use contests, coins, or social features to commit fraud or
            evade platform rules.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2>Publish and availability</h2>
        <p>
          Publishing requires a synced mix and cover under current product rules.
          Unpublished or private items may appear as unavailable in libraries and
          playlists. We may remove content that violates these Terms or the law.
        </p>
      </section>

      <section className="space-y-3">
        <h2>Disclaimer and liability</h2>
        <p>
          The service is provided as available. To the fullest extent permitted
          by law, VibeOGram disclaims warranties of uninterrupted operation and
          limits liability for indirect or consequential damages arising from
          use of the service.
        </p>
      </section>

      <section className="space-y-3">
        <h2>Termination</h2>
        <p>
          You may stop using the service at any time. We may suspend or terminate
          access for violations of these Terms, security risk, or extended
          inactivity. Provisions that should survive termination (including
          ownership, licenses already exercised, and liability limits) continue
          to apply.
        </p>
      </section>

      <section className="space-y-3">
        <h2>Changes</h2>
        <p>
          We may update these Terms as the product develops. Material changes
          will be reflected on this page with an updated date. Continued use
          after changes take effect constitutes acceptance where permitted by
          law.
        </p>
      </section>

      <section className="space-y-3">
        <h2>Contact</h2>
        <p>
          Questions about these Terms can be sent through the contact form on
          the home page.
        </p>
      </section>
    </LegalDoc>
  );
}
