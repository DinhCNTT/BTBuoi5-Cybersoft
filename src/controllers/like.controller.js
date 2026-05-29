import likeService from '../services/like.service.js';
import { sendResponse } from '../common/helpers/response.helper.js';

export const likeRestaurant = async (req, res, next) => {
    try {
        const { user_id, res_id } = req.body;
        const newLike = await likeService.likeRestaurant(user_id, res_id);
        return sendResponse(res, 201, "Like thành công", newLike);
    } catch (error) { next(error); }
};

export const unlikeRestaurant = async (req, res, next) => {
    try {
        const { user_id, res_id } = req.body;
        await likeService.unlikeRestaurant(user_id, res_id);
        return sendResponse(res, 200, "Unlike thành công");
    } catch (error) { next(error); }
};

export const getLikesByRestaurant = async (req, res, next) => {
    try {
        const res_id = req.params.id;
        const likes = await likeService.getLikesByRestaurant(res_id);
        return sendResponse(res, 200, "Danh sách người dùng đã like nhà hàng", likes);
    } catch (error) { next(error); }
};

export const getLikesByUser = async (req, res, next) => {
    try {
        const user_id = req.params.id;
        const likes = await likeService.getLikesByUser(user_id);
        return sendResponse(res, 200, "Danh sách nhà hàng user đã like", likes);
    } catch (error) { next(error); }
};
