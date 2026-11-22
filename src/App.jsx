import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { supabase } from './supabaseClient';
import Login from './pages/Login';
import Home from './pages/Home';
import Profile from './pages/Profile';
import Recipes from './pages/Recipes';
import RecipeDetails from './pages/RecipeDetails';
import Saved from './pages/Saved';
import Fridge from './pages/Fridge';

function App() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (loading) return <h2 style={{ textAlign: 'center', marginTop: '50px' }}>Loading...</h2>;

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={!session ? <Login /> : <Navigate to="/" />} />
        <Route path="/profile" element={session ? <Profile /> : <Navigate to="/login" />} />
        
        <Route path="/" element={session ? <Home /> : <Navigate to="/login" />} />
        <Route path="/recipes" element={session ? <Recipes /> : <Navigate to="/login" />} />
        <Route path="/recipe/:id" element={session ? <RecipeDetails /> : <Navigate to="/login" />} />
        
        {/* Placeholder Routes for the TabBar */}
        <Route path="/recipes" element={session ? <div style={{ padding: '20px' }}><h1>Recipes</h1></div> : <Navigate to="/login" />} />
        <Route path="/fridge" element={session ? <Fridge /> : <Navigate to="/login" />} />
        <Route path="/saved" element={session ? <Saved /> : <Navigate to="/login" />} />
        <Route path="/profile" element={session ? <div style={{ padding: '20px' }}><h1>Profile</h1><button onClick={() => supabase.auth.signOut()} className="btn-primary">Sign Out</button></div> : <Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
