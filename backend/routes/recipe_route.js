import express from 'express';
import {getAllRecipes, getRecipeById, createRecipe, getRecipesByIngredients, importSocialMediaRecipe} from '../controllers/recipe_controller.js';
import { requireAuth } from '../middleware/auth_middleware.js';

const router = express.Router();

// Public 
router.get('/', getAllRecipes);
router.get('/match', getRecipesByIngredients);
router.get('/:id', getRecipeById);

// Protected
router.post('/', requireAuth, createRecipe);
router.post('/import-social', requireAuth, importSocialMediaRecipe);

export default router;