import express from 'express';
import { likeRestaurant, unlikeRestaurant, getLikesByRestaurant, getLikesByUser } from '../controllers/like.controller.js';

const likeRouter = express.Router();

likeRouter.post('/like', likeRestaurant);
likeRouter.post('/unlike', unlikeRestaurant);
likeRouter.get('/restaurant/:id', getLikesByRestaurant);
likeRouter.get('/user/:id', getLikesByUser);

export default likeRouter;
