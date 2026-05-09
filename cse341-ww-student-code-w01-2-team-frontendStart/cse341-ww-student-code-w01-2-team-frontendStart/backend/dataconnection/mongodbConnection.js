'use strict'

const mongodb = require('mongodb').MongoClient
require('dotenv').config()



// Mongo Connection
const Connection ={}

let dbClient;
let db;

Connection.mongodbConnection = async function () {
    if (db) {
        console.log('db already connected')
        return db
    }
    try {
        dbClient = new mongodb(process.env.MONGO_URI)
        await dbClient.connect();
        db = dbClient.db("portfolioDB");
        console.log("MongoDB connected");
        return db
    } catch (err) {
        console.error('MongoDB Connection Error:', err);
        throw err;
    }
}

Connection.getDB = function () {
    if (!db) {
        throw new Error("Database not initialized. Call connectDB first.");
    }
    return db;
}

module.exports = Connection