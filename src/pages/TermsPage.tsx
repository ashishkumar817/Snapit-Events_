import SEOHead from "@/components/SEOHead";

const TermsPage = () => (
  <>
    <SEOHead
      title="Terms and Conditions | SnapIt Events"
      description="Read the terms and conditions for using SnapIt Events website and booking our event planning and production services."
      canonical="/terms-and-conditions"
    />

    <section className="page-hero bg-secondary/30">
      <div className="container mx-auto max-w-4xl">
        <p className="text-primary font-medium tracking-[0.2em] uppercase text-sm mb-3">Legal</p>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold mb-6">Terms and Conditions</h1>
        <p className="text-muted-foreground">Last updated: November 25, 2026</p>
      </div>
    </section>

    <section className="section-padding">
      <article className="container mx-auto max-w-4xl space-y-8 text-muted-foreground leading-relaxed">
        <p>These terms and conditions govern your use of the SnapIt Events website and your enquiries or bookings for our event planning and production services.</p>

        <section>
          <h2 className="text-2xl font-heading font-bold text-foreground mb-3">Our services</h2>
          <p>SnapIt Events provides event planning, event management, décor, stage design, lighting, sound and related production services. The exact scope, deliverables, schedule and price for an event will be confirmed in writing before work begins.</p>
        </section>

        <section>
          <h2 className="text-2xl font-heading font-bold text-foreground mb-3">Enquiries and bookings</h2>
          <p>Submitting an enquiry does not guarantee availability or confirm a booking. A booking is confirmed only after SnapIt Events accepts the proposal and any agreed advance payment or signed agreement has been received.</p>
        </section>

        <section>
          <h2 className="text-2xl font-heading font-bold text-foreground mb-3">Pricing and payments</h2>
          <p>Quotes are based on the requirements shared by the client and may change if the scope, venue, guest count, dates or requested services change. Payment schedules, taxes, cancellation terms and any applicable charges will be communicated in the event proposal or invoice.</p>
        </section>

        <section>
          <h2 className="text-2xl font-heading font-bold text-foreground mb-3">Client responsibilities</h2>
          <p>Clients are responsible for providing accurate event information, timely approvals, venue access and any permissions required for the event. Delays or changes outside our control may affect the schedule, cost or availability of services.</p>
        </section>

        <section>
          <h2 className="text-2xl font-heading font-bold text-foreground mb-3">Content and website use</h2>
          <p>Website content, images, branding and written material belong to SnapIt Events or our licensors and may not be copied or reused without permission. We aim to keep the website accurate, but service availability, examples and pricing may change without notice.</p>
        </section>

        <section>
          <h2 className="text-2xl font-heading font-bold text-foreground mb-3">Contact</h2>
          <p>For questions about these terms, contact us at <a className="text-primary hover:underline" href="mailto:snapiteventss@gmail.com">snapiteventss@gmail.com</a> or call <a className="text-primary hover:underline" href="tel:+918453846060">+91 8453846060</a>.</p>
        </section>
      </article>
    </section>
  </>
);

export default TermsPage;
