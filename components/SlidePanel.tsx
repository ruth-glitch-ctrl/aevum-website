'use client'

import { useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { usePanel, PanelId } from '@/lib/panelContext'

// ─────────────────────────────────────────────────────────────────────────────
// Shared prose styles
// ─────────────────────────────────────────────────────────────────────────────
const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-lg font-semibold text-white mt-8 mb-3 first:mt-0">{children}</h2>
)
const H3 = ({ children }: { children: React.ReactNode }) => (
  <h3 className="text-sm font-semibold text-white/80 mt-5 mb-2">{children}</h3>
)
const P = ({ children }: { children: React.ReactNode }) => (
  <p className="text-sm text-white/50 leading-relaxed mb-3">{children}</p>
)
const UL = ({ children }: { children: React.ReactNode }) => (
  <ul className="list-disc list-inside space-y-1.5 text-sm text-white/50 mb-4 ml-2">{children}</ul>
)
const LI = ({ children }: { children: React.ReactNode }) => <li>{children}</li>
const Divider = () => <div className="border-t border-white/[0.07] my-6" />
const Badge = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-block text-[10px] tracking-widest uppercase bg-white/[0.06] border border-white/[0.08] text-white/40 rounded-full px-3 py-1 mr-2 mb-2">{children}</span>
)
const Tag = ({ label, value }: { label: string; value: string }) => (
  <div className="flex justify-between items-baseline py-2.5 border-b border-white/[0.05]">
    <span className="text-xs text-white/35">{label}</span>
    <span className="text-xs text-white/65 text-right ml-4">{value}</span>
  </div>
)

// ─────────────────────────────────────────────────────────────────────────────
// Panel content registry
// ─────────────────────────────────────────────────────────────────────────────
const EFFECTIVE_DATE = '1 January 2025'
const COMPANY = 'AEVUM Technology Ltd'
const CONTACT_EMAIL = 'legal@aevum.io'
const SUPPORT_EMAIL = 'support@aevum.io'
const PRESS_EMAIL = 'press@aevum.io'
const CAREERS_EMAIL = 'careers@aevum.io'

type PanelDef = { title: string; subtitle?: string; content: React.ReactNode }

