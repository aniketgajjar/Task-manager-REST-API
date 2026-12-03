const mongoose = require("mongoose")

const taskSchema = new mongoose.Schema({
    description : {
        type: String,
        required: [true, "Task description is required"],
        trim: true,
        minlength: [1, "Task description cannot be empty"]
    }, 
    status : {
        type: String,
            enum: {
                values: ["TODO", "IN_PROGRESS", "DONE"],
                message: "Invalid task status"
            },
        default: "TODO"
    }
},
{
    timestamps: true
})

const Task = mongoose.model('Task', taskSchema)

module.exports = Task