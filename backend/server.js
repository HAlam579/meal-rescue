// import express from 'express';
// import cors from 'cors';
// import dotenv from 'dotenv';
// import path from 'path';
// import {fileURLToPath} from 'url';
// import recipeRoutes from './routes/recipe_route.js';

// // Get the current directory name
// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// // Load .env from the backend folder explicitly
// dotenv.config({ path: path.join(__dirname, '.env') });

// const app = express();
// const PORT = process.env.PORT || 5000;

// app.use(cors());
// app.use(express.json());

// app.use('/api/recipes', recipeRoutes);

// app.listen(PORT, () => {
//     console.log(`Server is running on port ${PORT}`);
// });

import express from 'express';
import cors from 'cors';
import recipeRoutes from './routes/recipe_route.js';

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.use('/api/recipes', recipeRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});