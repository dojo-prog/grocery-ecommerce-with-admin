import User from "../models/user.model.js";

export const signup = async (req, res) => {
  const { fname, lname, email, password, cPassword } = req.body;

  if (!fname || !lname || !email || !password) {
    return res.status(400).json({ message: "Incomplete credentials provided" });
  }

  if (password !== cPassword) {
    return res.status(400).json({ message: "Passwords does not match" });
  }

  try {
    const existingEmail = await User.findOne({ email });

    if (existingEmail) {
      return res.status(400).json({ message: "Email already used" });
    }

    await User.create({
      fname,
      lname,
      email,
      password,
    });

    res.status(200).json({
      success: true,
      message: "signup successful",
      user: { fname, lname, email },
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
    console.error("signup controller error:", error);
  }
};
