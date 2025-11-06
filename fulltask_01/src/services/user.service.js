import bcrypt from 'bcryptjs';
import User from '../models/user.model.js';

/**
 * Tạo user mới
 */
const createNewUser = async (userData) => {
  try {
    // Kiểm tra email đã tồn tại chưa
    const existingUser = await User.findOne({ email: userData.email });
    if (existingUser) {
      return {
        success: false,
        message: 'Email đã được sử dụng!',
      };
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(userData.password, salt);

    // Tạo user mới
    const newUser = await User.create({
      email: userData.email,
      password: hashedPassword,
      firstName: userData.firstName,
      lastName: userData.lastName,
      address: userData.address || '',
      phoneNumber: userData.phoneNumber || '',
      gender: userData.gender || 'other',
      image: userData.image || '',
      roleId: userData.roleId || 'R1',
      positionId: userData.positionId || '',
    });

    return {
      success: true,
      message: 'Tạo user thành công!',
      data: {
        id: newUser._id,
        email: newUser.email,
        firstName: newUser.firstName,
        lastName: newUser.lastName,
      },
    };
  } catch (error) {
    console.error('Error in createNewUser service:', error);
    return {
      success: false,
      message: 'Lỗi khi tạo user!',
      error: error.message,
    };
  }
};

/**
 * Lấy tất cả users
 */
const getAllUsers = async () => {
  try {
    const users = await User.find().select('-password'); // Không trả về password
    
    return {
      success: true,
      message: 'Lấy danh sách users thành công!',
      data: users,
    };
  } catch (error) {
    console.error('Error in getAllUsers service:', error);
    return {
      success: false,
      message: 'Lỗi khi lấy danh sách users!',
      error: error.message,
    };
  }
};

/**
 * Lấy user theo ID
 */
const getUserById = async (userId) => {
  try {
    const user = await User.findById(userId).select('-password');
    
    if (!user) {
      return {
        success: false,
        message: 'Không tìm thấy user!',
      };
    }

    return {
      success: true,
      message: 'Lấy thông tin user thành công!',
      data: user,
    };
  } catch (error) {
    console.error('Error in getUserById service:', error);
    return {
      success: false,
      message: 'Lỗi khi lấy thông tin user!',
      error: error.message,
    };
  }
};

/**
 * Cập nhật user
 */
const updateUser = async (userId, updateData) => {
  try {
    const user = await User.findById(userId);
    
    if (!user) {
      return {
        success: false,
        message: 'Không tìm thấy user!',
      };
    }

    // Cập nhật các trường
    if (updateData.firstName) user.firstName = updateData.firstName;
    if (updateData.lastName) user.lastName = updateData.lastName;
    if (updateData.address) user.address = updateData.address;
    if (updateData.phoneNumber) user.phoneNumber = updateData.phoneNumber;
    if (updateData.gender) user.gender = updateData.gender;
    if (updateData.image) user.image = updateData.image;
    if (updateData.roleId) user.roleId = updateData.roleId;
    if (updateData.positionId) user.positionId = updateData.positionId;

    await user.save();

    return {
      success: true,
      message: 'Cập nhật user thành công!',
      data: {
        id: user._id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
      },
    };
  } catch (error) {
    console.error('Error in updateUser service:', error);
    return {
      success: false,
      message: 'Lỗi khi cập nhật user!',
      error: error.message,
    };
  }
};

/**
 * Xóa user
 */
const deleteUser = async (userId) => {
  try {
    const user = await User.findById(userId);
    
    if (!user) {
      return {
        success: false,
        message: 'Không tìm thấy user!',
      };
    }

    await user.deleteOne();

    return {
      success: true,
      message: 'Xóa user thành công!',
    };
  } catch (error) {
    console.error('Error in deleteUser service:', error);
    return {
      success: false,
      message: 'Lỗi khi xóa user!',
      error: error.message,
    };
  }
};

export default {
  createNewUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
};
