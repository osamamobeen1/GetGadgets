const userModel = require("../../models/userModel");
const crypto = require("crypto");
const sendEmail = require("../../utilis/sendEmail");
const PasswordReset = require("../../models/passwordReset");

async function forgetPassword(req, res) {
  try {
    const { email } = req.body;

    if (!email) {
      throw new Error("Please provide email");
    }

    const user = await userModel.findOne({ email });
    if (!user) {
      throw new Error("User not found");
    }
    // Reset Token generate karo
    const resetToken = crypto.randomBytes(32).toString("hex");
    const resetPasswordToken = crypto
      .createHash("sha256")
      .update(resetToken)
      .digest("hex");
    // Purani reset requests delete kar dena (clean up)
    await PasswordReset.deleteMany({ userId: user._id });
    await PasswordReset.create({
      userId: user._id,
      token: resetToken,
      expiresAt: Date.now() + 15 * 60 * 1000, // 15 minutes
    });

    // Reset URL
    const resetUrl = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;

    // Email template
    const message = `
      <h2>Password Reset Request</h2>
      <p>Click the link below to reset your password:</p>
      <a href="${resetUrl}" target="_blank">${resetUrl}</a>
      <p>If you did not request this, please ignore this email.</p>
    `;

    await sendEmail({
      email: user.email,
      subject: "Password Reset",
      message,
    });
    res.status(200).json({
      message: "Password reset link sent to your email!",
      success: true,
      error: false,
    });
  } catch (err) {
    res.json({
      message: err.message || err,
      error: true,
      success: false,
    });
  }
}

module.exports = forgetPassword;
