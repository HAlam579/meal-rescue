import express from 'express';
import { toggleFavourite, getUserFavourites, rateRecipe, getRecipeRating } from '../controllers/interaction_controller.js';
import { requireAuth } from '../middleware/auth_middleware.js';

const router = express.Router();

// Favourites - protected
router.post('/favourites/toggle', requireAuth, toggleFavourite);
router.get('/favourites/:userId', requireAuth, getUserFavourites);

// Ratings - view is public
router.post('/ratings', requireAuth, rateRecipe);
router.get('/ratings/:recipeId',  getRecipeRating);

export default router;