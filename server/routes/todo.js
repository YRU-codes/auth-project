const express = require('express');
const router = express.Router();
const db = require('../db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const requireAuth = require('../middleware/requireAuth');
require('dotenv').config();

router.get("/", async (req, res) => {
    try {
      const userId = req.user.id; // extracted from token
      const [todos] = await db.execute("SELECT * FROM todo WHERE user_id = ?", [userId]);
      res.json(todos);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Server error" });
    }
  });
  
  // ✅ Create a new todo
  router.post("/", async (req, res) => {
    try {
      const userId = req.user.id;
      const { title } = req.body;
  
      if (!title) return res.status(400).json({ error: "Title is required" });
  
      const [result] = await db.execute(
        "INSERT INTO todo (user_id, title) VALUES (?, ?)",
        [userId, title]
      );
  
      res.status(201).json({
        id: result.insertId,
        user_id: userId,
        title,
        completed: false,
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Server error" });
    }
  });

  // ✅ Update a todo
router.put("/:id",  async (req, res) => {
    try {
      const userId = req.user.id;
      const { id } = req.params;
      const { title, completed } = req.body;
  
      const [result] = await db.execute(
        "UPDATE todo SET title = ?, completed = ? WHERE id = ? AND user_id = ?",
        [title, completed, id, userId]
      );
  
      if (result.affectedRows === 0)
        return res.status(404).json({ error: "Todo not found or unauthorized" });
  
      res.json({ message: "Todo updated successfully" });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Server error" });
    }
  });
  
  // ✅ Delete a todo
  router.delete("/:id",  async (req, res) => {
    try {
      const userId = req.user.id;
      const { id } = req.params;
  
      const [result] = await db.execute(
        "DELETE FROM todo WHERE id = ? AND user_id = ?",
        [id, userId]
      );
  
      if (result.affectedRows === 0)
        return res.status(404).json({ error: "Todo not found or unauthorized" });
  
      res.json({ message: "Todo deleted successfully" });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Server error" });
    }
  });