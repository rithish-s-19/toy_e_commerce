const express = require("express");
const { getToys, getToy, createToy, updateToy, deleteToy } = require("../controller/toyController");
const sanitizeBody = require("../middleware/validateSchema");

const router = express.Router();

router.route("/")
  .get(getToys)
  .post(sanitizeBody(["name", "emoji"]), createToy);
router.route("/:id")
  .get(getToy)
  .put(sanitizeBody(["name", "emoji"]), updateToy)
  .patch(sanitizeBody(["name", "emoji"]), updateToy)
  .delete(deleteToy);

module.exports = router;
