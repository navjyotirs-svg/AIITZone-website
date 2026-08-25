import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: "future.navjyoti@gmail.com",
    pass: "kmzthestjnidrovd",
  },
});

async function main() {
  console.log("Testing Gmail SMTP connection...");
  await transporter.verify();
  console.log("✅ Gmail SMTP connection verified successfully!");

  const info = await transporter.sendMail({
    from: '"Navjyoti Lead System" <future.navjyoti@gmail.com>',
    to: "future.navjyoti@gmail.com",
    subject: "🚀 Test Inquiry Notification - Navjyoti Global Solution",
    html: `
      <div style="font-family: Arial, sans-serif; padding: 20px; background: #031322; color: #ffffff; border-radius: 12px; border: 1px solid #06b6d4;">
        <h2 style="color: #22d3ee;">✅ Email Dispatch Active!</h2>
        <p>This is a test notification confirming that client inquiries submitted on <strong>Navjyoti Global Solution</strong> website will be delivered directly to <strong>future.navjyoti@gmail.com</strong>.</p>
        <p style="font-size: 12px; color: #94a3b8;">Timestamp: ${new Date().toLocaleString()}</p>
      </div>
    `,
  });

  console.log("✅ Email sent successfully! Message ID:", info.messageId);
}

main().catch((err) => {
  console.error("❌ Email test error:", err);
});
