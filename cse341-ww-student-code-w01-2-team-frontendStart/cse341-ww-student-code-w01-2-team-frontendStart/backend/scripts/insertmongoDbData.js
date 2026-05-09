'use strcit'

const Connection = require('../dataconnection/mongodbConnection')

const insertData = {}

const sampleData = {
    professionalName: "Mr. Rick Ayanru",
    professionalImage: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/...",
    nameLink: {
        text: "Full-Stack Developer",
        url: "https://linkedin.com/in/yourprofile"
    },
    primaryDescription: "Passionate about building modern web applications with clean code and great user experiences.",
    workDescription1: "I specialize in creating full-stack solutions using modern technologies like TypeScript, Node.js, and React/Next.js.",
    workDescription2: "My goal is to deliver high-quality, scalable applications that solve real-world problems.",
    linkTitleText: "Connect With Me",
    linkedInLink: {
        text: "LinkedIn Profile",
        url: "https://linkedin.com/in/yourprofile"
    },
    githubLink: {
        text: "GitHub Profile",
        url: "https://github.com/yourusername"
    },
    contactText: "Feel free to reach out to me for collaboration opportunities or just to say hello!"
};

insertData.insertProfile = async function () {
    try {
        const db = await Connection.mongodbConnection()
        const collection = db.collection('profile')

        // Check if exact data already exists
        const existingData = await collection.findOne({
            professionalName: sampleData.professionalName,
            primaryDescription: sampleData.primaryDescription
        });
        
        if (existingData) {
            console.log("Professional data already exists. Skipping seed.");
            return;
        }
        const result = await collection.insertOne(sampleData);
        console.log("Sample data inserted successfully");
    return result
    }
    catch (err) {
        console.error(" Error inserting data:", err);
    }
    
}
module.exports = insertData;