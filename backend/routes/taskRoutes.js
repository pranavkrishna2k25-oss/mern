import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { createTask, getTasks, getTask, updateTask, deleteTask } from "../controllers/taskController.js";

const router = express.Router();

router.route("/")
  .get(protect, getTasks)
  .post(protect, createTask);

router.route("/:id")
  .get(protect, getTask)
  .put(protect, updateTask)
  .delete(protect, deleteTask);

export default router;
