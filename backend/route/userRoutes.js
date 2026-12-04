const express = require("express");
const {
  createUser,
  getUsers,
  getUser,
  updateUser,
  deleteUser,
  registerUser,
  loginUser,
  getProfile,
  logoutUser
} = require("../controller/userController");
const sanitizeBody = require("../middleware/validateSchema");
const authenticate = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const router = express.Router();

router.route("/")
  .get(authenticate, authorize("admin"), getUsers)
  .post(authenticate, authorize("admin"), sanitizeBody(["name", "email", "password", "role"]), createUser);

router.post("/register", sanitizeBody(["name", "email", "password"]), registerUser);
router.post("/login", sanitizeBody(["email", "password"]), loginUser);
router.post("/logout", logoutUser);
router.get("/profile", authenticate, getProfile);

router.route("/:id")
  .get(getUser)
  .put(sanitizeBody(["name", "email"]), updateUser)
  .patch(sanitizeBody(["name", "email"]), updateUser)
  .delete(deleteUser);

module.exports = router;
