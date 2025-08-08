const amqp = require('amqplib');

async function sendEmailTask(emailData) {
  const connection = await amqp.connect('amqp://localhost');
  const channel = await connection.createChannel();
  const queue = 'email_queue';

  await channel.assertQueue(queue, { durable: true });
  channel.sendToQueue(queue, Buffer.from(JSON.stringify(emailData)), { persistent: true });

  console.log("Email task queued:", emailData.to);
  await channel.close();
  await connection.close();
}


sendEmailTask({
  to: 'ammar.ahmed9020@gmail.com',
  subject: 'E-mail Sending through RabbitMQ with SMTP',
  text: 'This is a test email sent using RabbitMQ and Nodemailer SMTP'
});
