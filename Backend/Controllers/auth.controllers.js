import User from "../Model/user.model.js";
export const signup = async (req, res) => {
  const { email, password, name } = req.body;

  try {
    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const user = await User.create({ name, email, password });
    res.status(201).json({ user, message: "User created successfully" });
  } catch (error) {
    res
      .status(400)
      .json({ message: "Error in creating user", error: error.message });
  }
};

export const login = async (req, res) => {
  res.send("Login Called");
};

export const logout = async (req, res) => {
  res.send("Logout Called");
};
