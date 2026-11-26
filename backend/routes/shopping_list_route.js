import express from "express";
import {
  getShoppingList,
  addShoppingListItem,
  updateShoppingListItem,
  deleteShoppingListItem,
} from "../controllers/shopping_list_controller.js";
import { requireAuth } from "../middleware/auth_middleware.js";

const router = express.Router();

router.get("/", requireAuth, getShoppingList);
router.post("/", requireAuth, addShoppingListItem);
router.patch("/:id", requireAuth, updateShoppingListItem);
router.delete("/:id", requireAuth, deleteShoppingListItem);

export default router;
