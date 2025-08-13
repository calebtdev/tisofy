const express = require('express')
const router = express.Router()
const { getAllTask, createTask, getSingleTask, updateTask, deleteTask } = require('../controller/taskController')


// get all task
router.get('/', getAllTask)

// get a single task
router.get('/gettask/:taskId/', getSingleTask)

// create task
router.post('/createtask', createTask)

// update task
router.patch('/updatetask/:taskId', updateTask)

// delete task

router.delete('/deletetask/:taskId', deleteTask)

module.exports = router