const router = require("express").Router();

const postController = require("../controllers/post.controller");

const authMiddleware = require("../middlewares/auth.middleware");

/* CREATE POST*/

router.post("/",authMiddleware(), postController.createPost);

/* GET POSTS */

router.get("/", authMiddleware(), postController.getPosts);

// /* GET SINGLE POST  */

router.get("/:id", authMiddleware(),  postController.getPost);

// /* UPDATE POST */

// router.put("/:id", authMiddleware, postController.updatePost);

// /* DELETE POST */

// router.delete("/:id", authMiddleware, postController.deletePost);

module.exports = router;
