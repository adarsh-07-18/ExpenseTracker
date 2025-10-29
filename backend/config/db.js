const mongoose = require('mongoose');

const connectDB = async ()=>{
try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected successfully\n")
} catch (error) {
    console.log("Error in connecting MongoDb:", error.message);
    process.exit(1)
}
}

module.exports = connectDB;