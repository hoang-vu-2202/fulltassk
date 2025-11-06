import userService from '../services/user.service.js';

/**
 * Controller để lấy tất cả users
 */
const getAllUsers = async (req, res) => {
  try {
    const result = await userService.getAllUsers();
    
    if (result.success) {
      return res.status(200).json({
        success: true,
        message: result.message,
        data: result.data,
      });
    }
    
    return res.status(400).json({
      success: false,
      message: result.message,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Lỗi server!',
      error: error.message,
    });
  }
};

/**
 * Controller để tạo user mới
 */
const createUser = async (req, res) => {
  try {
    const result = await userService.createNewUser(req.body);
    
    if (result.success) {
      return res.status(201).json({
        success: true,
        message: result.message,
        data: result.data,
      });
    }
    
    return res.status(400).json({
      success: false,
      message: result.message,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Lỗi server!',
      error: error.message,
    });
  }
};

/**
 * Controller để lấy user theo ID
 */
const getUserById = async (req, res) => {
  try {
    const result = await userService.getUserById(req.params.id);
    
    if (result.success) {
      return res.status(200).json({
        success: true,
        message: result.message,
        data: result.data,
      });
    }
    
    return res.status(404).json({
      success: false,
      message: result.message,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Lỗi server!',
      error: error.message,
    });
  }
};

/**
 * Controller để cập nhật user
 */
const updateUser = async (req, res) => {
  try {
    const result = await userService.updateUser(req.params.id, req.body);
    
    if (result.success) {
      return res.status(200).json({
        success: true,
        message: result.message,
        data: result.data,
      });
    }
    
    return res.status(404).json({
      success: false,
      message: result.message,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Lỗi server!',
      error: error.message,
    });
  }
};

/**
 * Controller để xóa user
 */
const deleteUser = async (req, res) => {
  try {
    const result = await userService.deleteUser(req.params.id);
    
    if (result.success) {
      return res.status(200).json({
        success: true,
        message: result.message,
      });
    }
    
    return res.status(404).json({
      success: false,
      message: result.message,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Lỗi server!',
      error: error.message,
    });
  }
};

export default {
  getAllUsers,
  createUser,
  getUserById,
  updateUser,
  deleteUser,
};
