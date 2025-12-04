import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "Gmail",
  auth: {
    user: "balaji.p9804@gmail.com",
    pass: "pqbh ccuu jgis pzam",
  },
});

export const sendOtpEmail = async (to: string, otp: string) => {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to,
    subject: "OTP For Login",
    html: `
      <div style="font-family: Arial, sans-serif; background-color: #f9f9f9; padding: 30px;">
  <div style="max-width: 500px; margin: auto; background: #ffffff; border: 1px solid #e0e0e0; border-radius: 8px; padding: 25px; text-align: center;">
    
    <h2 style="color: #333; margin-bottom: 10px;">OTP For Login</h2>
    <p style="color: #555; font-size: 14px; margin-bottom: 20px;">
      Thank you for using <strong>Brand Max</strong>.
    </p>
    
    <p style="color: #555; font-size: 14px; margin-bottom: 10px;">
      Use the following OTP to complete the procedure on your account:
    </p>
    
    <h3 style="color: #222; font-size: 24px; letter-spacing: 2px; margin: 15px 0;">
      ${otp}
    </h3>
    
    <p style="color: #555; font-size: 14px; margin-bottom: 5px;">
      OTP is valid for <strong>3 minutes</strong>.
    </p>
    <p style="color: #d9534f; font-size: 14px; font-weight: bold; margin-bottom: 20px;">
      Do not share this code with others.
    </p>
    
    <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
    
    <p style="color: #888; font-size: 12px;">
      If you did not request this, you can safely ignore this email.
    </p>
  </div>
</div>
`,
  };

  await transporter.sendMail(mailOptions);
};
