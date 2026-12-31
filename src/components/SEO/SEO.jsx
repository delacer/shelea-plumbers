
import { useEffect } from "react";

const SITE_URL = "https://shelea-plumbers.co.za";
const DEFAULT_TITLE = "Plumbing Services in Cape Town | Shelea Plumbers";
const DEFAULT_DESCRIPTION =
  "Contact Shelea Plumbers for residential and commercial plumbing services in Cape Town. Discuss your plumbing needs and request a quote.";

const BUSINESS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Plumber",
  "@id": `${SITE_URL}/#plumber`,
  "name": "Shelea Plumbers",
  "url": SITE_URL,
  "telephone": "+27729336594",
  "email": "sheleaplumbers@gmail.com",
  "description":
    "Shelea Plumbers provides residential, commercial and new-build plumbing services in Cape Town and surrounding areas.",
  "areaServed": [
    {
      "@type": "City",
      "name": "Cape Town"
    },
    {
      "@type": "AdministrativeArea",
      "name": "Western Cape"
    }
  ]
};

function SEO({ title, description, path = "/" }) {
  useEffect(() => {
    const pageTitle = title || DEFAULT_TITLE;
    const pageDescription = description || DEFAULT_DESCRIPTION;

    const normalisedPath = path
      ? path.startsWith("/")
        ? path
        : `/${path}`
      : "/";

    const canonicalUrl = `${SITE_URL}${normalisedPath}`;

    document.title = pageTitle;

    const updateMeta = (key, content, attribute = "name") => {
      let element = document.head.querySelector(
        `meta[${attribute}="${key}"]`
      );

      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }

      element.setAttribute("content", content);
    };

    // Standard SEO metadata
    updateMeta("description", pageDescription);

    // Open Graph metadata
    updateMeta("og:title", pageTitle, "property");
    updateMeta("og:description", pageDescription, "property");
    updateMeta("og:type", "website", "property");
    updateMeta("og:url", canonicalUrl, "property");
    updateMeta("og:site_name", "Shelea Plumbers", "property");
    updateMeta("og:locale", "en_ZA", "property");

    // Twitter metadata
    updateMeta("twitter:card", "summary_large_image");
    updateMeta("twitter:title", pageTitle);
    updateMeta("twitter:description", pageDescription);

    // Canonical URL
    let canonical = document.head.querySelector(
      'link[rel="canonical"]'
    );

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }

    canonical.href = canonicalUrl;

    // Remove duplicate canonical tags
    const canonicalTags = document.head.querySelectorAll(
      'link[rel="canonical"]'
    );

    canonicalTags.forEach((tag, index) => {
      if (index > 0) tag.remove();
    });

    // LocalBusiness structured data
    let schemaScript = document.getElementById(
      "shelea-business-schema"
    );

    if (!schemaScript) {
      schemaScript = document.createElement("script");
      schemaScript.id = "shelea-business-schema";
      schemaScript.type = "application/ld+json";
      document.head.appendChild(schemaScript);
    }

    schemaScript.textContent = JSON.stringify(BUSINESS_SCHEMA)
      .replace(/</g, "\\u003c");

  }, [title, description, path]);

  return null;
}

export default SEO;
