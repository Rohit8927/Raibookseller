const dotenv = require("dotenv");
const app = require("./app");

// Load Environment Variables
dotenv.config();

const PORT = process.env.PORT || 5000;

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});