import orderService from '../services/order.service.js';
import { sendResponse } from '../common/helpers/response.helper.js';

export const addOrder = async (req, res, next) => {
    try {
        const { user_id, food_id, amount, code, arr_sub_id } = req.body;
        const newOrder = await orderService.addOrder(user_id, food_id, amount, code, arr_sub_id);
        return sendResponse(res, 201, "Đặt món thành công", newOrder);
    } catch (error) { next(error); }
};
