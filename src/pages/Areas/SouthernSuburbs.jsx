
import "./SouthernSuburbs.css";
import SEO from "../../components/SEO/SEO";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Phone,
  MessageCircle,
  Droplets,
  Wrench,
  Building2,
  HardHat,
  Home,
  Search,
} from "lucide-react";

const services = [
  {
    icon: <Wrench />,
    title: "General Plumbing",
    description:
      "Residential and commercial plumbing repairs, installations and maintenance enquiries.",
    link: "/services/general-plumbing",
  },
  {
    icon: <Droplets />,
    title: "Leak Detection",
    description:
      "Assistance with suspected water leaks and plumbing problems affecting your property.",
    link: "/services/leak-detection",
  },
  {
    icon: <Droplets />,
    title: "Blocked Drains",
    description:
      "Help with blocked drains and drainage problems in homes and business premises.",
    link: "/services/blocked-drains",
  },
  {
    icon: <Wrench />,
    title: "Geyser Services",
    description:
      "Geyser-related plumbing enquiries, installations and maintenance requirements.",
    link: "/services/geyser-services",
  },
  {
    icon: <Building2 />,
    title: "Commercial Plumbing",
    description:
      "Plumbing services for businesses, offices and commercial properties.",
    link: "/services/commercial-plumbing",
  },
  {
    icon: <HardHat />,
    title: "New-Build Plumbing",
    description:
      "Plumbing installation enquiries for newly constructed homes and building projects.",
    link: "/services/new-build-plumbing",
  },
];

const suburbs = [
  "Claremont",
  "Rondebosch",
  "Newlands",
  "Wynberg",
  "Kenilworth",
  "Plumstead",
  "Constantia",
  "Tokai",
];

const faqs = [
  {
    question: "Which Southern Suburbs areas does Shelea Plumbers service?",
    answer:
      "Shelea Plumbers services Claremont, Rondebosch, Newlands, Wynberg, Kenilworth, Plumstead, Constantia and Tokai.",
  },
  {
    question: "Can I contact Shelea Plumbers about a household plumbing problem?",
    answer:
      "Yes. Homeowners can contact Shelea Plumbers about general plumbing, leaking pipes, blocked drains, geyser-related concerns and other plumbing requirements.",
  },
  {
    question: "Does Shelea Plumbers provide commercial plumbing services?",
    answer:
      "Yes. Businesses and commercial property owners can contact Shelea Plumbers to discuss plumbing repairs, installations and other commercial plumbing requirements.",
  },
  {
    question: "Can builders request plumbing installations for new houses?",
    answer:
      "Yes. Builders and property developers can enquire about plumbing installations for newly constructed homes and development projects.",
  },
  {
    question: "How do I request plumbing assistance?",
    answer:
      "Contact Shelea Plumbers by phone or WhatsApp. Provide your suburb, explain the plumbing issue and share any relevant information about the work required.",
  },
];

