import React from "react";
import "./ContactContent.css";

const ContactContent = () => {
  return (
    <section className="contact-section">
      
      {/* TITLE */}
      <h2 className="contact-title">Get i Touch</h2>

      {/* CONTACT INFO */}
      <div className="contact-info">

        {/* LEFT */}
        <div className="info-box">
          <div className="icon">📍</div>
          <div>
            <h4>Visit us</h4>
            <p><strong>AIKYA VIDYA - Hare Krishna Movement.</strong></p>
            <p>MLA Colony, Road No -12, Banjara Hills, Hyderabad - 500034.</p>
          </div>
        </div>

        {/* RIGHT */}
        <div className="info-group">
          <div className="info-box">
            <div className="icon">✉️</div>
            <div>
              <h4>Mail us</h4>
              <p>connect@aikyavidya.org</p>
              <p>aikyavidya@hkmhyderabad.org</p>
            </div>
          </div>

          <div className="info-box">
            <div className="icon">📞</div>
            <div>
              <h4>Call us</h4>
              <p>+91 73868 98991</p>
              <p>+91 89190 35202</p>
            </div>
          </div>
        </div>

      </div>

      {/* FORM CARD */}
      <div className="contact-card">
        <h3>Leave a Reply</h3>
        <p className="subtitle">
          Your email address will not be published. Required fields are marked *
        </p>

        <form className="contact-form">
          <div className="row">
            <input type="text" placeholder="Your Name *" />
            <input type="email" placeholder="Your Email *" />
          </div>

          <input type="text" placeholder="Website" />

          <textarea placeholder="Message..." rows="5"></textarea>

          <button type="submit">SEND A MESSAGE</button>
        </form>
      </div>

      {/* MAP */}
      <div className="map">
        <iframe
          title="map"
          src="https://maps.google.com/maps?q=Hare%20Krishna%20Golden%20Temple&t=m&z=12&output=embed"
        ></iframe>
      </div>

    </section>
  );
};

export default ContactContent;