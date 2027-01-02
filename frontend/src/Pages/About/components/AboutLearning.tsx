import "./AboutLearning.css";

const benefits = [
    ["Curriculum Based on Industry Needs", "Save time and money! The Belajar curriculum is made to be easier to understand and in line with industry needs."],
    ["Our Learning Methods", "The learning process uses the namely online and offline."],
    ["Certification", "You will get a certificate that can be used as a certification during job hunting."],
    ["Rating ‘Auto-grading’", "You will immediately get feedback during the learning process without having to wait for an answer or response from the mentor."],
    ["Ready to Work", "Connected with over 150+ hiring partners, you will have the opportunity to find a job after graduating from our program."]
];

export default function AboutLearning() {
    return (
        <section className="about-learning">
            <div className="about-learning-copy"><h2>World-Class Learning for <span>Anyone, Anywhere</span></h2><p>Studynotion partners with more than 275+ leading universities and companies to bring flexible, affordable, job-relevant online learning to individuals and organizations worldwide.</p><a href="/catalog">Learn More</a></div>
            <div className="about-benefits">{benefits.map(([title, description]) => <article key={title}><h3>{title}</h3><p>{description}</p></article>)}</div>
        </section>
    );
}
