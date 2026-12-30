import HeroSection from "./sections/HeroSection";
import LearningSection from "./sections/LearningSection";
import CoursesSection from "./sections/CoursesSection";
import SkillsDemandSection from "./sections/SkillsDemandSection";
import LanguageSection from "./sections/LanguageSection";
import InstructorSection from "./sections/InstructorSection";
import ReviewsSection from "./sections/ReviewsSection";
import "./Home.css";

function Home() {
    return (
        <div className="home-page">
            <HeroSection />
            <LearningSection />
            <CoursesSection />
            <SkillsDemandSection />
            <LanguageSection />
            <InstructorSection />
            <ReviewsSection />
        </div>
    );
}

export default Home;
