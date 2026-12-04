const express = require('express');
const taskRouter = require("./routes/task.routes")
const app = express();

app.use(express.json())

app.get('/api/health', (req, res) => {
    res.status(200).json({
        success : true, 
        message : 'server is healthy now...'
    })
})

// task router
app.use('/api/tasks', taskRouter)
module.exports = app