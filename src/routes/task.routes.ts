import { Router } from "express";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  toggleTask,
} from "../controller/task.controller";
import { authenticate } from "../middleware/auth.middleware";

const router = Router();

router.use(authenticate); // Protect all routes

router.get("/", getTasks);
router.post("/", createTask);
router.patch("/:id", updateTask);
router.delete("/:id", deleteTask);
router.patch("/:id/toggle", toggleTask);

export default router;
