const Task = require("../models/task.model")

const createTask = async (req, res) => {
    try {
        const { description, status} = req.body
        
        const task = await Task.create({
            description, 
            status
        })

        return res.status(201).json({
            success : true, 
            message : "Task created successfully", 
            data : task
        })
    } catch (err) {

        console.log("Create Taks error : ", err)

        return res.status(500).json({
            success : false, 
            message : "internal server error"
        })
    }
}


// Get all task

const getAllTasks = async (req, res) => {
    try {
        const tasks = await Task.find()

        return res.status(200).json({
            success : true, 
            message : "Tasks retrieved successfully", 
            count : tasks.length, 
            data : tasks
        })
    } catch (err) {
        console.error("Get All Tasks Error:", err);

        return res.status(500).json({
            success : false, 
            message : "Internal server error!"
        })
    }
}



module.exports = {
    createTask, 
    getAllTasks
}