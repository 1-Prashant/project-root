import nodemailer from "nodemailer";

const sendEmail = async ({ rating, sessionId, userAgent, createdAt }) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: process.env.RECEIVER_EMAIL,
    subject: `⭐ New Rating Received — ${rating}/5`,
    html: `
      <h2>New Rating on "I Don't Know Why"</h2>
      <table>
        <tr><td><b>Rating:</b></td><td>${rating} / 5</td></tr>
        <tr><td><b>Session ID:</b></td><td>${sessionId}</td></tr>
        <tr><td><b>User Agent:</b></td><td>${userAgent}</td></tr>
        <tr><td><b>Time:</b></td><td>${new Date(createdAt).toLocaleString("en-IN")}</td></tr>
      </table>
    `,
  };

  await transporter.sendMail(mailOptions);
};

export default sendEmail;