const Task = require("../models/Task");
const {
  uploadTaskAttachment,
  deleteTaskAttachment
} = require("../config/cloudinary");

async function createTask(req, res, next) {
  try {
    const task = await Task.create(req.body);
    res.status(201).json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
}

async function getTasks(req, res, next) {
  try {
    const tasks = await Task.find();
    res.json({ success: true, count: tasks.length, data: tasks });
  } catch (error) {
    next(error);
  }
}

async function getTask(req, res, next) {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ success: false, message: "Task not found." });
    }
    res.json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
}

async function updateTask(req, res, next) {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!task) {
      return res.status(404).json({ success: false, message: "Task not found." });
    }
    res.json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
}

async function deleteTask(req, res, next) {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) {
      return res.status(404).json({ success: false, message: "Task not found." });
    }
    res.json({ success: true, message: "Task deleted successfully." });
  } catch (error) {
    next(error);
  }
}

async function attachTaskImage(req, res, next) {
  let uploadedImage;
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "An image is required in the 'attachment' field."
      });
    }

    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ success: false, message: "Task not found." });
    }

    uploadedImage = await uploadTaskAttachment(req.file.buffer);
    if (!uploadedImage.url.startsWith("https://")) {
      const error = new Error("Cloudinary returned a non-HTTPS image URL.");
      error.statusCode = 502;
      throw error;
    }

    task.attachmentUrl = uploadedImage.url;
    try {
      await task.save();
    } catch (error) {
      try {
        await deleteTaskAttachment(uploadedImage.publicId);
      } catch (cleanupError) {
        console.error("Failed to clean up an unlinked Cloudinary task image:", cleanupError.message);
      }
      throw error;
    }

    res.json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  createTask,
  getTasks,
  getTask,
  updateTask,
  deleteTask,
  attachTaskImage
};
