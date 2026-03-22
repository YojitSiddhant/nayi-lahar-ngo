import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { PageShell, SectionIntro } from "../components";
import { contactInfo } from "../site-data";

export default function ContactPage() {
  return (
    <PageShell>
      <section className="section-block contact-block contact-section">
        <SectionIntro
          eyebrow="Contact Us"
          title="We would love to hear from you."
          body="Use this page for school partnerships, volunteer interest, donor outreach, and general communication."
        />
        <div className="contact-grid contact-grid-premium">
          <article className="contact-card contact-card-address">
            <span className="contact-icon" aria-hidden="true">
              <FiMapPin />
            </span>
            <p className="contact-label">Visit Us</p>
            <h3>Address</h3>
            <p className="contact-detail">{contactInfo.address}</p>
            <p className="contact-helper">
              For meetings, school outreach, and local coordination.
            </p>
          </article>
          <article className="contact-card contact-card-compact">
            <span className="contact-icon" aria-hidden="true">
              <FiPhone />
            </span>
            <p className="contact-label">Call Us</p>
            <h3>Phone</h3>
            {contactInfo.phones.map((phone) => (
              <a className="contact-link" href={`tel:${phone.replace(/\s+/g, "")}`} key={phone}>
                {phone}
              </a>
            ))}
            <p className="contact-helper">Best for quick questions and direct follow-up.</p>
          </article>
          <article className="contact-card contact-card-compact">
            <span className="contact-icon" aria-hidden="true">
              <FiMail />
            </span>
            <p className="contact-label">Write To Us</p>
            <h3>Email</h3>
            <a className="contact-link" href={`mailto:${contactInfo.email}`}>
              {contactInfo.email}
            </a>
            <p className="contact-helper">
              Ideal for partnership discussions, donations, and detailed queries.
            </p>
          </article>
        </div>
      </section>
    </PageShell>
  );
}
