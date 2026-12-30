import { Link } from "react-router-dom";

const courses = [
    { name: "Learn HTML", description: "This course covers the basic concepts of HTML including creating and structuring web pages, adding text, links, images, and more.", level: "Beginner", lessons: "6 Lessons" },
    { name: "Learn CSS", description: "This course explores advanced topics in HTML5 and CSS3, including animations, transitions, and layout techniques.", level: "Beginner", lessons: "6 Lessons" },
    { name: "Responsive Web design", description: "This course teaches responsive web design techniques, allowing web pages to adapt to different devices and screen sizes.", level: "Beginner", lessons: "6 Lessons" },
];

function CoursesSection() {
    return (
        <section className="courses-section">
            <div className="home-container courses-inner">
                <header className="section-heading">
                    <h2>Unlock the <span>Power of Code</span></h2>
                    <p>Learn to Build Anything You Can Imagine</p>
                </header>
                <div className="course-card-grid">
                    {courses.map((course, index) => (
                        <article className={`home-course-card${index === 0 ? " is-featured" : ""}`} key={course.name}>
                            <h3>{course.name}</h3>
                            <p>{course.description}</p>
                            <div className="course-card-meta"><span><b aria-hidden="true">♙</b> {course.level}</span><span><b aria-hidden="true">♟</b> {course.lessons}</span></div>
                        </article>
                    ))}
                </div>
                <div className="home-actions courses-actions">
                    <Link className="home-button home-button-primary" to="/catalog">Explore Full Catalog <span aria-hidden="true">→</span></Link>
                    <Link className="home-button home-button-secondary" to="/about">Learn More</Link>
                </div>
            </div>
        </section>
    );
}

export default CoursesSection;
