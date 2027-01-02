import instructorImage from "../../../assets/Instructor.png";
import { useNavigate } from "react-router-dom";

function InstructorSection() {

    const navigate = useNavigate();

    function redirectSignUp() {
        navigate("/signup?userRole=Instructor");
    }

    return (
        <section className="instructor-section home-dark-section">
            <div className="home-container instructor-grid">
                <img src={instructorImage} alt="Lurxena instructor ready to teach" />
                <div className="instructor-copy">
                    <h2>Become an <span>instructor</span></h2>
                    <p>Instructors from around the world teach millions of students on Lurxena. We provide the tools and skills to teach what you love.</p>
                    <button className="home-button home-button-primary" onClick={redirectSignUp}>Start Teaching Today <span aria-hidden="true">→</span></button>
                </div>
            </div>
        </section>
    );
}

export default InstructorSection;
