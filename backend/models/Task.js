const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Task title is required."],
      trim: true,
      minlength: [1, "Task title cannot be empty."],
      maxlength: [120, "Task title must be 120 characters or fewer."]
    },
    description: {
      type: String,
      trim: true,
      maxlength: [1000, "Task description must be 1000 characters or fewer."],
      default: ""
    },
    attachmentUrl: {
      type: String,
      default: null,
      validate: {
        validator: (value) => value === null || /^https:\/\//i.test(value),
        message: "Task attachment URL must use HTTPS."
      }
    },
    completed: {
      type: Boolean,
      default: false
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    }
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

module.exports = mongoose.model("Task", taskSchema);
