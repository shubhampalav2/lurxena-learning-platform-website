import "./ContactPage.css";

const contactDetails = [
    { label: "Email us", value: "shivam@lurxena.com", href: "mailto:shivam@lurxena.com" },
    { label: "Call us", value: "+91 22 4896 7210", href: "tel:+912248967210" },
    { label: "Visit us", value: "Bandra Kurla Complex, Mumbai, Maharashtra 400051" }
];

export default function ContactPage() {
    return (
        <main className="contact-page">
            <header className="contact-heading">
                <p className="contact-eyebrow">CONTACT LURXENA</p>
                <h1>Let's start a conversation</h1>
                <p>Have a question about a course, learning with us, or partnering together? Our team is happy to help.</p>
            </header>
            <section className="contact-details" aria-label="Contact details">
                {contactDetails.map(({ label, value, href }) => (
                    <article className="contact-card" key={label}>
                        <h2>{label}</h2>
                        {href ? <a href={href}>{value}</a> : <p>{value}</p>}
                    </article>
                ))}
            </section>
            <section className="contact-note">
                <p className="contact-eyebrow">HERE TO HELP</p>
                <h2>We'll get back to you soon.</h2>
                <p>Our learner support team is available Monday through Friday, 9:00 AM–5:00 PM Indian Standard Time (IST). We usually reply within one business day.</p>
            </section>
        </main>
    );
}
