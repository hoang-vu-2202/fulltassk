import express from 'express';
import userController from '../controllers/user.controller.js';

const router = express.Router();

/**
 * Routes cho User CRUD
 */

// GET /api/users - Lấy tất cả users
router.get('/', userController.getAllUsers);

// POST /api/users - Tạo user mới
router.post('/', userController.createUser);

// GET /api/users/:id - Lấy user theo ID
router.get('/:id', userController.getUserById);

// PUT /api/users/:id - Cập nhật user
router.put('/:id', userController.updateUser);

// DELETE /api/users/:id - Xóa user
router.delete('/:id', userController.deleteUser);

export default router;
