import {supabase} from '../config/supabase.js';

// GET all recipes
export const getAllRecipes = async (req, res) => {
    try {
        const {data, error} = await supabase.from('recipes').select('*');
        if (error) throw error;
        res.json(data);
    } catch (error) {
        res.status(500).json({error: error.message});
    }
};

// GET a single recipe by ID
export const getRecipeById = async (req, res) => {
    try {
        const {data, error} = await supabase.from('recipes').select('*').eq('id', req.params.id).single();
        if (error) throw error;
        res.json(data);
    } catch (error) {
        res.status(500).json({error: error.message});
    }
};
