"use strict"

const  Connection  = require('../dataconnection/mongodbConnection');

const professionalController = {};

professionalController.getData = async function (req, res) {
    try {
        const db = await Connection.mongodbConnection()
        const data = await db
            .collection("profile")
            .find()
            .toArray();

        if (data.length === 0) {
            return res.status(404).json('not found')
        }

        res.status(200).json(data[0]);
        return data[0]

    } catch (error) {
        console.error("Controller Error:", error);
        res.status(500).json({ error: "Failed to fetch data" });
    }
}

module.exports = professionalController