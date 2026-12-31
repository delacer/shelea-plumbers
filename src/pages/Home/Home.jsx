
import { Link } from "react-router-dom";
import { useEffect, useRef } from "react";

import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Droplets,
  House,
  Building2,
  Wrench,
  PhoneCall,
  MessageCircle,
  ShieldCheck,
  MapPin,
  AlertTriangle,
  HardHat,
} from "lucide-react";

import SEO from "../../components/SEO/SEO";
import "./Home.css";

const phoneNumber = "27729336594";
const displayPhone = "+27 72 933 6594";

const emergencyMessage =
  "Hello Shelea Plumbers, I have a plumbing emergency and need assistance. My suburb is:";

const quoteMessage =
  "Hello Shelea Plumbers, I would like to request a plumbing quotation. My requirements and suburb are:";

const emergencyWhatsApp =
  `https://wa.me/${phoneNumber}?text=${encodeURIComponent(emergencyMessage)}`;

const quoteWhatsApp =
  `https://wa.me/${phoneNumber}?text=${encodeURIComponent(quoteMessage)}`;

const services = [
  {
    number: "01",
    title: "Emergency Plumbing",
    description:
      "Urgent plumbing enquiries involving burst pipes, unexpected leaks and other plumbing emergencies in Cape Town.",
    video: "/videos/emergency-plumbing.mp4",
    link: "/services/emergency-plumbing",
    urgent: true,
  },
  {
    number: "02",
    title: "Leak Detection",
    description:
      "Investigate visible leaks and plumbing problems that could cause damage to your Cape Town property.",
    video: "/videos/leak-detection.mp4",
    link: "/services/leak-detection",
  },
  {
    number: "03",
    title: "Blocked Drains",
    description:
      "Get assistance with blocked sinks, slow drains and recurring drainage problems.",
    video: "/videos/blocked-drains.mp4",
    link: "/services/blocked-drains",
  },
  {
    number: "04",
    title: "Geyser Services",
    description:
      "Plumbing assistance with geyser-related problems, hot-water systems and connections.",
    video: "/videos/geyser-services.mp4",
    link: "/services/geyser-services",
  },
  {
    number: "05",
    title: "General Plumbing",
    description:
      "Plumbing repairs, maintenance and installations for residential and commercial properties.",
    video: "/videos/general-plumbing.mp4",
    link: "/services/general-plumbing",
  },
  {
    number: "06",
    title: "New-Build Plumbing",
    description:
      "Discuss plumbing installations and requirements for newly constructed houses and building projects.",
    video: "/videos/new-build-plumbing.mp4",
    link: "/services/new-build-plumbing",
  },
  {
    number: "07",
    title: "Commercial Plumbing",
    description:
      "Plumbing services and installation enquiries for offices, shops and commercial premises.",
    video: "/videos/commercial-plumbing.mp4",
    link: "/services/commercial-plumbing",
  },
];

const northernSuburbs = [
  "Bellville",
  "Parow",
  "Goodwood",
  "Durbanville",
  "Brackenfell",
  "Kraaifontein",
  "Kuils River",
  "Edgemead",
];

