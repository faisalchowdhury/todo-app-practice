const express = require("express");
const connectDB = require("./config/db");
const dotenv = require("dotenv").config();
const todo = require("./routes/todo.routes");
connectDB();

const app = express();

app.use(express.json());

app.use("/api/todo", todo);

module.exports = app;
