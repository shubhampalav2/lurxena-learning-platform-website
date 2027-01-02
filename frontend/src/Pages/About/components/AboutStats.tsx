import "./AboutStats.css";

const stats = [["5K", "Active Students"], ["10+", "Mentors"], ["200+", "Courses"], ["50+", "Awards"]];

export default function AboutStats() {
    return <section className="about-stats" aria-label="Lurxena at a glance">{stats.map(([number, label]) => <div key={label}><strong>{number}</strong><span>{label}</span></div>)}</section>;
}
