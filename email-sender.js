const nodemailer = require('nodemailer');

async function sendEmail() {
  let transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: 'YOUR_EMAIL@gmail.com',
      pass: 'YOUR_APP_PASSWORD' // Gmail App password
    }
  });

  let info = await transporter.sendMail({
    from: '"Node.js Test" <YOUR_EMAIL@gmail.com>',
    to: 'YOUR_EMAIL@gmail.com',
    subject: 'Hello from Node.js',
    text: 'This is a test email!',
  });

  console.log('Email sent: ' + info.response);
}

sendEmail().catch(console.error);
