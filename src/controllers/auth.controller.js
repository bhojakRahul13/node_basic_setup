const bcrypt = require("bcryptjs");

const jwt = require("jsonwebtoken");

const User = require("../models/user.model");

/* REGISTER */
exports.register = async (req, res, next) => {
  const { name, email, password } = req.body;

  const existingUser = await User.findOne({
    where: { email },
  });

  if (existingUser) {
    return res.status(400).json({
      success: false,
      message: "Email already exists",
    });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    image: req.file?.filename,
  });

  res.status(201).json({
    success: true,
    message: "User registered",
    user: {
      name: user.name,
      email: user.email,
      role:user.role,
      image: user.image,
    },
  });
};

/*  LOGIN */

exports.login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({
    where: { email },
  });

  if (!user) {
    return res.status(400).json({
      message: "Invalid credentials",
    });
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    return res.status(400).json({
      message: "Invalid credentials",
    });
  }

  const token = jwt.sign(
    {
      id: user.id,
      email:user.email,
      role: user.role,
    },

    process.env.JWT_SECRET,

    {
      expiresIn: "15m",
    },
  );

  res.json({
    token,
  });
};
