// const mongoose = require("mongoose");
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {type: String, required: true},
    email: {type: String, required: true},
    password: {type: String, required: true}
});

export const UserModel = mongoose.model("User", userSchema);

const todoSchema = new mongoose.Schema({
    userid: {type: mongoose.Schema.Types.ObjectId, ref: "User", required: true},
    task: {type: String, required: true},
    status: {type: String, enum:["pending", "completed"], default:"pending"}
})

export const TodoModel = mongoose.model("Todo", todoSchema);