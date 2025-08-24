const crypto = require("crypto");
const bcrypt = require("bcryptjs");
const PasswordReset = require("../../models/passwordReset");
const userModel = require("../../models/userModel");

const resetPassword = async (req, res) => {
  try {
    const { password,token } = req.body;

    // Token ko hash karo (kyunki DB me hashed token save kiya tha)
   // const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

    const resetEntry = await PasswordReset.findOne({
      token,
      expiresAt: { $gt: Date.now() },
    });

    if (!resetEntry) {
        throw new Error("Invalid or expired token");
    }

    const user = await userModel.findById(resetEntry.userId);
    if (!user) {
         throw new Error("User not found");
    }
    

    // Password hash karke update karo
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(password, salt);
    await user.save();

    // Reset request delete kar do (use once only)
    await PasswordReset.deleteOne({ _id: resetEntry._id });

    res.status(200).json({ 
        message: "Password reset successfully", 
        success: true, 
        error: false });
  } catch (error) {
    console.error(error);
    res.status(500).json({ 
        message: "Server error", 
        success: false, 
        error: true });
  }
};

module.exports = resetPassword;