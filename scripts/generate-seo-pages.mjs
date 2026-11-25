import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distPath = path.join(projectRoot, "dist");
const siteUrl = "https://www.snapitevents.in";

const escapeHtml = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");

const mainRoutes = [
  {
    path: "/about",
    title: "About SnapIt Events | Event Production Company in Udupi, Karnataka",
    description: "Learn about SnapIt Events, a trusted Udupi event production company creating weddings, corporate events and celebrations across South India.",
    h1: "About SnapIt Events",
    intro: "SnapIt Events is a trusted event production partner based in Udupi, Karnataka, serving clients across Mangalore, Bangalore, Kerala and Goa.",
  },
  {
    path: "/services",
    title: "Event Management, Wedding Planner & Stage Decoration Services | SnapIt Events",
    description: "Explore wedding planning, corporate events, birthdays, concerts, stage décor, lighting and sound services across South India.",
    h1: "Our Premium Event Services",
    intro: "From intimate gatherings to grand celebrations, SnapIt Events delivers professional event planning and production across South India.",
    sections: [
      {
        heading: "Wedding Planning and Event Management",
        content: "We plan weddings, receptions, engagements and celebrations with venue coordination, stage décor, mandap setup, lighting, sound and complete event management.",
      },
      {
        heading: "Corporate Events, Concerts and Live Shows",
        content: "Our production team supports conferences, product launches, corporate galas, concerts and live shows with professional staging, audio, lighting and event coordination.",
      },
      {
        heading: "Birthday Parties, Décor and Photography",
        content: "From themed birthday parties to floral décor and event photography, we create polished experiences tailored to your venue, guest list and celebration style.",
      },
    ],
  },
  {
    path: "/gallery",
    title: "Event Gallery | SnapIt Events – Weddings, Corporate Events & More",
    description: "Browse SnapIt Events photos from weddings, corporate events, sangeet nights, receptions and stage productions across South India.",
    h1: "Event Gallery",
    intro: "Explore highlights from weddings, corporate events, celebrations and stage productions created by SnapIt Events.",
  },
  {
    path: "/contact",
    title: "Contact SnapIt Events | Get a Free Quote for Your Event",
    description: "Contact SnapIt Events for a free quote on weddings, corporate events, décor, lighting and sound services in South India.",
    h1: "Contact SnapIt Events",
    intro: "Tell us about your event and our Udupi-based team will help you plan the right production, décor, lighting and sound setup.",
  },
  {
    path: "/terms-and-conditions",
    title: "Terms and Conditions | SnapIt Events",
    description: "Read the terms and conditions for using SnapIt Events website and booking our event planning and production services.",
    h1: "Terms and Conditions",
    intro: "These terms and conditions govern your use of the SnapIt Events website and your enquiries or bookings for our event services.",
  },
  {
    path: "/privacy-policy",
    title: "Privacy Policy | SnapIt Events",
    description: "Read the SnapIt Events privacy policy to learn how we collect, use and protect information submitted through our website.",
    h1: "Privacy Policy",
    intro: "This privacy policy explains how SnapIt Events handles information shared when you visit our website or request event services.",
  },
];

const locationSource = fs.readFileSync(
  path.join(projectRoot, "src", "data", "locationPages.ts"),
  "utf8",
);
const locationSections = new Map([...locationSource.matchAll(
  /\{\s*slug:\s*"([^"]+)"([\s\S]*?)\n\s*cta:\s*"[^"]+"/g,
)].map(([, slug, body]) => [
  slug,
  [...body.matchAll(/heading:\s*"([^"]+)"\s*,\s*content:\s*"([^"]+)"/g)].map(([, heading, content]) => ({ heading, content })),
]));
const locationMetadata = new Map([...locationSource.matchAll(
  /\{\s*slug:\s*"([^"]+)"([\s\S]*?)\n\s*cta:\s*"[^"]+"/g,
)].map(([, slug, body]) => [slug, {
  city: body.match(/\bcity:\s*"([^"]+)"/)?.[1] ?? "",
  state: body.match(/\bstate:\s*"([^"]+)"/)?.[1] ?? "",
}]));
const locationRoutes = [...locationSource.matchAll(
  /\{\s*slug:\s*"([^"]+)"[\s\S]*?metaTitle:\s*"([^"]+)"[\s\S]*?metaDescription:\s*"([^"]+)"[\s\S]*?h1:\s*"([^"]+)"[\s\S]*?intro:\s*"([^"]+)"/g,
)].map((match) => ({
  path: `/${match[1]}`,
  title: match[2],
  description: match[3],
  h1: match[4],
  intro: match[5],
  city: locationMetadata.get(match[1])?.city ?? "",
  isLocation: true,
  sections: locationSections.get(match[1]) ?? [],
}));

const routes = [
  {
    path: "/",
    title: "Event Management Company in Udupi | SnapIt Events",
    description: "SnapIt Events plans and produces weddings, birthdays and corporate events in Udupi, with stage décor, sound and lighting services across coastal Karnataka.",
    h1: "Professional Event Production Services in Udupi & Across Karnataka",
    intro: "SnapIt Events creates memorable weddings, corporate events, birthdays, concerts and celebrations with professional planning and production.",
  },
  ...mainRoutes,
  ...locationRoutes,
];

const navigation = [
  ["Home", "/"],
  ["About", "/about"],
  ["Services", "/services"],
  ["Gallery", "/gallery"],
  ["Contact", "/contact"],
];

const staticNavigation = navigation
  .map(([label, href]) => `<a href="${href}">${escapeHtml(label)}</a>`)
  .join("\n");

