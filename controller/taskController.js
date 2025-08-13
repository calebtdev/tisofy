const Tasks = require('../models/task')

// get all task
const getAllTask = async (req, res) => {
    try {
        const tasks = await Tasks.find({})
        res.status(201).json({ success: true, tasks })
    } catch (error) {
        res.status(500).json({ success: false, error })
    }
}

// get a single task

const getSingleTask = async (req, res) => {
    const { taskId } = req.params
    try {
        const task = await Tasks.findById({ _id: taskId })
        res.status(201).json({ success: true, task })
    } catch (error) {
        res.status(500).json({ success: false, error })

    }
}

// create task
const createTask = async (req, res) => {
    const { title, description, tag } = req.body

    if (!title || !description || !tag) {
        return res.status(401).json({ success: false, error: "please provide necessary information" })

    }
    try {

        const task = await Tasks.create(req.body)
        res.status(201).json({ success: true, task })

    } catch (error) {
        res.status(500).json({ success: false, error })
    }
}

// update task

const updateTask = async (req, res) => {
    const { taskId } = req.params

    try {
        const task = await Tasks.findByIdAndUpdate({ _id: taskId }, req.body, { new: true, runValidators: true })
        res.status(200).json({ success: true, task })
    } catch (error) {
        res.status(500).json({ success: false, error })
    }
}

// delete task

const deleteTask = async (req, res) => {
    const { taskId } = req.params
    try {
        const task = await Tasks.findByIdAndDelete({ _id: taskId })
        res.status(200).json({ success: true, message: "task deleted succesffully" })
    } catch (error) {
        res.status(500).json({ success: false, error })
    }
}

module.exports = { getAllTask, createTask, getSingleTask, updateTask, deleteTask }