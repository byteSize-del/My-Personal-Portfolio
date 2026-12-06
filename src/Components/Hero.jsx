import '../styles/Hero.css'
import sahilImg from '../assets/sahilImg.png'
import { Link } from 'react-router';

function Hero() {
    return (
        <main>
            <section className="hero-container">

                <div className="hero">
                    <h1>
                        HELLO, I'M <span>SAHIL!</span>
                    </h1>

                    <h2>
                        Software Development Student
                    </h2>

                    <p>
                        I'm Sahil Sayyed, a Second-Year B.Voc
                        (Software Development) student based
                        in Pune, Maharashtra, India.

                        <br /><br />

                        I love building amazing things, exploring
                        new technologies, and turning creative
                        ideas into reality.
                    </p>

                    <div className="hero-buttons">
                        <Link to="/Project">View My Projects</Link>
                        <Link to="/Contact">Contact Me</Link>
                    </div>
                </div>

                <div className="hero-image">
                    <img src={sahilImg} alt="Sahil Sayyed" draggable="false" />
                </div>

            </section>
        </main>
    );
}

export default Hero;