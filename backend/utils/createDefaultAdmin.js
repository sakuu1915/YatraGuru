import User from "../models/User.js";
import bcrypt from "bcryptjs";

export const createDefaultAdmin = async () => {
  try {
    const adminEmail = process.env.ADMIN_EMAIL;

    const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);

    const admin = await User.findOneAndUpdate(
      { email: adminEmail },
      {
        name: process.env.ADMIN_NAME,
        email: adminEmail,
        password: hashedPassword,
        role: "admin",
      },
      { upsert: true, new: true }
    );

    console.log("✅ Admin ensured (created or updated)");

  } catch (err) {
    console.log("Admin seed error:", err.message);
  }
};