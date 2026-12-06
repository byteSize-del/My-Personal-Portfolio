import '../styles/Header.css';
import logo from '../assets/letter-s.png';
import { Link } from 'react-router';


function Header(){
    return(
        <header>
            <div className="navbar">
                <Link to="/"><img src={logo} alt="Logo"/></Link>

                <nav>
                    <ul>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/About">About</Link></li>
                        <li><Link to="/Project">Projects</Link></li>
                        <li><Link to="/Contact">Contact</Link></li>
                    </ul>
                </nav>
            </div>
        </header>   
    );
}

export default Header