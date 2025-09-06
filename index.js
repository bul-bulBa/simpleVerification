const express = require('express')
const mongoose = require('mongoose')
const { MongoClient, ServerApiVersion} = require('mongodb')
const authRouter = require('./authRouter')
const User = require('./models/User')
const Role = require('./models/Role')

// this cluster has been deleted, if you want to work with this project you 
//shoud create new cluster and change this uri
const uri = "mongodb+srv://bul:6PAWUyEHftk4YSZ9@cluster0.qjypitb.mongodb.net/simpleVerification?retryWrites=true&w=majority&appName=Cluster0";
const PORT  = process.env.PORT || 3000

const app = express()

app.use(express.json())
app.use('/auth', authRouter)

const start = async () => {
    try {
        await mongoose.connect(uri)

        app.listen(PORT, () => console.log(`server started on port: http://localhost:${PORT}`))
    } catch(e) {
        console.log(e)
    }
}

start()
