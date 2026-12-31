
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  House,
  Building2,
  HardHat,
  MessageCircle
} from "lucide-react";
import SEO from "../../components/SEO/SEO";
import "./About.css";

const whatsappLink = `https://wa.me/27729336594?text=${encodeURIComponent(
  "Hello Shelea Plumbers, I would like to discuss a plumbing project. My suburb is:"
)}`;

function About() {
  return (
    <div className="about-page">
      <SEO
        title="About Shelea Plumbers | Cape Town Plumbing Company"
        description="Get to know Shelea Plumbers, a Cape Town plumbing business focused on residential plumbing, commercial plumbing and new-build plumbing projects."
        path="/about"
      />

      <section className="about-hero">
        <div className="about-hero-overlay"></div>

        <div className="about-container about-hero-content">
          <span className="about-eyebrow">GET TO KNOW US</span>

          <h1>Practical plumbing solutions, starting with you.</h1>

          <p>
            Discover Shelea Plumbers, a Cape Town plumbing business
            focused on residential, commercial and new-build plumbing
            requirements.
          </p>

          <Link to="/contact" className="about-primary-btn">
            Talk to our team
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <section className="about-intro about-section">
        <div className="about-container about-intro-grid">
          <div className="about-intro-image">
            <img
              src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1100&q=85"
              alt="Plumbing professional working on pipework"
              loading="lazy"
              decoding="async"
            />

            <div className="about-image-label">
              <strong>Shelea Plumbers</strong>
              <span>Cape Town, South Africa</span>
            </div>
          </div>

          <div className="about-intro-content">
            <span className="about-eyebrow">
              ABOUT SHELEA PLUMBERS
            </span>

            <h2>Plumbing services built around real property needs.</h2>

            <p>
              Every property has different plumbing requirements.
              A leaking pipe in a home, a drainage issue at a business
              and plumbing installations in a newly constructed house
              all need to be understood before the right next step can
              be discussed.
            </p>

            <p>
              Shelea Plumbers focuses on helping homeowners,
              property managers, builders and businesses discuss
              their plumbing requirements in Cape Town and surrounding
              areas.
            </p>

            <ul className="about-check-list">
              <li>
                <CheckCircle2 /> Residential plumbing enquiries
              </li>
              <li>
                <CheckCircle2 /> Commercial plumbing projects
              </li>
              <li>
                <CheckCircle2 /> New-build plumbing requirements
              </li>
              <li>
                <CheckCircle2 /> Repairs, maintenance and installations
              </li>
            </ul>

            <Link to="/services" className="about-text-link">
              Explore our services
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="about-purpose about-section">
        <div className="about-container about-purpose-grid">
          <div>
            <span className="about-eyebrow">OUR PURPOSE</span>

            <h2>
              Making it easier to take the next step with your plumbing needs.
            </h2>

            <p>
              We want customers to be able to explain their plumbing
              problems or project requirements clearly, share their
              location and discuss the appropriate next step.
            </p>

            <p>
              Whether you are dealing with a household issue or
              planning plumbing for a building project, start the
              conversation with us.
            </p>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="about-primary-btn"
            >
              <MessageCircle size={18} />
              Start an enquiry
            </a>
          </div>

          <div className="about-purpose-panel">
            <div className="about-purpose-item">
              <span>01</span>
              <div>
                <h3>Understand</h3>
                <p>
                  Tell us about the property, plumbing issue or project.
                </p>
              </div>
            </div>

            <div className="about-purpose-item">
              <span>02</span>
              <div>
                <h3>Discuss</h3>
                <p>
                  Share your location and relevant project details.
                </p>
              </div>
            </div>

            <div className="about-purpose-item">
              <span>03</span>
              <div>
                <h3>Take the next step</h3>
                <p>
                  Discuss the appropriate way forward for your enquiry.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-customers about-section">
        <div className="about-container">
          <div className="about-section-heading">
            <span className="about-eyebrow">WHO WE SERVE</span>

            <h2>Plumbing support for different property needs.</h2>

            <p>
              We welcome enquiries from residential customers,
              construction professionals and businesses.
            </p>
          </div>

          <div className="about-customer-grid">
            <article className="about-customer-card">
              <House size={30} />

              <h3>Homeowners</h3>

              <p>
                Discuss household plumbing repairs, leaks, blocked
                drains, geyser-related issues and installations.
              </p>
            </article>

            <article className="about-customer-card">
              <HardHat size={30} />

              <h3>Builders & Developers</h3>

              <p>
                Discuss plumbing requirements for new houses,
                construction projects and property developments.
              </p>
            </article>

            <article className="about-customer-card">
              <Building2 size={30} />

              <h3>Businesses</h3>

              <p>
                Enquire about plumbing requirements for offices,
                shops, commercial properties and business premises.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="about-cta">
        <div className="about-container about-cta-content">
          <div>
            <span className="about-eyebrow">
              LET'S DISCUSS YOUR REQUIREMENTS
            </span>

            <h2>Have a plumbing project in Cape Town?</h2>

            <p>
              Tell us what you need help with and where the property is located.
            </p>
          </div>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="about-cta-btn"
          >
            WhatsApp Shelea Plumbers
            <ArrowRight size={18} />
          </a>
        </div>
      </section>
    </div>
  );
}

export default About;
