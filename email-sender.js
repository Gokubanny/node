const nodemailer = require('nodemailer');

// Create transporter (using Gmail as example)
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'timothy@gmail.com', // Replace with your email
    pass: 'timothy123'     // Replace with your app password
  }
});

const mailOptions = {
  from: 'timothy@gmail.com',
  to: 'timothyidowu@gmail.com',
  subject: 'Test Email from Node.js',
  text: 'Hello! This is a test email sent from Node.js using nodemailer.'
};

transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.log('Error:', error);
  } else {
    console.log('Email sent:', info.response);
  }
});
