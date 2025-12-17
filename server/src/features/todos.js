import { Router } from "express";
import Todo from "../models/Todo.js";
import { asyncHandler } from "../middleware.js";

const router = Router();

// @route   GET /api/v1/todos/:id
router.get(
  "/todos/:id",
  asyncHandler(async (req, res) => {
    const todo = await Todo.findById(req.params.id);
    if (!todo) {
      res.status(404);
      throw new Error("Todo not found");
    }
    res.json(todo);
  })
);

// @route   POST /api/v1/todos
router.post(
  "/todos",
  asyncHandler(async (req, res) => {
    const { title } = req.body;
    const newTodo = new Todo({ title });
    const savedTodo = await newTodo.save();
    res.status(201).json(savedTodo);
  })
);

export default router;
