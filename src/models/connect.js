import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';
import initModels from './init-models.js';

dotenv.config();

const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASS,
    {
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        dialect: process.env.DB_DIALECT,
        logging: false, // Tắt log các câu query SQL cho đỡ rối console
    }
);

// Khởi tạo tất cả models
const models = initModels(sequelize);

// Test kết nối
const checkConnection = async () => {
    try {
        await sequelize.authenticate();

        console.log('Kết nối thành công đến database db_food_delivery!');
    } catch (error) {
        console.error('Không thể kết nối đến database:', error);
    }
};

checkConnection();

export { sequelize, models };
export default sequelize;

