import { Request, Response } from "express";
import { Prisma } from "../generated/prisma";
import { prisma } from "../config/prisma";

// GET /tasks
export const getTasks = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const userId = req.body.userId as string;

    const search =
      typeof req.query.search === "string" ? req.query.search : "";

    const status =
      typeof req.query.status === "string" ? req.query.status : undefined;

    const page =
      typeof req.query.page === "string" ? Number(req.query.page) : 1;

    const limit =
      typeof req.query.limit === "string" ? Number(req.query.limit) : 10;

    const where: Prisma.TaskWhereInput = {
      userId,
    };

    if (status === "true" || status === "false") {
      where.status = status === "true";
    }

    if (search.trim() !== "") {
      where.title = {
        contains: search,
        mode: "insensitive",
      };
    }

    const skip = (page - 1) * limit;

    const [tasks, total] = await prisma.$transaction([
      prisma.task.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: "desc" },
      }),
      prisma.task.count({ where }),
    ]);

    res.json({
      tasks,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    res.status(500).json({ error });
  }
};

// POST /tasks
export const createTask = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const userId = req.body.userId as string;
    const { title } = req.body;

    const task = await prisma.task.create({
      data: { title: String(title), userId },
    });

    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ error });
  }
};

// PATCH /tasks/:id
export const updateTask = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const userId = req.body.userId as string;
    const { id } = req.params;
    const { title, status } = req.body;

    if (!id) {
      res.status(400).json({ message: "Task ID is required" });
      return;
    }

    const data: Prisma.TaskUpdateInput = {};

    if (title !== undefined) data.title = String(title);
    if (status !== undefined) data.status = Boolean(status);

    if (Object.keys(data).length === 0) {
      res.status(400).json({ message: "No fields to update" });
      return;
    }

    const result = await prisma.task.updateMany({
      where: { id: String(id), userId },
      data,
    });

    if (result.count === 0) {
      res.status(404).json({ message: "Task not found" });
      return;
    }

    res.json({ message: "Task updated successfully" });
  } catch (error) {
    res.status(500).json({ error });
  }
};

// DELETE /tasks/:id
export const deleteTask = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const userId = req.body.userId as string;
    const { id } = req.params;

    if (!id) {
      res.status(400).json({ message: "Task ID is required" });
      return;
    }

    const result = await prisma.task.deleteMany({
      where: { id: String(id), userId },
    });

    if (result.count === 0) {
      res.status(404).json({ message: "Task not found" });
      return;
    }

    res.json({ message: "Task deleted successfully" });
  } catch (error) {
    res.status(500).json({ error });
  }
};

// PATCH /tasks/:id/toggle
export const toggleTask = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const userId = req.body.userId as string;
    const { id } = req.params;

    if (!id) {
      res.status(400).json({ message: "Task ID is required" });
      return;
    }

    const task = await prisma.task.findFirst({
      where: { id: String(id), userId },
    });

    if (!task) {
      res.status(404).json({ message: "Task not found" });
      return;
    }

    const updatedTask = await prisma.task.update({
      where: { id: task.id },
      data: { status: !task.status },
    });

    res.json(updatedTask);
  } catch (error) {
    res.status(500).json({ error });
  }
};
