import '../styles/Display.css'

const projects = [
    {
        id: 1,
        number: '01',
        title: 'Portfolio Website',
        description:
            'A personal developer portfolio built to showcase my skills, projects, education and journey as a software developer.',
        technologies: ['React', 'JavaScript', 'CSS', 'Vite'],
        github: 'https://github.com/byteSize-del/My-Portfolio',
        demo: '#'
    },
    {
        id: 2,
        number: '02',
        title: 'AI GitHub Profile Maker',
        description:
            'AI GitHub Profile Maker is a full-stack application that generates polished GitHub profile README files from a username and profile preferences.',
        technologies: ['React', 'Vite', 'NodeJs', 'Express', 'Supabase'],
        github: 'https://github.com/byteSize-del/-ai-github-profile-maker',
        demo: 'https://profileforge-ai.vercel.app/'
    }
];

function Display(){
    return(
         <main className="projects-page">

            {/* Header */}
            <section className="projects-header">
                <p className="section-tag">MY WORK</p>

                <h1>
                    SELECTED <span>PROJECTS.</span>
                </h1>

                <p>
                    Here are some projects I've built while learning,
                    experimenting and exploring software development.
                </p>
            </section>

            {/* Project Cards */}
            <section className="projects-grid">

                {projects.map((project) => (
                    <article className="project-card" key={project.id}>

                        <div className="project-top">
                            <span>{project.number} / PROJECT</span>
                            <span className="project-arrow">↗</span>
                        </div>

                        <h2>{project.title}</h2>

                        <p className="project-description">
                            {project.description}
                        </p>

                        <div className="project-tech">
                            {project.technologies.map((tech) => (
                                <span key={tech}>{tech}</span>
                            ))}
                        </div>

                        <div className="project-links">
                            <a
                                href={project.github}
                                target="_blank"
                                rel="noreferrer"
                            >
                                GitHub ↗
                            </a>

                            {project.demo !== '#' && (
                                <a
                                    href={project.demo}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    Live Demo ↗
                                </a>
                            )}
                        </div>

                    </article>
                ))}

            </section>

            {/* Bottom Message */}
            <section className="projects-footer">
                <h2>MORE PROJECTS <span>COMING SOON.</span></h2>
                <p>
                    Always learning. Always building.
                </p>

                <a
                    href="https://github.com/byteSize-del"
                    target="_blank"
                    rel="noreferrer"
                >
                    Explore My GitHub →
                </a>
            </section>

        </main>
    );
}

export default Display