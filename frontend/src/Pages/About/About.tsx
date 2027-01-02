import AboutIntro from "./components/AboutIntro";
import AboutStory from "./components/AboutStory";
import AboutStats from "./components/AboutStats";
import AboutLearning from "./components/AboutLearning";

function About() {
    return (
        <main className="about-page">
            <AboutIntro />
            <AboutStory />
            <AboutStats />
            <AboutLearning />
        </main>
    );
}

export default About;
