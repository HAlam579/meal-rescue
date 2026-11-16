import express from 'express';
import { addPantryItem, getEatMeFirstRecipes } from '../controllers/pantry_controller.js';
import { requireAuth } from '../middleware/auth_middleware.js';

const router = express.Router();

router.post('/', requireAuth, addPantryItem);
router.get('/eat-me-first', requireAuth, getEatMeFirstRecipes);

export default router;