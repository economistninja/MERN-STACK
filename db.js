// connection to mongodb file
const mongoose = require('mongoose'); // common js
// import mongoose from 'mongoose'; // es6
require('dotenv').config();

async function connectDB() {

    await mongoose.connect(process.env.MONGODBATLAS_URI);
    console.log("MongoDB connected");
}
module.exports = {connectDB, mongoose};