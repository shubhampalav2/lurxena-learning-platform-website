import HeroSection from "./sections/HeroSection";
import LearningSection from "./sections/LearningSection";
import CoursesSection from "./sections/CoursesSection";
import SkillsDemandSection from "./sections/SkillsDemandSection";
import LanguageSection from "./sections/LanguageSection";
import InstructorSection from "./sections/InstructorSection";
import ReviewsSection from "./sections/ReviewsSection";
import useAuth from "../../hooks/useAuth";
import "./Home.css";

function Home() {
    const { logged } = useAuth();
    return (
        <div className="home-page">
            <HeroSection />
            <LearningSection />
            <CoursesSection />
            <SkillsDemandSection />
            <LanguageSection />
            {!logged && <InstructorSection />}
            <ReviewsSection />
        </div>
    );
}

export default Home;
