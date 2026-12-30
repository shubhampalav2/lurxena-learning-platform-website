import { Link } from "react-router-dom";
import skillsVideo from "../../../assets/SkillsDemand.mp4";

const benefits = [
    { icon: "♙", title: "Leadership", text: "Fully committed to the success company" },
    { icon: "✿", title: "Responsibility", text: "Students will always be our top priority" },
    { icon: "✥", title: "Flexibility", text: "The ability to switch is an important skills" },
    { icon: "▣", title: "Solve the problem", text: "Code your way to a solution" },
];

function SkillsDemandSection() {
    return (
        <section className="skills-demand-section">
            <div className="home-container">
                <div className="skills-intro">
                    <h2>Get the skills you need for a <span>job that is in demand.</span></h2>
                    <div>
                        <p>The modern StudyNotion is the dictates its own terms. Today, to be a competitive specialist requires more than professional skills.</p>
                        <Link className="home-button home-button-primary" to="/about">Learn More</Link>
                    </div>
                </div>
                <div className="skills-showcase">
                    <ul className="skills-benefits">
                        {benefits.map(item => <li key={item.title}><span className="benefit-icon" aria-hidden="true">{item.icon}</span><div><h3>{item.title}</h3><p>{item.text}</p></div></li>)}
                    </ul>
                    <div className="skills-video-wrap">
                        <video autoPlay muted loop playsInline preload="metadata" aria-label="A learner studying and practicing coding">
                            <source src={skillsVideo} type="video/mp4" />
                        </video>
                        <div className="skills-stats"><div><strong>10</strong><span>Years<br />experience</span></div><div><strong>250</strong><span>Types of<br />courses</span></div></div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default SkillsDemandSection;
