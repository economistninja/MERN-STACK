const { connectDB, mongoose } = require('./db');
const { User } = require('./Model/User');
const { Task } = require('./Model/Task');

async function main(){
    await connectDB();

    // CREATE
    const john = await User.create({ name: "Bhavna Dahiya", email: "Bhavna@plp.com" });
    console.log("Created: ", Bhavna);


    // READ
    const users = await User.find().select("name email");
    console.log("All Users: ", users);

    // UPDATE
    await User.updateOne({ email: "Bhavna@plp.com"}, { role: "admin"});
    console.log("Updated Bhavna's role")

    // DELETE
    await User.deleteOne({ email: "Bhavna@plp.com"});
    console.log("Bye Bhavna")

    // AGGREGATION
    const byStatus = await Task.aggregate([
        { $group: { _id: "$status", total: { $sum: 1 } } }
    ]);
    console.log("Tasks by Status: ", byStatus);

    await mongoose.disconnect();
}

main();