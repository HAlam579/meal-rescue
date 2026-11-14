import express from 'express';
import { addPantryItem, getEatMeFirstRecipes } from '../controllers/pantry_controller.js';

const router = express.Router();

router.post('/', addPantryItem);
router.get('/eat-me-first', getEatMeFirstRecipes);

export default router;