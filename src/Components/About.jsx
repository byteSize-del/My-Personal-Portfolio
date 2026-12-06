import Header from './Header';
import Footer from './Footer';
import Social from './Social';
import '../styles/About.css';

function About() {
    return (
        <>
        <Header/>
        <main className="about-page">

            {/* Introduction */}
            <section className="about-hero">
                <p className="section-tag">GET TO KNOW ME</p>

                <h1>
                    ABOUT <span>ME.</span>
                </h1>

                <p className="about-intro">
                    Hey! I'm <span>Sahil Sayyed</span>, a Software
                    Development student based in Pune, Maharashtra.
                    I enjoy building things, exploring new technologies,
                    and turning creative ideas into reality.
                </p>
            </section>

            {/* About Details */}
            <section className="about-content">

                <div className="about-card">
                    <h2>01. Who I Am</h2>
                    <p>
                        I'm a curious developer who loves learning how
                        technology works. I enjoy experimenting with
                        different programming languages and creating
                        projects that help me improve my skills.
                    </p>
                </div>

                <div className="about-card">
                    <h2>02. Education</h2>
                    <h3>B.Voc – Software Development</h3>
                    <p>
                        Second-Year Student <br />
                        PDEA's Ramkrishna More College of Science and Commerce
                        <br />
                        Pune, Maharashtra, India
                    </p>
                </div>

                <div className="about-card">
                    <h2>03. What I Do</h2>
                    <p>
                        I work with web technologies and programming
                        languages to build applications, explore ideas,
                        and strengthen my development fundamentals.
                    </p>
                </div>

                <div className="about-card">
                    <h2>04. My Goal</h2>
                    <p>
                        My goal is to become a skilled software developer,
                        build meaningful products, and continuously
                        improve through learning and real-world projects.
                    </p>
                </div>

            </section>

            {/* Skills */}
            <section className="about-skills">
                <p className="section-tag">MY TECH STACK</p>
                <h2>TECHNOLOGIES <span>I EXPLORE.</span></h2>

                <div className="skills-list">
                    <span>HTML</span>
                    <span>CSS</span>
                    <span>JavaScript</span>
                    <span>React</span>
                    <span>Python</span>
                    <span>C / C++</span>
                    <span>C#</span>
                    <span>MySQL</span>
                    <span>Git & GitHub</span>
                    <span>Generative Ai</span>
                </div>
            </section>

        </main>
        <Footer/>
        <Social/>
        </>
    );
}

export default About;
