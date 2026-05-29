import { models } from '../models/connect.js';
const { order } = models;

const orderService = {
    addOrder: async (user_id, food_id, amount, code, arr_sub_id) => {
        return await order.create({ user_id, food_id, amount, code, arr_sub_id });
    }
};

export default orderService;
