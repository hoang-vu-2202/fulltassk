# Fulltask 01 - REST API với Node.js, Express và MongoDB

Project CRUD đơn giản sử dụng Node.js, Express.js và MongoDB với Mongoose.

## 🚀 Công nghệ sử dụng

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **bcryptjs** - Hash password
- **dotenv** - Quản lý environment variables
- **EJS** - Template engine

## 📁 Cấu trúc thư mục

```
fulltask_01/
├── src/
│   ├── config/
│   │   ├── configDB.js      # Cấu hình kết nối MongoDB
│   │   ├── viewEngine.js    # Cấu hình EJS
│   │   └── config.json      # Config cho Sequelize (không dùng)
│   ├── controllers/
│   │   └── user.controller.js  # Controller xử lý request/response
│   ├── models/
│   │   └── user.model.js    # Schema MongoDB cho User
│   ├── routes/
│   │   └── user.route.js    # Định nghĩa API routes
│   ├── services/
│   │   └── user.service.js  # Business logic
│   └── server.js            # Entry point
├── .env.example             # Template cho file .env
├── .gitignore
├── package.json
└── README.md
```

## 📦 Cài đặt

### 1. Clone project

```bash
git clone https://github.com/hoang-vu-2202/fulltassk.git
cd fulltask_01
```

### 2. Cài đặt dependencies

```bash
npm install
```

### 3. Cấu hình MongoDB

#### Option 1: Sử dụng MongoDB local

- Cài đặt [MongoDB Community Edition](https://www.mongodb.com/try/download/community)
- Cài đặt [MongoDB Compass](https://www.mongodb.com/try/download/compass) để quản lý database

#### Option 2: Sử dụng MongoDB Atlas (Cloud)

- Tạo tài khoản miễn phí tại [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- Tạo cluster mới
- Lấy connection string

### 4. Tạo file .env

Copy file `.env.example` thành `.env` và cấu hình:

```bash
cp .env.example .env
```

Sửa file `.env`:

```env
PORT=3000
NODE_ENV=development

# Local MongoDB
MONGODB_URI=mongodb://localhost:27017/fulltask_db

# Hoặc MongoDB Atlas
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/fulltask_db
```

### 5. Chạy server

#### Development mode (với nodemon)

```bash
npm run dev
```

#### Production mode

```bash
npm start
```

Server sẽ chạy tại: `http://localhost:3000`

## 🔌 API Endpoints

### User CRUD Operations

| Method | Endpoint | Mô tả |
|--------|----------|-------|
| GET | `/api/users` | Lấy tất cả users |
| GET | `/api/users/:id` | Lấy user theo ID |
| POST | `/api/users` | Tạo user mới |
| PUT | `/api/users/:id` | Cập nhật user |
| DELETE | `/api/users/:id` | Xóa user |

### Request Examples

#### 1. Tạo user mới

```bash
POST http://localhost:3000/api/users
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "123456",
  "firstName": "Nguyễn",
  "lastName": "Văn A",
  "address": "123 Đường ABC, Quận 1, TP.HCM",
  "phoneNumber": "0912345678",
  "gender": "male",
  "roleId": "R1",
  "positionId": "P1"
}
```

#### 2. Lấy tất cả users

```bash
GET http://localhost:3000/api/users
```

#### 3. Lấy user theo ID

```bash
GET http://localhost:3000/api/users/6543210abcdef1234567890
```

#### 4. Cập nhật user

```bash
PUT http://localhost:3000/api/users/6543210abcdef1234567890
Content-Type: application/json

{
  "firstName": "Trần",
  "lastName": "Văn B",
  "phoneNumber": "0987654321"
}
```

#### 5. Xóa user

```bash
DELETE http://localhost:3000/api/users/6543210abcdef1234567890
```

## 📊 User Schema

```javascript
{
  email: String (required, unique),
  password: String (required, hashed),
  firstName: String (required),
  lastName: String (required),
  address: String,
  phoneNumber: String,
  gender: String (male/female/other),
  image: String,
  roleId: String (R1: Patient, R2: Doctor, R3: Admin),
  positionId: String,
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

## 🔒 Security

- Password được hash bằng bcryptjs với salt rounds = 10
- Password không được trả về trong response
- MongoDB ObjectId được sử dụng làm primary key

## 🛠️ Testing với Postman/Thunder Client

1. Import collection hoặc tạo requests mới
2. Test từng endpoint theo thứ tự:
   - Tạo user mới
   - Lấy danh sách users
   - Lấy user theo ID
   - Cập nhật user
   - Xóa user

## 📝 Scripts

```json
{
  "start": "node src/server.js",      // Chạy production
  "dev": "nodemon src/server.js"      // Chạy development với auto-reload
}
```

## 🐛 Troubleshooting

### Lỗi kết nối MongoDB

```
❌ MongoDB connection error
```

**Giải pháp:**
- Kiểm tra MongoDB đã chạy chưa
- Kiểm tra MONGODB_URI trong file .env
- Với MongoDB Atlas: Kiểm tra whitelist IP và credentials

### Lỗi port đã được sử dụng

```
Error: listen EADDRINUSE: address already in use :::3000
```

**Giải pháp:**
- Đổi PORT trong file .env
- Hoặc kill process đang dùng port 3000

## 👨‍💻 Author

**Sỹ Hoàng Vũ**

## 📄 License

ISC
