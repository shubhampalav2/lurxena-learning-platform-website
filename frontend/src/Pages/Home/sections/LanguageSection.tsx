import { Link } from "react-router-dom";
import codeArt from "../../../assets/Code2.png";

function LanguageSection() {
    return (
        <section className="language-section">
            <div className="home-container language-inner">
                <header className="section-heading language-heading">
                    <h2>Your swiss knife for <span>learning any language</span></h2>
                    <p>Using spin making learning multiple languages easy, with 20+ languages realistic voice-over, progress tracking, custom schedule and more.</p>
                </header>
                <img className="language-art" src={codeArt} alt="Illustration of a code learning workspace" />
                <Link className="home-button home-button-primary" to="/catalog">Learn More</Link>
            </div>
        </section>
    );
}

export default LanguageSection;
