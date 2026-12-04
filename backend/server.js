const path = require("node:path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const app = require("./app");
const connectDB = require("./config/db");

const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`ToyJoy Express Backend running on http://localhost:${PORT}`);
      console.log(`Toys API: http://localhost:${PORT}/api/toys`);
      console.log(`Users API: http://localhost:${PORT}/api/users`);
      console.log(`Tasks API: http://localhost:${PORT}/api/tasks`);
    });
  })
  .catch((error) => {
    console.error("Failed to connect to MongoDB:", error.message);
    process.exitCode = 1;
  });