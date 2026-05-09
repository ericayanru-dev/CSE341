'use strict'

//Frame Work and Dependencies
const express = require("express");
const app = express();
const dotenv = require("dotenv")
const bodyParser = require("body-parser")
const cors = require("cors")

//Business logic
const professionalRoute = require("./routes/professionalRoute")
const Connection = require("./dataconnection/mongodbConnection")
const insertData = require("./scripts/insertmongoDbData")

dotenv.config()

//middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.json());

//MongoDB


//route
app.use("/professional", professionalRoute)

// 404 Handler
app.use((req, res) => {
    res.status(404).json({error: "Route not found"})
})

const HOST = process.env.HOST || "localhost";
const PORT = process.env.PORT || 8080;

async function startServer() {
    try {
        const db = await Connection.mongodbConnection()

        if (!db) {
            return console.error('Error connecting to db')
        }

        // Seed data once
        await insertData.insertProfile();
        
        app.listen(PORT, ()=> console.log(`App listening at ${HOST}:${PORT}`))
    } catch (err) {
        console.error("Failed to start server:", err)
    }
}

startServer()