// const express = require("express");
// const jwt = require("jsonwebtoken");
// const { JWT_SECRET } = require("../middleware/user");
// const { UserModel } = require("../../../../week7/db");
import express from "express";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../middleware/user.js";
import { UserModel } from "../db/index.js";

export const userRouter = express.Router();

userRouter.post("/signup", async (req, res) => {
    const name = req.body.name;
    const email = req.body.email;
    const password = req.body.password;

    await UserModel.create({
        name,
        email,
        password
    })

    res.json({
        message: "You're signed up !"
    })
})

userRouter.post("/signin", async (req, res) => {
    const email = req.body.email;
    const password = req.body.password;

    const user = await UserModel.findOne({
        email,
        password
    })

    if (user) {
        const token = jwt.sign({email}, JWT_SECRET);
        res.json({token});
    } else {
        res.status(403).json({message: "Invalid Credentials"})
    }
})