import userService from '../services/user.service.js';

// Hàm getHomePage
const getHomePage = async (req, res) => {
  try {
    const data = await userService.getAllUsers();
    return res.render('homepage.ejs', {
      data: JSON.stringify(data)
    });
  } catch (e) {
    console.log(e);
  }
};

// Hàm getAbout
const getAboutPage = (req, res) => {
  return res.render('test/about.ejs');
};

// Hàm CRUD
const getCRUD = (req, res) => {
  return res.render('crud.ejs');
};

// Hàm findAll CRUD
const getFindAllCrud = async (req, res) => {
  try {
    const data = await userService.getAllUsers();
    return res.render('users/findAllUser.ejs', {
      datalist: data.data
    });
  } catch (e) {
    console.log(e);
  }
};

// Hàm post CRUD
const postCRUD = async (req, res) => {
  const message = await userService.createNewUser(req.body);
  console.log(message);
  return res.send('Post crud to server');
};

// Hàm lấy dữ liệu để edit
const getEditCRUD = async (req, res) => {
  const userId = req.query.id;
  if (userId) {
    const userData = await userService.getUserById(userId);
    return res.render('users/editUser.ejs', {
      data: userData.data
    });
  } else {
    return res.send('không lấy được id');
  }
};

// Hàm put CRUD
const putCRUD = async (req, res) => {
  const data = req.body;
  const data1 = await userService.updateUser(data.id, data);
  return res.render('users/findAllUser.ejs', {
    datalist: data1
  });
};

// Hàm xóa user
const deleteCRUD = async (req, res) => {
  const id = req.query.id;
  if (id) {
    await userService.deleteUser(id);
    return res.send('Deleted!!!!!!!!!!!!!!');
  } else {
    return res.send('Not find user');
  }
};

export default {
  getHomePage,
  getAboutPage,
  getCRUD,
  postCRUD,
  getFindAllCrud,
  getEditCRUD,
  putCRUD,
  deleteCRUD
};
