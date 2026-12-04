const express = require("express");
const {
  createTask,
  getTasks,
  getTask,
  updateTask,
  deleteTask,
  attachTaskImage
} = require("../controller/taskController");
const sanitizeBody = require("../middleware/validateSchema");
const {
  taskAttachmentUpload,
  handleTaskAttachmentUploadError
} = require("../middleware/uploadTaskAttachment");

const router = express.Router();

router.route("/")
  .get(getTasks)
  .post(sanitizeBody(["title", "description", "completed", "user"]), createTask);
router.post(
  "/:id/attachment",
  taskAttachmentUpload,
  handleTaskAttachmentUploadError,
  attachTaskImage
);
router.route("/:id")
  .get(getTask)
  .put(sanitizeBody(["title", "description", "completed", "user"]), updateTask)
  .patch(sanitizeBody(["title", "description", "completed", "user"]), updateTask)
  .delete(deleteTask);

module.exports = router;
