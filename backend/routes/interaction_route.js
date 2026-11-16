import express from 'express';
import { toggleFavourite, getUserFavourites, rateRecipe, getRecipeRating } from '../controllers/interaction_controller.js';

const router = express.Router();

// Favourites
router.post('/favourites/toggle', toggleFavourite);
router.get('/favourites/:userId', getUserFavourites);

// Ratings
router.post('/ratings', rateRecipe);
router.get('/ratings/:recipeId', getRecipeRating);

export default router;