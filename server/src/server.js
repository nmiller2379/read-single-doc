import dotenv from "dotenv";
dotenv.config();
import app from "./app.js";
import connectDB from "./db.js";

connectDB(process.env.MONGODB_URI);

const PORT = process.env.PORT || 5000;
const server = app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

server.on("error", (error) => {
  console.error("Server error:", error);
});

export default app;
