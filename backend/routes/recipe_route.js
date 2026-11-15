import express from 'express';
import {getAllRecipes, getRecipeById, createRecipe, getRecipesByIngredients, importSocialMediaRecipe} from '../controllers/recipe_controller.js';

const router = express.Router();

router.get('/', getAllRecipes);
router.get('/match', getRecipesByIngredients);
router.get('/:id', getRecipeById);
router.post('/', createRecipe);
router.post('/import-social', importSocialMediaRecipe);

export default router;