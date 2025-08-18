const { default: mongoose } = require("mongoose");
const Todo = require("../models/Todo");

exports.createTodo = async (req, res) => {
  try {
    const { title } = req.body;

    const todo = new Todo({ title });
    await todo.save();
    res.status(201).json({ message: "Todo saved" });
  } catch (err) {
    console.log(err);
  }
};

exports.getAllTodo = async (req, res) => {
  try {
    const result = await Todo.find();
    res.status(200).json(result);
  } catch (err) {
    res.status(404).json({ message: "data not found" });
  }
};

exports.getTodoById = async (req, res) => {
  try {
    const id = req.params.id;
    console.log(id);
    const query = { _id: id };
    const result = await Todo.findOne(query);
    res.status(200).json(result);
  } catch (err) {
    res.status(404).json({ message: "data not found" });
  }
};

exports.editTodo = async (req, res) => {
  try {
    const id = req.params.id;
    const query = { _id: id };
    const { title } = req.body;

    const doc = {
      $set: {
        title,
      },
    };

    const update = await Todo.updateOne(query, doc);
    res.status(200).json(update);
  } catch (err) {
    res.status(404).json({ message: "Update Failed" });
  }
};

exports.deleteTodo = async (req, res) => {
  try {
    const id = req.params.id;
    const query = { _id: id };
    console.log(id);
    const result = await Todo.deleteOne(query);
    res.status(200).json(result);
  } catch (err) {
    res.status(404).json({ message: "Delete failed" });
  }
};
