const router = require("express").Router();

const userController = require("../controllers/user.controller");

const authMiddleware = require("../middlewares/auth.middleware");

router.get(
  "/",
  authMiddleware(),
  userController.getUsers,
);

router.get(
  "/:id",
  authMiddleware(["ADMIN","USER"]),
  userController.getUser,
);

router.put(
  "/:id",
  authMiddleware(["ADMIN"]),
  userController.updateUser,
);

router.delete(
  "/:id",
  authMiddleware(["ADMIN","USER"]),
  userController.deleteUser,
);

module.exports = router;
