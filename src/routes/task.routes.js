const express = require("express")
const { createTask, getAllTasks } = require("../controllers/task.controller")

const router = express.Router();

router.post('/', createTask)
router.get('/', getAllTasks)

module.exports = router