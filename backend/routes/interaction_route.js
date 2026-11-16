import express from 'express';
import { toggleFavourite, getUserFavourites } from '../controllers/interaction_controller.js';

const router = express.Router();

// Favourites
router.post('/favourites/toggle', toggleFavourite);
router.get('/favourites/:userId', getUserFavourites);

export default router;