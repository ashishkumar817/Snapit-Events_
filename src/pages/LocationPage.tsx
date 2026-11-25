import { useParams, Link } from "react-router-dom";
import { MapPin, ArrowRight } from "lucide-react";
import SEOHead, { SITE_URL } from "@/components/SEOHead";
import { locationPages } from "@/data/locationPages";
import NotFound from "@/pages/NotFound";

const LocationPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const data = locationPages.find((p) => p.slug === slug);

  if (!data) {
    return <NotFound />;
  }

  const sameCityServices = locationPages
    .filter((page) => page.slug !== slug && page.city === data.city)
    .slice(0, 6);
  const featuredAreaSlugs = [
    "event-production-udupi",
    "event-production-mangalore",
    "event-production-bangalore",
    "event-production-kerala",
    "event-production-goa",
  ];
  const otherServiceAreas = locationPages.filter(
    (page) => featuredAreaSlugs.includes(page.slug) && page.city !== data.city,
  );
  const relatedPages = sameCityServices.length > 0 ? sameCityServices : otherServiceAreas;
  const titleLocation = data.city === "Karnataka Coast" ? "Karnataka" : data.city;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${SITE_URL}/${data.slug}#service`,
        serviceType: data.h1,
        name: data.h1,
        provider: {
          "@id": `${SITE_URL}/#business`,
        },
        areaServed: { "@type": "Place", name: data.city },
        description: data.metaDescription,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: data.h1, item: `${SITE_URL}/${data.slug}` },
        ],
      },
    ],
  };

  return (
    <>
      <SEOHead
        title={data.metaTitle}
        description={data.metaDescription}
        canonical={`/${data.slug}`}
        jsonLd={jsonLd}
      />

      {/* Hero */}
      <section className="page-hero bg-secondary/30">
        <div className="container mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 text-primary text-sm mb-6">
            <MapPin size={14} />
            {data.city}, {data.state}
          </div>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-heading font-bold mb-6">
            {data.h1.replace(titleLocation, "").trim()}{" "}
            <span className="text-gold-gradient">{titleLocation}</span>
          </h1>
          <p className="text-muted-foreground max-w-3xl mx-auto text-lg leading-relaxed">
            {data.intro}
          </p>
        </div>
      </section>

      {/* Content sections */}
      <section className="section-padding">
        <div className="container mx-auto max-w-4xl space-y-16">
          {data.sections.map((section, i) => (
            <article key={i}>
              <h2 className="text-2xl md:text-3xl font-heading font-bold mb-4">
                {section.heading}
              </h2>
              <p className="text-muted-foreground leading-relaxed text-base">
                {section.content}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-secondary/30">
        <div className="container mx-auto text-center max-w-2xl">
          <h2 className="text-2xl md:text-3xl font-heading font-bold mb-4">
            Ready to Plan Your Event in{" "}
            <span className="text-gold-gradient">{data.city}</span>?
          </h2>
          <p className="text-muted-foreground mb-8">
            Contact SnapIt Events today for a free consultation and customised quote for your upcoming event in {data.city}.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/contact"
              className="bg-gold-gradient text-primary-foreground px-8 py-4 rounded-sm text-sm font-semibold tracking-wider uppercase hover:opacity-90 transition-opacity gold-glow"
            >
              {data.cta}
            </Link>
            <a
              href="tel:+918453846060"
              className="border border-border text-foreground px-8 py-4 rounded-sm text-sm font-semibold tracking-wider uppercase hover:border-primary hover:text-primary transition-colors"
            >
              Call +91 8453846060
            </a>
          </div>
        </div>
      </section>

      {/* Relevant internal links */}
      {relatedPages.length > 0 && <section className="section-padding">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-2xl md:text-3xl font-heading font-bold mb-6 text-center">
            {sameCityServices.length > 0 ? (
              <>More Event Services in <span className="text-gold-gradient">{data.city}</span></>
            ) : (
              <>Explore Our <span className="text-gold-gradient">Other Service Areas</span></>
            )}
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {relatedPages.map((city) => (
              <Link
                key={city.slug}
                to={`/${city.slug}`}
                className="group flex items-center justify-between p-5 rounded-sm border border-border bg-card hover:border-primary/40 transition-all"
              >
                <div className="flex items-center gap-3">
                  <MapPin size={18} className="text-primary" />
                  <div>
                    <p className="font-heading font-semibold">
  {city.h1}
</p>

<p className="text-xs text-muted-foreground">
  {city.city}, {city.state}
</p>
                  </div>
                </div>
                <ArrowRight size={16} className="text-muted-foreground group-hover:text-primary transition-colors" />
              </Link>
            ))}
          </div>
        </div>
      </section>}
    </>
  );
};

export default LocationPage;
