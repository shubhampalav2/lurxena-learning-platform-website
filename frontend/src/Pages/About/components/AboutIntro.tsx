import image1 from "../../../assets/AboutHero1.png";
import image2 from "../../../assets/AboutHero2.png";
import image3 from "../../../assets/AboutHero3.png";
import "./AboutIntro.css";

export default function AboutIntro() {
    return (
        <section className="about-intro">
            <div className="about-intro-copy">
                <p className="about-eyebrow">About us</p>
                <h1>Driving Innovation in Online Education for a <span>Brighter Future</span></h1>
                <p className="about-intro-description">Studynotion is at the forefront of driving innovation in online education. We’re passionate about creating a brighter future by offering cutting-edge courses, leveraging emerging technologies, and nurturing a vibrant learning community.</p>
            </div>
            <div className="about-intro-images">
                <img src={image1} alt="Students learning together" />
                <img src={image2} alt="Educator supporting learners" />
                <img src={image3} alt="Student learning online" />
            </div>
            <blockquote>“We are passionate about revolutionizing the way we learn. Our innovative platform <span className="about-cyan">combines technology</span>, <span className="about-orange">expertise</span>, and community to create an <span className="about-gold">unparalleled educational experience.</span>”</blockquote>
        </section>
    );
}
