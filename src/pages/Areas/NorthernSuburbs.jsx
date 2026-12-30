
import "./NorthernSuburbs.css";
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
  Search,
  ShieldCheck,
} from "lucide-react";

const services = [
  {
    icon: <Wrench />,
    title: "General Plumbing",
    description:
      "Plumbing repairs, installations and maintenance for residential and commercial properties.",
    link: "/services/general-plumbing",
  },
  {
    icon: <Droplets />,
    title: "Leak Detection",
    description:
      "Assistance with identifying and addressing suspected water leaks in your property.",
    link: "/services/leak-detection",
  },
  {
    icon: <Droplets />,
    title: "Blocked Drains",
    description:
      "Help with blocked drains and drainage problems affecting homes and businesses.",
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
      "Plumbing solutions for business premises and commercial properties.",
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
  "Bellville",
  "Parow",
  "Goodwood",
  "Durbanville",
  "Brackenfell",
  "Kraaifontein",
  "Kuils River",
  "Edgemead",
];

const faqs = [
  {
    question: "Which Northern Suburbs areas does Shelea Plumbers service?",
    answer:
      "Shelea Plumbers services Bellville, Parow, Goodwood, Durbanville, Brackenfell, Kraaifontein, Kuils River and Edgemead.",
  },
  {
    question: "Does Shelea Plumbers provide residential plumbing?",
    answer:
      "Yes. Shelea Plumbers handles residential plumbing enquiries, including general plumbing, leak detection, blocked drains and geyser-related services.",
  },
  {
    question: "Does Shelea Plumbers work with builders and developers?",
    answer:
      "Shelea Plumbers welcomes enquiries from builders and property developers requiring plumbing installations for newly constructed homes and building projects.",
  },
  {
    question: "Does Shelea Plumbers handle commercial plumbing?",
    answer:
      "Yes. Businesses and commercial property owners can contact Shelea Plumbers to discuss their plumbing requirements.",
  },
  {
    question: "How can I request a plumbing service?",
    answer:
      "You can contact Shelea Plumbers by phone or WhatsApp. Explain your plumbing issue, provide your suburb and share any relevant details so the team can discuss your requirements.",
  },
];

function NorthernSuburbs() {
  const phoneNumber = "27729336594";

  const whatsappMessage = encodeURIComponent(
    "Hello Shelea Plumbers. I am looking for plumbing services in the Northern Suburbs of Cape Town. Please assist me."
  );

  return (
    <>
      <SEO
        title="Plumbers in Cape Town Northern Suburbs | Shelea Plumbers"
        description="Looking for plumbers in Cape Town's Northern Suburbs? Contact Shelea Plumbers for general plumbing, leak detection, blocked drains, geyser services, commercial plumbing and new-build installations."
      />

      <div className="area-page northern-page">
        {/* HERO */}
        <section className="area-hero">
          <div className="area-hero-overlay"></div>

          <div className="area-container area-hero-content">
            <span className="area-eyebrow">
              <MapPin size={16} />
              NORTHERN SUBURBS · CAPE TOWN
            </span>

            <h1>
              Professional Plumbing Services in Cape Town's Northern Suburbs
            </h1>

            <p>
              From residential plumbing repairs to commercial plumbing
              requirements and new-build installations, Shelea Plumbers
              welcomes enquiries across Cape Town's Northern Suburbs.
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

            <div className="area-hero-trust">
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
          <div className="area-container area-intro-grid">
            <div>
              <span className="area-label">LOCAL PLUMBING SERVICES</span>

              <h2>
                Your Plumbing Service Contact Across Cape Town's Northern
                Suburbs
              </h2>

              <p>
                Finding someone to assist with a plumbing problem or
                installation can be challenging. Whether you are dealing
                with a leaking pipe, a blocked drain, a geyser concern or
                planning plumbing work for a new property, choosing a
                suitable plumbing service provider matters.
              </p>

              <p>
                Shelea Plumbers provides plumbing services for homeowners,
                businesses, builders and property developers across
                selected Northern Suburbs locations in Cape Town.
              </p>

              <p>
                Contact our team with your location and plumbing
                requirements so we can discuss the work needed and the
                next steps.
              </p>

              <Link to="/services" className="area-text-link">
                Explore our plumbing services
                <ArrowRight size={17} />
              </Link>
            </div>

            <div className="area-intro-image">
              <img
                src="https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=1000&q=85"
                alt="Professional plumber working on residential plumbing pipes"
                loading="lazy"
              />

              <div className="area-image-caption">
                Plumbing services for homes and businesses
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="area-section area-services-section">
          <div className="area-container">
            <div className="area-section-heading">
              <span className="area-label">WHAT WE DO</span>
              <h2>Plumbing Services Available in the Northern Suburbs</h2>
              <p>
                Explore the plumbing services offered by Shelea Plumbers
                for residential, commercial and construction-related
                requirements.
              </p>
            </div>

            <div className="area-services-grid">
              {services.map((service, index) => (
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
              <span className="area-label">WHO WE ASSIST</span>
              <h2>Plumbing Solutions for Different Property Needs</h2>
            </div>

            <div className="area-customer-grid">
              <article>
                <Droplets />
                <h3>Homeowners</h3>
                <p>
                  Plumbing enquiries involving leaking pipes, blocked
                  drains, geysers, installations and general household
                  plumbing.
                </p>
              </article>

              <article>
                <Building2 />
                <h3>Business Owners</h3>
                <p>
                  Plumbing requirements for offices, commercial
                  premises and other business properties.
                </p>
              </article>

              <article>
                <HardHat />
                <h3>Builders & Developers</h3>
                <p>
                  Enquiries about plumbing installations for new homes
                  and property development projects.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* SUBURBS */}
        <section className="area-section area-suburbs-section">
          <div className="area-container area-suburbs-grid">
            <div>
              <span className="area-label">OUR SERVICE LOCATIONS</span>

              <h2>
                Northern Suburbs We Service in Cape Town
              </h2>

              <p>
                Shelea Plumbers welcomes plumbing enquiries from the
                following Northern Suburbs locations:
              </p>

              <div className="area-suburb-list">
                {suburbs.map((suburb) => (
                  <div key={suburb}>
                    <MapPin size={17} />
                    {suburb}
                  </div>
                ))}
              </div>

              <p className="area-suburb-note">
                Contact us with your suburb and requirements to confirm
                service arrangements for your property.
              </p>
            </div>

            <div className="area-suburbs-visual">
              <img
                src="https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1000&q=85"
                alt="Residential properties in a Cape Town neighbourhood"
                loading="lazy"
              />

              <div className="area-map-note">
                <MapPin size={21} />
                Serving selected Northern Suburbs locations
              </div>
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section className="area-section area-process-section">
          <div className="area-container">
            <div className="area-section-heading">
              <span className="area-label">GETTING STARTED</span>
              <h2>How to Request Plumbing Assistance</h2>
              <p>
                A straightforward way to tell us about your plumbing
                requirements.
              </p>
            </div>

            <div className="area-process-grid">
              <article>
                <span>01</span>
                <h3>Contact Us</h3>
                <p>
                  Reach Shelea Plumbers by phone or WhatsApp.
                </p>
              </article>

              <article>
                <span>02</span>
                <h3>Explain the Problem</h3>
                <p>
                  Tell us what plumbing work is required and where your
                  property is located.
                </p>
              </article>

              <article>
                <span>03</span>
                <h3>Discuss the Next Steps</h3>
                <p>
                  Our team can discuss your requirements and the
                  appropriate arrangements for the work.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="area-section">
          <div className="area-container area-faq-container">
            <div className="area-section-heading">
              <span className="area-label">COMMON QUESTIONS</span>
              <h2>Northern Suburbs Plumbing FAQs</h2>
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

        {/* SOUTHERN SUBURBS INTERNAL LINK */}
        <section className="area-cross-link">
          <div className="area-container area-cross-link-content">
            <div>
              <span className="area-label">MORE SERVICE LOCATIONS</span>
              <h2>Looking for a Plumber in the Southern Suburbs?</h2>
              <p>
                Explore the areas covered by Shelea Plumbers across
                Cape Town's Southern Suburbs.
              </p>
            </div>

            <Link to="/areas/southern-suburbs" className="area-btn area-btn-light">
              Explore Southern Suburbs
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="area-final-cta">
          <div className="area-container">
            <h2>Need Plumbing Assistance in the Northern Suburbs?</h2>

            <p>
              Contact Shelea Plumbers to discuss your residential,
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

export default NorthernSuburbs;
