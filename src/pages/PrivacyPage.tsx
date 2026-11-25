import SEOHead from "@/components/SEOHead";

const PrivacyPage = () => (
  <>
    <SEOHead
      title="Privacy Policy | SnapIt Events"
      description="Read the SnapIt Events privacy policy to learn how we collect, use and protect information submitted through our website."
      canonical="/privacy-policy"
    />

    <section className="page-hero bg-secondary/30">
      <div className="container mx-auto max-w-4xl">
        <p className="text-primary font-medium tracking-[0.2em] uppercase text-sm mb-3">Legal</p>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold mb-6">Privacy Policy</h1>
        <p className="text-muted-foreground">Last updated: November 25, 2026</p>
      </div>
    </section>

    <section className="section-padding">
      <article className="container mx-auto max-w-4xl space-y-8 text-muted-foreground leading-relaxed">
        <p>This privacy policy explains how SnapIt Events handles information you share when you visit our website, contact us or request event services.</p>

        <section>
          <h2 className="text-2xl font-heading font-bold text-foreground mb-3">Information we collect</h2>
          <p>When you submit an enquiry, we may collect your name, email address, phone number, event details and any message you choose to provide. We may also receive basic technical information needed to operate and secure the website.</p>
        </section>

        <section>
          <h2 className="text-2xl font-heading font-bold text-foreground mb-3">How we use information</h2>
          <p>We use submitted information to respond to enquiries, prepare quotes, plan and deliver services, communicate about bookings and improve our website and customer experience. We do not sell your personal information.</p>
        </section>

        <section>
          <h2 className="text-2xl font-heading font-bold text-foreground mb-3">Service providers</h2>
          <p>We may use trusted service providers to operate parts of the website, such as form processing, hosting, analytics, maps and image storage. These providers may process information only as needed to provide their services and under their own privacy policies.</p>
        </section>

        <section>
          <h2 className="text-2xl font-heading font-bold text-foreground mb-3">Cookies and external links</h2>
          <p>The website may use essential browser storage for preferences and may include links or embedded content from third parties. We are not responsible for the privacy practices or content of external websites.</p>
        </section>

        <section>
          <h2 className="text-2xl font-heading font-bold text-foreground mb-3">Data retention and security</h2>
          <p>We retain enquiry and booking information for as long as reasonably necessary to provide services, maintain business records and meet legal obligations. We use reasonable safeguards, but no online transmission or storage system can be guaranteed completely secure.</p>
        </section>

        <section>
          <h2 className="text-2xl font-heading font-bold text-foreground mb-3">Your choices</h2>
          <p>You may contact us to ask about the personal information we hold about you or to request correction of inaccurate information, subject to applicable legal and operational requirements.</p>
        </section>

        <section>
          <h2 className="text-2xl font-heading font-bold text-foreground mb-3">Contact us</h2>
          <p>For privacy questions or requests, email <a className="text-primary hover:underline" href="mailto:snapiteventss@gmail.com">snapiteventss@gmail.com</a> or call <a className="text-primary hover:underline" href="tel:+918453846060">+91 8453846060</a>.</p>
        </section>
      </article>
    </section>
  </>
);

export default PrivacyPage;
