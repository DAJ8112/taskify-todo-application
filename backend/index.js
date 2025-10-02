// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");
// const userRoutes = require("./routes/user.js");
// const todoRoutes = require("./routes/todo.js");
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import {userRouter} from "./routes/user.js";
import {todoRouter} from "./routes/todo.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.use("/user", userRouter);
app.use("/todo", todoRouter);


const port = process.env.PORT;
const mongouri = process.env.MONGO_URI;

await mongoose.connect(mongouri);

app.listen(port);