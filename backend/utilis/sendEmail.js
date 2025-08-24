const nodemailer = require("nodemailer");

const sendEmail = async (options) => {
  const transporter = nodemailer.createTransport({
    service: "gmail", // Gmail use karoge to yeh likho
    auth: {
      user: process.env.EMAIL_USER, // apna Gmail ID
      pass: process.env.EMAIL_PASS, // App password (normal password nahi chalega)
    },
  });

  const mailOptions = {
    from: `"Get Gadgets" <${process.env.EMAIL_USER}>`,
    to: options.email,
    subject: options.subject,
    html: options.message, 
  };

  await transporter.sendMail(mailOptions);
};

module.exports = sendEmail;
