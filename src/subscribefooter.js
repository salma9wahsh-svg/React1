import React from "react";

function SubscribeFooter() {
    return (
        <footer className="subscribe-footer">

            {/* Subscribe Section */}
            <div className="subscribe-section">

                <div className="container">

                    <div className="row align-items-center">

                        {/* Left */}
                        <div className="col-12 col-lg-6">

                            <h2>Stay Updated</h2>

                            <p>
                                Subscribe to see my latest projects and articles.
                            </p>

                        </div>


                        {/* Right */}
                        <div className="col-12 col-lg-6">

                            <form className="subscribe-form">

                                <input
                                    type="email"
                                    className="form-control"
                                    placeholder="Enter your email"
                                />

                                <button type="submit">
                                    Subscribe
                                </button>

                            </form>

                        </div>

                    </div>

                </div>

            </div>


            {/* Footer Main */}
            <div className="footer-main">

                <div className="container">

                    <div className="row">

                        {/* Portfolio */}
                        <div className="col-12 col-md-4">

                            <h3>Portfolio</h3>

                            <p>
                                Full Stack Developer building beautiful,
                                responsive web experiences with modern
                                front-end technologies.
                            </p>


                            <div className="footer-social">

                                <a
                               href="https://www.linkedin.com/login/ar/" target="blank"
                               className="btn btn-outline-light rounded-circle mr-2"
                                                 >
                                            <i className="fa-brands fa-linkedin"></i>
                                              </a>

                               {/* Facebook */}
  <a
    href="https://web.facebook.com/salma.y.mohamed.5?locale=ar_AR" target="blank"
    className="btn btn-outline-light rounded-circle mr-2"
  >
    <i className="fa-brands fa-facebook"></i>
  </a>

                                 {/* GitHub */}
  <a
    href="https://github.com/salma9wahsh-svg" target="blank"
    className="btn btn-outline-light rounded-circle mr-2"
  >
    <i className="fa-brands fa-github"></i>
  </a>

                                <a
    href="https://www.instagram.com/" target="blank"
    className="btn btn-outline-light rounded-circle mr-2"
  >
    <i className="fa-brands fa-instagram"></i>
  </a>


                            </div>

                        </div>


                        {/* Navigation */}
                        <div className="col-12 col-md-4">

                            <h3>Navigation</h3>

                            <div className="footer-links">

                                <a href="#home">Home</a>

                                <a href="#skills">Skills</a>

                                <a href="#projects">Projects</a>

                                <a href="#contact">Contact</a>

                            </div>

                        </div>


                        {/* What I Do */}
                        <div className="col-12 col-md-4">

                            <h3>What I Do</h3>

                            <div className="footer-services">

                                <p>Front-end development</p>

                                <p>Responsive web design</p>

                                <p>React and Tailwind projects</p>

                                <p>UI/UX implementation</p>

                                <p>Component architecture</p>

                            </div>

                        </div>

                    </div>


                    {/* Bottom */}
                    <hr className="footer-divider divideee" />

                    <div className="copyright text-center">

                        © 2025 Salma Yasser — All rights reserved.

                    </div>

                </div>
                </div>

        </footer>
    );
}

export default SubscribeFooter;