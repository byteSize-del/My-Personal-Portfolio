
import '../styles/Project.css';
import Display from './Display';
import Footer from './Footer';
import Header from './Header';
import Social from './Social';

function Projects() {
    return (
        <>
            <Header />
            <section className="projects-container">
                <div className="projects-heading">
                    <h1>MY PROJECTS</h1>
                    <p>Dropping my projects soon...</p>
                </div>
            </section>
            {/* <Display/> */}
            <Footer />
            <Social />
        </>
    );
}

export default Projects;