const PANELS: Record<Exclude<PanelId, null>, PanelDef> = {
  // ── Privacy Policy ──────────────────────────────────────────────────────
  privacy: {
    title: 'Privacy Policy',
    subtitle: `Effective ${EFFECTIVE_DATE}`,
    content: (
      <>
        <P>
          {COMPANY} ("AEVUM", "we", "our", or "us") is committed to protecting your personal
          information. This Privacy Policy explains what data we collect, how we use it, who
          we share it with, and the choices you have.
        </P>
        <P>
          By visiting our website or joining our early-access waitlist, you agree to the
          practices described in this Policy.
        </P>

        <Divider />
        <H2>1. Information We Collect</H2>
        <H3>1.1 Information you provide</H3>
        <UL>
          <LI>Email address (when you join our waitlist or contact us)</LI>
          <LI>Name and message content (when you submit a contact form)</LI>
          <LI>Professional details (when you apply for a career opportunity)</LI>
        </UL>
        <H3>1.2 Information collected automatically</H3>
        <UL>
          <LI>IP address and approximate geolocation (country/city level)</LI>
          <LI>Browser type, version, and device type</LI>
          <LI>Pages visited, time spent, and referring URLs</LI>
          <LI>Crash reports and performance diagnostics</LI>
        </UL>
        <H3>1.3 Cookies & tracking</H3>
        <P>
          We use essential and analytics cookies as described in our{' '}
          <span className="text-white/70 underline cursor-default">Cookie Policy</span>.
        </P>

        <Divider />
        <H2>2. How We Use Your Information</H2>
        <UL>
          <LI>To send you product updates and early-access notifications (with your consent)</LI>
          <LI>To respond to enquiries and provide customer support</LI>
          <LI>To improve our website, products, and user experience</LI>
          <LI>To detect and prevent fraud, abuse, and security incidents</LI>
          <LI>To comply with applicable legal obligations</LI>
          <LI>To evaluate job applications</LI>
        </UL>

        <Divider />
        <H2>3. Legal Basis for Processing (GDPR)</H2>
        <P>
          If you are located in the European Economic Area, United Kingdom, or Switzerland,
          we rely on the following legal bases:
        </P>
        <UL>
          <LI><strong>Consent</strong> — for marketing emails and analytics cookies</LI>
          <LI><strong>Legitimate interests</strong> — for security, fraud prevention, and improving our services</LI>
          <LI><strong>Legal obligation</strong> — where required by applicable law</LI>
          <LI><strong>Performance of a contract</strong> — once our product launches, to fulfil your order</LI>
        </UL>

        <Divider />
        <H2>4. How We Share Your Information</H2>
        <P>We do not sell your personal information. We may share it with:</P>
        <UL>
          <LI><strong>Vercel Inc.</strong> — website hosting and CDN (United States)</LI>
          <LI><strong>Crisp IM S.A.S.</strong> — in-app chat support (France)</LI>
          <LI><strong>Email service providers</strong> — for transactional and marketing emails</LI>
          <LI><strong>Law enforcement or regulators</strong> — where required by law</LI>
        </UL>
        <P>
          All third-party providers are required to handle your data securely and only for the
          purposes we specify.
        </P>

        <Divider />
        <H2>5. International Transfers</H2>
        <P>
          Your information may be transferred to and processed in countries outside your own.
          Where data is transferred outside the EEA, we ensure appropriate safeguards are in
          place (such as Standard Contractual Clauses approved by the European Commission).
        </P>

        <Divider />
        <H2>6. Data Retention</H2>
        <P>
          We retain your email address and associated waitlist data for up to <strong>36 months</strong>{' '}
          from the date of collection, or until you unsubscribe — whichever comes first.
          Contact enquiry records are retained for 24 months. Job application data is
          retained for 12 months.
        </P>

        <Divider />
        <H2>7. Your Rights</H2>
        <P>Depending on your location, you may have the right to:</P>
        <UL>
          <LI><strong>Access</strong> — request a copy of the data we hold about you</LI>
          <LI><strong>Rectification</strong> — ask us to correct inaccurate information</LI>
          <LI><strong>Erasure</strong> — request deletion of your personal data ("right to be forgotten")</LI>
          <LI><strong>Restriction</strong> — ask us to limit how we process your data</LI>
          <LI><strong>Portability</strong> — receive your data in a structured, machine-readable format</LI>
          <LI><strong>Objection</strong> — object to processing based on legitimate interests</LI>
          <LI><strong>Withdraw consent</strong> — at any time for marketing communications</LI>
        </UL>
        <P>
          To exercise any of these rights, email us at{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-white/70 underline">{CONTACT_EMAIL}</a>.
          We will respond within 30 days.
        </P>

        <Divider />
        <H2>8. Security</H2>
        <P>
          We implement industry-standard technical and organisational security measures including
          TLS encryption in transit, AES-256 encryption at rest, access controls, and regular
          security reviews. No method of transmission over the internet is 100% secure; we
          strive to protect your information but cannot guarantee absolute security.
        </P>

        <Divider />
        <H2>9. Children&apos;s Privacy</H2>
        <P>
          Our website and products are not directed to individuals under the age of 16. We do
          not knowingly collect personal data from children. If you believe we have
          inadvertently collected such data, please contact us immediately.
        </P>

        <Divider />
        <H2>10. Changes to This Policy</H2>
        <P>
          We may update this Privacy Policy from time to time. Material changes will be
          notified via email (if you are on our waitlist) or by posting a prominent notice on
          our website. Continued use after any update constitutes acceptance of the revised Policy.
        </P>

        <Divider />
        <H2>11. Contact Us</H2>
        <P>
          {COMPANY}<br />
          Data Protection inquiries:{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-white/70 underline">{CONTACT_EMAIL}</a>
        </P>
      </>
    ),
  },

  // ── Terms of Use ────────────────────────────────────────────────────────
  terms: {
    title: 'Terms of Use',
    subtitle: `Effective ${EFFECTIVE_DATE}`,
    content: (
      <>
        <P>
          Please read these Terms of Use ("Terms") carefully before using the website
          operated by {COMPANY} ("AEVUM"). By accessing or using our website, you agree to be
          bound by these Terms.
        </P>

        <Divider />
        <H2>1. Acceptance of Terms</H2>
        <P>
          By accessing this website, you confirm that you are at least 16 years of age and
          have the legal capacity to enter into these Terms. If you do not agree, please do
          not use this website.
        </P>

        <Divider />
        <H2>2. Pre-Commercial Status</H2>
        <P>
          The AEVUM smartwatch is currently in pre-release development. Nothing on this
          website constitutes an offer for sale. Joining our waitlist does not create a
          purchase contract or guarantee product availability, pricing, or delivery timelines.
          Specifications shown are subject to change without notice.
        </P>

        <Divider />
        <H2>3. Intellectual Property</H2>
        <P>
          All content on this website — including but not limited to text, graphics, logos,
          3D models, animations, software, and the overall "look and feel" — is the exclusive
          property of {COMPANY} and is protected by applicable copyright, trademark, and
          design laws worldwide.
        </P>
        <P>
          You may not reproduce, distribute, modify, create derivative works from, publicly
          display, or commercially exploit any content without our prior written consent.
          Limited personal, non-commercial viewing is permitted.
        </P>

        <Divider />
        <H2>4. Waitlist & Communications</H2>
        <P>
          By submitting your email address to join our waitlist, you consent to receiving
          product updates and early-access communications from AEVUM. You may unsubscribe at
          any time via the link included in every email or by contacting{' '}
          <a href={`mailto:${SUPPORT_EMAIL}`} className="text-white/70 underline">{SUPPORT_EMAIL}</a>.
        </P>

        <Divider />
        <H2>5. User Conduct</H2>
        <P>You agree not to:</P>
        <UL>
          <LI>Use this website for any unlawful purpose or in violation of any regulations</LI>
          <LI>Attempt to gain unauthorised access to our systems or data</LI>
          <LI>Transmit any malicious code, viruses, or disruptive content</LI>
          <LI>Scrape, crawl, or harvest data from our website without written permission</LI>
          <LI>Impersonate AEVUM or any third party</LI>
          <LI>Interfere with the proper functioning of the website</LI>
        </UL>

        <Divider />
        <H2>6. Third-Party Links</H2>
        <P>
          Our website may contain links to third-party websites. These links are provided for
          convenience only. We have no control over and accept no responsibility for the
          content, privacy practices, or availability of such sites.
        </P>

        <Divider />
        <H2>7. Disclaimers</H2>
        <P>
          THIS WEBSITE AND ITS CONTENT ARE PROVIDED "AS IS" WITHOUT ANY WARRANTY OF ANY KIND,
          EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO WARRANTIES OF MERCHANTABILITY,
          FITNESS FOR A PARTICULAR PURPOSE, ACCURACY, OR NON-INFRINGEMENT. AEVUM DOES NOT
          WARRANT THAT THE WEBSITE WILL BE UNINTERRUPTED, ERROR-FREE, OR FREE OF VIRUSES.
        </P>

        <Divider />
        <H2>8. Limitation of Liability</H2>
        <P>
          TO THE FULLEST EXTENT PERMITTED BY APPLICABLE LAW, {COMPANY} AND ITS OFFICERS,
          DIRECTORS, EMPLOYEES, AND AGENTS SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL,
          SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES ARISING FROM YOUR USE OF THIS WEBSITE,
          EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.
        </P>
        <P>
          Our total aggregate liability to you for any claim arising out of or relating to
          these Terms shall not exceed £100 (one hundred pounds sterling).
        </P>

        <Divider />
        <H2>9. Governing Law & Jurisdiction</H2>
        <P>
          These Terms are governed by and construed in accordance with the laws of England and
          Wales. Any disputes arising under these Terms shall be subject to the exclusive
          jurisdiction of the courts of England and Wales.
        </P>

        <Divider />
        <H2>10. Changes to These Terms</H2>
        <P>
          We reserve the right to update these Terms at any time. Continued use of the website
          following any changes constitutes acceptance of the revised Terms. We will indicate
          the effective date of the latest version at the top of this document.
        </P>

        <Divider />
        <H2>11. Contact</H2>
        <P>
          Legal enquiries: <a href={`mailto:${CONTACT_EMAIL}`} className="text-white/70 underline">{CONTACT_EMAIL}</a>
        </P>
      </>
    ),
  },

  // ── Cookie Policy ────────────────────────────────────────────────────────
  cookies: {
    title: 'Cookie Policy',
    subtitle: `Effective ${EFFECTIVE_DATE}`,
    content: (
      <>
        <P>
          This Cookie Policy explains how {COMPANY} ("AEVUM") uses cookies and similar
          tracking technologies on our website. It should be read alongside our Privacy Policy.
        </P>

        <Divider />
        <H2>1. What Are Cookies?</H2>
        <P>
          Cookies are small text files placed on your device when you visit a website. They
          allow the site to recognise your device, remember your preferences, and gather
          analytical data. Cookies can be "session" cookies (deleted when you close your
          browser) or "persistent" cookies (stored for a set period).
        </P>

        <Divider />
        <H2>2. Cookies We Use</H2>

        <H3>2.1 Strictly Necessary Cookies</H3>
        <P>
          These cookies are essential for the website to function correctly. They cannot be
          disabled.
        </P>
        <div className="rounded-xl border border-white/[0.07] overflow-hidden mb-4">
          <Tag label="Cookie" value="__Host-next-auth.csrf-token" />
          <Tag label="Purpose" value="Security — prevents cross-site request forgery" />
          <Tag label="Duration" value="Session" />
          <Tag label="Provider" value="AEVUM (First-party)" />
        </div>

        <H3>2.2 Functional Cookies</H3>
        <P>
          These cookies enable enhanced functionality. Disabling them may affect your experience.
        </P>
        <div className="rounded-xl border border-white/[0.07] overflow-hidden mb-4">
          <Tag label="Cookie" value="crisp-client/*" />
          <Tag label="Purpose" value="Live chat widget state and session" />
          <Tag label="Duration" value="6 months" />
          <Tag label="Provider" value="Crisp IM (Third-party)" />
        </div>

        <H3>2.3 Analytics Cookies</H3>
        <P>
          These cookies help us understand how visitors interact with our website so we can
          improve it. All data is aggregated and anonymised.
        </P>
        <div className="rounded-xl border border-white/[0.07] overflow-hidden mb-4">
          <Tag label="Cookie" value="_aevum_session" />
          <Tag label="Purpose" value="Anonymous page-view and scroll-depth analytics" />
          <Tag label="Duration" value="30 days" />
          <Tag label="Provider" value="AEVUM (First-party)" />
        </div>

        <Divider />
        <H2>3. Third-Party Cookies</H2>
        <P>
          Third-party services integrated into our website may set their own cookies. We have
          no control over these cookies. Please refer to the respective privacy policies:
        </P>
        <UL>
          <LI>
            <strong>Crisp</strong> —{' '}
            <span className="text-white/60">crisp.chat/privacy</span>
          </LI>
          <LI>
            <strong>Vercel</strong> —{' '}
            <span className="text-white/60">vercel.com/legal/privacy-policy</span>
          </LI>
        </UL>

        <Divider />
        <H2>4. Managing & Disabling Cookies</H2>
        <P>
          You can control and manage cookies through your browser settings. Most browsers
          allow you to refuse cookies, delete existing cookies, or set preferences for
          specific websites.
        </P>
        <UL>
          <LI><strong>Chrome:</strong> Settings → Privacy and security → Cookies</LI>
          <LI><strong>Firefox:</strong> Preferences → Privacy & Security → Cookies</LI>
          <LI><strong>Safari:</strong> Preferences → Privacy → Manage Website Data</LI>
          <LI><strong>Edge:</strong> Settings → Cookies and site permissions</LI>
        </UL>
        <P>
          Please note that disabling certain cookies may affect the functionality of our
          website and your browsing experience.
        </P>

        <Divider />
        <H2>5. Do Not Track</H2>
        <P>
          Some browsers have a "Do Not Track" (DNT) feature. Our website currently does not
          respond to DNT signals, but you can use the cookie controls above to manage
          tracking preferences.
        </P>

        <Divider />
        <H2>6. Updates to This Policy</H2>
        <P>
          We may update this Cookie Policy periodically. Any changes will be posted on this
          page with a revised effective date. We encourage you to review this Policy regularly.
        </P>

        <Divider />
        <H2>7. Contact</H2>
        <P>
          Questions about our use of cookies:{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-white/70 underline">{CONTACT_EMAIL}</a>
        </P>
      </>
    ),
  },

  // ── About ────────────────────────────────────────────────────────────────
  about: {
    title: 'About AEVUM',
    content: (
      <>
        <P>
          AEVUM was founded with a single conviction: that the smartwatch you wear every day
          should be as extraordinary as the life you live. We are a product company obsessed
          with the intersection of Swiss watchmaking tradition and next-generation technology.
        </P>

        <Divider />
        <H2>Our Mission</H2>
        <P>
          To engineer a timepiece that earns a permanent place on your wrist — not because
          it demands your attention, but because it deserves it.
        </P>
        <P>
          Every material choice, every line of firmware, every curve of the case is the
          result of asking one question: <em className="text-white/70">is this the best it can possibly be?</em>
        </P>

        <Divider />
        <H2>How We Build</H2>
        <H3>Hardware First</H3>
        <P>
          We start with the object. Grade 5 Titanium cases are hand-finished in our
          prototyping workshop. Sapphire crystal is grown, not mined, ensuring optical clarity
          that lasts a lifetime. No compromises.
        </P>
        <H3>Intelligence Built In</H3>
        <P>
          Our proprietary A1 chip brings 16-core neural processing to your wrist. Health
          algorithms, motion detection, and personalised insights run entirely on-device — your
          data never leaves your wrist without your explicit permission.
        </P>
        <H3>Software as Craft</H3>
        <P>
          Our OS is built from scratch. Not forked, not licensed — written line by line to
          extract every drop of performance from the hardware beneath it.
        </P>

        <Divider />
        <H2>Company Details</H2>
        <div className="rounded-xl border border-white/[0.07] overflow-hidden">
          <Tag label="Company" value={COMPANY} />
          <Tag label="Founded" value="2023" />
          <Tag label="Headquarters" value="London, United Kingdom" />
          <Tag label="Status" value="Pre-launch · Series A" />
          <Tag label="Employees" value="12 – 50" />
        </div>

        <Divider />
        <H2>Our Values</H2>
        <div className="flex flex-wrap mt-2">
          {['Precision', 'Transparency', 'Longevity', 'Privacy by Design', 'Craft Over Speed', 'No Dark Patterns'].map(v => (
            <Badge key={v}>{v}</Badge>
          ))}
        </div>

        <Divider />
        <H2>Get in Touch</H2>
        <P>
          General enquiries:{' '}
          <a href={`mailto:${SUPPORT_EMAIL}`} className="text-white/70 underline">{SUPPORT_EMAIL}</a>
        </P>
      </>
    ),
  },

  // ── Careers ──────────────────────────────────────────────────────────────
  careers: {
    title: 'Careers',
    subtitle: 'Build the future of time.',
    content: (
      <>
        <P>
          We are a small, ambitious team building something genuinely new. If you thrive
          in an environment where your work ships directly to the product, you belong here.
          We value craft, curiosity, and ownership above all else.
        </P>

        <Divider />
        <H2>Open Positions</H2>

        {[
          {
            role: 'Senior Embedded Systems Engineer',
            team: 'Hardware · London (Hybrid)',
            desc: 'Own the firmware stack for our A1 chip. Deep expertise in C/C++, RTOS, and low-power BLE required. Experience with health-sensor integration is a strong plus.',
          },
          {
            role: 'iOS / watchOS Engineer',
            team: 'Software · London or Remote',
            desc: 'Build the companion app experience from the ground up. You will own the full iOS + watchOS stack, from BLE syncing to health data visualisation and notifications.',
          },
          {
            role: 'Industrial Designer',
            team: 'Design · London',
            desc: 'Shape the physical form of AEVUM. You have deep experience with wearable consumer electronics, SolidWorks or Rhino, and a portfolio that shows you care about every millimetre.',
          },
          {
            role: 'Head of Operations',
            team: 'Operations · London',
            desc: 'Own supply chain, manufacturing partnerships, and logistics as we move from prototype to production. Experience in consumer electronics manufacturing is essential.',
          },
          {
            role: 'Growth & Partnerships Lead',
            team: 'Commercial · London (Hybrid)',
            desc: 'Drive pre-launch growth strategy, brand partnerships, and community building. You are equal parts marketer, storyteller, and analyst.',
          },
        ].map(({ role, team, desc }) => (
          <div key={role} className="mb-5 p-5 rounded-xl bg-white/[0.03] border border-white/[0.07]">
            <p className="text-sm font-semibold text-white mb-1">{role}</p>
            <p className="text-[11px] tracking-widest text-white/35 uppercase mb-3">{team}</p>
            <p className="text-sm text-white/45 leading-relaxed">{desc}</p>
          </div>
        ))}

        <Divider />
        <H2>Life at AEVUM</H2>
        <UL>
          <LI>Competitive salary + meaningful equity from day one</LI>
          <LI>Flexible working — remote-friendly with London hub access</LI>
          <LI>Private healthcare and wellness budget</LI>
          <LI>Prototype AEVUM device for every team member</LI>
          <LI>Annual learning & conference budget (£2,000)</LI>
          <LI>No bureaucracy — your work ships directly to the product</LI>
        </UL>

        <Divider />
        <H2>How to Apply</H2>
        <P>
          Send your CV and a short note on why AEVUM to{' '}
          <a href={`mailto:${CAREERS_EMAIL}`} className="text-white/70 underline">{CAREERS_EMAIL}</a>.
          We review every application personally and respond within 5 business days.
        </P>
        <P>
          We are an equal-opportunity employer. We celebrate diversity and are committed to
          creating an inclusive environment for all employees.
        </P>
      </>
    ),
  },

  // ── Press ────────────────────────────────────────────────────────────────
  press: {
    title: 'Press & Media',
    subtitle: 'Media resources and brand assets.',
    content: (
      <>
        <P>
          Thank you for your interest in covering AEVUM. We believe great journalism deserves
          accurate information and beautiful assets. Everything you need is below.
        </P>

        <Divider />
        <H2>Media Contact</H2>
        <div className="rounded-xl border border-white/[0.07] overflow-hidden mb-4">
          <Tag label="Press enquiries" value={PRESS_EMAIL} />
          <Tag label="Response time" value="Within 1 business day" />
          <Tag label="Embargo policy" value="Strictly honoured" />
        </div>

        <Divider />
        <H2>Key Facts</H2>
        <div className="rounded-xl border border-white/[0.07] overflow-hidden">
          <Tag label="Product name" value="AEVUM — Series 1" />
          <Tag label="Category" value="Premium smartwatch" />
          <Tag label="Launch" value="2025 (date TBC)" />
          <Tag label="Starting price" value="TBC (early-access pricing available)" />
          <Tag label="Case material" value="Grade 5 Titanium" />
          <Tag label="Display" value="Micro-LED, 502 ppi, Always-On" />
          <Tag label="Water resistance" value="100 m / 10 ATM" />
          <Tag label="Battery" value="Up to 7 days" />
          <Tag label="Connectivity" value="Bluetooth 5.3 · Wi-Fi · LTE (optional)" />
          <Tag label="Compatibility" value="iOS · Android · Windows" />
        </div>

        <Divider />
        <H2>Brand Assets</H2>
        <P>
          Our press kit includes high-resolution 3D renders, product photography, brand
          logos (light and dark), and a brand usage guide. All assets are provided in PNG,
          SVG, and PDF formats.
        </P>
        <div className="p-5 rounded-xl bg-white/[0.03] border border-white/[0.07]">
          <p className="text-sm text-white/60 mb-3">
            Request our press kit by emailing{' '}
            <a href={`mailto:${PRESS_EMAIL}`} className="text-white/80 underline">{PRESS_EMAIL}</a>{' '}
            with the subject line <em className="text-white/70">"Press Kit Request"</em>.
          </p>
          <p className="text-xs text-white/30">
            Assets are provided for editorial use only. Commercial use is prohibited without
            written authorisation.
          </p>
        </div>

        <Divider />
        <H2>Coverage Guidelines</H2>
        <UL>
          <LI>Please refer to the product as "AEVUM" (not "Aevum" or "aevum")</LI>
          <LI>The company is "{COMPANY}" — registered in England and Wales</LI>
          <LI>All specifications should be noted as "subject to change prior to launch"</LI>
          <LI>We ask that renders are not cropped, filtered, or colour-corrected</LI>
          <LI>Embargoed information must not be published before the agreed date</LI>
        </UL>

        <Divider />
        <H2>About AEVUM</H2>
        <P>
          AEVUM is a London-based technology company developing a new generation of premium
          smartwatches. Founded in 2023, AEVUM combines aerospace-grade materials, on-device
          AI, and original operating-system software to deliver a wearable that earns its
          place on your wrist. The company is pre-launch and currently taking early-access
          registrations.
        </P>
      </>
    ),
  },

  // ── Contact ──────────────────────────────────────────────────────────────
  contact: {
    title: 'Contact Us',
    subtitle: "We'd love to hear from you.",
    content: (
      <>
        <P>
          Whether you have a question about AEVUM, need help with your waitlist registration,
          or want to explore a partnership, our team is here to help.
        </P>

        <Divider />
        <H2>Get in Touch</H2>
        <div className="rounded-xl border border-white/[0.07] overflow-hidden mb-6">
          <Tag label="General enquiries" value={SUPPORT_EMAIL} />
          <Tag label="Press & media" value={PRESS_EMAIL} />
          <Tag label="Legal & privacy" value={CONTACT_EMAIL} />
          <Tag label="Careers" value={CAREERS_EMAIL} />
          <Tag label="Response time" value="Within 2 business days" />
        </div>

        <H2>Send a Message</H2>
        <ContactForm />

        <Divider />
        <H2>Office</H2>
        <P>
          AEVUM Technology Ltd<br />
          London, United Kingdom
        </P>
        <p className="text-xs text-white/30 mb-3">
          Registered in England and Wales · Company number 15XXXXXX
        </p>

        <Divider />
        <H2>Frequently Asked Questions</H2>
        {[
          ['When does AEVUM ship?', 'We are currently in the final stages of pre-production. Launch is expected in 2025. Waitlist members will be notified first.'],
          ['Can I pre-order?', 'Not yet — but joining our waitlist secures your early-access pricing and priority allocation.'],
          ['What platforms does AEVUM support?', 'iOS, Android, and Windows at launch. A full SDK will be available for developers.'],
          ['Will AEVUM be available outside the UK?', 'Yes. We plan to launch internationally. Specific markets will be announced closer to launch.'],
        ].map(([q, a]) => (
          <div key={q} className="mb-4 p-4 rounded-xl bg-white/[0.03] border border-white/[0.07]">
            <p className="text-sm font-medium text-white/80 mb-1.5">{q}</p>
            <p className="text-sm text-white/45 leading-relaxed">{a}</p>
          </div>
        ))}
      </>
    ),
  },
}

// ─────────────────────────────────────────────────────────────────────────────
// Contact form (inside Contact panel)
// ─────────────────────────────────────────────────────────────────────────────
function ContactForm() {
  return (
    <form
      onSubmit={(e) => { e.preventDefault(); alert('Message sent! We\'ll be in touch within 2 business days.') }}
      className="space-y-3 mb-2"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input
          type="text" required placeholder="Your name"
          className="bg-white/[0.04] border border-white/[0.10] text-white placeholder-white/25 rounded-xl px-4 py-3 text-sm outline-none focus:border-white/30 transition-colors"
        />
        <input
          type="email" required placeholder="your@email.com"
          className="bg-white/[0.04] border border-white/[0.10] text-white placeholder-white/25 rounded-xl px-4 py-3 text-sm outline-none focus:border-white/30 transition-colors"
        />
      </div>
      <input
        type="text" placeholder="Subject"
        className="w-full bg-white/[0.04] border border-white/[0.10] text-white placeholder-white/25 rounded-xl px-4 py-3 text-sm outline-none focus:border-white/30 transition-colors"
      />
      <textarea
        required rows={4} placeholder="Your message…"
        className="w-full bg-white/[0.04] border border-white/[0.10] text-white placeholder-white/25 rounded-xl px-4 py-3 text-sm outline-none focus:border-white/30 transition-colors resize-none"
      />
      <button
        type="submit"
        className="w-full py-3 rounded-xl bg-white text-black text-sm font-medium hover:bg-white/90 active:scale-[0.98] transition-all duration-200"
      >
        Send Message
      </button>
    </form>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// SlidePanel component
// ─────────────────────────────────────────────────────────────────────────────
export default function SlidePanel() {
  const { activePanel, closePanel } = usePanel()

  // Close on Escape key
  const handleKey = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') closePanel()
  }, [closePanel])

  useEffect(() => {
    if (activePanel) {
      document.addEventListener('keydown', handleKey)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [activePanel, handleKey])

  const panel = activePanel ? PANELS[activePanel] : null

  return (
    <AnimatePresence>
      {activePanel && panel && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm"
            onClick={closePanel}
            aria-hidden="true"
          />

          {/* Panel */}
          <motion.aside
            key="panel"
            role="dialog"
            aria-modal="true"
            aria-label={panel.title}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 260 }}
            className="fixed top-0 right-0 bottom-0 z-[90] w-full max-w-[600px] flex flex-col bg-[#0c0c0c] border-l border-white/[0.07] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between px-8 pt-8 pb-6 border-b border-white/[0.06] shrink-0">
              <div>
                <p className="text-[10px] tracking-[0.35em] text-white/30 uppercase mb-1.5">AEVUM</p>
                <h2 className="text-xl font-semibold text-white">{panel.title}</h2>
                {panel.subtitle && (
                  <p className="text-xs text-white/35 mt-1">{panel.subtitle}</p>
                )}
              </div>
              <button
                onClick={closePanel}
                aria-label="Close panel"
                className="ml-4 mt-0.5 w-9 h-9 rounded-full bg-white/[0.05] hover:bg-white/[0.10] flex items-center justify-center transition-colors shrink-0"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M1 1l12 12M13 1L1 13" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </button>
            </div>

            {/* Scrollable body */}
            <div className="flex-1 overflow-y-auto px-8 py-7 scroll-smooth">
              {panel.content}
              {/* Bottom padding for visual comfort */}
              <div className="h-16" />
            </div>

            {/* Footer strip */}
            <div className="shrink-0 px-8 py-4 border-t border-white/[0.06] flex items-center justify-between">
              <p className="text-[11px] text-white/20">© {new Date().getFullYear()} {COMPANY}</p>
              <button
                onClick={closePanel}
                className="text-[11px] text-white/35 hover:text-white/60 transition-colors"
              >
                Close ↗
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
