import express from 'express';
import { addRate, getRatesByRestaurant, getRatesByUser } from '../controllers/rate.controller.js';

const rateRouter = express.Router();

rateRouter.post('/', addRate);
rateRouter.get('/restaurant/:id', getRatesByRestaurant);
rateRouter.get('/user/:id', getRatesByUser);

export default rateRouter;
