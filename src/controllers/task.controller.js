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
    } catch ({err}) {
        return res.status(500).json({
            success : false, 
            message : "internal server error"
        })
    }
}


module.exports = {
    createTask
}