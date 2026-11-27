import express from 'express';
import { addPantryItem, getPantryItems , getEatMeFirstRecipes, deletePantryItem, updatePantryItem } from '../controllers/pantry_controller.js';
import { requireAuth } from '../middleware/auth_middleware.js';

const router = express.Router();

router.post('/', requireAuth, addPantryItem);
router.get('/eat-me-first', requireAuth, getEatMeFirstRecipes);
router.get('/', requireAuth, getPantryItems);
router.delete('/:id', requireAuth, deletePantryItem);
router.patch('/:id', requireAuth, updatePantryItem);

export default router;