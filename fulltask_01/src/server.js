import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/configDB.js";
import configViewEngine from "./config/viewEngine.js";

dotenv.config(); // đọc file .env

const app = express();
const port = process.env.PORT || 3000;

// Middleware cho phép Express đọc JSON
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Cấu hình view engine (nếu bạn dùng ejs)
configViewEngine(app);

// Kết nối MongoDB
connectDB();

// Route mặc định (test server)
app.get("/", (req, res) => {
  res.send("✅ Server is running successfully!");
});

// Lắng nghe server
app.listen(port, () => {
  console.log(`🚀 Server is running at http://localhost:${port}`);
});
