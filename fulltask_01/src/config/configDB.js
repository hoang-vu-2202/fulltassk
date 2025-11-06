import { Sequelize } from 'sequelize';

// thay 'node_fulltask', 'root', '1234567@a$' cho đúng DB của bạn
const sequelize = new Sequelize('fulltask_01', 'root', 'anhtu2202', {
  host: 'localhost',
  dialect: 'mysql',
  logging: false,
});

let connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Connection has been established successfully.');
  } catch (error) {
    console.error('❌ Unable to connect to the database:', error);
  }
};

module.exports = connectDB;
