function Contact() {
  return (
    <div className="page-container contact-page">
      <div className="page-heading">
        <p className="tag">CONTACT US</p>
        <h1>Get in Touch</h1>
        <p>Send feedback, suggestions, or project-related questions.</p>
      </div>

      <div className="contact-card">
        <form className="auth-form">
          <input type="text" placeholder="Your name" required />
          <input type="email" placeholder="Your email" required />
          <textarea placeholder="Write your message" rows="6" required />
          <button type="submit">Send Message</button>
        </form>
      </div>
    </div>
  );
}

export default Contact;