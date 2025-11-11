import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaGithub, FaLinkedin, FaTwitter, FaDribbble } from 'react-icons/fa';
import './Contact.css';
import type { PersonalInfo } from '../types';

const Contact = ({ personalInfo }: { personalInfo: PersonalInfo }) => {
  return (
    <section id="contact" className="section">
      <div className="container">
        <h2 className="section-title">Travaillons ensemble</h2>
        <p className="section-subtitle">
          Vous avez un projet en tête ? N'hésitez pas à me contacter !
        </p>
        
        <div className="contact-content">
          <div className="contact-info">
            <div className="contact-item">
              <div className="contact-icon">
                <FaEnvelope />
              </div>
              <div>
                <div className="contact-label">Email</div>
                <a href={`mailto:${personalInfo.email}`} className="contact-value">
                  {personalInfo.email}
                </a>
              </div>
            </div>
            
            <div className="contact-item">
              <div className="contact-icon">
                <FaPhone />
              </div>
              <div>
                <div className="contact-label">Téléphone</div>
                <a href={`tel:${personalInfo.phone}`} className="contact-value">
                  {personalInfo.phone}
                </a>
              </div>
            </div>
            
            <div className="contact-item">
              <div className="contact-icon">
                <FaMapMarkerAlt />
              </div>
              <div>
                <div className="contact-label">Localisation</div>
                <div className="contact-value">{personalInfo.location}</div>
              </div>
            </div>
          </div>

          <div className="social-links">
            <a href={personalInfo.social.github} className="social-link">
              <FaGithub />
            </a>
            <a href={personalInfo.social.linkedin} className="social-link">
              <FaLinkedin />
            </a>
            <a href={personalInfo.social.twitter} className="social-link">
              <FaTwitter />
            </a>
            <a href={personalInfo.social.dribbble} className="social-link">
              <FaDribbble />
            </a>
          </div>
        </div>
      </div>

    </section>
  );
};

export default Contact;