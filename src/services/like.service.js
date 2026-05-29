import { models } from '../models/connect.js';
const { like_res, user, restaurant } = models;

const likeService = {
    likeRestaurant: async (user_id, res_id) => {
        const exists = await like_res.findOne({ where: { user_id, res_id } });
        if (exists) {
            const err = new Error("Bạn đã like nhà hàng này rồi!");
            err.statusCode = 400;
            throw err;
        }
        return await like_res.create({ user_id, res_id, date_like: new Date() });
    },
    unlikeRestaurant: async (user_id, res_id) => {
        const deleted = await like_res.destroy({ where: { user_id, res_id } });
        if (!deleted) {
            const err = new Error("Chưa like nhà hàng này nên không thể unlike!");
            err.statusCode = 404;
            throw err;
        }
        return true;
    },
    getLikesByRestaurant: async (res_id) => {
        return await like_res.findAll({
            where: { res_id },
            include: [{ model: user, as: 'user', attributes: ['user_id', 'full_name', 'email'] }]
        });
    },
    getLikesByUser: async (user_id) => {
        return await like_res.findAll({
            where: { user_id },
            include: [{ model: restaurant, as: 're' }] 
        });
    }
};

export default likeService;
