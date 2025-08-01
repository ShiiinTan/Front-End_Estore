const functions = require("firebase-functions");
const admin = require("firebase-admin");
const nodemailer = require("nodemailer");

admin.initializeApp();

// Configure your email transport using an environment variable for the SMTP service
const mailTransport = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.GMAIL_EMAIL,
        pass: process.env.GMAIL_PASSWORD,
    },
});

exports.sendVerificationEmail = functions.https.onCall(async (data, context) => {
    const email = data.email;
    const code = data.code;

    const mailOptions = {
        from: `Your Company <${process.env.GMAIL_EMAIL}>`,
        to: email,
        subject: "Email Verification Code",
        text: `Your verification code is ${code}`,
    };

    try {
        await mailTransport.sendMail(mailOptions);
        return { success: true };
    } catch (error) {
        console.error("Error sending email:", error);
        return { success: false, error: error.message };
    }
});
