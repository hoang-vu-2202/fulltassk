import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/configDB.js";
import configViewEngine from "./config/viewEngine.js";
import userRoutes from "./routes/user.route.js";
import homeRoutes from "./routes/home.route.js";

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

// Web UI Routes (Views with EJS)
app.use("/", homeRoutes);

// API Routes (JSON responses)
app.use("/api/users", userRoutes);

// Lắng nghe server
app.listen(port, () => {
  console.log(`🚀 Server is running at http://localhost:${port}`);
});
