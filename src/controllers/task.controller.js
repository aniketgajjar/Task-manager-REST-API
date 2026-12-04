const mongoose = require("mongoose")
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

        console.log("Create Task error : ", err)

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

// Get task by ID

const getTaskById = async (req, res) => {
    try {
        const {id} = req.params

        if(!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success : false, 
                message : "Invalid Task ID"
            })
        }

        const task = await Task.findById(id)

        if(!task) {
            return res.status(400).json({
                success : false, 
                message : "Task is NOT Found"
            })
        }

        return res.status(200).json({
            success : true, 
            message : "Task retrieved successfully",
            data : task
        })
    } catch (err) {
        console.error("Get Task By ID Error:", err);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
}

// update task

const updateTask = async (req, res) => {
    try {
        const {id} = req.params
        const { description, status} = req.body

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success : false, 
                message : "Invalid Task ID"
            })
        }

        if (description === undefined && status === undefined) {
            return res.status(400).json({
                success : false, 
                message : "Please provide description or status to update"
            })
        }

        const updateData = {}

        if (description !== undefined) {
            updateData.description = description
        }

        if (status !== undefined) {
            updateData.status = status
        }

        const updateTask = Task.findByIdAndUpdate(
            id, 
            updateData, 
            {
                new : true,
                runValidators : true
            }
        )


        if (!updateTask) {
            return res.status(400).json({
                success : false, 
                message : "Task NOT Found"
            })
        }

        return res.status(200).json({
            success : true, 
            message : "Task Updated Successfully", 
            data : updateData
        })
    } catch (err) {
        console.error("Update Task Error:", err);        

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
}

// Delete task

const deleteTask = async (req, res) => {
    try {
        const {id} = req.params

        if (!mongoose.Types.ObjectId.isValid(id) ) {
            return res.status(400).json({
                success : false, 
                message : "Invalid Task ID"
            })
        }

        const deleteTask = await Task.findByIdAndDelete(id)

        if (!deleteTask) {
            return res.status(400).json({
                success : false, 
                message : "Task NOT Found"
            })
        }

        return res.status(200).json({
            success : true, 
            message : "Task Deleted Successfully", 
            data : deleteTask
        })
    } catch (err) {
        console.error("Delete Task Error:", err);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        })
    }
} 

module.exports = {
    createTask, 
    getAllTasks, 
    getTaskById, 
    updateTask, 
    deleteTask
}