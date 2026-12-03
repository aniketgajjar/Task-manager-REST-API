const express = require('express');
const { createTask } = require('./controllers/task.controller');
const app = express();

app.use(express.json())

app.get('/api/health', (req, res) => {
    res.status(200).json({
        success : true, 
        message : 'server is healthy now...'
    })
})

// task router
app.use('/api/tasks', createTask)
module.exports = app