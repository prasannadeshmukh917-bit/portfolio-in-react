function Contact() {
    return (
        <section className="contact" id="contact">
                <h2 className="section-title">Contact Me</h2>
                <p className="section-subtitle">Let’s work together</p>

                <div className="contact-container">
                    <div className="contact-info">
                    <h3>Get in Touch</h3>
                    <p>Feel free to reach out for projects, collaborations, or any queries.</p>

                    <div className="info-item">pd8195426@gmail.com</div>
                    <div className="info-item">📱 83799 88658</div>
                    <div className="info-item">📍 India</div>
                    </div>

                    <form  className="contact-form" name="contact" netlify>
                <p>
                    <label>Name <input type="text" name="name" /></label>
                </p>
                <p>
                    <label>Email <input type="email" name="email" /></label>
                </p>
                <p>
                    <label>Message <textarea rows="5" placeholder="Your Message"  name="message" required></textarea></label>
                </p>
                <p>
                    <button class="btn primary" type="submit">Send</button>
                </p>
                </form>

                </div>
        </section>
    )
}

export default Contact