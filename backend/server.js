import express from 'express';
import cors from 'cors';
import recipeRoutes from './routes/recipe_route.js';
import pantryRoutes from './routes/pantry_route.js';

const app = express();
const PORT = process.env.PORT || 5000;;

app.use(cors());
app.use(express.json());

app.use('/api/recipes', recipeRoutes);
app.use('/api/pantry', pantryRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});