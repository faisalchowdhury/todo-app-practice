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
