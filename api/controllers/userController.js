const userService = require("../services/userService");

exports.register = async (req, res) => {
    try {
        const { username, email, password, role } = req.body;

        if (role === "ADMIN" && (!req.user || req.user.role !== "ADMIN")) {
            return res.status(403).json({ message: "You are not allowed to create admin accounts" });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser)
            return res.status(400).json({ message: "Email already in use" });

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = await User.create({
            username,
            email,
            password: hashedPassword,
            role: role || "USER"
        });

        res.status(201).json({
            message: "User registered successfully",
            user: { id: newUser._id, username: newUser.username, role: newUser.role }
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "Missing email or password" });
    }

    try {
      const { token, user } = await userService.loginUserService({ email, password });
      return res.status(200).json({ message: "Login successful", token, user });
    } catch (err) {
      if (err.message === "notfound") {
        return res.status(404).json({ message: "User not found" });
      } else if (err.message === "invalid") {
        return res.status(401).json({ message: "Invalid credentials" });
      }
      throw err;
    }
  } catch (err) {
    return res.status(500).json({ message: "Error while logging in user", error: err.message });
  }
};

exports.getAllUsers = async (req, res) => {
  try {
    const { username, email, page = 1, limit = 10 } = req.query;

    const filters = {};
    if (username) filters.username = { $regex: username, $options: "i" };
    if (email) filters.email = { $regex: email, $options: "i" };

    const { users, totalUsers } = await userService.getAllUsersService(filters, page, limit);

    return res.status(200).json({
      message: "Fetched users successfully",
      total: totalUsers,
      currentPage: parseInt(page),
      totalPages: Math.ceil(totalUsers / limit),
      users,
    });
  } catch (err) {
    return res.status(500).json({ message: "Error while fetching users", error: err.message });
  }
};

exports.getUserByID = async (req, res) => {
  try {
    const user = await userService.getUserByIdService(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({ message: "Fetched user by ID", user });
  } catch (err) {
    return res.status(500).json({ message: "Error while fetching user by ID", error: err.message });
  }
};

exports.profilePictureUpload = async (req, res) => {
  try {
    const { id } = req.params;

    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const user = await userService.uploadProfilePictureService(id, req.file.filename);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({
      message: "Profile picture uploaded",
      profilePicture: user.profilePicture,
      user,
    });
  } catch (err) {
    return res.status(500).json({ message: "Error uploading profile picture", error: err.message });
  }
};
