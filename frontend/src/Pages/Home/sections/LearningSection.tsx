import { Link } from "react-router-dom";
import codeImage from "../../../assets/Code1.png";
import secondCodeImage from "../../../assets/Code2.png";

function LearningSection() {
    return (
        <section className="learning-section home-dark-section">
            <div className="home-container learning-grid">
                <div className="learning-copy">
                    <h2>Unlock your <span>coding potential</span> with our online courses.</h2>
                    <p>Our courses are designed and taught by industry experts who have years of experience in coding and are passionate about sharing their knowledge with you.</p>
                    <div className="home-actions">
                        <Link className="home-button home-button-primary" to="/catalog">Try it Yourself <span aria-hidden="true">→</span></Link>
                        <Link className="home-button home-button-secondary" to="/about">Learn More</Link>
                    </div>
                </div>
                <img className="code-art code-art-warm" src={codeImage} alt="Example code displayed in an editor" />
                <div className="learning-next-copy">
                    <h2>Start <span>coding<br className="desktop-break" /> in seconds</span></h2>
                    <p>Go ahead, give it a try. Our hands-on learning environment means you’ll be writing real code from your very first lesson.</p>
                    <div className="home-actions">
                        <Link className="home-button home-button-primary" to="/catalog">Continue Lesson <span aria-hidden="true">→</span></Link>
                        <Link className="home-button home-button-secondary" to="/about">Learn More</Link>
                    </div>
                </div>
                <img className="code-art code-art-cool" src={secondCodeImage} alt="A second example of code in an editor" />
            </div>
        </section>
    );
}

export default LearningSection;
