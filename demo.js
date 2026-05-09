const env = require("dotenv").config()
const { MongoClient } = require("mongodb");


async function main() {
    
    const uri = process.env.MONGO_URI;
    
    const client = new MongoClient(uri)

    try {
        await client.connect();
        await listDatabases(client)
    } catch (e) {
        console.error(e)
    } finally {
        await client.close();
    }
    
}

main().catch(console.error);

async function listDatabases(client) {
    const databaseList = await client.db().admin().listDatabases();
    console.log(databaseList);

    databaseList.databases.forEach(db => {
        console.log(`${db.name}`)
    })
}

