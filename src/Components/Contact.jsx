import "../styles/Contact.css"
import Footer from "./Footer";
import Header from "./Header";
import Social from "./Social";

function Contact() {
    return (
        <>
            <Header />
            <main className="contact-page">

                {/* Header */}
                <section className="contact-header">
                    <p className="section-tag">GET IN TOUCH</p>

                    <h1>
                        LET'S <span>CONNECT.</span>
                    </h1>

                    <p>
                        Have a project idea, collaboration opportunity,
                        or just want to say hello? My inbox is always open.
                    </p>
                </section>

                {/* Contact Content */}
                <section className="contact-container">

                    {/* Contact Information */}
                    <div className="contact-info">
                        <h2>Let's talk about something great.</h2>

                        <p>
                            I'm always interested in learning new things,
                            exploring opportunities, and connecting with
                            people who share similar interests.
                        </p>

                        <div className="contact-detail">
                            <span>EMAIL</span>
                            <a href="mailto:YOUR_EMAIL@example.com">
                                sahil.dev.me@gmail.com
                            </a>
                        </div>

                        <div className="contact-detail">
                            <span>LOCATION</span>
                            <p>Pune, Maharashtra, India</p>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="contact-form">
                        <h2>Send Me a Message</h2>

                        <form
                            action="https://formsubmit.co/sahil.dev.me@gmail.com"
                            method="POST"
                        >
                            <input
                                type="hidden"
                                name="_subject"
                                value="New Portfolio Contact!"
                            />

                            <input
                                type="hidden"
                                name="_captcha"
                                value="true"
                            />

                            <div className="form-group">
                                <label htmlFor="name">Your Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    placeholder="Enter your name"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="email">Your Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    placeholder="Enter your email"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="subject">Subject</label>
                                <input
                                    type="text"
                                    id="subject"
                                    name="subject"
                                    placeholder="What is this about?"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="message">Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    rows="5"
                                    placeholder="Write your message..."
                                    required
                                ></textarea>
                            </div>

                            <button type="submit">
                                SEND MESSAGE →
                            </button>
                        </form>
                    </div>

                </section>
            </main>
            <Footer />
            <Social />
        </>
    );
}

export default Contact 