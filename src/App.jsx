import { useEffect, useState } from 'react'
import { supabase } from './supabaseClient'

function App() {
  const [recipes, setRecipes] = useState([])

  useEffect(() => {
    async function getRecipes() {
      const { data, error } = await supabase.from('recipes').select('*')
      
      if (error) {
        console.error('Error fetching data: ', error)
      } else {
        console.log('Success! Data loaded from Supabase:', data)
        setRecipes(data)
      }
    }
    getRecipes()
  }, [])

  return (
    <div>
      <h1>Meal Rescue</h1>
      <p>Database connection test:</p>
      <ul>
        {recipes.map(recipe => (
          <li key={recipe.id}>{recipe.name}</li>
        ))}
      </ul>
    </div>
  )
}

export default App