
import { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Clock,
  ArrowRight
} from "lucide-react";
import SEO from "../../components/SEO/SEO";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    suburb: "",
    service: "",
    property: "Residential",
    message: ""
  });

  const [formError, setFormError] = useState("");

  const updateField = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));

    if (formError) {
      setFormError("");
    }
  };

  const submitEnquiry = (event) => {
    event.preventDefault();
    setFormError("");

    const cleanPhone = formData.phone.replace(/[\s()-]/g, "");

    // Basic South African phone number validation.
    const southAfricanPhone =
      /^(?:(?:\+27|27|0)[6-8][0-9]{8})$/.test(cleanPhone);

    if (!southAfricanPhone) {
      setFormError(
        "Please enter a valid South African mobile number, for example 082 123 4567."
      );
      return;
    }

    const message = `
Hello Shelea Plumbers. I would like to make a plumbing enquiry.

CUSTOMER DETAILS
Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email || "Not provided"}

PROPERTY DETAILS
Suburb / Area: ${formData.suburb}
Property Type: ${formData.property}

SERVICE REQUIRED
${formData.service}

DESCRIPTION
${formData.message}

Please let me know the next steps.
    `.trim();

    const whatsappUrl = `https://wa.me/27729336594?text=${encodeURIComponent(
      message
    )}`;

    const whatsappWindow = window.open(
      whatsappUrl,
      "_blank",
      "noopener,noreferrer"
    );

    if (!whatsappWindow) {
      setFormError(
        "Your browser blocked WhatsApp from opening. Please allow pop-ups or use the direct WhatsApp button."
      );
    }
  };

  return (
    <div className="contact-page">
      <SEO
        title="Contact a Plumber in Cape Town | Shelea Plumbers"
        description="Contact Shelea Plumbers in Cape Town by phone or WhatsApp for residential plumbing, emergency plumbing enquiries, leak detection, geyser services, commercial plumbing and new-build projects."
        path="/contact"
      />

      <section className="contact-hero">
        <div className="contact-hero-overlay"></div>

        <div className="contact-container contact-hero-content">
          <span className="contact-eyebrow">
            CONTACT SHELEA PLUMBERS
          </span>

          <h1>Let's discuss your plumbing requirements.</h1>

          <p>
            Tell us about your plumbing issue or project and
            where your property is located.
          </p>
        </div>
      </section>

      <section className="contact-main-section">
        <div className="contact-container contact-layout">
          <div className="contact-information">
            <span className="contact-eyebrow">GET IN TOUCH</span>

            <h2>Start your plumbing enquiry.</h2>

            <p>
              Contact Shelea Plumbers about residential plumbing,
              commercial properties, new-build installations and
              other plumbing requirements in Cape Town.
            </p>

            <a
              href="tel:+27729336594"
              className="contact-info-card"
            >
              <span className="contact-info-icon">
                <Phone />
              </span>

              <span>
                <small>CALL US</small>
                <strong>+27 72 933 6594</strong>
              </span>
            </a>

            <a
              href="mailto:sheleaplumbers@gmail.com"
              className="contact-info-card"
            >
              <span className="contact-info-icon">
                <Mail />
              </span>

              <span>
                <small>EMAIL US</small>
                <strong>sheleaplumbers@gmail.com</strong>
              </span>
            </a>

            <div className="contact-info-card">
              <span className="contact-info-icon">
                <MapPin />
              </span>

              <span>
                <small>SERVICE AREA</small>
                <strong>Cape Town, Western Cape</strong>
                <small>And surrounding areas</small>
              </span>
            </div>

            <div className="contact-info-card">
              <span className="contact-info-icon">
                <Clock />
              </span>

              <span>
                <small>ENQUIRIES</small>
                <strong>Contact us to discuss availability</strong>
              </span>
            </div>

            <a
              href="https://wa.me/27729336594"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-direct-whatsapp"
            >
              <MessageCircle size={19} />
              Message us directly on WhatsApp
              <ArrowRight size={17} />
            </a>
          </div>

          <div className="contact-form-card">
            <div className="contact-form-heading">
              <span className="contact-eyebrow">
                SEND AN ENQUIRY
              </span>

              <h2>What do you need help with?</h2>

              <p>
                Complete the details below. Your enquiry will open
                in WhatsApp for you to review and send.
              </p>
            </div>

            <form onSubmit={submitEnquiry}>
              <div className="contact-form-grid">
                <div className="contact-field">
                  <label htmlFor="contact-name">
                    Your name *
                  </label>

                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={formData.name}
                    onChange={updateField}
                    placeholder="Enter your name"
                    required
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-phone">
                    Phone number *
                  </label>

                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={formData.phone}
                    onChange={updateField}
                    placeholder="e.g. 082 123 4567"
                    required
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-email">
                    Email address
                  </label>

                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={updateField}
                    placeholder="Your email address"
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-suburb">
                    Property suburb / area *
                  </label>

                  <input
                    id="contact-suburb"
                    name="suburb"
                    type="text"
                    autoComplete="address-level2"
                    value={formData.suburb}
                    onChange={updateField}
                    placeholder="e.g. Kuils River"
                    required
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-property">
                    Property type *
                  </label>

                  <select
                    id="contact-property"
                    name="property"
                    value={formData.property}
                    onChange={updateField}
                    required
                  >
                    <option value="Residential">Residential</option>
                    <option value="Commercial">Commercial</option>
                    <option value="New-build / Construction">
                      New-build / Construction
                    </option>
                    <option value="Industrial">Industrial</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-service">
                    Service required *
                  </label>

                  <select
                    id="contact-service"
                    name="service"
                    value={formData.service}
                    onChange={updateField}
                    required
                  >
                    <option value="">Select a service</option>
                    <option value="General Plumbing">
                      General Plumbing
                    </option>
                    <option value="Emergency Plumbing">
                      Emergency Plumbing
                    </option>
                    <option value="Leak Detection">
                      Leak Detection
                    </option>
                    <option value="Blocked Drains">
                      Blocked Drains
                    </option>
                    <option value="Geyser Services">
                      Geyser Services
                    </option>
                    <option value="New-Build Plumbing">
                      New-Build Plumbing
                    </option>
                    <option value="Commercial Plumbing">
                      Commercial Plumbing
                    </option>
                    <option value="Other / Not sure">
                      Other / Not sure
                    </option>
                  </select>
                </div>
              </div>

              <div className="contact-field contact-message-field">
                <label htmlFor="contact-message">
                  Describe your plumbing needs *
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={updateField}
                  placeholder="Tell us what is happening, what work is required and any useful details..."
                  required
                />
              </div>

              {formError && (
                <p
                  className="contact-form-error"
                  role="alert"
                >
                  {formError}
                </p>
              )}

              <button
                type="submit"
                className="contact-submit-btn"
              >
                <MessageCircle size={18} />
                Continue to WhatsApp
                <ArrowRight size={17} />
              </button>

              <p className="contact-form-note">
                Your details will be included in a WhatsApp message
                for you to review before sending.
              </p>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
