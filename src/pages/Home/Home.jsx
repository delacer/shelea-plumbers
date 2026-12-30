
import { Link } from "react-router-dom";
import { useEffect, useRef} from "react";

import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Droplets,
  House,
  Building2,
  Wrench,
  Phone,
  MessageCircle,
  ShieldCheck,
  MapPin
} from "lucide-react";
import SEO from "../../components/SEO/SEO";
import "./Home.css";

const phoneNumber = "27729336594";

const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
  "Hello Shelea Plumbers, I would like to make a plumbing enquiry. My suburb is:"
)}`;


const services = [
  {
    number: "01",
    title: "General Plumbing",
    description:
      "Plumbing repairs, maintenance and installations for residential and commercial properties.",
    video: "/videos/general-plumbing.mp4",
    link: "/services/general-plumbing"
  },
  {
    number: "02",
    title: "Emergency Plumbing",
    description:
      "Get in touch about urgent plumbing problems, including burst pipes and unexpected leaks.",
    video: "/videos/emergency-plumbing.mp4",
    link: "/services/emergency-plumbing"
  },
  {
    number: "03",
    title: "Leak Detection",
    description:
      "Investigate visible leaks and plumbing problems that could cause damage to your property.",
    video: "/videos/leak-detection.mp4",
    link: "/services/leak-detection"
  },
  {
    number: "04",
    title: "Blocked Drains",
    description:
      "Plumbing enquiries for blocked sinks, slow drains and recurring drainage problems.",
    video: "/videos/blocked-drains.mp4",
    link: "/services/blocked-drains"
  },
  {
    number: "05",
    title: "Geyser Services",
    description:
      "Get assistance with geyser-related plumbing, hot-water problems and connections.",
    video: "/videos/geyser-services.mp4",
    link: "/services/geyser-services"
  },
  {
    number: "06",
    title: "New-Build Plumbing",
    description:
      "Discuss plumbing requirements for newly constructed houses and building projects.",
    video: "/videos/new-build-plumbing.mp4",
    link: "/services/new-build-plumbing"
  },
  {
    number: "07",
    title: "Commercial Plumbing",
    description:
      "Plumbing services and installation enquiries for offices, shops, commercial buildings and business premises.",
    video: "/videos/commercial-plumbing.mp4",
    link: "/services/commercial-plumbing"
  }
];

function ServiceVideo({ src, title }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;

    if (!video) return;

    const source = video.querySelector("source");

    if (!source) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const loadVideo = () => {
      if (!source.src && source.dataset.src) {
        source.src = source.dataset.src;
        video.load();
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            loadVideo();

            if (!reducedMotion) {
              video.play().catch(() => {});
            }
          } else {
            video.pause();
          }
        });
      },
      {
        rootMargin: "200px",
        threshold: 0.1,
      }
    );

    observer.observe(video);

    return () => {
      observer.disconnect();
      video.pause();
    };
  }, []);

  return (
    <video
      ref={videoRef}
      className="service-video"
      muted
      loop
      playsInline
      preload="none"
      controls={false}
      aria-label={`${title} plumbing service footage`}
    >
      <source data-src={src} type="video/mp4" />
      Your browser does not support video.
    </video>
  );
}
function Home() {
  return (
    <main className="home-page">
      <SEO
  title="Plumbers in Cape Town | Shelea Plumbers"
  description="Looking for plumbing services in Cape Town? Contact Shelea Plumbers about residential plumbing, leak detection, blocked drains, geysers, commercial plumbing and new-build installations."
/>

      {/* HERO SECTION */}
      <section className="home-hero">

        <div className="home-hero-overlay"></div>

        <div className="container home-hero-content">

          <div className="home-hero-text">

            <span className="home-eyebrow">
              <span className="eyebrow-line"></span>
              YOUR LOCAL PLUMBING TEAM
            </span>

            <h1>
  Plumbing services in Cape Town.
  <span> Solutions that start with you.</span>
</h1>

<p>
  From household plumbing repairs to commercial installations
  and new-build plumbing projects, speak to Shelea Plumbers
  about your requirements in Cape Town and surrounding areas.
</p>

            <div className="hero-buttons">

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="home-primary-btn"
              >
                <MessageCircle size={19} />
                Request a quote
                <ArrowUpRight size={17} />
              </a>

              <a
                href="tel:+27729336594"
                className="hero-phone-link"
              >
                <span className="phone-icon">
                  <Phone size={19} />
                </span>

                <span>
                  <small>Call our team</small>
                  <strong>+27 72 933 6594</strong>
                </span>
              </a>

            </div>

            <div className="hero-trust-line">
              <CheckCircle2 size={18} />
              Residential · New builds · Commercial
            </div>

          </div>

          <div className="hero-info-card">

            <div className="hero-info-icon">
              <Droplets size={27} />
            </div>

            <h3>Need plumbing assistance?</h3>

            <p>
              Tell us what is happening, where your property
              is located and what kind of assistance you need.
            </p>

            <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
              Start your enquiry
              <ArrowRight size={17} />
            </a>

          </div>

        </div>

        <div className="hero-bottom-bar">
          <div className="container hero-bottom-content">
            <span>PLUMBING SERVICES</span>
            <span>KUILS RIVER & CAPE TOWN</span>
            <span>RESIDENTIAL & COMMERCIAL</span>
          </div>
        </div>

      </section>

      {/* INTRODUCTION SECTION */}
      <section className="home-introduction section-padding">

        <div className="container introduction-grid">

          <div className="introduction-image">

            <img
              src="https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=1100&q=85"
              alt="Plumbing pipework and fittings"
            />

            <div className="image-information-card">
              <Droplets size={28} />

              <div>
                <strong>Plumbing solutions</strong>
                <span>For properties and projects</span>
              </div>
            </div>

          </div>

          <div className="introduction-content">

            <span className="home-eyebrow">
              <span className="eyebrow-line"></span>
              WELCOME TO SHELEA PLUMBERS
            </span>

            <h2>
              Good plumbing starts with a clear conversation.
            </h2>

            <p>
              Whether you are experiencing a plumbing problem,
              planning a renovation or coordinating plumbing for
              a newly built property, we want to understand
              exactly what you need.
            </p>

            <p>
              Tell us about your project, your location and
              your preferred timeline. Our team can discuss
              the next steps with you.
            </p>

            <ul className="introduction-list">
              <li>
                <CheckCircle2 />
                Residential plumbing enquiries
              </li>

              <li>
                <CheckCircle2 />
                New-build plumbing projects
              </li>

              <li>
                <CheckCircle2 />
                Commercial plumbing requirements
              </li>
            </ul>

            <Link to="/about" className="home-text-link">
              Discover Shelea Plumbers
              <ArrowRight size={18} />
            </Link>

          </div>

        </div>

      </section>

      {/* SERVICES SECTION */}
      <section className="home-services section-padding">

        <div className="container">

          <div className="home-section-heading">

            <span className="home-eyebrow">
              <span className="eyebrow-line"></span>
              WHAT WE DO
            </span>

            <h2>
              Plumbing services for everyday needs and bigger projects.
            </h2>

            <p>
              Explore our plumbing services and find the
              assistance that matches your requirements.
            </p>

          </div>

          <div className="home-services-grid">

            {services.map((service) => (

              <article className="home-service-card" key={service.number}>

                <Link
  to={service.link}
  className="service-image"
>
  <ServiceVideo
    src={service.video}
    title={service.title}
  />

  <span className="service-number">
    {service.number}
  </span>
</Link>

                <div className="service-card-content">

                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  <Link
                    to={service.link}
                    className="home-text-link"
                  >
                    Explore service
                    <ArrowRight size={17} />
                  </Link>

                </div>

              </article>

            ))}

          </div>

          <div className="services-bottom-action">
            <Link to="/services" className="home-dark-btn">
              View all services
              <ArrowRight size={18} />
            </Link>
          </div>

        </div>

      </section>

      {/* CUSTOMER TYPES SECTION */}
      <section className="home-customers section-padding">

        <div className="container">

          <div className="home-section-heading">

            <span className="home-eyebrow">
              <span className="eyebrow-line"></span>
              WHO WE WORK WITH
            </span>

            <h2>
              Plumbing support for different types of properties.
            </h2>

            <p>
              From a household plumbing fault to a larger
              construction project, every enquiry starts
              with understanding the job.
            </p>

          </div>

          <div className="customer-cards">

            <article className="customer-card">
              <div className="customer-icon">
                <House size={27} />
              </div>

              <h3>Homeowners</h3>

              <p>
                Plumbing repairs, bathroom and kitchen
                installations, geyser enquiries and
                general household plumbing.
              </p>

              <Link to="/services" className="home-text-link">
                Explore services
                <ArrowRight size={17} />
              </Link>
            </article>

            <article className="customer-card">
              <div className="customer-icon">
                <Building2 size={27} />
              </div>

              <h3>Builders & Developers</h3>

              <p>
                Plumbing enquiries for newly built houses,
                property developments and construction projects.
              </p>

              <Link to="/services/new-build-plumbing" className="home-text-link">
                Discuss a project
                <ArrowRight size={17} />
              </Link>
            </article>

            <article className="customer-card">
              <div className="customer-icon">
                <Wrench size={27} />
              </div>

              <h3>Business Owners</h3>

              <p>
                Commercial plumbing enquiries for offices,
                shops and other business premises.
              </p>

              <Link to="/services/commercial-plumbing" className="home-text-link">
                Commercial services
                <ArrowRight size={17} />
              </Link>
            </article>

          </div>

        </div>

      </section>

      {/* SERVICE AREAS SECTION */}
      <section className="home-service-areas section-padding">

        <div className="container">

          <div className="home-section-heading">

            <span className="home-eyebrow">
              <span className="eyebrow-line"></span>
              WHERE WE OPERATE
            </span>

            <h2>
              Plumbing services across Cape Town's Northern and Southern Suburbs.
            </h2>

            <p>
              Shelea Plumbers accepts plumbing enquiries from
              homeowners, businesses, builders and property
              developers across the following service areas.
            </p>

          </div>

          <div className="service-areas-grid">

            {/* NORTHERN SUBURBS */}
            <article className="service-area-card">

              <div className="service-area-icon">
                <MapPin size={27} />
              </div>

              <span className="service-area-label">
                CAPE TOWN
              </span>

              <h3>Northern Suburbs</h3>

              <p>
                Plumbing enquiries for residential properties,
                commercial premises and new construction projects
                across Cape Town's Northern Suburbs.
              </p>

              <div className="service-area-suburbs">
                <span>Bellville</span>
                <span>Parow</span>
                <span>Goodwood</span>
                <span>Durbanville</span>
                <span>Brackenfell</span>
                <span>Kraaifontein</span>
                <span>Kuils River</span>
                <span>Edgemead</span>
              </div>

              <Link
                to="/areas/northern-suburbs"
                className="home-text-link"
              >
                Explore Northern Suburbs
                <ArrowRight size={18} />
              </Link>

            </article>

            {/* SOUTHERN SUBURBS */}
            <article className="service-area-card">

              <div className="service-area-icon">
                <MapPin size={27} />
              </div>

              <span className="service-area-label">
                CAPE TOWN
              </span>

              <h3>Southern Suburbs</h3>

              <p>
                Contact Shelea Plumbers about household plumbing,
                commercial plumbing and new-build requirements
                across Cape Town's Southern Suburbs.
              </p>

              <div className="service-area-suburbs">
                <span>Claremont</span>
                <span>Rondebosch</span>
                <span>Newlands</span>
                <span>Wynberg</span>
                <span>Kenilworth</span>
                <span>Plumstead</span>
                <span>Constantia</span>
                <span>Tokai</span>
              </div>

              <Link
                to="/areas/southern-suburbs"
                className="home-text-link"
              >
                Explore Southern Suburbs
                <ArrowRight size={18} />
              </Link>

            </article>

          </div>

          <div className="service-areas-bottom">

            <p>
              Not sure whether your suburb is covered?
              Contact us and tell us where your property is located.
            </p>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="home-dark-btn"
            >
              <MessageCircle size={18} />
              Check service availability
            </a>

          </div>

        </div>

      </section>

      {/* WHY CHOOSE US SECTION */}


      {/* WHY CHOOSE US SECTION */}
      <section className="home-approach section-padding">

        <div className="container approach-grid">

          <div className="approach-content">

            <span className="home-eyebrow">
              <span className="eyebrow-line"></span>
              OUR APPROACH
            </span>

            <h2>
              We want to understand the problem before recommending the next step.
            </h2>

            <p>
              A useful plumbing enquiry gives us a clear picture
              of the work required. Here is how you can help us
              get started.
            </p>

            <div className="approach-item">
              <span>01</span>
              <div>
                <h3>Describe the problem</h3>
                <p>Tell us what is happening or what you want installed.</p>
              </div>
            </div>

            <div className="approach-item">
              <span>02</span>
              <div>
                <h3>Share your location</h3>
                <p>Let us know the suburb and type of property.</p>
              </div>
            </div>

            <div className="approach-item">
              <span>03</span>
              <div>
                <h3>Discuss the next step</h3>
                <p>We can clarify your requirements and discuss the enquiry.</p>
              </div>
            </div>

            <Link to="/contact" className="home-primary-btn">
              Contact our team
              <ArrowRight size={18} />
            </Link>

          </div>

          <div className="approach-image">
            <img
              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1100&q=85"
              alt="Construction professional working on a building project"
              loading="lazy"
            />

            <div className="approach-image-badge">
              <ShieldCheck size={27} />
              <div>
                <strong>Every project matters</strong>
                <span>Let's discuss your requirements</span>
              </div>
            </div>
          </div>

        </div>

      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="home-final-cta">

        <div className="container final-cta-content">

          <div>
            <span className="home-eyebrow">
              <span className="eyebrow-line"></span>
              LET'S TALK ABOUT YOUR PLUMBING
            </span>

            <h2>
              Have a plumbing job in mind?
              <span> Tell us what you need.</span>
            </h2>

            <p>
              Send us a WhatsApp message or call Shelea Plumbers
              to start your enquiry.
            </p>
          </div>

          <div className="final-cta-buttons">

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="home-primary-btn"
            >
              <MessageCircle size={19} />
              WhatsApp us
            </a>

            <a
              href="tel:+27729336594"
              className="home-outline-btn"
            >
              <Phone size={18} />
              Call our team
            </a>

          </div>

        </div>

      </section>

    </main>
  );
}

export default Home;
