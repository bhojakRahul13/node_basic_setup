const User = require("./user.model");
const Post = require("./post.model");

// 🔥 IMPORTANT: associations must run here
User.hasMany(Post, {
  foreignKey: "userId",
  as: "posts",
});

Post.belongsTo(User, {
  foreignKey: "userId",
  as: "user",
});

console.log("ASSOCIATIONS LOADED");

module.exports = {
  User,
  Post,
};