import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { faInstagram } from '@fortawesome/free-brands-svg-icons';
import { faYoutube } from '@fortawesome/free-brands-svg-icons';

import '../styles/Social.css'

function Social() {
    return (
        <>

            <div className="socialLinks">
                <a href="https://github.com/byteSize-del" target="_blank" rel="noreferrer" aria-label="GitHub">
                    <FontAwesomeIcon icon={faGithub} />
                </a>

                <a href="https://www.instagram.com/urs.sahill_" target="_blank" rel="noreferrer" aria-label="Instagram">
                    <FontAwesomeIcon icon={faInstagram} />
                </a>

                <a href="https://www.youtube.com/@APEX_BLITZ" target="_blank" rel="noreferrer" aria-label="YouTube">
                    <FontAwesomeIcon icon={faYoutube} />
                </a>
            </div>

        </>
    );
}

export default Social