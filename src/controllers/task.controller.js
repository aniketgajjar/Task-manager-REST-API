const mongoose = require("mongoose")
const Task = require("../models/task.model")
const {sendError, sendSuccess} = require("../utils/response")

const createTask = async (req, res) => {
    try {
        const { description, status} = req.body
        
        const task = await Task.create({
            description, 
            status
        })

        return sendSuccess(
            res, 
            201, 
            "Task created successfully", 
            {
                task
            }
        )
    } catch (err) {

        console.log("Create Task error : ", err)

        return sendError(
            res, 
            500, 
            "Internal server error"
        )
    }
}


// Get all task

const getAllTasks = async (req, res) => {
    try {

        const { status, completed} = req.query

        const filter = {}

        if (status !== undefined) {
            const allowedStatues = [
                "TODO", 
                "IN_PROGRESS", 
                "DONE"
            ]

            if (!allowedStatues.includes(status)) {
                return sendError(
                    res, 
                    400, 
                    "Invalid Task Status"
                )
            }

            filter.status = status
        }

        if (completed !== undefined) {
            if (completed !== "true" && completed !== "false") {
                return sendError(
                    res,
                    400,
                    "Completed must be true or false"
                );
            }

            filter.status = completed === "true"
                ? "DONE"
                : { $in: ["TODO", "IN_PROGRESS"] };
        }

        const tasks = await Task.find(filter)

        return sendSuccess(
            res,
            200,
            "Tasks retrieved successfully",
            {
                count: tasks.length,
                tasks
            }
        )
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
            return sendError(
                res, 
                400, 
                "Invalid Task ID"
            )
        }

        const task = await Task.findById(id)

        if(!task) {
            return sendError(
                res, 
                400, 
                "Task is NOT Found"
            )
        }

        return sendSuccess (
            res,
            200, 
            "Task retrieved successfully", 
            {
                task
            }
        )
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
            return sendError(
                res, 
                400, 
                "Invalid Task ID"
            )
        }

        if (description === undefined && status === undefined) {
            return sendError(
                res, 
                500, 
                "Please provide description or status to update"
            )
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
            return 
            sendError(
                res, 
                400, 
                "Task NOT FOund"
            )
        }

        return sendSuccess (
            res, 
            200, 
            "Task Updated Successfully", 
            {
                updateData
            }
        )
    } catch (err) {
        console.error("Update Task Error:", err);        

        return sendError (
            res, 
            500, 
            "Internal server error"
        )
    }
}

// Delete task

const deleteTask = async (req, res) => {
    try {
        const {id} = req.params

        if (!mongoose.Types.ObjectId.isValid(id) ) {
            return rendError (
                res, 
                400, 
                "Invalid Task ID"
            )
        }

        const deleteTask = await Task.findByIdAndDelete(id)

        if (!deleteTask) {
            return sendError(
                res, 
                400, 
                "Task NOT Found"
            )
        }

        return sendSuccess (
            res, 
            200, 
            "Task Deleted Successfully", 
            {
                deleteTask
            }
        )
    } catch (err) {
        console.error("Delete Task Error:", err);

        return sendSuccess (
            res, 
            500, 
            "Internal Server Error"
        )
    }
} 

module.exports = {
    createTask, 
    getAllTasks, 
    getTaskById, 
    updateTask, 
    deleteTask
}