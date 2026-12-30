import { Link } from "react-router-dom";
import heroVideo from "../../../assets/HeroSection.mp4";

function HeroSection() {
    return (
        <section className="home-hero home-dark-section">
            <div className="home-container hero-content">
                <Link className="instructor-pill" to="/contact">Become an Instructor <span aria-hidden="true">→</span></Link>
                <h1>Empower Your Future with <span>Coding Skills</span></h1>
                <p className="hero-description">With our online coding courses, you can learn at your own pace, from anywhere in the world, and get access to a wealth of resources, including hands-on projects, quizzes, and personalized feedback from instructors.</p>
                <div className="home-actions">
                    <Link className="home-button home-button-primary" to="/catalog">Learn More</Link>
                    <Link className="home-button home-button-secondary" to="/contact">Book a Demo</Link>
                </div>
                <div className="hero-video-frame">
                    <video className="hero-video" autoPlay muted loop playsInline preload="metadata" aria-label="Learners collaborating on a coding project">
                        <source src={heroVideo} type="video/mp4" />
                    </video>
                </div>
            </div>
        </section>
    );
}

export default HeroSection;
