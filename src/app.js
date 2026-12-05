const express = require('express');
const taskRouter = require("./routes/task.routes")
const errorMiddleware = require("./middlewares/error.middleware")
const app = express();

app.use(express.json())

app.get('/api/health', (req, res) => {
    res.status(200).json({
        success : true, 
        message : 'server is healthy now...'
    })
})

app.get("/api/test-error", (req, res, next) => {
    const error = new Error("This is a test error");
    error.statusCode = 500;
    next(error);
})

// task router
app.use('/api/tasks', taskRouter)
// Error Middleware!
app.use(errorMiddleware);
module.exports = app