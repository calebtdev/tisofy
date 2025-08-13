require('dotenv').config()
const express = require('express')
const app = express()
const PORT = process.env.PORT
const mongoose = require('mongoose')
const router = require('./routes/taskrouter')
const dbURI = process.env.dbURI
// app.create, read, update, delete 

app.use(express.json())
app.use('/api/v1/', router)




const start = async () => {
    try {
        await mongoose.connect(dbURI)
        app.listen(PORT, () => {
            console.log(`server running on port ${PORT}... and db connected`);
        })
    } catch (error) {
        console.log(error)
    }
}

start()





