// require("dns").setDefaultResultOrder("ipv4first");

const dns = require("dns");

dns.setServers(["8.8.8.8", "1.1.1.1"]);

require("dotenv").config();

const app = require("./app");

const connectDB = require("./config/db");

connectDB();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});


// require("dotenv").config();

// console.log("MONGO_URI loaded:", !!process.env.MONGO_URI);

// const app = require("./app");