require('dotenv').config();
const app = require('./src/app')
const connectDB = require('./src/config/db')

const PORT = process.env.PORT || 5000

const serverStart = async () => {
    try {
        await connectDB();
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
            console.log(`Environment: ${process.env.NODE_ENV}`)
        })
    } catch (err) {
        console.log('Server connection error : ', err.message);
        process.exit(1)
    }
}

serverStart()