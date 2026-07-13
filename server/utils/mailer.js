const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.MAIL_HOST,
  port: Number(process.env.MAIL_PORT) || 587,
  secure: false,
  auth: process.env.MAIL_USER
    ? { user: process.env.MAIL_USER, pass: process.env.MAIL_PASSWORD }
    : undefined,
});

exports.enviarCorreo = async ({ to, subject, text, html }) => {
  if (!process.env.MAIL_HOST) {
    console.log(`[mailer] (simulado) Para: ${to} | Asunto: ${subject}`);
    return;
  }

  try {
    await transporter.sendMail({
      from: process.env.MAIL_FROM || '"AliménTate Huancayo" <no-reply@alimentate.pe>',
      to,
      subject,
      text,
      html,
    });
  } catch (err) {
    console.error('Error al enviar correo:', err.message);
  }
};
