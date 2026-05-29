import rateService from '../services/rate.service.js';
import { sendResponse } from '../common/helpers/response.helper.js';

export const addRate = async (req, res, next) => {
    try {
        const { user_id, res_id, amount } = req.body;
        const newRate = await rateService.addRate(user_id, res_id, amount);
        return sendResponse(res, 201, "Đánh giá thành công", newRate);
    } catch (error) { next(error); }
};

export const getRatesByRestaurant = async (req, res, next) => {
    try {
        const res_id = req.params.id;
        const rates = await rateService.getRatesByRestaurant(res_id);
        return sendResponse(res, 200, "Danh sách đánh giá của nhà hàng", rates);
    } catch (error) { next(error); }
};

export const getRatesByUser = async (req, res, next) => {
    try {
        const user_id = req.params.id;
        const rates = await rateService.getRatesByUser(user_id);
        return sendResponse(res, 200, "Danh sách đánh giá của user", rates);
    } catch (error) { next(error); }
};
