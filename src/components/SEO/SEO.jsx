
import { useEffect } from "react";

function SEO({ title, description, path = "" }) {
  useEffect(() => {
    document.title = title;

    const updateMeta = (name, content, attribute = "name") => {
      let element = document.head.querySelector(
        `meta[${attribute}="${name}"]`
      );

      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
      }

      element.setAttribute("content", content);
    };

    updateMeta("description", description);
    updateMeta("og:title", title, "property");
    updateMeta("og:description", description, "property");
    updateMeta("og:type", "website", "property");
    updateMeta("twitter:card", "summary_large_image");
    updateMeta("twitter:title", title);
    updateMeta("twitter:description", description);

    if (path) {
      const canonicalUrl = `https://YOUR-DOMAIN-HERE${path}`;

      let canonical = document.head.querySelector(
        'link[rel="canonical"]'
      );

      if (!canonical) {
        canonical = document.createElement("link");
        canonical.rel = "canonical";
        document.head.appendChild(canonical);
      }

      canonical.href = canonicalUrl;
    }
  }, [title, description, path]);

  return null;
}

export default SEO;
