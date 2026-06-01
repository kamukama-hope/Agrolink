const express = require('express');
const cors = require('cors');
const multer = require('multer');
const nodemailer = require('nodemailer');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from the frontend directory
app.use(express.static(path.join(__dirname, '../frontend')));

// Multer is needed to parse multipart/form-data sent by FormData
const upload = multer();

app.post("/contact", upload.none(), async (req, res) => {
  try {
    const { name, email, subject, message, phone } = req.body;

    if (!name || !email || !message) {
      return res.status(400).send("Please fill all required fields.");
    }

    // Replace with your real receiving email address
    const receiving_email_address = "contact@example.com";

    let email_content = `Name: ${name}\n`;
    email_content += `Email: ${email}\n`;
    if (phone) {
      email_content += `Phone: ${phone}\n`;
    }
    email_content += `Message:\n${message}\n`;

    // If you want to use SMTP to send emails, you need to configure a transporter
    // Example using Ethereal Email (for testing):
    // let testAccount = await nodemailer.createTestAccount();
    // let transporter = nodemailer.createTransport({
    //     host: "smtp.ethereal.email",
    //     port: 587,
    //     secure: false, // true for 465, false for other ports
    //     auth: {
    //         user: testAccount.user, // generated ethereal user
    //         pass: testAccount.pass, // generated ethereal password
    //     },
    // });

    // For this basic setup without a real SMTP, we'll just log it and return OK.
    // Node.js doesn't have a built-in mail() function like PHP.
    // You MUST configure an SMTP transporter using nodemailer here to actually send emails.

    console.log("--- New Contact Form Submission ---");
    console.log(`From: ${name} <${email}>`);
    console.log(`Subject: ${subject || "New Contact from Website"}`);
    console.log(email_content);
    console.log("-----------------------------------");

    // IMPORTANT: Uncomment the following lines when you have an SMTP transporter configured
    /*
        await transporter.sendMail({
            from: `"${name}" <${email}>`, // sender address
            to: receiving_email_address, // list of receivers
            subject: subject || 'New Contact from Website', // Subject line
            text: email_content, // plain text body
        });
        */

    // The frontend JS expects exactly the string "OK" on success
    res.status(200).send("OK");
  } catch (error) {
    console.error("Error handling contact form:", error);
    res
      .status(500)
      .send("Oops! Something went wrong and we couldn't send your message.");
  }
});

app.listen(PORT, () => {
  console.log(`Backend server is running on http://localhost:${PORT}`);
  console.log(`Contact endpoint: http://localhost:${PORT}/contact`);
});
