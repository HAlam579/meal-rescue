import express from 'express';
import {getAllRecipes, getRecipeById, createRecipe, getRecipesByIngredients} from '../controllers/recipe_controller.js';

const router = express.Router();

router.get('/', getAllRecipes);
router.get('/match', getRecipesByIngredients);
router.get('/:id', getRecipeById);
router.post('/', createRecipe);

export default router;