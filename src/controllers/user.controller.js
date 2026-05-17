const bcrypt = require("bcryptjs");
const { Op } = require("sequelize");
const User = require("../models/user.model");

/** Get Users */

exports.getUsers = async (req, res) => {
  /**  QUERY PARAM */
  const page = parseInt(req.query.page) || 1;

  const limit = parseInt(req.query.limit) || 10;

  const offset = (page - 1) * limit;

  const search = req.query.search || "";

  const role = req.query.role || "";

  /** FILTER */
  const where = {};

  // Search by name/email
  if (search) {
    where[Op.or] = [
      {
        name: {
          [Op.like]: `%${search}%`,
        },
      },

      {
        email: {
          [Op.like]: `%${search}%`,
        },
      },
    ];
  }
  // Filter by role
  if (role) {
    where.role = role;
  }

  const { count, rows } = await User.findAndCountAll({
    where,
    limit,
    offset,
    attributes: {
      exclude: ["password"],
    },
    order: [["id", "DESC"]],
  });

  res.json({
    totalUsers: count,
    currentPage: page,
    totalPages: Math.ceil(count / limit),
    users: rows,
  });
};

/* GET USER BY ID */
exports.getUser = async (req, res) => {
  const user = await User.findByPk(req.params.id, {
    attributes: { exclude: ["password"] },
  });
  
  if (!user) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  res.json(user);
};

/** UPDATE USER */
exports.updateUser = async (req, res) => {
  const user = await User.findByPk(req.params.id);

  if (!user) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  await user.update(req.body);

  res.json({
    message: "User updated",
  });
};

/** DELETE USER */

exports.deleteUser = async (req, res) => {
  const user = await User.findByPk(req.params.id);

  if (!user) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  await user.destroy();

  res.json({
    message: "User deleted",
  });
};
