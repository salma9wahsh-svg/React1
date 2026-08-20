import React, { useState } from "react";
import download from "./images/download.jpeg"

function Contact() {
    const [messageSent, setMessageSent] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();

        setMessageSent(true);
    };

    return (
        <section className="contact-section py-5" id="contact">

            {/* Section Title */}
            <div className="text-center mb-5">
                <p className="say-hello">Say Hello</p>

                <h2 className="contact-title">
                    Get In Touch
                </h2>

                <hr className="contact-line" />

                <p className="contact-intro">
                    Open to freelance projects, internships, and full-time
                    opportunities. Let's build something great together.
                </p>
            </div>


            {/* Contact Content */}
            <div className="container">

                <div className="row g-5 align-items-start">

                    {/* LEFT SIDE */}
                    <div className="col-12 col-lg-5">

                        <div className="contact-info">

                            <div className="profile-info">

                                <img
                                    src={download}
                                    alt="Salma Yasser"
                                    className="profile-image"
                                />

                                <div>
                                    <h3>Salma Yasser</h3>
                                    <p>Full Stack Developer</p>
                                </div>

                            </div>


                            <p className="profile-description">
                                Full Stack Developer based in Egypt. I love
                                building elegant, responsive web applications,
                                and I am always open to new opportunities.
                            </p>


                            {/* Location */}
                            <div className="info-item">
                                <i className="bi bi-geo-alt"></i>

                                <div>
                                    <span>Location</span>
                                    <p>Cairo, Egypt</p>
                                </div>
                            </div>


                            {/* Email */}
                            <div className="info-item">
                                <i className="bi bi-envelope"></i>

                                <div>
                                    <span>Email</span>
                                    <p>salma@example.com</p>
                                </div>
                            </div>


                            {/* Focus */}
                            <div className="info-item">
                                <i className="bi bi-briefcase"></i>

                                <div>
                                    <span>Focus</span>
                                    <p>Front-End Development</p>
                                </div>
                            </div>

                        </div>

                    </div>


                    {/* RIGHT SIDE */}
                    <div className="col-12 col-lg-5 mx-auto">

                        <div className="contact-form">

    {!messageSent ? (

        <>
            <h3>Send a Message</h3>

            <form onSubmit={handleSubmit}>

                <div className="row">

                    <div className="col-12 col-md-6 mb-3">
                        <label>First Name</label>

                        <input
                            type="text"
                            className="form-control"
                            placeholder="First Name"
                            required
                        />
                    </div>

                    <div className="col-12 col-md-6 mb-3">
                        <label>Last Name</label>

                        <input
                            type="text"
                            className="form-control"
                            placeholder="Last Name"
                            required
                        />
                    </div>

                </div>

                <div className="mb-3">
                    <label>Email Address</label>

                    <input
                        type="email"
                        className="form-control"
                        placeholder="Email Address"
                        required
                    />
                </div>

                <div className="mb-3">
                    <label>Phone Number</label>

                    <input
                        type="tel"
                        className="form-control"
                        placeholder="Phone Number"
                    />
                </div>

                <div className="mb-3">
                    <label>Your Message</label>

                    <textarea
                        className="form-control"
                        rows="4"
                        placeholder="Your Message"
                        required
                    ></textarea>
                </div>

                <button
                    type="submit"
                    className="btn send-message-btn"
                >
                    Send Message
                </button>

            </form>
        </>

    ) : (

        <div className="message-success">

            <div className="success-icon">
                ✓
            </div>

            <h3>
                Message sent successfully!
            </h3>

            <p>
                I will contact you soon.
            </p>

        </div>

    )}

</div>

                    </div>

                </div>

            </div>

        </section>
    );
}

export default Contact;