import { models } from '../models/connect.js';
const { rate_res, user, restaurant } = models;

const rateService = {
    addRate: async (user_id, res_id, amount) => {
        return await rate_res.create({ user_id, res_id, amount, date_rate: new Date() });
    },
    getRatesByRestaurant: async (res_id) => {
        return await rate_res.findAll({
            where: { res_id },
            include: [{ model: user, as: 'user', attributes: ['user_id', 'full_name', 'email'] }]
        });
    },
    getRatesByUser: async (user_id) => {
        return await rate_res.findAll({
            where: { user_id },
            include: [{ model: restaurant, as: 're' }]
        });
    }
};

export default rateService;
