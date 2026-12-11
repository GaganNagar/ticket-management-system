const mongoose = require("mongoose");
const config = require ("./config.js");

async function connectDB(){
    try{
        await mongoose.connect(config.MONGO_URI)
        console.log("connect to database successfully")
    }
    catch(err){
        console.log("database connection failed with" + err)
        throw err
    }
}
module.exports = connectDB