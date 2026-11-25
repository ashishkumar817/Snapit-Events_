import { Helmet } from "react-helmet-async";

interface SEOHeadProps {
  title: string;
  description: string;
  canonical?: string;
  ogImage?: string;
  jsonLd?: object;
}

export const SITE_URL = "https://www.snapitevents.in";

const SEOHead = ({ title, description, canonical, ogImage, jsonLd }: SEOHeadProps) => {
  const normalizedPath = canonical
    ? canonical === "/"
      ? "/"
      : `/${canonical.replace(/^\/+|\/+$/g, "")}`
    : "/";
  const fullCanonical = `${SITE_URL}${normalizedPath}`;
  const image = ogImage || `${SITE_URL}/logo.webp`;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={fullCanonical} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={fullCanonical} />
      <meta property="og:image" content={image} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:site_name" content="SnapIt Events" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:description" content={description} />
      {jsonLd && (
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      )}
    </Helmet>
  );
};

export default SEOHead;