function SouthernSuburbs() {
  const phoneNumber = "27729336594";

  const whatsappMessage = encodeURIComponent(
    "Hello Shelea Plumbers. I am looking for plumbing services in the Southern Suburbs of Cape Town. Please assist me."
  );

  return (
    <>
      <SEO
        title="Plumbers in Cape Town Southern Suburbs | Shelea Plumbers"
        description="Looking for plumbers in Cape Town's Southern Suburbs? Contact Shelea Plumbers for general plumbing, leak detection, blocked drains, geyser services, commercial plumbing and new-build installations."
      />

      <div className="area-page southern-page">
        {/* HERO */}
        <section className="southern-hero">
          <div className="southern-hero-overlay"></div>

          <div className="area-container southern-hero-content">
            <span className="southern-eyebrow">
              <MapPin size={16} />
              SOUTHERN SUBURBS · CAPE TOWN
            </span>

            <h1>
              Plumbing Services Across Cape Town's Southern Suburbs
            </h1>

            <p>
              From everyday household plumbing concerns to commercial
              plumbing requirements and new-build installations,
              Shelea Plumbers welcomes enquiries across the Southern
              Suburbs of Cape Town.
            </p>

            <div className="area-hero-actions">
              <a
                href={`https://wa.me/${phoneNumber}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="area-btn area-btn-primary"
              >
                <MessageCircle size={19} />
                Request Plumbing Assistance
              </a>

              <a
                href={`tel:+${phoneNumber}`}
                className="area-btn area-btn-outline"
              >
                <Phone size={18} />
                Call Shelea Plumbers
              </a>
            </div>

            <div className="southern-trust">
              <span>
                <CheckCircle2 size={16} />
                Residential Plumbing
              </span>
              <span>
                <CheckCircle2 size={16} />
                Commercial Plumbing
              </span>
              <span>
                <CheckCircle2 size={16} />
                New-Build Projects
              </span>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="area-section">
          <div className="area-container southern-intro-grid">
            <div>
              <span className="area-label">PLUMBING IN YOUR AREA</span>

              <h2>
                Plumbing Services for Homes and Businesses in the
                Southern Suburbs
              </h2>

              <p>
                Plumbing issues can disrupt everyday activities at
                home and business operations at commercial premises.
                Whether you are dealing with a leaking pipe, blocked
                drain, geyser concern or planning plumbing installations
                for a new property, finding the right assistance is
                important.
              </p>

              <p>
                Shelea Plumbers provides plumbing services for
                homeowners, businesses, builders and property
                developers across selected Southern Suburbs locations.
              </p>

              <p>
                Contact us with your suburb and plumbing requirements
                so we can discuss the work needed and the next steps.
              </p>

              <Link to="/services" className="area-text-link">
                Explore our plumbing services
                <ArrowRight size={17} />
              </Link>
            </div>

            <div className="southern-intro-image">
              <img
                src="https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=1000&q=85"
                alt="Plumbing pipe installation inside a property"
                loading="lazy"
              />

              <div className="southern-image-caption">
                Plumbing enquiries for residential and commercial properties
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="area-section southern-services-section">
          <div className="area-container">
            <div className="area-section-heading">
              <span className="area-label">OUR PLUMBING SERVICES</span>

              <h2>Plumbing Services Available in the Southern Suburbs</h2>

              <p>
                Explore the services available from Shelea Plumbers
                for household plumbing, commercial properties and
                construction projects.
              </p>
            </div>

            <div className="area-services-grid">
              {services.map((service) => (
                <article className="area-service-card" key={service.title}>
                  <div className="area-service-icon">
                    {service.icon}
                  </div>

                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <Link to={service.link}>
                    Learn more <ArrowRight size={16} />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CUSTOMER TYPES */}
        <section className="area-section">
          <div className="area-container">
            <div className="area-section-heading">
              <span className="area-label">WHO WE WORK WITH</span>
              <h2>Plumbing Assistance for Different Property Needs</h2>
            </div>

            <div className="area-customer-grid">
              <article>
                <Home />
                <h3>Homeowners</h3>
                <p>
                  Residential plumbing enquiries involving water
                  leaks, blocked drains, geysers, plumbing repairs
                  and installations.
                </p>
              </article>

              <article>
                <Building2 />
                <h3>Business Owners</h3>
                <p>
                  Plumbing requirements for offices, commercial
                  buildings and other business premises.
                </p>
              </article>

              <article>
                <HardHat />
                <h3>Builders & Developers</h3>
                <p>
                  Plumbing installation enquiries for new homes,
                  construction projects and property developments.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* SUBURBS */}
        <section className="area-section southern-suburbs-section">
          <div className="area-container southern-suburbs-grid">
            <div>
              <span className="area-label">OUR SERVICE LOCATIONS</span>

              <h2>
                Southern Suburbs We Service in Cape Town
              </h2>

              <p>
                Shelea Plumbers welcomes plumbing enquiries from
                the following Southern Suburbs locations:
              </p>

              <div className="area-suburb-list">
                {suburbs.map((suburb) => (
                  <div key={suburb}>
                    <MapPin size={17} />
                    {suburb}
                  </div>
                ))}
              </div>

              <p className="southern-suburb-note">
                Contact us with your location and plumbing
                requirements to discuss service arrangements.
              </p>
            </div>

            <div className="southern-suburbs-visual">
              <img
                src="https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1000&q=85"
                alt="Residential architecture in Cape Town"
                loading="lazy"
              />

              <div className="southern-map-note">
                <MapPin size={21} />
                Serving selected Southern Suburbs locations
              </div>
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section className="area-section southern-process-section">
          <div className="area-container">
            <div className="area-section-heading">
              <span className="area-label">HOW IT WORKS</span>
              <h2>How to Request Plumbing Assistance</h2>
              <p>
                Getting in touch with Shelea Plumbers starts with
                sharing your plumbing requirements.
              </p>
            </div>

            <div className="area-process-grid">
              <article>
                <span>01</span>
                <h3>Get in Touch</h3>
                <p>
                  Contact Shelea Plumbers by telephone or WhatsApp.
                </p>
              </article>

              <article>
                <span>02</span>
                <h3>Share Your Requirements</h3>
                <p>
                  Explain your plumbing issue, property type and
                  Southern Suburbs location.
                </p>
              </article>

              <article>
                <span>03</span>
                <h3>Discuss the Work</h3>
                <p>
                  Discuss your requirements with the team and
                  establish the next steps.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="area-section">
          <div className="area-container southern-faq-container">
            <div className="area-section-heading">
              <span className="area-label">FREQUENTLY ASKED QUESTIONS</span>
              <h2>Southern Suburbs Plumbing FAQs</h2>
            </div>

            <div className="area-faq-list">
              {faqs.map((faq) => (
                <details key={faq.question}>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* NORTHERN SUBURBS INTERNAL LINK */}
        <section className="southern-cross-link">
          <div className="area-container southern-cross-content">
            <div>
              <span className="area-label">MORE SERVICE LOCATIONS</span>
              <h2>Need a Plumber in the Northern Suburbs?</h2>
              <p>
                Explore the areas covered by Shelea Plumbers across
                Cape Town's Northern Suburbs.
              </p>
            </div>

            <Link
              to="/areas/northern-suburbs"
              className="area-btn area-btn-light"
            >
              Explore Northern Suburbs
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="southern-final-cta">
          <div className="area-container">
            <h2>Looking for Plumbing Services in the Southern Suburbs?</h2>

            <p>
              Contact Shelea Plumbers to discuss residential,
              commercial or new-build plumbing requirements.
            </p>

            <div className="area-hero-actions">
              <a
                href={`https://wa.me/${phoneNumber}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="area-btn area-btn-primary"
              >
                <MessageCircle size={19} />
                WhatsApp Shelea Plumbers
              </a>

              <a
                href={`tel:+${phoneNumber}`}
                className="area-btn area-btn-outline"
              >
                <Phone size={18} />
                Call Now
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

export default SouthernSuburbs;
