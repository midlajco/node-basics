import express from "express";
import { validateTodo } from "../validation.js";
import fs from "fs";
import path from "path";

const router = express.Router();
const filepath = path.join(import.meta.dirname, "../todos.json");

router.get("/", (req, res) => {
  fs.readFile(filepath, "utf-8", (err, data) => {
    const todos = JSON.parse(data);
    res.send(todos);
  });
});

router.get("/:id", (req, res) => {
  const id = req.params.id;

  fs.readFile(filepath, "utf-8", (err, data) => {
    const todos = JSON.parse(data);
    const todo = todos.filter((todo) => todo.id == id);
     if (!todo) {
      return res.status(404).json({
        message: "Todo not found",
      });
    }
    res.send(todo);
  });
});

router.post("/", validateTodo, (req, res) => {
  const id = req.params.id;
  fs.readFile(filepath, "utf-8", (err, data) => {
    const todos = JSON.parse(data);
    const title = req.body.title;
    const newTodo = {
      id: Date.now(),
      title: title,
      completed: false,
    };
    todos.push(newTodo);
    fs.writeFile(filepath, JSON.stringify(todos, null, 2), () => {
      res.send(newTodo);
    });
  });
});

router.delete("/:id", (req, res) => {
  const id = req.params.id;

  fs.readFile(filepath, "utf-8", (err, data) => {
    const id = req.params.id;

    let todos = JSON.parse(data);
    todos = todos.filter((todo) => todo.id != id);
    
    fs.writeFile(filepath, JSON.stringify(todos), () => {
      res.send(todos);
    });
  });
});

router.put("/:id", (req, res) => {
  const id = req.params.id;

  fs.readFile(filepath, "utf-8", (err, data) => {
    const todos = JSON.parse(data);
    let todo = todos.find((todo) => todo.id == id);
    if (!todo) {
      return res.status(404).json({
        message: "Todo not found",
      });
    }
    todo.title = req.body.title;
    todo.completed = true;
    console.log(todo);
    fs.writeFile(filepath, JSON.stringify(todos), () => {
      res.send(todos);
    });
  });
});

export default router;
