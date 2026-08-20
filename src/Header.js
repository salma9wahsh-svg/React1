import React from "react";
import project1 from "./images/project1.png"
import project2 from "./images/project2.png"
import project3 from "./images/project3.png"
import project4 from "./images/project4.png"
import project5 from "./images/project5.png"
import project6 from "./images/project6.png"
import HeroCard from "./Herocard";

function Header() {
  return (
    <>
      <header>
        <nav className="navbar navbar-expand-md navbar-dark fixed-top">
          
          <div className="container">

            <a
              className="navbar-brand font-weight-bold"
              href="#home"
            >
              Portfolio
            </a>

            <button
              className="navbar-toggler"
              type="button"
              data-toggle="collapse"
              data-target="#mynavbar"
              aria-controls="mynavbar"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            <div
              className="collapse navbar-collapse"
              id="mynavbar"
            >
              
              <ul className="navbar-nav mx-auto ">

                <li className="nav-item">
                  <a className="nav-link" href="#home">
                    Home
                  </a>
                </li>

                <li className="nav-item">
                  <a className="nav-link" href="#skills">
                    Skills
                  </a>
                </li>

                <li className="nav-item">
                  <a className="nav-link" href="#projects">
                    Projects
                  </a>
                </li>

                <li className="nav-item">
                  <a className="nav-link" href="#contact">
                    Contacts
                  </a>
                </li>

              </ul>
              <div className="d-flex align-items-center">

  {/* LinkedIn */}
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

  {/* Instagram */}
  <a
    href="https://www.instagram.com/" target="blank"
    className="btn btn-outline-light rounded-circle mr-2"
  >
    <i className="fa-brands fa-instagram"></i>
  </a>

  {/* Let's Connect */}
  <a
    href="#contact"
    className="btn btn-light rounded-pill ml-5"
  >
    Let's Connect
  </a>

</div>

            </div>
          </div>

        </nav>
      </header>

     <section id="home" className="py-5 hero-section">
  <div className="container">
    <div className="row align-items-center min-vh-100">

      {/* Text */}
      <div className="col-md-6 text-center text-md-left">

        <p className="hello-text text-muted mb-2">
          Hello, I'm
        </p>

        <h1 className="font-weight-bold display-4">
          Salma
        </h1>

        <h2 className="typing-container mb-4 text-center">
  <span>Front-End Developer</span>
  <span>Full Stack Developer</span>
  <span>React Engineer</span>
</h2>

        <p className="lead mb-4">
          I build responsive and modern websites using
          HTML, CSS, JavaScript, React and Bootstrap.
        </p>

        <a
          href="#projects"
          className="btn btn-dark rounded-pill px-4 mr-2"
        >
          View Projects
        </a>

        <a
          href="#contact"
          className="btn btn-outline-dark rounded-pill px-4"
        >
          Let's Connect
        </a>

      </div>

      {/* Image */}
      <div className="col-md-6 text-center mt-5 mt-md-0">

        <HeroCard/>

      </div>

    </div>
  </div>
</section>
<hr className="divideee"/>
 <section id="skills" className="skills-section py-5">

  <div className="container">

    {/* Section Heading */}
    <div className="text-center mb-5">

      <p className="skills-subtitle mb-2">
        TECHNICAL EXPERTISE
      </p>

      <h2 className="font-weight-bold mb-2">
        Front-End Skills
      </h2>

      <div className="skills-line"></div>

      <p className="skills-description mt-4">
        The front-end technologies I use to build modern,
        responsive web experiences.
      </p>

    </div>


    {/* Skills Carousel */}

    <div
      id="skillsCarousel"
      className="carousel slide"
      data-ride="carousel"
    >

      <div className="carousel-inner">


        {/* ================= FIRST SLIDE ================= */}

        <div className="carousel-item active">

          <div className="row justify-content-center">


            {/* HTML */}
            <div className="col-6 col-md-3 text-center mb-4">

              <div className="skill-circle">

                <svg viewBox="0 0 120 120">

                  <circle
                    className="circle-bg"
                    cx="60"
                    cy="60"
                    r="50"
                  />

                  <circle
                    className="circle-progress html-progress"
                    cx="60"
                    cy="60"
                    r="50"
                  />

                </svg>

                <span>95%</span>

              </div>

              <h5 className="skill-name mt-3">
                HTML5
              </h5>

            </div>


            {/* CSS */}
            <div className="col-6 col-md-3 text-center mb-4">

              <div className="skill-circle">

                <svg viewBox="0 0 120 120">

                  <circle
                    className="circle-bg"
                    cx="60"
                    cy="60"
                    r="50"
                  />

                  <circle
                    className="circle-progress css-progress"
                    cx="60"
                    cy="60"
                    r="50"
                  />

                </svg>

                <span>90%</span>

              </div>

              <h5 className="skill-name mt-3">
                CSS3
              </h5>

            </div>


            {/* JavaScript */}
            <div className="col-6 col-md-3 text-center mb-4">

              <div className="skill-circle">

                <svg viewBox="0 0 120 120">

                  <circle
                    className="circle-bg"
                    cx="60"
                    cy="60"
                    r="50"
                  />

                  <circle
                    className="circle-progress js-progress"
                    cx="60"
                    cy="60"
                    r="50"
                  />

                </svg>

                <span>85%</span>

              </div>

              <h5 className="skill-name mt-3">
                JavaScript
              </h5>

            </div>


            {/* React */}
            <div className="col-6 col-md-3 text-center mb-4">

              <div className="skill-circle">

                <svg viewBox="0 0 120 120">

                  <circle
                    className="circle-bg"
                    cx="60"
                    cy="60"
                    r="50"
                  />

                  <circle
                    className="circle-progress react-progress"
                    cx="60"
                    cy="60"
                    r="50"
                  />

                </svg>

                <span>85%</span>

              </div>

              <h5 className="skill-name mt-3">
                React.js
              </h5>

            </div>

          </div>

        </div>


        {/* ================= SECOND SLIDE ================= */}

        <div className="carousel-item">

          <div className="row justify-content-center">
{/* Tailwind */}
            <div className="col-6 col-md-3 text-center mb-4">

              <div className="skill-circle">

                <svg viewBox="0 0 120 120">

                  <circle
                    className="circle-bg"
                    cx="60"
                    cy="60"
                    r="50"
                  />

                  <circle
                    className="circle-progress tailwind-progress"
                    cx="60"
                    cy="60"
                    r="50"
                  />

                </svg>

                <span>88%</span>

              </div>

              <h5 className="skill-name mt-3">
                Tailwind CSS
              </h5>

            </div>


            {/* Bootstrap */}
            <div className="col-6 col-md-3 text-center mb-4">

              <div className="skill-circle">

                <svg viewBox="0 0 120 120">

                  <circle
                    className="circle-bg"
                    cx="60"
                    cy="60"
                    r="50"
                  />

                  <circle
                    className="circle-progress bootstrap-progress"
                    cx="60"
                    cy="60"
                    r="50"
                  />

                </svg>

                <span>80%</span>

              </div>

              <h5 className="skill-name mt-3">
                Bootstrap
              </h5>

            </div>

          </div>

        </div>

      </div>


      {/* LEFT ARROW */}

      <a
        className="carousel-control-prev"
        href="#skillsCarousel"
        role="button"
        data-slide="prev"
      >

        <span
          className="carousel-control-prev-icon"
          aria-hidden="true"
        ></span>

        <span className="sr-only">
          Previous
        </span>

      </a>


      {/* RIGHT ARROW */}

      <a
        className="carousel-control-next"
        href="#skillsCarousel"
        role="button"
        data-slide="next"
      >

        <span
          className="carousel-control-next-icon"
          aria-hidden="true"
        ></span>

        <span className="sr-only">
          Next
        </span>

      </a>


      {/* DOTS */}

      <ol className="carousel-indicators">

        <li
          data-target="#skillsCarousel"
          data-slide-to="0"
          className="active"
        ></li>

        <li
          data-target="#skillsCarousel"
          data-slide-to="1"
        ></li>

      </ol>

    </div>

  </div>

</section>



    </>
  );
}

export default Header;