const amqp = require('amqplib');
const nodemailer = require('nodemailer');

async function startConsumer() {
  const connection = await amqp.connect('amqp://localhost');
  const channel = await connection.createChannel();
  const queue = 'email_queue';

  await channel.assertQueue(queue, { durable: true });
  console.log("Waiting for email tasks...");

  channel.consume(queue, async (msg) => {
    if (msg !== null) {
      const emailData = JSON.parse(msg.content.toString());
      console.log("Processing email for:", emailData.to);

      try {
        // Configure SMTP
        const transporter = nodemailer.createTransport({
          host: "smtp.gmail.com",
          port: 587,
          secure: false,
          auth: {
            user: "ammar.a@devsinc.com",
            pass: "ocob wmzp jeir emgr"
          }
        });

        // Send email
        await transporter.sendMail({
          from: 'ammar.a@devsinc.com',
          to: emailData.to,
          subject: emailData.subject,
          text: emailData.text
        });

        console.log("Email sent to:", emailData.to);
        channel.ack(msg);
      } catch (error) {
        console.error("Error sending email:", error);
        channel.nack(msg, false, true); 
      }
    }
  });
}

startConsumer();
