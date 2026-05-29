import express from 'express';
import { addOrder } from '../controllers/order.controller.js';

const orderRouter = express.Router();

orderRouter.post('/', addOrder);

export default orderRouter;