const southernSuburbs = [
  "Claremont",
  "Rondebosch",
  "Newlands",
  "Wynberg",
  "Kenilworth",
  "Plumstead",
  "Constantia",
  "Tokai",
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
        title="Emergency Plumber in Cape Town | Shelea Plumbers"
        description="Looking for an emergency plumber in Cape Town? Contact Shelea Plumbers for plumbing assistance, leak detection, blocked drains, geyser services, residential plumbing and commercial installations. Call or WhatsApp today."
      />

      {/* =====================================
          EMERGENCY HERO
      ====================================== */}

      <section className="home-hero" id="home">
        <div className="home-hero-overlay" />

        <div className="container home-hero-content">
          <div className="home-hero-text">
            <div className="emergency-status">
              <span className="emergency-status-dot" />
              URGENT PLUMBING ASSISTANCE
            </div>

            <span className="home-eyebrow">
              CAPE TOWN PLUMBING SPECIALISTS
            </span>

            <h1>
              EMERGENCY PLUMBER IN CAPE TOWN?
              <span> DON'T WAIT. CALL NOW.</span>
            </h1>

            <p>
              Burst pipe? Water leaking? Blocked drain?
              Don't let a plumbing problem get worse.
              Contact Shelea Plumbers to discuss your emergency
              and the assistance you need.
            </p>

            <div className="hero-buttons">
              <a
                href="tel:+27729336594"
                className="emergency-call-btn"
                aria-label={`Call Shelea Plumbers on ${displayPhone}`}
              >
                <PhoneCall size={23} />

                <span>
                  <small>NEED A PLUMBER NOW?</small>
                  <strong>CALL {displayPhone}</strong>
                </span>

                <ArrowUpRight size={21} />
              </a>

              <a
                href={quoteWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-whatsapp-btn"
              >
                <MessageCircle size={21} />
                REQUEST A QUOTE
                <ArrowUpRight size={18} />
              </a>
            </div>

            <div className="hero-assurance">
              <div>
                <PhoneCall size={19} />
                <span>Direct phone enquiries</span>
              </div>

              <div>
                <MapPin size={19} />
                <span>Cape Town coverage</span>
              </div>

              <div>
                <ShieldCheck size={19} />
                <span>Residential & commercial</span>
              </div>
            </div>
          </div>

          <div className="hero-emergency-card">
            <div className="hero-card-icon">
              <AlertTriangle size={29} />
            </div>

            <span className="hero-card-label">
              PLUMBING PROBLEM?
            </span>

            <h2>
              Every minute matters when water is leaking.
            </h2>

            <p>
              Contact us immediately to discuss the problem
              and the assistance you require.
            </p>

            <a href="tel:+27729336594">
              <PhoneCall size={18} />
              Speak to Shelea Plumbers
            </a>

            <div className="hero-card-availability">
              <span className="availability-dot" />
              Call or WhatsApp for assistance
            </div>
          </div>
        </div>

        <div className="hero-bottom-bar">
          <div className="container hero-bottom-content">
            <span>EMERGENCY PLUMBING</span>
            <span>RESIDENTIAL & COMMERCIAL</span>
            <span>CAPE TOWN & SURROUNDING AREAS</span>
          </div>
        </div>
      </section>

      {/* =====================================
          EMERGENCY PROBLEMS
      ====================================== */}

      <section className="emergency-problems section-padding">
        <div className="container">
          <div className="home-section-heading">
            <span className="home-eyebrow">
              WHEN YOU NEED HELP
            </span>

            <h2>
              Plumbing problems shouldn't be ignored.
            </h2>

            <p>
              Some plumbing problems require immediate attention.
              Tell us what is happening so we can discuss the
              appropriate next step.
            </p>
          </div>

          <div className="emergency-problem-grid">
            <article className="emergency-problem-card">
              <div className="problem-icon">
                <Droplets size={27} />
              </div>

              <h3>Burst Pipes</h3>

              <p>
                Unexpected pipe bursts and water escaping
                into your property.
              </p>

              <a
                href={emergencyWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
              >
                Get assistance <ArrowRight size={16} />
              </a>
            </article>

            <article className="emergency-problem-card">
              <div className="problem-icon">
                <AlertTriangle size={27} />
              </div>

              <h3>Water Leaks</h3>

              <p>
                Visible leaks, dripping connections and
                plumbing faults.
              </p>

              <a
                href={emergencyWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
              >
                Get assistance <ArrowRight size={16} />
              </a>
            </article>

            <article className="emergency-problem-card">
              <div className="problem-icon">
                <Wrench size={27} />
              </div>

              <h3>Blocked Drains</h3>

              <p>
                Blocked sinks, slow drainage and
                recurring drainage problems.
              </p>

              <Link to="/services/blocked-drains">
                Explore service <ArrowRight size={16} />
              </Link>
            </article>

            <article className="emergency-problem-card">
              <div className="problem-icon">
                <Droplets size={27} />
              </div>

              <h3>Geyser Problems</h3>

              <p>
                Hot-water issues and geyser-related
                plumbing enquiries.
              </p>

              <Link to="/services/geyser-services">
                Explore service <ArrowRight size={16} />
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* =====================================
          URGENT CALL BANNER
      ====================================== */}

      <section className="urgent-banner">
        <div className="container urgent-banner-content">
          <div>
            <span>DON'T LET A PLUMBING PROBLEM GET WORSE</span>

            <h2>
              Need a plumber? Let's talk now.
            </h2>

            <p>
              Call directly or send us a WhatsApp message.
            </p>
          </div>

          <div className="urgent-banner-actions">
            <a
              href="tel:+27729336594"
              className="urgent-banner-call"
            >
              <PhoneCall size={20} />
              CALL NOW
            </a>

            <a
              href={emergencyWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="urgent-banner-whatsapp"
            >
              <MessageCircle size={20} />
              WHATSAPP
            </a>
          </div>
        </div>
      </section>

      {/* =====================================
          SERVICES
      ====================================== */}

      <section className="home-services section-padding">
        <div className="container">
          <div className="home-section-heading">
            <span className="home-eyebrow">
              OUR PLUMBING SERVICES
            </span>

            <h2>
              Plumbing solutions for homes, businesses and building projects.
            </h2>

            <p>
              Explore our plumbing services in Cape Town and contact
              us to discuss your requirements.
            </p>
          </div>

          <div className="home-services-grid">
            {services.map((service) => (
              <article
                className={`home-service-card ${
                  service.urgent ? "urgent-service-card" : ""
                }`}
                key={service.number}
              >
                <Link
                  to={service.link}
                  className="service-image"
                  aria-label={`Learn about ${service.title}`}
                >
                  <ServiceVideo
                    src={service.video}
                    title={service.title}
                  />

                  <span className="service-number">
                    {service.number}
                  </span>

                  {service.urgent && (
                    <span className="service-urgent-label">
                      EMERGENCY SERVICE
                    </span>
                  )}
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
              Explore all plumbing services
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================
          CUSTOMER TYPES
      ====================================== */}

      <section className="home-customers section-padding">
        <div className="container">
          <div className="home-section-heading">
            <span className="home-eyebrow">
              WHO WE HELP
            </span>

            <h2>
              Plumbing support for every type of project.
            </h2>

            <p>
              From household plumbing problems to larger
              construction and commercial projects in Cape Town.
            </p>
          </div>

          <div className="customer-cards">
            <article className="customer-card">
              <div className="customer-icon">
                <House size={27} />
              </div>

              <h3>Homeowners</h3>

              <p>
                Household plumbing repairs, bathroom and
                kitchen installations, geyser enquiries
                and general plumbing.
              </p>

              <Link
                to="/services/general-plumbing"
                className="home-text-link"
              >
                Residential plumbing
                <ArrowRight size={17} />
              </Link>
            </article>

            <article className="customer-card">
              <div className="customer-icon">
                <HardHat size={27} />
              </div>

              <h3>Builders & Developers</h3>

              <p>
                Plumbing installations for newly constructed
                houses, developments and construction projects.
              </p>

              <Link
                to="/services/new-build-plumbing"
                className="home-text-link"
              >
                Discuss a project
                <ArrowRight size={17} />
              </Link>
            </article>

            <article className="customer-card">
              <div className="customer-icon">
                <Building2 size={27} />
              </div>

              <h3>Business Owners</h3>

              <p>
                Commercial plumbing enquiries for offices,
                shops and other business premises.
              </p>

              <Link
                to="/services/commercial-plumbing"
                className="home-text-link"
              >
                Commercial plumbing
                <ArrowRight size={17} />
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* =====================================
          SERVICE AREAS
      ====================================== */}

      <section className="home-service-areas section-padding">
        <div className="container">
          <div className="home-section-heading">
            <span className="home-eyebrow">
              WHERE WE OPERATE
            </span>

            <h2>
              Your local plumbing service across Cape Town.
            </h2>

            <p>
              We accept plumbing enquiries across the Northern
              and Southern Suburbs of Cape Town.
            </p>
          </div>

          <div className="service-areas-grid">
            <article className="service-area-card">
              <div className="service-area-icon">
                <MapPin size={27} />
              </div>

              <span className="service-area-label">
                CAPE TOWN
              </span>

              <h3>Northern Suburbs</h3>

              <div className="service-area-suburbs">
                {northernSuburbs.map((suburb) => (
                  <span key={suburb}>
                    <CheckCircle2 size={15} />
                    {suburb}
                  </span>
                ))}
              </div>

              <Link
                to="/areas/northern-suburbs"
                className="home-text-link"
              >
                Northern Suburbs coverage
                <ArrowRight size={18} />
              </Link>
            </article>

            <article className="service-area-card">
              <div className="service-area-icon">
                <MapPin size={27} />
              </div>

              <span className="service-area-label">
                CAPE TOWN
              </span>

              <h3>Southern Suburbs</h3>

              <div className="service-area-suburbs">
                {southernSuburbs.map((suburb) => (
                  <span key={suburb}>
                    <CheckCircle2 size={15} />
                    {suburb}
                  </span>
                ))}
              </div>

              <Link
                to="/areas/southern-suburbs"
                className="home-text-link"
              >
                Southern Suburbs coverage
                <ArrowRight size={18} />
              </Link>
            </article>
          </div>

          <div className="service-areas-bottom">
            <p>
              Not sure whether we cover your suburb?
              Ask us about service availability.
            </p>

            <a
              href={quoteWhatsApp}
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

      {/* =====================================
          HOW TO GET HELP
      ====================================== */}

      <section className="home-approach section-padding">
        <div className="container approach-grid">
          <div className="approach-content">
            <span className="home-eyebrow">
              GET STARTED
            </span>

            <h2>
              Getting plumbing assistance starts with one call.
            </h2>

            <p>
              Give us the information we need to understand
              your plumbing problem or project.
            </p>

            <div className="approach-item">
              <span>01</span>

              <div>
                <h3>Tell us what's happening</h3>

                <p>
                  Describe your plumbing problem or
                  installation requirements.
                </p>
              </div>
            </div>

            <div className="approach-item">
              <span>02</span>

              <div>
                <h3>Share your location</h3>

                <p>
                  Tell us your suburb and property type.
                </p>
              </div>
            </div>

            <div className="approach-item">
              <span>03</span>

              <div>
                <h3>Discuss the next step</h3>

                <p>
                  Our team can discuss your requirements
                  and the appropriate next step.
                </p>
              </div>
            </div>

            <a
              href="tel:+27729336594"
              className="emergency-call-btn approach-call-btn"
            >
              <PhoneCall size={20} />
              CALL SHELEA PLUMBERS
              <ArrowRight size={18} />
            </a>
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

      {/* =====================================
          FINAL EMERGENCY CTA
      ====================================== */}

      <section className="home-final-cta">
        <div className="container final-cta-content">
          <div>
            <span className="final-cta-eyebrow">
              <span className="final-cta-pulse" />
              SHELEA PLUMBERS · CAPE TOWN
            </span>

            <h2>
              Don't wait for a plumbing problem to get worse.
              <span> Get in touch now.</span>
            </h2>

            <p>
              For emergency plumbing assistance or a quotation
              for your next project, contact our team.
            </p>

            <strong className="final-phone-number">
              {displayPhone}
            </strong>
          </div>

          <div className="final-cta-buttons">
            <a
              href="tel:+27729336594"
              className="final-call-btn"
            >
              <PhoneCall size={21} />
              CALL NOW
            </a>

            <a
              href={quoteWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="final-whatsapp-btn"
            >
              <MessageCircle size={21} />
              REQUEST A QUOTE
            </a>
          </div>
        </div>
      </section>

      {/* =====================================
          MOBILE STICKY CONTACT BAR
      ====================================== */}

      <div className="mobile-contact-bar">
        <a
          href="tel:+27729336594"
          className="mobile-call-btn"
          aria-label="Call Shelea Plumbers"
        >
          <PhoneCall size={21} />
          <span>CALL NOW</span>
        </a>

        <a
          href={emergencyWhatsApp}
          target="_blank"
          rel="noopener noreferrer"
          className="mobile-whatsapp-btn"
          aria-label="WhatsApp Shelea Plumbers"
        >
          <MessageCircle size={21} />
          <span>WHATSAPP</span>
        </a>
      </div>
    </main>
  );
}

export default Home;
