import React , {useState} from "react";
import project1 from "./images/project1.png";
import project2 from "./images/project2.png";
import project3 from "./images/project3.png";
import project4 from "./images/project4.png";
import project5 from "./images/project5.png";
import project6 from "./images/project6.png";


    const projects = [
    {
        id: 1,
        title: "Energy Interior Design",
        category: "web",
        description:
            "A modern interior design website showcasing elegant spaces and creative decoration concepts.",
        image: project1,
        technologies: ["HTML", "CSS"],
        link: "https://salma9wahsh-svg.github.io/pro1fro-end/",
        buttonText:"View Project"
    },

    {
        id: 2,
        title: "Makeup Store",
        category: "web",
        description:
            "A clean and responsive online makeup store designed to showcase beauty products.",
        image: project2,
        technologies: ["HTML", "CSS"],
        link: "https://salma9wahsh-svg.github.io/makeup-store/",
        buttonText:"View Project"
    },

    {
        id: 3,
        title: "Auto Parts Store",
        category: "web",
        description:
            "A responsive automotive parts store with interactive JavaScript features.",
        image: project3,
        technologies: ["HTML", "CSS", "JavaScript", "Bootstrap"],
        link: "https://salma9wahsh-svg.github.io/project3/",
        buttonText:"View Project"
    },

    {
        id: 4,
        title: "Jewelry Store",
        category: "web",
        description:
            "A modern jewelry store website featuring elegant product displays and an interactive shopping experience.",
        image: project4,
        technologies: ["HTML", "JavaScript", "Tailwind CSS"],
        link: "https://salma9wahsh-svg.github.io/java-script-project/",
        buttonText:"View Project"
    },

    {
        id: 5,
        title: "Luxury Watch Store",
        category: "web",
        description:
            "A modern and responsive watch store designed to showcase premium watches with a clean interface.",
        image: project5,
        technologies: ["HTML", "Tailwind CSS"],
        link: "https://salma9wahsh-svg.github.io/tailwind-pro/",
        buttonText:"View Project"
    },

    {
        id: 6,
        title: "Dev Portfolio - Personal Site",
        category: "portfolio",
        description:
           "A fully responsive personal portfolio site built with React and bootstrap, featuring animated sections, a project showcase, skills proficiency rings, and a contact form.",
        image: project6,
        technologies: ["React", "CSS", "Bootstrap"],
        buttonText:"View Source"
        
    }
];
    function Projects() {
    const [filter , setFilter] = useState("all")
    const filteredProjects = projects.filter((project) => {
    if (filter === "all") {
        return true;
    }

    return project.category === filter;
});
    return (

        <section id="projects" className="projects-section py-5">

            <div className="container">

                {/* Section Heading */}

                <div className="text-center mb-5">

                    <p className="projects-subtitle mb-2">
                        MY WORK
                    </p>

                    <h2 className="font-weight-bold">
                        Featured Projects
                    </h2>

                    <div className="projects-line"></div>

                    <p className="projects-description mt-3">
                        A selection of projects I have built using modern
                        front-end technologies.
                    </p>

                </div>


                {/* Filter Buttons */}

                <div className="project-filter text-center mx-auto mb-5">

                   <button
    className="filter-btn active"
    onClick={() => setFilter("all")}
>
    All Projects
</button>

<button
    className="filter-btn"
    onClick={() => setFilter("web")}
>
    Web Apps
</button>

<button
    className="filter-btn"
    onClick={() => setFilter("portfolio")}
>
    Portfolio
</button>

                </div>


                {/* Projects */}

                <div className="row">

                    {/* PROJECT 1 */}

                    {filteredProjects.map((project) => (
    <div className="col-md-6 col-lg-4 mb-4" key={project.id}>

        <div className="project-card">

            <div className="project-image">

                <img
                    src={project.image}
                    alt={project.title}
                />

                <div className="project-overlay">

                    <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-light rounded-pill"
                    >
                        {project.buttonText}
                    </a>

                </div>

            </div>

            <div className="project-content">

                <h5>
                    {project.title}
                </h5>

                <p>
                    {project.description}
                </p>

                <div className="project-tech">
                    {project.technologies.join(" · ")}
                </div>

            </div>

        </div>

    </div>
))}


                    {/* PROJECT 2 */}

                    


                    {/* PROJECT 3 */}

                    


                    {/* PROJECT 4 */}
                    


                    {/*PROJECT 5*/}

                   
                    
                    {/* PROJECT 6 */}

                

                </div>
                </div>

            

        </section>

    );
}


export default Projects;