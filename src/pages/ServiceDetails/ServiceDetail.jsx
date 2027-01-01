
import { Link, useParams } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  MapPin,
  ClipboardList
} from "lucide-react";
import SEO from "../../components/SEO/SEO";
import serviceData from "./serviceData";
import "./ServiceDetail.css";

function ServiceDetail() {
  const { serviceSlug } = useParams();
  const service = serviceData[serviceSlug];

  if (!service) {
    return (
      <section className="service-not-found">
        <SEO
          title="Service Not Found | Shelea Plumbers"
          description="The requested plumbing service page could not be found. Explore Shelea Plumbers' services in Cape Town."
          path={`/services/${serviceSlug || ""}`}
        />
        <h1>Service not found</h1>
        <p>The service page you requested could not be found.</p>
        <Link to="/services">View all services</Link>
      </section>
    );
  }

  const whatsappMessage = encodeURIComponent(
  serviceSlug === "commercial-plumbing"
    ? "Hello Shelea Plumbers, I would like to request a commercial plumbing quotation.\n\nBusiness/property type:\nProject suburb:\nType of plumbing work required:\nProject size or details:\nIs this urgent or planned work?\n"
    : `Hello Shelea Plumbers, I would like to enquire about ${service.title}. My suburb is:`
);
  const whatsappLink = `https://wa.me/27729336594?text=${whatsappMessage}`;

  return (
    <div className="service-detail-page">
      <SEO
        title={`${service.title} in Cape Town | Shelea Plumbers`}
        description={`${service.description} Contact Shelea Plumbers to discuss your ${service.title.toLowerCase()} requirements in Cape Town.`}
        path={`/services/${serviceSlug}`}
      />

      <section className="service-detail-hero">
        <img
          className="service-detail-hero-image"
          src={service.image}
          alt={`${service.title} plumbing service in Cape Town`}
        />

        <div className="service-detail-hero-overlay"></div>

        <div className="service-detail-container service-detail-hero-content">
          <div className="service-breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/services">Services</Link>
            <span>/</span>
            <span>{service.title}</span>
          </div>

          <span className="service-detail-eyebrow">
            {service.eyebrow}
          </span>

          <h1>{service.heading}</h1>
          <p>{service.description}</p>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="service-detail-primary-btn"
          >
            <MessageCircle size={18} />
            Enquire on WhatsApp
            <ArrowRight size={17} />
          </a>
        </div>
      </section>

      <section className="service-detail-intro">
        <div className="service-detail-container service-detail-intro-grid">
          <div>
            <span className="service-detail-eyebrow">
              {service.title.toUpperCase()}
            </span>

            <h2>{service.introTitle}</h2>
            <p>{service.intro}</p>
          </div>

          <div className="service-detail-location-card">
            <MapPin size={30} />
            <h3>Serving Cape Town</h3>
            <p>
              Enquiries welcome from Cape Town and surrounding areas.
              Include your suburb when contacting us.
            </p>
          </div>
        </div>
      </section>

      <section className="service-detail-content">
        <div className="service-detail-container service-detail-columns">
          <div className="service-detail-list-card">
            <span className="service-detail-eyebrow">
              COMMON PROBLEMS
            </span>

            <h2>When should you enquire?</h2>

            <p>
              These are examples of problems and requirements related
              to this service.
            </p>

            <ul>
              {service.problems.map((problem) => (
                <li key={problem}>
                  <CheckCircle2 size={19} />
                  {problem}
                </li>
              ))}
            </ul>
          </div>

          <div className="service-detail-list-card service-detail-scope-card">
            <span className="service-detail-eyebrow">
              SERVICE SCOPE
            </span>

            <h2>What you can discuss with us</h2>

            <p>
              Explain which of the following requirements apply to
              your property or project.
            </p>

            <ul>
              {service.scope.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={19} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="service-detail-process">
        <div className="service-detail-container service-detail-process-grid">
          <div>
            <span className="service-detail-eyebrow">
              HOW TO GET STARTED
            </span>

            <h2>Help us understand your plumbing requirements.</h2>
            <p>{service.process}</p>
          </div>

          <div className="service-detail-process-card">
            <ClipboardList size={35} />

            <h3>Make your enquiry</h3>

            <p>
              Share the service you need, property location and
              relevant details.
            </p>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="service-detail-primary-btn"
            >
              Contact us
              <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </section>

      <section className="service-detail-faq">
        <div className="service-detail-container">
          <div className="service-detail-faq-heading">
            <span className="service-detail-eyebrow">
              FREQUENTLY ASKED QUESTIONS
            </span>

            <h2>
              Questions about {service.title.toLowerCase()}?
            </h2>
          </div>

          <div className="service-faq-list">
            {service.faqs.map((faq) => (
              <details className="service-faq-item" key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="service-detail-related">
        <div className="service-detail-container">
          <span className="service-detail-eyebrow">
            EXPLORE MORE
          </span>

          <h2>Related plumbing services</h2>

          <div className="service-related-grid">
            {service.related.map((slug) => {
              const relatedService = serviceData[slug];

              if (!relatedService) return null;

              return (
                <Link
                  to={`/services/${slug}`}
                  className="service-related-card"
                  key={slug}
                >
                  <span>{relatedService.title}</span>
                  <ArrowRight size={18} />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="service-detail-final-cta">
        <div className="service-detail-container service-final-cta-content">
          <div>
            <span className="service-detail-eyebrow">
              SHELEA PLUMBERS
            </span>

            <h2>
              Let's discuss your {service.title.toLowerCase()} requirements.
            </h2>

            <p>
              Contact us with your property location and a description
              of the work you need.
            </p>
          </div>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="service-final-cta-btn"
          >
            <MessageCircle size={18} />
            WhatsApp Us
          </a>
        </div>
      </section>
    </div>
  );
}

export default ServiceDetail;
