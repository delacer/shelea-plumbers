
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Droplets,
  AlertCircle,
  Search,
  Waves,
  Thermometer,
  HardHat,
  Building2
} from "lucide-react";
import SEO from "../../components/SEO/SEO";
import "./Services.css";

const services = [
  {
    number: "01",
    title: "General Plumbing",
    description:
      "Plumbing repairs, maintenance and installations for residential and commercial properties.",
    slug: "general-plumbing",
    icon: Droplets,
    image:
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Plumber carrying out general plumbing work"
  },
  {
    number: "02",
    title: "Emergency Plumbing",
    description:
      "Enquiries about urgent plumbing problems, including burst pipes and unexpected leaks.",
    slug: "emergency-plumbing",
    icon: AlertCircle,
    image:
      "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Plumbing equipment used for plumbing repairs"
  },
  {
    number: "03",
    title: "Leak Detection",
    description:
      "Investigating visible leaks and plumbing problems that could damage your property.",
    slug: "leak-detection",
    icon: Search,
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Residential property requiring plumbing maintenance"
  },
  {
    number: "04",
    title: "Blocked Drains",
    description:
      "Enquiries about blocked sinks, slow drains and recurring drainage problems.",
    slug: "blocked-drains",
    icon: Waves,
    image:
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Bathroom drainage and plumbing installation"
  },
  {
    number: "05",
    title: "Geyser Services",
    description:
      "Geyser-related plumbing, hot-water problems and installation enquiries.",
    slug: "geyser-services",
    icon: Thermometer,
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Residential property interior"
  },
  {
    number: "06",
    title: "New-Build Plumbing",
    description:
      "Plumbing requirements for newly constructed houses and building projects.",
    slug: "new-build-plumbing",
    icon: HardHat,
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Building construction project"
  },
  {
    number: "07",
    title: "Commercial Plumbing",
    description:
      "Plumbing services and installation enquiries for offices, shops and commercial properties.",
    slug: "commercial-plumbing",
    icon: Building2,
    image:
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Professional plumbing installation work"
  }
];

function Services() {
  const whatsappLink = `https://wa.me/27729336594?text=${encodeURIComponent(
    "Hello Shelea Plumbers, I would like to enquire about your plumbing services. My suburb is:"
  )}`;

  return (
    <div className="services-page">
      <SEO
        title="Plumbing Services in Cape Town | Shelea Plumbers"
        description="Explore plumbing services in Cape Town from Shelea Plumbers, including general plumbing, emergency plumbing enquiries, leak detection, blocked drains, geyser services, new-build plumbing and commercial plumbing."
        path="/services"
      />

      <section className="services-hero">
        <div className="services-hero-overlay"></div>

        <div className="services-container services-hero-content">
          <span className="services-eyebrow">WHAT WE DO</span>

          <h1>
            Plumbing services for homes, businesses and building projects.
          </h1>

          <p>
            Explore plumbing services offered by Shelea Plumbers
            in Cape Town and surrounding areas.
          </p>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="services-primary-btn"
          >
            Discuss your requirements
            <ArrowUpRight size={18} />
          </a>
        </div>
      </section>

      <section className="services-intro">
        <div className="services-container">
          <span className="services-eyebrow">OUR SERVICES</span>

          <h2>Find the plumbing service you need.</h2>

          <p>
            Select a service to learn more about the type of work,
            common problems and information to include in your enquiry.
          </p>
        </div>
      </section>

      <section className="services-list-section">
        <div className="services-container services-grid">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article className="services-page-card" key={service.slug}>
                <Link
                  to={`/services/${service.slug}`}
                  className="services-card-image"
                  aria-label={`Learn more about ${service.title}`}
                >
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    loading="lazy"
                    decoding="async"
                  />

                  <span className="services-card-number">
                    {service.number}
                  </span>
                </Link>

                <div className="services-card-body">
                  <span className="services-card-icon">
                    <Icon size={23} />
                  </span>

                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  <Link
                    to={`/services/${service.slug}`}
                    className="services-card-link"
                  >
                    Explore service
                    <ArrowRight size={17} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="services-project-cta">
        <div className="services-container services-project-content">
          <div>
            <span className="services-eyebrow">
              HAVE A PROJECT IN MIND?
            </span>

            <h2>Tell us what your property needs.</h2>

            <p>
              Share your plumbing requirements, property location
              and preferred way to be contacted.
            </p>
          </div>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="services-cta-btn"
          >
            Enquire on WhatsApp
            <ArrowRight size={18} />
          </a>
        </div>
      </section>
    </div>
  );
}

export default Services;
