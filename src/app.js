const express = require('express')
const app = express();

app.use(express.json())

app.get('/api/health', (req, res) => {
    res.status(200).json({
        success : true, 
        message : 'server is healthy now...'
    })
})

module.exports = app