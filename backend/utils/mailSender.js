const nodemailer = require("nodemailer");
const dotenv = require("dotenv");
dotenv.config();

async function emailSender(email, title, body) {
    try {
        // Create a transporter using SMTP
        const transporter = nodemailer.createTransport({
            host: process.env.MAIL_HOST,
            secure: false, // use STARTTLS (upgrade connection to TLS after connecting)
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS,
            },
        });

        const info = await transporter.sendMail({
            from: "Lurxena website by Shubham Palav",
            to: `${email}`,
            subject: `${title}`,
            html: `${body}`
        });

        return info;
    }
    catch (err) {
        console.log("Error in sending mail ", err);
        throw err;
    }
}

module.exports = emailSender;