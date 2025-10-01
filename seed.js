const { connectDB, mongoose } = require('./db');
const { User } = require('./Model/User');
const { Task } = require('./Model/Task');


async function main(){
    await connectDB();

    await User.deleteMany({});
    await Task.deleteMany({});

    await User.insertMany([
        { name: "Tito Mwenda", email: "Tito@example.com", role: "admin" },
        { name: "Bhavna Dahiya", email: "Bhavna@plp.com" }
    ]);

    await Task.insertMany([
        { title: "Write Proposal", status: "todo", owner: "Tito" },
        { title: "Design Schema", status: "in_progress", owner: "Bhavna" }
    ]);

    console.log("Data populated");
    await mongoose.disconnect();
}

main();