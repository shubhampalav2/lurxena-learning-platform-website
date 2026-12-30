import { Link } from "react-router-dom";
import instructorImage from "../../../assets/Instructor.png";

function InstructorSection() {
    return (
        <section className="instructor-section home-dark-section">
            <div className="home-container instructor-grid">
                <img src={instructorImage} alt="Lurxena instructor ready to teach" />
                <div className="instructor-copy">
                    <h2>Become an <span>instructor</span></h2>
                    <p>Instructors from around the world teach millions of students on Lurxena. We provide the tools and skills to teach what you love.</p>
                    <Link className="home-button home-button-primary" to="/contact">Start Teaching Today <span aria-hidden="true">→</span></Link>
                </div>
            </div>
        </section>
    );
}

export default InstructorSection;
