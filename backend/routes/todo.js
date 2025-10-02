// const express = require("express");
// const mongoose = require("mongoose");
// const { authenticate, JWT_SECRET } = require("../middleware/user.js");
// const { UserModel, TodoModel } = require("../db/index.js");
import express from "express";
import { authenticate, JWT_SECRET } from "../middleware/user.js";
import { UserModel, TodoModel } from "../db/index.js";

export const todoRouter = express.Router();

todoRouter.use(express.json());
todoRouter.use(authenticate);

todoRouter.get("/todos", async (req, res) => {
    const user = await UserModel.findOne({email: req.email});
    
    if(!user) {
        res.status(404).json({message: "User not found"});
    }
    console.log(user);
    console.log(user._id);
    const tasks = await TodoModel.find({userid: user._id});
    res.json(tasks);
});

todoRouter.post("/addtodo", async (req, res) => {
    const task = req.body.task;

    if(!task) {
        res.status(404).json({
            message: "Task required"
        })
    }
    const user = await UserModel.findOne({email: req.email});

    await TodoModel.create({
        userid: user._id,
        task: task
    });

    res.json({message: "task saved successfully"})
});

// app.delete("/remove", async (req, res) => {

// });

// app.put("/edit", async (req, res) => {

// })
