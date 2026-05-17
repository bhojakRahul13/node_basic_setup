const { Op } = require("sequelize");

const Post = require("../models/post.model");

const User = require("../models/user.model");

/** CREATE POST */

exports.createPost = async (req, res) => {
  const { title, content } = req.body;

  console.log("-------Start----------");

  const post = await Post.create({
    title,
    content,
    userId: req.user.id,
  });

  res.status(201).json({
    message: "Post created",
    post,
  });
};

/** GET POSTS */

exports.getPosts = async (req, res) => {
  /** PAGINATION */

  const page = parseInt(req.query.page) || 1;

  const limit = parseInt(req.query.limit) || 5;

  const offset = (page - 1) * limit;

  /** SEARCH */

  const search = req.query.search || "";

  const where = {};

  if (search) {
    where.title = {
      [Op.like]: `%${search}%`,
    };
  }

  /** GET POSTS */
  console.log("Post associations:", Post.associations);

  const { count, rows } = await Post.findAndCountAll({
    where,
    limit,
    offset,
    order: [["id", "DESC"]],
    include: [
      {
        model: User,
        as: "user",
        attributes: ["id", "name", "email"],
      },
    ],
  });

  res.json({
    totalPosts: count,
    currentPage: page,
    totalPages: Math.ceil(count / limit),
    posts: rows,
  });
};

/** GET SINGLE POST */

exports.getPost = async (req, res) => {
  console.log("i ma here");

  const post = await Post.findByPk(req.params.id, {
    attributes: ["id", "title", "content"], 
    include: [
      {
        model: User,
        as: "user",
        attributes: ["id", "name", "email"],
      },
    ],
  });

  if (!post) {
    return res.status(404).json({
      message: "Post not found",
    });
  }

  res.json(post);
};

/** UPDATE POST */

exports.updatePost = async (req, res) => {
  try {
    const post = await Post.findByPk(req.params.id);

    if (!post) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    await post.update(req.body);

    res.json({
      message: "Post updated",
      post,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

/** DELETE POST */

exports.deletePost = async (req, res) => {
  try {
    const post = await Post.findByPk(req.params.id);

    if (!post) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    await post.destroy();

    res.json({
      message: "Post deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