const featuredAreaSlugs = new Set([
  "event-production-udupi",
  "event-production-mangalore",
  "event-production-bangalore",
  "event-production-kerala",
  "event-production-goa",
]);

const renderFallback = (route) => {
  const sameCityRoutes = route.isLocation
    ? locationRoutes.filter((candidate) => candidate.path !== route.path && candidate.city === route.city)
    : [];
  const relatedRoutes = route.isLocation
    ? sameCityRoutes.length > 0
      ? sameCityRoutes.slice(0, 6)
      : locationRoutes.filter((candidate) => featuredAreaSlugs.has(candidate.path.slice(1)) && candidate.city !== route.city)
    : locationRoutes;
  const staticLocationLinks = relatedRoutes
    .map(({ path: routePath, h1 }) => `<li><a href="${routePath}">${escapeHtml(h1)}</a></li>`)
    .join("\n");

  return `
  <header>
    <nav aria-label="Primary navigation">${staticNavigation}</nav>
  </header>
  <main>
    <article>
      <h1>${escapeHtml(route.h1)}</h1>
      <p>${escapeHtml(route.intro)}</p>
      ${(route.sections?.length ? route.sections : [{
        heading: "Professional Event Production Services",
        content: "SnapIt Events provides dependable event management, creative décor, stage design, professional lighting and sound for celebrations throughout Udupi, Mangalore, Bangalore, Kerala and Goa.",
      }]).map((section) => `<section><h2>${escapeHtml(section.heading)}</h2><p>${escapeHtml(section.content)}</p></section>`).join("\n")}
      <h2>Explore SnapIt Events</h2>
      <p>Discover our services, event gallery and location-specific planning support, or contact our team for a free consultation.</p>
      <p><a href="/services">View all event services</a> · <a href="/contact">Request a free quote</a></p>
      <nav aria-label="Event service locations">
        <ul>${staticLocationLinks}</ul>
      </nav>
    </article>
  </main>
  <footer><a href="/">SnapIt Events</a> · <a href="/contact">Contact us</a> · <a href="/terms-and-conditions">Terms &amp; Conditions</a> · <a href="/privacy-policy">Privacy Policy</a></footer>
`;
};

const jsonLd = (route) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": `${siteUrl}/#business`,
      name: "SnapIt Events",
      url: `${siteUrl}/`,
      image: `${siteUrl}/logo.webp`,
      telephone: "+91-8453846060",
      email: "snapiteventss@gmail.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Church Complex, Shankarpura",
        addressLocality: "Udupi",
        addressRegion: "Karnataka",
        postalCode: "574115",
        addressCountry: "IN",
      },
      areaServed: ["Udupi", "Mangalore", "Bangalore", "Kerala", "Goa"],
      sameAs: [
        "https://www.instagram.com/snapit_events",
        "https://www.facebook.com/snapitevents.in",
      ],
    },
    {
      "@type": route.path === "/services" ? "CollectionPage" : "WebPage",
      "@id": `${siteUrl}${route.path === "/" ? "/" : route.path}#webpage`,
      url: `${siteUrl}${route.path === "/" ? "/" : route.path}`,
      name: route.title,
      description: route.description,
    },
    ...(route.isLocation ? [{
      "@type": "Service",
      "@id": `${siteUrl}${route.path}#service`,
      name: route.h1,
      serviceType: route.h1,
      description: route.description,
      provider: { "@id": `${siteUrl}/#business` },
      areaServed: { "@type": "Place", name: route.city },
    }] : []),
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
        { "@type": "ListItem", position: 2, name: route.h1, item: `${siteUrl}${route.path}` },
      ],
    },
  ],
});

const template = fs.readFileSync(path.join(distPath, "index.html"), "utf8");
let generated = 0;

const withStaticRoot = (html, route) =>
  html.replace(/<div id="root"><\/div>/, `<div id="root">${renderFallback(route)}</div>`);

fs.writeFileSync(path.join(distPath, "index.html"), withStaticRoot(template, routes[0]));

for (const route of routes.filter(({ path: routePath }) => routePath !== "/")) {
  const canonical = `${siteUrl}${route.path}`;
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(route.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${escapeHtml(route.description)}">`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/?\s*>/, `<link rel="canonical" href="${canonical}">`)
    .replace(/<meta property="og:url" content="[^"]*"\s*\/?\s*>/, `<meta property="og:url" content="${canonical}">`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/?\s*>/, `<meta property="og:title" content="${escapeHtml(route.title)}">`)
    .replace(/<meta property="og:description" content="[^"]*"\s*\/?\s*>/, `<meta property="og:description" content="${escapeHtml(route.description)}">`)
    .replace(/<meta name="twitter:title" content="[^"]*"\s*\/?\s*>/, `<meta name="twitter:title" content="${escapeHtml(route.title)}">`)
    .replace(/<meta name="twitter:description" content="[^"]*"\s*\/?\s*>/, `<meta name="twitter:description" content="${escapeHtml(route.description)}">`)
    .replace(/<div id="root"><\/div>/, `<div id="root">${renderFallback(route)}</div>`)
    .replace(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/g, "");

  html = html.replace(
    "</head>",
    `  <script type="application/ld+json">${JSON.stringify(jsonLd(route))}</script>\n</head>`,
  );

  const outputDirectory = path.join(distPath, route.path.slice(1));
  fs.mkdirSync(outputDirectory, { recursive: true });
  fs.writeFileSync(path.join(outputDirectory, "index.html"), html);
  generated += 1;
}

console.log(`Generated ${generated} crawlable route pages.`);
