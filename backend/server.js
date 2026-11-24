import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import recipeRoutes from './routes/recipe_route.js';
import pantryRoutes from './routes/pantry_route.js';
import interactionRoutes from './routes/interaction_route.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api/recipes', recipeRoutes);
app.use('/api/pantry', pantryRoutes);
app.use('/api/interactions', interactionRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});