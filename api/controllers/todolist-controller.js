'use strict';

const mongoose = require('mongoose');
const Task = mongoose.model("Tasks");

// Your preferred approach: object with functions
const tasks = {};

// GET ALL TASKS
tasks.listAllTasks = async function (req, res) {
    try {
        const taskList = await Task.find({}).sort({ Created_date: -1 });
        res.status(200).json(taskList);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// CREATE TASK
tasks.createATask = async function (req, res) {
    try {
        const newTask = new Task(req.body);
        const task = await newTask.save();
        res.status(201).json(task);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

// GET ONE TASK
tasks.readATask = async function (req, res) {
    try {
        const task = await Task.findById(req.params.taskId);
        if (!task) return res.status(404).json({ message: "Task not found" });
        res.status(200).json(task);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// UPDATE TASK
tasks.updateATask = async function (req, res) {
    try {
        const task = await Task.findByIdAndUpdate(
            req.params.taskId,
            req.body,
            { new: true, runValidators: true }
        );
        if (!task) return res.status(404).json({ message: "Task not found" });
        res.status(200).json(task);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

// DELETE TASK
tasks.deleteATask = async function (req, res) {
    try {
        const task = await Task.findByIdAndDelete(req.params.taskId);
        if (!task) return res.status(404).json({ message: "Task not found" });
        res.status(200).json({ message: "Task successfully deleted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

module.exports = tasks;